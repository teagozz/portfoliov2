// Idioma do portfólio: português na raiz e inglês em /en.
// Fica no <head> (sem defer) para trocar de página antes de desenhar a tela.
// Quem já escolheu no botão PT/EN fica com a escolha. Sem escolha, a página em
// português abre em inglês se o navegador não estiver em português e o fuso
// horário não for do Brasil. Robôs de busca e de prévia de link nunca são
// redirecionados, para o Google continuar vendo as duas versões.
(function () {
  var CHAVE = "idioma";
  var EM_INGLES = { "/": "/en", "/projetos": "/en/projects", "/orcamento": "/en/quote" };
  var FUSOS_BRASIL = [
    "America/Sao_Paulo", "America/Araguaina", "America/Bahia", "America/Belem",
    "America/Boa_Vista", "America/Campo_Grande", "America/Cuiaba", "America/Eirunepe",
    "America/Fortaleza", "America/Maceio", "America/Manaus", "America/Noronha",
    "America/Porto_Velho", "America/Recife", "America/Rio_Branco", "America/Santarem",
  ];

  function lerEscolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[data-idioma]");
    if (!link) return;
    try { localStorage.setItem(CHAVE, link.getAttribute("data-idioma")); } catch (erro) { /* navegador sem armazenamento */ }
  });

  function pareceBrasileiro() {
    var idiomas = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < idiomas.length; i++) {
      if (/^pt\b/i.test(idiomas[i])) return true;
    }
    var fuso = "";
    try { fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* sem Intl */ }
    return FUSOS_BRASIL.indexOf(fuso) !== -1 || fuso.indexOf("Brazil/") === 0;
  }

  if (document.documentElement.lang !== "pt-BR") return;

  var caminho = location.pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  if (caminho === "/index") caminho = "/";
  var destino = EM_INGLES[caminho];
  if (!destino) return;

  var escolha = lerEscolha();
  if (escolha === "pt") return;
  if (escolha !== "en") {
    if (/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|lighthouse/i.test(navigator.userAgent)) return;
    if (pareceBrasileiro()) return;
  }
  location.replace(destino + location.search + location.hash);
})();
