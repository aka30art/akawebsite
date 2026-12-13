/* AKA30STUDIO — dark studio site
   Loads data/content.json and renders the data-driven sections.
   Navigation is static in every page; this script runs the
   full-screen numbered menu, marks the current page, fills
   statement / selected work / Ex Nihilo / The Price Of Existence /
   ventures / current focus / footer from the JSON, and reveals
   sections on scroll. */

(function () {
  "use strict";

  var DATA_URL = "data/content.json";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function el(id) { return document.getElementById(id); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- Renderers ---------- */

  function renderStatement(data) {
    var host = el("statement");
    if (!host || !data.statement) { return; }
    var s = data.statement;
    var body = s.body || [];
    var html = "";
    if (s.kicker) { html += '<p class="kicker">' + escapeHtml(s.kicker) + "</p>"; }
    if (s.heading) {
      html += '<h1 id="statement-heading">' + escapeHtml(s.heading) + "</h1>";
    }
    html += '<hr class="hero-rule">';
    html += '<div class="hero-cols">';
    body.forEach(function (para, i) {
      html += i === 0
        ? '<p class="lede">' + escapeHtml(para) + "</p>"
        : "<p>" + escapeHtml(para) + "</p>";
    });
    html += "</div>";
    host.innerHTML = html;
  }

  function workItemHtml(item, i) {
    var frame = item.image
      ? '<div class="work-frame"><img src="' + escapeHtml(item.image) +
        '" alt="' + escapeHtml(item.alt || item.label) + '" loading="lazy"></div>'
      : '<div class="work-frame work-frame--empty" role="img" aria-label="' +
        escapeHtml(item.label) + '"><span>' + escapeHtml(item.label) + "</span></div>";
    var number = item.number || pad2(i + 1);
    return '<li class="work-item reveal">' + frame +
      '<div class="work-caption">' +
      '<div class="work-meta">' +
      '<span class="work-number">' + escapeHtml(number) + "</span>" +
      (item.tag ? '<span class="label work-tag">' + escapeHtml(item.tag) + "</span>" : "") +
      "</div>" +
      "<h3>" + escapeHtml(item.label) + "</h3>" +
      "<p>" + escapeHtml(item.note) + "</p>" +
      "</div></li>";
  }

  /* One work section (grid + intro + link row) from a content block.
     The same block can render on more than one page. */
  function renderWorkSection(block, listIds, introId, moreId) {
    if (!block) { return; }
    var items = block.items || [];
    listIds.forEach(function (id) {
      var list = el(id);
      if (list) { list.innerHTML = items.map(workItemHtml).join(""); }
    });
    var intro = el(introId);
    if (intro && block.intro) { intro.textContent = block.intro; }
    var more = el(moreId);
    if (more && block.moreLabel && block.moreHref) {
      more.innerHTML = "<span>" + escapeHtml(block.moreLabel) +
        '</span><span aria-hidden="true">&rarr;</span>';
      more.setAttribute("href", block.moreHref);
      if (block.moreExternal) { more.setAttribute("rel", "noopener"); }
    }
  }

  function renderSelectedWork(data) {
    renderWorkSection(data.selectedWork,
      ["selected-work-list", "art-work-list"],
      "selected-work-intro", "selected-work-more");
  }

  function renderExNihilo(data) {
    renderWorkSection(data.exNihilo,
      ["ex-nihilo-list", "art-ex-nihilo-list"],
      "ex-nihilo-intro", "ex-nihilo-more");
    renderWorkSection(data.exNihilo, [],
      "art-ex-nihilo-intro", "art-ex-nihilo-more");
  }

  function renderPriceOfExistence(data) {
    renderWorkSection(data.priceOfExistence,
      ["art-price-list"], "art-price-intro", "art-price-more");
  }

  function renderVentures(data) {
    var list = el("venture-list");
    if (!list || !data.ventures) { return; }
    var items = data.ventures.items || [];
    list.innerHTML = items.map(function (v, i) {
      return '<li class="venture-row reveal">' +
        '<span class="venture-index">' + pad2(i + 1) + "</span>" +
        '<div class="venture-main">' +
        '<span class="label">' + escapeHtml(v.lead) + "</span>" +
        "<h3>" + escapeHtml(v.title) + "</h3>" +
        "</div>" +
        '<p class="venture-text">' + escapeHtml(v.text) + "</p>" +
        '<a class="venture-link" href="' + escapeHtml(v.href) + '">' +
        escapeHtml(v.cta) + ' <span aria-hidden="true">&rarr;</span></a>' +
        "</li>";
    }).join("");
    var intro = el("ventures-intro");
    if (intro && data.ventures.intro) { intro.textContent = data.ventures.intro; }
  }

  function renderFocus(data) {
    var host = el("focus-body");
    if (!host || !data.currentFocus) { return; }
    host.innerHTML = (data.currentFocus.body || []).map(function (para) {
      return "<p>" + escapeHtml(para) + "</p>";
    }).join("");
  }

  function renderFooter(data) {
    var contact = el("footer-contact");
    if (contact && data.contact) {
      var body = data.contact.href
        ? '<a href="' + escapeHtml(data.contact.href) + '">' +
          escapeHtml(data.contact.body) + "</a>"
        : escapeHtml(data.contact.body);
      contact.innerHTML = "<h2>Contact</h2><p>" + body + "</p>" +
        (data.contact.note
          ? '<p class="contact-note">' + escapeHtml(data.contact.note) + "</p>"
          : "");
    }
    var line = el("footer-line");
    if (line && data.footer) { line.textContent = data.footer.line; }
    var note = el("footer-note");
    if (note && data.footer) { note.textContent = data.footer.note; }
  }

  function markCurrentPage(data) {
    var nav = document.querySelector(".site-nav");
    if (!nav || !data.nav) { return; }
    var here = window.location.pathname.split("/").pop() || "index.html";
    nav.querySelectorAll("a").forEach(function (a) {
      var href = a.getAttribute("href");
      if (href === here || (here === "" && href === "index.html")) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  /* ---------- Full-screen menu ---------- */

  function initMenu() {
    var toggle = el("nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) { return; }

    function setOpen(open) {
      nav.setAttribute("data-open", String(open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.setAttribute("data-menu-open", String(open));
      if (open) {
        var first = nav.querySelector("a");
        if (first) { first.focus(); }
      } else {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(nav.getAttribute("data-open") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.getAttribute("data-open") === "true") {
        setOpen(false);
      }
    });

    /* Keep Tab inside the open menu (plus the toggle) */
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Tab" || nav.getAttribute("data-open") !== "true") { return; }
      var focusables = [toggle].concat(
        Array.prototype.slice.call(nav.querySelectorAll("a"))
      );
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */

  function initReveal() {
    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) { return; }
    document.documentElement.classList.add("reveal-ready");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ---------- Content load ---------- */

  function loadContent() {
    if (typeof fetch !== "function") {
      document.documentElement.setAttribute("data-content", "failed");
      initReveal();
      return;
    }
    var result;
    try {
      result = fetch(DATA_URL);
    } catch (error) {
      document.documentElement.setAttribute("data-content", "failed");
      initReveal();
      return;
    }
    result
      .then(function (response) {
        if (!response.ok) { throw new Error("Could not load " + DATA_URL); }
        return response.json();
      })
      .then(function (data) {
        renderStatement(data);
        renderSelectedWork(data);
        renderExNihilo(data);
        renderPriceOfExistence(data);
        renderVentures(data);
        renderFocus(data);
        renderFooter(data);
        markCurrentPage(data);
        document.documentElement.setAttribute("data-content", "loaded");
        initReveal();
      })
      .catch(function (error) {
        document.documentElement.setAttribute("data-content", "failed");
        if (window.console && console.warn) { console.warn(error.message); }
        initReveal();
      });
  }

  initMenu();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }
})();
