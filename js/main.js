/* aka30 Studio — ORBITAL
   Loads data/content.json and renders the data-driven sections.
   Navigation is static in every page; this script runs the
   full-screen numbered menu, marks the current page, fills
   disciplines / selected work / Ex Nihilo / The Price Of
   Existence / shop / current focus / footer from the JSON,
   and reveals sections on scroll. No-JS fallbacks in the
   HTML match the rendered output. */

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

  function workItemHtml(item, i) {
    var frame = item.image
      ? '<div class="work-frame"><img src="' + escapeHtml(item.image) +
        '" alt="' + escapeHtml(item.alt || item.label) + '" loading="lazy"></div>'
      : '<div class="work-frame" role="img" aria-label="' +
        escapeHtml(item.label) + '"></div>';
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
        '</span><span class="arrow" aria-hidden="true">&rarr;</span>';
      more.setAttribute("href", block.moreHref);
      if (block.moreExternal) { more.setAttribute("rel", "noopener"); }
    }
  }

  function renderSelectedWork(data) {
    renderWorkSection(data.selectedWork,
      ["selected-work-list", "art-work-list"],
      "selected-work-intro", "selected-work-more");
    /* Art page intro/link row are static (they differ from homepage). */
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

  function renderShop(data) {
    renderWorkSection(data.shop,
      ["shop-list"], "shop-intro", "shop-more");
  }

  function renderDisciplines(data) {
    var list = el("discipline-list");
    if (!list || !data.disciplines) { return; }
    list.innerHTML = (data.disciplines.items || []).map(function (v, i) {
      return '<li class="discipline-row reveal">' +
        '<span class="discipline-index">' + pad2(i + 1) + "</span>" +
        '<div class="discipline-main">' +
        '<span class="label">' + escapeHtml(v.lead) + "</span>" +
        "<h3>" + escapeHtml(v.title) + "</h3>" +
        "</div>" +
        '<p class="discipline-text">' + escapeHtml(v.text) + "</p>" +
        '<a class="discipline-link" href="' + escapeHtml(v.href) + '">' +
        escapeHtml(v.cta) +
        ' <span class="arrow" aria-hidden="true">&rarr;</span></a>' +
        "</li>";
    }).join("");
    var intro = el("disciplines-intro");
    if (intro && data.disciplines.intro) {
      intro.textContent = data.disciplines.intro;
    }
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
      contact.innerHTML = "<h2>Contact</h2><p>" + body + "</p>";
    }
    var line = el("footer-line");
    if (line && data.footer) { line.textContent = data.footer.line; }
    var note = el("footer-note");
    if (note && data.footer) { note.textContent = data.footer.note; }
  }

  function markCurrentPage() {
    var here = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".site-nav a, .header-nav a").forEach(function (a) {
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
        if (first) {
          /* Wait one frame: focusing while visibility:hidden
             silently fails, leaving keyboard users nowhere. */
          window.requestAnimationFrame(function () { first.focus(); });
        }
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

  /* ---------- Pop-ups: work detail + external mint warning ----------
     Tiles/pop-ups pattern: tapping a work picture opens a detail
     pop-up (never a dead tap). Links to Transient Labs (mint/buy)
     warn first: outside site, crypto wallet, network fees may
     apply even for a free mint. Dialogs are built here so every
     page gets them; without JS pictures stay plain (no hover
     promise) and external links still work directly. */

  var workDialog = null;
  var externalDialog = null;
  var lastOpener = null;

  function makeDialog(id, label) {
    var dialog = document.createElement("dialog");
    dialog.className = "popup";
    dialog.id = id;
    dialog.setAttribute("aria-label", label);
    document.body.appendChild(dialog);
    /* Tap on the dark backdrop (outside the panel) closes. */
    dialog.addEventListener("click", function (event) {
      var rect = dialog.getBoundingClientRect();
      var inside = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) { dialog.close(); }
    });
    dialog.addEventListener("close", function () {
      if (lastOpener) { lastOpener.focus(); lastOpener = null; }
    });
    return dialog;
  }

  function openDialog(dialog, opener) {
    lastOpener = opener || null;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeButtonHtml() {
    return '<button class="popup-close" type="button" data-popup-close ' +
      'aria-label="Close pop-up">&times;</button>';
  }

  function wireClose(dialog) {
    dialog.querySelectorAll("[data-popup-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { dialog.close(); });
    });
  }

  function showImagePopup(detail, opener) {
    if (!workDialog) { workDialog = makeDialog("work-popup", "Artwork detail"); }
    workDialog.innerHTML =
      '<div class="popup-inner">' + closeButtonHtml() +
      (detail.meta ? '<p class="label popup-meta">' + escapeHtml(detail.meta) + "</p>" : "") +
      "<h2>" + escapeHtml(detail.title) + "</h2>" +
      '<img class="popup-img" src="' + escapeHtml(detail.src) +
      '" alt="' + escapeHtml(detail.alt) + '">' +
      (detail.note ? '<p class="popup-note">' + escapeHtml(detail.note) + "</p>" : "") +
      '<button class="popup-action popup-action--stay" type="button" data-popup-close>Close</button>' +
      "</div>";
    wireClose(workDialog);
    openDialog(workDialog, opener);
    var close = workDialog.querySelector(".popup-close");
    if (close) { close.focus(); }
  }

  function showWork(item, opener) {
    var img = item.querySelector(".work-frame img");
    if (!img) { return; }
    var title = item.querySelector(".work-caption h3");
    var note = item.querySelector(".work-caption p");
    var metaParts = [];
    item.querySelectorAll(".work-meta > span").forEach(function (span) {
      if (span.textContent.trim()) { metaParts.push(span.textContent.trim()); }
    });
    showImagePopup({
      src: img.getAttribute("src"),
      alt: img.alt,
      title: title ? title.textContent : img.alt,
      meta: metaParts.join(" / "),
      note: note ? note.textContent : ""
    }, opener);
  }

  /* Collision strip pictures: same pop-up, never a dead tap. */
  function enhanceCollision() {
    document.querySelectorAll(".collision-stage figure:not([data-enhanced])")
      .forEach(function (figure) {
        var img = figure.querySelector("img");
        if (!img) { return; }
        figure.setAttribute("data-enhanced", "true");
        var title = figure.getAttribute("data-popup-title") || img.alt;
        var button = document.createElement("button");
        button.type = "button";
        button.className = "collision-open";
        button.setAttribute("aria-haspopup", "dialog");
        button.setAttribute("aria-label", "View " + title + " larger");
        figure.insertBefore(button, img);
        button.appendChild(img);
        var hint = document.createElement("span");
        hint.className = "work-view-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "Tap to view +";
        figure.appendChild(hint);
        button.addEventListener("click", function () {
          showImagePopup({
            src: img.getAttribute("src"),
            alt: img.alt,
            title: title,
            meta: figure.getAttribute("data-popup-meta") || "",
            note: ""
          }, button);
        });
      });
  }

  /* Turn each work picture into a real button that opens the
     detail pop-up. Idempotent; safe to re-run after re-render. */
  function enhanceWorkItems() {
    document.querySelectorAll(".work-item:not([data-enhanced])").forEach(function (item) {
      var frame = item.querySelector(".work-frame");
      var img = frame && frame.querySelector("img");
      if (!frame || !img) { return; }
      item.setAttribute("data-enhanced", "true");
      var title = item.querySelector(".work-caption h3");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "work-open";
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-label",
        "View " + (title ? title.textContent : img.alt) + " larger");
      frame.parentNode.insertBefore(button, frame);
      button.appendChild(frame);
      var hint = document.createElement("span");
      hint.className = "work-view-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "Tap to view +";
      frame.appendChild(hint);
      button.addEventListener("click", function () { showWork(item, button); });
    });
  }

  function showExternalWarning(href, opener) {
    if (!externalDialog) {
      externalDialog = makeDialog("external-popup", "Leaving aka30 Studio");
    }
    externalDialog.innerHTML =
      '<div class="popup-inner">' + closeButtonHtml() +
      '<p class="label popup-meta">External site</p>' +
      "<h2>Leaving aka30 Studio</h2>" +
      '<p class="popup-note">This opens <strong>Transient Labs</strong>, ' +
      "an outside website. If you mint or buy there, you will need a " +
      "crypto wallet, and network fees may apply — even for a free mint. " +
      "Check the price and fees there before you confirm anything in " +
      "your wallet.</p>" +
      '<div class="popup-actions">' +
      '<button class="popup-action popup-action--stay" type="button" ' +
      'data-popup-close>Stay here</button>' +
      '<a class="popup-action popup-action--go" href="' + escapeHtml(href) +
      '" target="_blank" rel="noopener noreferrer">Continue to Transient Labs ' +
      '<span aria-hidden="true">&rarr;</span></a>' +
      "</div></div>";
    wireClose(externalDialog);
    openDialog(externalDialog, opener);
    /* Safe choice gets focus first. */
    var stay = externalDialog.querySelector(".popup-action--stay");
    if (stay) { stay.focus(); }
  }

  /* Intercept mint/collection links wherever they render. */
  function initExternalWarning() {
    document.addEventListener("click", function (event) {
      /* Respect the visitor's own choice: ctrl/cmd/shift/middle
         click means "open it my way" — never hijack it. */
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      var link = event.target.closest && event.target.closest("a[href]");
      if (!link) { return; }
      var href = link.getAttribute("href") || "";
      var url;
      try { url = new URL(href, window.location.href); } catch (e) { return; }
      /* Exact host only (a substring match would warn on lookalike
         hosts), and only where money moves: mint/collection pages.
         The plain @AKA profile link goes straight through. */
      var host = url.hostname.toLowerCase();
      if (host !== "transient.xyz" && host.slice(-14) !== ".transient.xyz") {
        return;
      }
      if (url.pathname.indexOf("/mint/") !== 0 &&
          url.pathname.indexOf("/collections/") !== 0) { return; }
      if (link.closest(".popup")) { return; }
      event.preventDefault();
      showExternalWarning(href, link);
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
      enhanceWorkItems();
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
        renderDisciplines(data);
        renderSelectedWork(data);
        renderExNihilo(data);
        renderPriceOfExistence(data);
        renderShop(data);
        renderFocus(data);
        renderFooter(data);
        markCurrentPage();
        enhanceWorkItems();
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
  initExternalWarning();
  enhanceWorkItems();
  enhanceCollision();
  markCurrentPage();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }
})();
