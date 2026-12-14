// Página "Monte o site do seu negócio": junta o que foi marcado numa mensagem
// e abre o WhatsApp ou o e-mail com ela pronta. Nada é enviado a um servidor.

const { whatsapp, email } = window.CONTATO || {};

const form = document.getElementById("orc-form");
const lista = document.getElementById("resumo-lista");
const vazio = document.getElementById("resumo-vazio");
const loja = document.getElementById("resumo-loja");
const resumoTipo = document.getElementById("resumo-tipo");
const botaoWhats = document.getElementById("enviar-whats");
const botaoEmail = document.getElementById("enviar-email");
const barra = document.getElementById("orc-barra");
const barraTexto = document.getElementById("barra-texto");
const resumo = document.getElementById("resumo");

document.getElementById("ano").textContent = new Date().getFullYear();

const campo = (nome) => form.elements[nome].value.trim();

function montarMensagem(tipo, itens) {
  const linhas = ["Oi, Thiago! Vi seu portfólio e quero um orçamento de site."];
  const sobre = [
    campo("nome") && `Meu nome: ${campo("nome")}`,
    campo("loja") && `Negócio: ${campo("loja")}`,
    campo("cidade") && `Cidade: ${campo("cidade")}`,
    campo("ramo") && `O que vende ou faz: ${campo("ramo")}`,
  ].filter(Boolean);
  if (sobre.length) linhas.push("", ...sobre);
  if (tipo) linhas.push("", `Tipo de site: ${tipo}`);
  if (itens.length) linhas.push("", "Extras que me interessam:", ...itens.map((i) => `• ${i}`));
  if (campo("obs")) linhas.push("", `Observações: ${campo("obs")}`);
  return linhas.join("\n");
}

function atualizar() {
  const itens = [...form.querySelectorAll('input[type="checkbox"]:checked')].map((i) => i.value);
  const tipo = form.querySelector('input[name="tipo"]:checked')?.value || "";

  resumoTipo.hidden = !tipo;
  resumoTipo.textContent = tipo;

  lista.replaceChildren(
    ...itens.map((texto) => {
      const li = document.createElement("li");
      li.textContent = texto;
      return li;
    })
  );
  lista.hidden = itens.length === 0;
  vazio.hidden = Boolean(tipo) || itens.length > 0;

  const nomeLoja = campo("loja");
  const cidade = campo("cidade");
  loja.textContent = nomeLoja
    ? `Site para ${nomeLoja}${cidade ? `, ${cidade}` : ""}`
    : "Orçamento de site";

  const qtd = itens.length;
  const extras = qtd ? `${qtd} ${qtd === 1 ? "extra" : "extras"}` : "";
  barraTexto.textContent = [tipo, extras].filter(Boolean).join(" · ") || "Nada escolhido ainda";

  const mensagem = montarMensagem(tipo, itens);
  const assunto = nomeLoja ? `Orçamento de site: ${nomeLoja}` : "Orçamento de site";
  botaoEmail.href = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`;
  if (whatsapp) {
    botaoWhats.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
  }
}

botaoWhats.hidden = !whatsapp;
form.addEventListener("input", atualizar);
form.addEventListener("change", atualizar);
form.addEventListener("submit", (e) => e.preventDefault());
atualizar();

// No celular, a barra fixa some quando o resumo já está na tela.
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => barra.classList.toggle("escondida", e.isIntersecting)).observe(resumo);
}
