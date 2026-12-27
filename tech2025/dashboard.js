/* Tech2025 — Dashboard de correction (menu latéral + pages par question)
   Routage par hash : #/ (accueil) · #/<partie>/<exercice>/<question>
   Exemple : #/algo/n-reines/q01                                           */
(function () {
  "use strict";

  var DATA = window.TECH2025 || (typeof TECH2025 !== "undefined" ? TECH2025 : null);
  if (!DATA) {
    document.getElementById("content").innerHTML =
      "<p>⚠️ Erreur de chargement des données (<code>data.js</code>). Rechargez la page.</p>";
    return;
  }
  var content = document.getElementById("content");
  var breadcrumb = document.getElementById("breadcrumb");
  var menu = document.getElementById("menu");
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("sidebar-overlay");

  /* ----- Liste plate des questions (ordre du sujet) ----- */
  var FLAT = [];
  DATA.parts.forEach(function (part) {
    part.exercises.forEach(function (exo) {
      exo.questions.forEach(function (q) {
        FLAT.push({ part: part, exo: exo, q: q, href: "#/" + part.id + "/" + exo.id + "/" + q.id });
      });
    });
  });
  var DONE = FLAT.filter(function (f) { return f.q.status === "done"; }).length;
  var FIRST_TODO = FLAT.find(function (f) { return f.q.status !== "done"; }) || FLAT[0];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function findEntry(parts) {
    for (var i = 0; i < FLAT.length; i++) {
      if (FLAT[i].part.id === parts[0] && FLAT[i].exo.id === parts[1] && FLAT[i].q.id === parts[2]) return FLAT[i];
    }
    return null;
  }
  function partStats(part) {
    var total = 0, done = 0;
    part.exercises.forEach(function (e) { e.questions.forEach(function (q) { total++; if (q.status === "done") done++; }); });
    return { total: total, done: done };
  }

  /* ----- Barre latérale : progression + menu ----- */
  function buildProgress() {
    document.getElementById("progress-text").textContent = DONE + " / " + FLAT.length + " questions";
    document.getElementById("progress-fill").style.width = (FLAT.length ? (DONE / FLAT.length) * 100 : 0) + "%";
    var link = document.getElementById("continue-link");
    link.href = FIRST_TODO.href;
    link.textContent = DONE === FLAT.length ? "✅ Toutes les corrections sont terminées" : "▶ Continuer : " + FIRST_TODO.part.num + " · " + FIRST_TODO.q.label;
  }

  function buildMenu(currentHref) {
    menu.innerHTML = "";
    DATA.parts.forEach(function (part) {
      var st = partStats(part);
      var wrap = document.createElement("div");
      wrap.className = "menu-part";
      var head = document.createElement("button");
      head.className = "part-head";
      head.innerHTML =
        '<span class="part-num">' + esc(part.num) + '</span>' +
        '<span class="part-title">' + esc(part.title) + "<small>" + esc(part.theme) + "</small></span>" +
        '<span class="pts">' + part.points + " pts</span>" +
        '<span class="chev">▾</span>';
      head.addEventListener("click", function () { wrap.classList.toggle("closed"); });
      wrap.appendChild(head);

      var body = document.createElement("div");
      body.className = "part-body";
      part.exercises.forEach(function (exo) {
        var t = document.createElement("div");
        t.className = "exo-title";
        t.textContent = exo.title;
        body.appendChild(t);
        exo.questions.forEach(function (q) {
          var href = "#/" + part.id + "/" + exo.id + "/" + q.id;
          var a = document.createElement("a");
          a.className = "q-link" + (href === currentHref ? " active" : "");
          a.href = href;
          a.dataset.search = (part.title + " " + exo.title + " " + q.label + " " + q.title).toLowerCase();
          a.innerHTML =
            '<span class="q-label">' + esc(q.label) + "</span>" +
            '<span class="q-t">' + esc(q.title) + "</span>" +
            '<span class="q-status">' + (q.status === "done" ? "✅" : "○") + "</span>";
          a.addEventListener("click", closeSidebarMobile);
          body.appendChild(a);
        });
      });
      wrap.appendChild(body);
      /* Ouvrir par défaut la partie contenant la question affichée */
      if (currentHref && currentHref.indexOf("#/" + part.id + "/") === 0) wrap.classList.remove("closed");
      else if (!currentHref) wrap.classList.remove("closed");
      else wrap.classList.add("closed");
      menu.appendChild(wrap);
    });
  }

  /* ----- Vue Accueil ----- */
  function renderHome() {
    breadcrumb.innerHTML = "<b>Accueil</b> · Correction du concours 2025";
    var cards = DATA.parts.map(function (part) {
      var st = partStats(part);
      var pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
      var first = null;
      part.exercises[0].questions.some(function (q) { first = q; return true; });
      var href = "#/" + part.id + "/" + part.exercises[0].id + "/" + first.id;
      return (
        '<a class="part-card" href="' + href + '">' +
        '<div class="pc-top"><span class="pc-num">Partie ' + esc(part.num) + '</span><span class="pc-pts">' + part.points + " points</span></div>" +
        "<h3>" + esc(part.title) + "</h3><p>" + esc(part.theme) + "</p>" +
        '<div class="pc-bar"><div style="width:' + pct + '%"></div></div>' +
        '<div class="pc-meta">' + st.done + " / " + st.total + " questions corrigées (" + pct + " %)</div></a>"
      );
    }).join("");

    var doneCards = FLAT.filter(function (f) { return f.q.status === "done"; }).map(function (f) {
      return (
        '<a class="done-card" href="' + f.href + '">' +
        '<span class="done-badge">✅ ' + esc(f.q.label) + "</span>" +
        "<b>" + esc(f.q.title) + "</b>" +
        "<small>" + esc(f.part.num) + ". " + esc(f.part.title) + " · " + esc(f.exo.title) + "</small></a>"
      );
    }).join("");

    content.innerHTML =
      '<div class="hero"><h1>🎓 Concours des Technologues 2025</h1>' +
      "<p>" + esc(DATA.exam.subtitle) + ". Voici la correction <strong>exercice par exercice, question par question</strong> — utilisez le menu de gauche pour naviguer, ou cliquez sur « Continuer » pour reprendre là où nous nous sommes arrêtés.</p>" +
      '<a class="cta" href="' + FIRST_TODO.href + '">▶ Continuer la correction (' + esc(FIRST_TODO.q.label) + " — " + esc(FIRST_TODO.q.title) + ")</a>" +
      (DONE > 0 ? '<a class="cta cta-secondary" href="' + FLAT.find(function (f) { return f.q.status === "done"; }).href + '">✅ Voir les questions déjà corrigées</a>' : "") +
      '<div class="badges"><span>📚 ' + FLAT.length + " questions au total</span><span>✅ " + DONE + " corrigées</span><span>🚧 " + (FLAT.length - DONE) + " à corriger</span></div></div>" +
      (DONE > 0 ? '<h2 class="section-h">✅ Déjà corrigées</h2><div class="done-cards">' + doneCards + "</div>" : "") +
      '<h2 class="section-h">Les 5 parties de l\'épreuve</h2><div class="part-cards">' + cards + "</div>";
    buildMenu(null);
  }

  /* ----- Vue Question ----- */
  function renderQuestion(entry) {
    var part = entry.part, exo = entry.exo, q = entry.q;
    var idx = FLAT.indexOf(entry);
    var prev = FLAT[idx - 1], next = FLAT[idx + 1];
    breadcrumb.innerHTML =
      '<a href="#/">Accueil</a> › ' + esc(part.num) + ". " + esc(part.title) + " › " + esc(exo.title) + " › <b>" + esc(q.label) + "</b>";

    var pill = q.status === "done"
      ? '<span class="status-pill done">✅ Corrigée</span>'
      : '<span class="status-pill todo">🚧 À corriger — prochaine étape</span>';

    var correctionHtml = q.status === "done" && q.correction
      ? '<div class="correction">' + q.correction + "</div>"
      : '<div class="pending"><div class="big">🚧</div><p><strong>Pas encore corrigée.</strong><br>La correction de cette question sera ajoutée lors de notre prochaine session d\'étude (comme pour Q01–Q02, déjà disponibles dans le menu). En attendant, relisez l\'énoncé ci-dessus et la page du sujet ci-dessous, puis demandez-moi : <strong>« ' + esc(part.num) + " · " + esc(q.label) + ' »</strong>.</p></div>';

    var thumbs = (q.images || []).map(function (img) {
      var page = img.replace("fb_photo_", "").replace(".jpg", "").replace(/^0+/, "") || "1";
      return '<button class="thumb" data-img="' + esc(img) + '" data-caption="Sujet — page ' + esc(page) + ' du PDF (' + esc(img) + ')"><img src="' + esc(img) + '" alt="Page ' + esc(page) + ' du sujet" loading="lazy"><span>📄 Page ' + esc(page) + "</span></button>";
    }).join("");

    content.innerHTML =
      '<div class="q-head"><div class="kicker">' + esc(part.num) + ". " + esc(part.title) + " · " + esc(exo.title) + "</div>" +
      "<h1>" + esc(q.label) + " — " + esc(q.title) + "</h1>" + pill + "</div>" +
      '<div class="card"><h2>❓ Question</h2><div class="statement">' + q.statement + "</div></div>" +
      '<div class="card correction-card"><h2>✅ Correction</h2>' + correctionHtml + "</div>" +
      (thumbs ? '<div class="card"><h2>📄 Voir dans le sujet original</h2><div class="thumbs">' + thumbs + "</div></div>" : "") +
      '<div class="q-nav">' +
      (prev
        ? '<a class="nav-btn prev" href="' + prev.href + '"><small>← Précédent</small><b>' + esc(prev.q.label) + " — " + esc(prev.q.title) + "</b></a>"
        : '<span class="nav-btn disabled"></span>') +
      (next
        ? '<a class="nav-btn next" href="' + next.href + '"><small>Question suivante →</small><b>' + esc(next.q.label) + " — " + esc(next.q.title) + "</b></a>"
        : '<span class="nav-btn disabled"></span>') +
      "</div>";

    buildMenu(entry.href);
    bindThumbs();
    window.scrollTo({ top: 0 });
  }

  /* ----- Routage ----- */
  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\//, "").split("/").filter(Boolean);
    if (parts.length === 3) {
      var entry = findEntry(parts);
      if (entry) { renderQuestion(entry); return; }
    }
    renderHome();
  }
  window.addEventListener("hashchange", route);

  /* ----- Menu mobile ----- */
  function openSidebarMobile() { sidebar.classList.add("open"); overlay.hidden = false; }
  function closeSidebarMobile() {
    if (window.innerWidth <= 900) { sidebar.classList.remove("open"); overlay.hidden = true; }
  }
  document.getElementById("menu-btn").addEventListener("click", openSidebarMobile);
  document.getElementById("sidebar-close").addEventListener("click", closeSidebarMobile);
  overlay.addEventListener("click", closeSidebarMobile);

  /* ----- Recherche ----- */
  var searchInput = document.getElementById("search");
  var searchResults = document.getElementById("search-results");
  searchInput.addEventListener("input", function () {
    var term = searchInput.value.trim().toLowerCase();
    if (term.length < 2) { searchResults.hidden = true; return; }
    var hits = FLAT.filter(function (f) {
      return (f.part.title + " " + f.exo.title + " " + f.q.label + " " + f.q.title + " " + f.q.statement.replace(/<[^>]*>/g, " "))
        .toLowerCase().indexOf(term) !== -1;
    }).slice(0, 12);
    searchResults.innerHTML = hits.length
      ? hits.map(function (f) {
          return '<a href="' + f.href + '"><strong>' + esc(f.q.label) + "</strong> — " + esc(f.q.title) +
            ' <span style="color:#94a3b8">(' + esc(f.part.num) + " · " + esc(f.part.title) + ")</span></a>";
        }).join("")
      : '<div class="empty">Aucun résultat pour « ' + esc(term) + ' »</div>';
    searchResults.hidden = false;
  });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var first = searchResults.querySelector("a");
      if (first) location.hash = first.getAttribute("href");
    }
  });
  document.addEventListener("click", function (e) {
    if (!searchResults.contains(e.target) && e.target !== searchInput) searchResults.hidden = true;
  });

  /* ----- Visionneuse d'images du sujet ----- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  function bindThumbs() {
    content.querySelectorAll(".thumb").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lightboxImg.src = btn.dataset.img;
        lightboxCaption.textContent = btn.dataset.caption + " — cliquez n'importe où pour fermer";
        lightbox.hidden = false;
        document.body.classList.add("no-scroll");
      });
    });
  }
  function closeLightbox() { lightbox.hidden = true; document.body.classList.remove("no-scroll"); }
  lightbox.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });

  /* ----- Démarrage ----- */
  buildProgress();
  route();
})();
