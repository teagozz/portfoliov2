document.documentElement.classList.add("js");

// ===== Ano no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();

// ===== Topo: borda ao rolar e seção ativa no menu =====
const topo = document.querySelector(".topo");
const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 8);
aoRolar();
window.addEventListener("scroll", aoRolar, { passive: true });

const linksMenu = [...document.querySelectorAll('.menu a[href^="#"]')];
const secoes = linksMenu
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observaSecao = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        linksMenu.forEach((a) =>
          a.classList.toggle("ativo", a.getAttribute("href") === `#${e.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  secoes.forEach((s) => observaSecao.observe(s));

  // ===== Entrada suave dos blocos =====
  const blocos = document.querySelectorAll(
    ".secao-topo, .caso, .ver-todos, .passos li, .sobre-foto, .sobre-texto, .rodape-cta"
  );
  const observaBloco = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          observaBloco.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  blocos.forEach((b) => {
    b.classList.add("revelar");
    observaBloco.observe(b);
  });
}

// ===== Filtro da página de projetos =====
const filtros = document.querySelectorAll(".filtro");
filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    const escolhido = botao.dataset.filtro;
    filtros.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
    document.querySelectorAll(".caso-card").forEach((card) => {
      card.hidden = escolhido !== "todos" && card.dataset.cat !== escolhido;
    });
  });
});
