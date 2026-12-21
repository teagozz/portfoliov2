// Página "Monte o site do seu negócio": junta o que foi marcado numa mensagem
// e abre o WhatsApp ou o e-mail com ela pronta. Nada é enviado a um servidor.

const contato = window.CONTATO || {};
const INGLES = document.documentElement.lang === "en";
const whatsapp = contato.whatsapp;
const email = INGLES ? contato.emailIngles || contato.email : contato.email;

const T = INGLES
  ? {
      ola: "Hi Thiago! I saw your portfolio and I'd like a quote for a website.",
      nome: "My name",
      negocio: "Business",
      cidade: "City",
      ramo: "What I sell or do",
      tipo: "Type of site",
      extras: "Extras I'm interested in:",
      obs: "Notes",
      sitePara: "Website for",
      semNome: "Website quote",
      extra: ["extra", "extras"],
      nada: "Nothing picked yet",
      assunto: "Website quote",
    }
  : {
      ola: "Oi, Thiago! Vi seu portfólio e quero um orçamento de site.",
      nome: "Meu nome",
      negocio: "Negócio",
      cidade: "Cidade",
      ramo: "O que vende ou faz",
      tipo: "Tipo de site",
      extras: "Extras que me interessam:",
      obs: "Observações",
      sitePara: "Site para",
      semNome: "Orçamento de site",
      extra: ["extra", "extras"],
      nada: "Nada escolhido ainda",
      assunto: "Orçamento de site",
    };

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
  const linhas = [T.ola];
  const sobre = [
    campo("nome") && `${T.nome}: ${campo("nome")}`,
    campo("loja") && `${T.negocio}: ${campo("loja")}`,
    campo("cidade") && `${T.cidade}: ${campo("cidade")}`,
    campo("ramo") && `${T.ramo}: ${campo("ramo")}`,
  ].filter(Boolean);
  if (sobre.length) linhas.push("", ...sobre);
  if (tipo) linhas.push("", `${T.tipo}: ${tipo}`);
  if (itens.length) linhas.push("", T.extras, ...itens.map((i) => `• ${i}`));
  if (campo("obs")) linhas.push("", `${T.obs}: ${campo("obs")}`);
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
    ? `${T.sitePara} ${nomeLoja}${cidade ? `, ${cidade}` : ""}`
    : T.semNome;

  const qtd = itens.length;
  const extras = qtd ? `${qtd} ${qtd === 1 ? T.extra[0] : T.extra[1]}` : "";
  barraTexto.textContent = [tipo, extras].filter(Boolean).join(" · ") || T.nada;

  const mensagem = montarMensagem(tipo, itens);
  const assunto = nomeLoja ? `${T.assunto}: ${nomeLoja}` : T.assunto;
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
