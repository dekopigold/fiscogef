/* FISCOGEF Expertise — fonctionnement du site. Le contenu est dans js/data.js */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Icônes ---------- */
  var ICONES = {
    bouclier: '<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    loupe: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/><path d="M9 11l1.5 1.5L13.5 9"/>',
    horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    coche: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    document: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    chapeau: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
    calcul: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2"/>',
    ordi: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    dossier: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'
  };
  function icone(nom) {
    return '<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONES[nom] || ICONES.document) + '</svg></span>';
  }

  /* ---------- Contenu ---------- */
  function remplirTextes() {
    $$('[data-site]').forEach(function (el) { el.textContent = SITE[el.getAttribute('data-site')] || ''; });
    $$('[data-tel]').forEach(function (el) {
      var n = el.getAttribute('data-tel');
      el.href = 'tel:' + SITE['tel' + n + 'Lien'];
      if (!el.textContent.trim() || el.classList.contains('btn') === false) el.textContent = SITE['telephone' + n];
      if (el.classList.contains('btn')) el.textContent = 'Appeler ' + SITE['telephone' + n];
    });
    $$('[data-mail]').forEach(function (el) { el.href = 'mailto:' + SITE.email; el.textContent = SITE.email; });
    $$('[data-academie]').forEach(function (el) { el.href = 'https://' + SITE.academie; el.textContent = SITE.academie; el.target = '_blank'; el.rel = 'noopener'; });
    $$('[data-carte]').forEach(function (el) { el.href = SITE.carte; });
    $$('[data-portfolio]').forEach(function (el) { el.href = SITE.portfolio; el.textContent = SITE.realisation; });
    var an = $('#annee'); if (an) an.textContent = new Date().getFullYear();
    // Horaires : affichés seulement quand le client les a donnés
    var h = (SITE.horaires || '').trim();
    if (h && !/confirmer/i.test(h)) $$('[data-si-horaires]').forEach(function (el) { el.hidden = false; });
  }

  /* ---------- Repères et réseaux (seuls les liens remplis s'affichent) ---------- */
  var RESEAUX = {
    facebook: { nom: 'Facebook', d: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>' },
    instagram: { nom: 'Instagram', d: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/>' },
    tiktok: { nom: 'TikTok', d: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.5 2.3 4 5 4"/>' },
    linkedin: { nom: 'LinkedIn', d: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10.5V16M8 8v.01M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.3-2.5S16 11.5 16 13v3"/>' }
  };
  function reperesEtReseaux() {
    var r = $('#reperes');
    if (r && typeof REPERES !== 'undefined') r.innerHTML = REPERES.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var box = $('#reseaux'), res = SITE.reseaux || {};
    if (!box) return;
    box.innerHTML = Object.keys(RESEAUX).filter(function (k) { return /^https?:\/\/[^/]+\/.+/.test(res[k] || ''); }).map(function (k) {
      return '<a href="' + esc(res[k]) + '" target="_blank" rel="noopener" aria-label="' + RESEAUX[k].nom + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + RESEAUX[k].d + '</svg></a>';
    }).join('');
  }

  function lienWhatsApp(message) {
    return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(message);
  }
  function liensWhatsApp() {
    $$('[data-wa]').forEach(function (el) {
      el.href = lienWhatsApp(el.getAttribute('data-wa'));
      el.target = '_blank'; el.rel = 'noopener';
    });
  }

  function dessinerCartes() {
    $('#avantages').innerHTML = AVANTAGES.map(function (a) {
      return '<article class="carte">' + icone(a.icone) + '<h3>' + esc(a.titre) + '</h3><p>' + esc(a.texte) + '</p></article>';
    }).join('');
    $('#services-liste').innerHTML = SERVICES.map(function (s, i) {
      return '<article class="carte' + (s.confirme ? '' : ' a-confirmer') + '" id="service-' + (i + 1) + '">' +
        (s.confirme ? '' : '<span class="badge">À confirmer</span>') +
        icone(s.icone) + '<h3>' + esc(s.titre) + '</h3><p>' + esc(s.texte) + '</p>' +
        (s.lien ? '<a class="carte-lien" href="' + esc(s.lien) + '" target="_blank" rel="noopener">' + esc(s.lienTexte || 'En savoir plus →') + '</a>' : '') +
        '</article>';
    }).join('');
    /* menu déroulant « Services » (ordinateur) : un lien par service */
    var menuServices = $('#menu-services');
    if (menuServices) menuServices.innerHTML = SERVICES.map(function (s, i) {
      return '<li><a href="#service-' + (i + 1) + '">' + esc(s.titre) + '</a></li>';
    }).join('');
    $('#etapes').innerHTML = ETAPES.map(function (e) {
      return '<li><h3>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p></li>';
    }).join('');
    $('#faq-liste').innerHTML = FAQ.map(function (f) {
      return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.r) + '</p></details>';
    }).join('');
    $('#besoin').innerHTML = BESOINS.map(function (b) { return '<option>' + esc(b) + '</option>'; }).join('');
  }

  /* ---------- Menu téléphone ---------- */
  function menu() {
    var btn = $('#menu-btn'), nav = $('#nav');
    function fermer() { nav.classList.remove('ouvert'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('ouvert');
      btn.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', fermer); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });

    // Lien du menu souligné selon la section affichée
    var liens = $$('a[href^="#"]', nav);
    function marquer(id) {
      liens.forEach(function (a) {
        var oui = a.getAttribute('href') === '#' + id;
        a.classList.toggle('actif', oui);
        a.setAttribute('aria-current', oui ? 'true' : 'false');
      });
    }
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) { if (e.isIntersecting) marquer(e.target.id); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      liens.forEach(function (a) {
        var s = document.querySelector(a.getAttribute('href'));
        if (s) obs.observe(s);
      });
    }
  }

  /* ---------- Formulaire → WhatsApp ---------- */
  function formulaire() {
    $('#form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var nom = f.nom.value.trim(), ent = f.entreprise.value.trim(), msg = f.message.value.trim();
      var texte = 'Bonjour FISCOGEF Expertise,' +
        (nom ? '\nJe suis ' + nom + (ent ? ' (' + ent + ')' : '') + '.' : (ent ? '\nEntreprise : ' + ent + '.' : '')) +
        '\nBesoin : ' + f.besoin.value + '.' +
        (msg ? '\n' + msg : '') + '\nMerci.';
      window.open(lienWhatsApp(texte), '_blank', 'noopener');
    });
  }

  /* ---------- Apparition au défilement ---------- */
  function animations() {
    if (!(document.documentElement.classList.contains('anim') && 'IntersectionObserver' in window)) return;
    var vigie = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        vigie.unobserve(el);
        el.classList.add('is-in');
        setTimeout(function () { el.classList.remove('reveal', 'is-in'); el.style.removeProperty('--d'); }, 1400 + (parseInt(el.style.getPropertyValue('--d'), 10) || 0));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    function reveler(els, pas, serie) {
      els.forEach(function (el, i) {
        el.classList.add('reveal');
        el.style.setProperty('--d', (i % (serie || 4)) * (pas || 90) + 'ms');
        vigie.observe(el);
      });
    }
    reveler($$('.sec-head'), 0);
    reveler($$('#avantages .carte'), 100, 4);
    reveler($$('#services-liste .carte'), 100, 4);
    reveler($$('.etapes li'), 120, 3);
    reveler($$('.photo'), 0);
    reveler($$('.contact-in > *'), 120, 2);
  }

  remplirTextes();
  reperesEtReseaux();
  dessinerCartes();
  liensWhatsApp();
  menu();
  formulaire();
  animations();
})();
