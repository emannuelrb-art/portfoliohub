/* ============================================================================
   PortfolioHUB - script.js
   Comportamento da pagina:
     1. Renderiza os cards de projeto a partir de PROJETOS (data/projetos.js)
     2. Menu mobile (toggle hamburguer)
     3. Smooth scroll com fechamento do menu ao clicar
     4. Scroll-reveal via IntersectionObserver
     5. Ano dinamico no footer
   HTML/CSS/JS puro - sem dependencias externas.
   ============================================================================ */

(function () {
  "use strict";

  /* -------------------------------------------------------------------------
     Utilitario simples para escapar texto (evita injecao caso os dados mudem)
     ------------------------------------------------------------------------- */
  function escaparHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }

  /* -------------------------------------------------------------------------
     Paletas de gradiente para as capas dos cards.
     Cada projeto recebe um gradiente diferente, de forma ciclica.
     ------------------------------------------------------------------------- */
  const GRADIENTES = [
    "linear-gradient(135deg, #7c5cff 0%, #2dd4bf 100%)",
    "linear-gradient(135deg, #f472b6 0%, #7c5cff 100%)",
    "linear-gradient(135deg, #2dd4bf 0%, #3b82f6 100%)",
    "linear-gradient(135deg, #fb923c 0%, #f472b6 100%)",
    "linear-gradient(135deg, #818cf8 0%, #06b6d4 100%)",
    "linear-gradient(135deg, #34d399 0%, #7c5cff 100%)"
  ];

  /* -------------------------------------------------------------------------
     1. RENDER DOS CARDS DE PROJETO
     ------------------------------------------------------------------------- */
  function renderizarProjetos() {
    const container = document.getElementById("projetos-grid");
    // Defesa: container ou dados ausentes
    if (!container) return;
    if (!Array.isArray(window.PROJETOS)) {
      container.innerHTML =
        '<p style="color:var(--cor-texto-fraco)">Nenhum projeto disponivel.</p>';
      return;
    }

    const html = window.PROJETOS.map(function (projeto, indice) {
      const inicial = escaparHtml((projeto.titulo || "?").charAt(0));
      const gradiente = GRADIENTES[indice % GRADIENTES.length];
      const titulo = escaparHtml(projeto.titulo || "Sem titulo");
      const descricao = escaparHtml(projeto.descricao || "");

      // tags -> chips
      const tags = (projeto.tags || [])
        .map(function (tag) {
          return '<span class="card__tag">' + escaparHtml(tag) + "</span>";
        })
        .join("");

      // selo de destaque (opcional)
      const selo = projeto.destaque
        ? '<span class="card__selo" aria-label="Projeto em destaque">Destaque</span>'
        : "";

      const classeDestaque = projeto.destaque ? " card--destaque" : "";

      return (
        '<article class="card reveal' + classeDestaque + '">' +
          selo +
          '<div class="card__capa" style="background:' + gradiente + '" aria-hidden="true">' +
            inicial +
          "</div>" +
          '<div class="card__corpo">' +
            '<h3 class="card__titulo">' + titulo + "</h3>" +
            '<p class="card__descricao">' + descricao + "</p>" +
            '<div class="card__tags">' + tags + "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    container.innerHTML = html;
  }

  /* -------------------------------------------------------------------------
     2. MENU MOBILE (toggle)
     ------------------------------------------------------------------------- */
  function configurarMenuMobile() {
    const botao = document.getElementById("nav-toggle");
    const nav = document.getElementById("nav");
    if (!botao || !nav) return;

    function alternar() {
      const aberto = nav.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
    }

    function fechar() {
      nav.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    }

    botao.addEventListener("click", alternar);

    // Fecha ao clicar em qualquer link da nav
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", fechar);
    });

    // Fecha com a tecla Escape (acessibilidade)
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fechar();
    });
  }

  /* -------------------------------------------------------------------------
     3. SMOOTH SCROLL
     O CSS ja faz scroll-behavior: smooth; aqui garantimos o foco acessivel
     no alvo apos a rolagem (importante para navegacao por teclado).
     ------------------------------------------------------------------------- */
  function configurarSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (evento) {
        const id = link.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        const alvo = document.querySelector(id);
        if (!alvo) return;

        evento.preventDefault();
        alvo.scrollIntoView({ behavior: "smooth", block: "start" });

        // move o foco para o alvo sem rolar de novo
        alvo.setAttribute("tabindex", "-1");
        alvo.focus({ preventScroll: true });
      });
    });
  }

  /* -------------------------------------------------------------------------
     4. SCROLL-REVEAL via IntersectionObserver
     Adiciona .visivel quando o elemento entra na viewport.
     ------------------------------------------------------------------------- */
  function configurarScrollReveal() {
    const alvos = document.querySelectorAll(".reveal");
    if (!alvos.length) return;

    // Fallback: sem suporte ao observer, mostra tudo
    if (!("IntersectionObserver" in window)) {
      alvos.forEach(function (el) {
        el.classList.add("visivel");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entradas, obs) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            obs.unobserve(entrada.target); // anima so uma vez
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    alvos.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -------------------------------------------------------------------------
     5. ANO DINAMICO NO FOOTER
     ------------------------------------------------------------------------- */
  function atualizarAno() {
    const span = document.getElementById("ano");
    if (span) span.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------------------------
     INICIALIZACAO
     A ordem importa: render dos cards primeiro (eles tambem tem .reveal),
     depois o observer que vai vigiar esses elementos recem-criados.
     ------------------------------------------------------------------------- */
  function iniciar() {
    renderizarProjetos();
    configurarMenuMobile();
    configurarSmoothScroll();
    configurarScrollReveal();
    atualizarAno();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
