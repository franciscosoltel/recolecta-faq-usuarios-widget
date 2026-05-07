(function () {
  "use strict";

  var DEFAULT_DATA_URL = "recolecta-faq-usuarios-data.json";

  function getAttr(container, name, fallback) {
    var value = container.getAttribute(name);
    return value === null || value === "" ? fallback : value;
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalise(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function buildNav(sections) {
    return sections.map(function (section) {
      return '<a href="#' + escapeHtml(section.id) + '">' + escapeHtml(section.title.replace(/^\d+\.\s*/, "")) + '</a>';
    }).join("");
  }

  function buildChecklist(items) {
    return (items || []).map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");
  }

  function buildSections(sections) {
    return sections.map(function (section) {
      var items = (section.items || []).map(function (item) {
        return [
          '<details class="faq-item">',
            '<summary>' + escapeHtml(item.question) + '</summary>',
            '<div class="answer">' + (item.answerHtml || "") + '</div>',
          '</details>'
        ].join("");
      }).join("");

      return [
        '<section class="faq-section" id="' + escapeHtml(section.id) + '">',
          '<div class="section-head">',
            '<div class="section-icon">' + escapeHtml(section.icon) + '</div>',
            '<div>',
              '<h2>' + escapeHtml(section.title) + '</h2>',
              '<p>' + escapeHtml(section.description) + '</p>',
            '</div>',
          '</div>',
          '<div class="faq-list">' + items + '</div>',
        '</section>'
      ].join("");
    }).join("");
  }

  function buildMarkup(data, config) {
    var meta = data.meta || {};
    var sections = data.sections || [];

    var title = config.title || meta.title || "Preguntas frecuentes";
    var eyebrow = config.eyebrow || meta.eyebrow || "FAQ";
    var intro = config.intro || meta.intro || "";
    var checklistTitle = config.checklistTitle || meta.checklistTitle || "Antes de contactar con soporte";
    var checklistItems = meta.checklistItems || [];
    var searchPlaceholder = config.searchPlaceholder || meta.searchPlaceholder || "Buscar...";
    var openText = config.openText || meta.openText || "Abrir todo";
    var emptyText = config.emptyText || meta.emptyText || "No se han encontrado preguntas con ese texto.";
    var footerNote = config.footerNote || meta.footerNote || "";

    return [
      '<a href="#contenido" class="skip-link">Saltar al contenido</a>',
      '<header class="hero">',
        '<div class="wrap hero-grid">',
          '<div>',
            '<span class="eyebrow">' + escapeHtml(eyebrow) + '</span>',
            '<h1>' + escapeHtml(title) + '</h1>',
            '<p>' + escapeHtml(intro) + '</p>',
          '</div>',
          '<aside class="hero-card" aria-label="' + escapeHtml(checklistTitle) + '">',
            '<strong>' + escapeHtml(checklistTitle) + '</strong>',
            '<ul>' + buildChecklist(checklistItems) + '</ul>',
          '</aside>',
        '</div>',
      '</header>',
      '<nav class="category-nav" aria-label="Categorías del FAQ">',
        '<div class="wrap nav-inner">' + buildNav(sections) + '</div>',
      '</nav>',
      '<main id="contenido" class="wrap">',
        '<div class="tools" aria-label="Herramientas del FAQ">',
          '<label class="searchbox">',
            '<span aria-hidden="true">🔎</span>',
            '<input class="faq-search" type="search" placeholder="' + escapeHtml(searchPlaceholder) + '" autocomplete="off">',
          '</label>',
          '<button class="btn secondary faq-open-all" type="button">' + escapeHtml(openText) + '</button>',
        '</div>',
        '<div class="empty faq-empty">' + escapeHtml(emptyText) + '</div>',
        buildSections(sections),
      '</main>',
      '<footer>',
        '<div class="wrap">',
          '<p><strong>Nota:</strong> ' + escapeHtml(footerNote) + '</p>',
        '</div>',
      '</footer>'
    ].join("");
  }

  function bindBehaviour(container, config) {
    var searchInput = container.querySelector(".faq-search");
    var items = Array.prototype.slice.call(container.querySelectorAll(".faq-item"));
    var sections = Array.prototype.slice.call(container.querySelectorAll(".faq-section"));
    var empty = container.querySelector(".faq-empty");
    var openAll = container.querySelector(".faq-open-all");
    var allOpen = false;

    function filterFaq() {
      var q = normalise(searchInput ? searchInput.value.trim() : "");
      var visibleCount = 0;

      items.forEach(function (item) {
        var text = normalise(item.textContent);
        var visible = !q || text.indexOf(q) !== -1;
        item.style.display = visible ? "" : "none";
        if (visible) visibleCount++;
        if (q && visible) item.open = true;
      });

      sections.forEach(function (section) {
        var visibleItems = Array.prototype.slice.call(section.querySelectorAll(".faq-item")).some(function (item) {
          return item.style.display !== "none";
        });
        section.style.display = visibleItems ? "" : "none";
      });

      if (empty) empty.style.display = visibleCount ? "none" : "block";
    }

    if (searchInput) searchInput.addEventListener("input", filterFaq);

    if (openAll) {
      openAll.addEventListener("click", function () {
        allOpen = !allOpen;
        items.forEach(function (item) {
          if (item.style.display !== "none") item.open = allOpen;
        });
        openAll.textContent = allOpen ? config.closeText : config.openText;
      });
    }
  }

  function loadData(dataUrl) {
    return fetch(dataUrl, { cache: "no-cache" }).then(function (response) {
      if (!response.ok) {
        throw new Error("No se pudo cargar el archivo de datos del FAQ: " + dataUrl);
      }
      return response.json();
    });
  }

  function initFaqWidget(container) {
    if (!container || container.getAttribute("data-recolecta-faq-usuarios-mounted") === "true") return;

    var config = {
      dataUrl: getAttr(container, "data-data-url", DEFAULT_DATA_URL),
      title: getAttr(container, "data-title", ""),
      eyebrow: getAttr(container, "data-eyebrow", ""),
      intro: getAttr(container, "data-intro", ""),
      checklistTitle: getAttr(container, "data-checklist-title", ""),
      searchPlaceholder: getAttr(container, "data-search-placeholder", ""),
      openText: getAttr(container, "data-open-text", "Abrir todo"),
      closeText: getAttr(container, "data-close-text", "Cerrar todo"),
      emptyText: getAttr(container, "data-empty-text", ""),
      footerNote: getAttr(container, "data-footer-note", "")
    };

    container.innerHTML = '<div class="wrap"><p>Cargando FAQ...</p></div>';

    loadData(config.dataUrl)
      .then(function (data) {
        container.innerHTML = buildMarkup(data, config);
        bindBehaviour(container, config);
        container.setAttribute("data-recolecta-faq-usuarios-mounted", "true");
      })
      .catch(function (error) {
        container.innerHTML = '<div class="wrap"><p>No se ha podido cargar el FAQ. Revisa la URL del archivo JSON.</p></div>';
        if (window.console && console.error) console.error(error);
      });
  }

  function initAll() {
    var containers = document.querySelectorAll("[data-recolecta-faq-usuarios-widget]");
    Array.prototype.forEach.call(containers, initFaqWidget);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  window.RecolectaFaqUsuariosWidget = {
    init: initAll
  };
})();
