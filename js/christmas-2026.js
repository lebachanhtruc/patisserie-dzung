/* ==========================================================================
   PÂTISSERIE DZUNG — CHRISTMAS 2026 "NUIT MAGIQUE DE NOËL" CONTROLLER
   Shared across: / (SPA), /menu, /desserts, /goi-bo
   Features: Auto-expires after 2027-01-01 EST, 4-lang FR/VI/EN/ZH live sync,
             GPU snowfall with user toggle & prefers-reduced-motion support.
   ========================================================================== */
(function () {
  'use strict';

  // Only execute when <head> date-gate enabled html.dz-xmas-2026 (<= 2027-01-01 America/Toronto)
  if (!document.documentElement.classList.contains('dz-xmas-2026')) return;

  var I18N = {
    fr: {
      topText: '✨ NUIT DE NOËL · OUVERT 24, 25, 26, 31 DÉC & 1ER JAN · 10H30 – 20H00',
      topTextMob: '✨ OUVERT 24, 25, 26, 31 DÉC & 1ER JAN · 10H30–20H',
      topCtaHome: 'Affiche & Menu des Fêtes ➔',
      topCtaSub: 'Traiteur des Fêtes ➔',
      heroPill: '✨ NUIT DE NOËL · ÉDITION DES FÊTES 2026 ✨',
      hoursStrong: 'Ouvert les 24, 25, 26, 31 déc & 1er jan',
      hoursTail: ' · 10h30 – 20h00',
      hoursBtn: 'Affiche des Fêtes ↗',
      tickerHoliday: '🎄 OUVERT 24, 25, 26, 31 DÉC & 1ER JAN · 10H30 – 20H00',
      dishBadge: '🎄 Spécial Fêtes',
      snowOn: '❄ Neige : Activée',
      snowOff: '❄ Neige : Désactivée'
    },
    vi: {
      topText: '✨ MÙA LỄ GIÁNG SINH · MỞ CỬA XUYÊN LỄ 24, 25, 26, 31/12 & 01/01 · 10H30 – 20H00',
      topTextMob: '✨ MỞ XUYÊN LỄ 24, 25, 26, 31/12 & 01/01 · 10H30–20H',
      topCtaHome: 'Xem Thiệp & Đặt Tiệc ➔',
      topCtaSub: 'Đặt Tiệc Lễ ➔',
      heroPill: '✨ ĐÊM GIÁNG SINH · PHIÊN BẢN LỄ HỘI 2026 ✨',
      hoursStrong: 'Mở cửa xuyên lễ 24, 25, 26, 31/12 & 01/01',
      hoursTail: ' · 10h30 – 20h00',
      hoursBtn: 'Xem Thiệp Lễ ↗',
      tickerHoliday: '🎄 MỞ XUYÊN LỄ 24, 25, 26, 31/12 & 01/01 · 10H30 – 20H00',
      dishBadge: '🎄 Món Tiệc Lễ',
      snowOn: '❄ Tuyết rơi : Bật',
      snowOff: '❄ Tuyết rơi : Tắt'
    },
    en: {
      topText: '✨ HOLIDAY SEASON · OPEN DEC 24, 25, 26, 31 & JAN 1 · 10:30 AM – 8:00 PM',
      topTextMob: '✨ OPEN DEC 24, 25, 26, 31 & JAN 1 · 10:30–8PM',
      topCtaHome: 'Holiday Poster & Catering ➔',
      topCtaSub: 'Holiday Catering ➔',
      heroPill: '✨ CHRISTMAS NIGHT · HOLIDAY EDITION 2026 ✨',
      hoursStrong: 'Open Dec 24, 25, 26, 31 & Jan 1',
      hoursTail: ' · 10:30 AM – 8:00 PM',
      hoursBtn: 'Holiday Poster ↗',
      tickerHoliday: '🎄 OPEN DEC 24, 25, 26, 31 & JAN 1 · 10:30 AM – 8:00 PM',
      dishBadge: '🎄 Holiday Pick',
      snowOn: '❄ Snowfall: ON',
      snowOff: '❄ Snowfall: OFF'
    },
    zh: {
      topText: '✨ 圣诞新年营业 · 12月24、25、26、31日及1月1日照常营业 · 10:30 – 20:00',
      topTextMob: '✨ 12/24–26、31及1/1照常营业 · 10:30–20:00',
      topCtaHome: '查看节日海报与宴席 ➔',
      topCtaSub: '节日宴席预订 ➔',
      heroPill: '✨ 圣诞夜特别版 · 2026 节日季 ✨',
      hoursStrong: '12月24、25、26、31日及1月1日照常营业',
      hoursTail: ' · 10:30 – 20:00',
      hoursBtn: '查看节日海报 ↗',
      tickerHoliday: '🎄 12月24–26日、31日及1月1日照常营业 · 10:30 – 20:00',
      dishBadge: '🎄 节日推荐',
      snowOn: '❄ 飘雪特效：开',
      snowOff: '❄ 飘雪特效：关'
    },
    goibo: {
      topText: '✨ MỞ CỬA XUYÊN LỄ / OUVERT LES FÊTES : 24, 25, 26, 31/12 & 01/01 · 10H30–20H',
      topTextMob: '✨ MỞ XUYÊN LỄ / OUVERT : 24–26, 31/12 & 01/01',
      topCtaHome: 'Đặt Tiệc · Traiteur ➔',
      topCtaSub: 'Đặt Tiệc · Traiteur ➔',
      snowOn: '❄ Tuyết / Neige : ON',
      snowOff: '❄ Tuyết / Neige : OFF'
    }
  };

  var SANTA_HAT_SVG =
    '<svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs><linearGradient id="dz-sh-r" x1="15%" y1="10%" x2="85%" y2="90%">' +
    '<stop offset="0%" stop-color="#D93B28"/><stop offset="55%" stop-color="#A82416"/><stop offset="100%" stop-color="#74150C"/>' +
    '</linearGradient></defs>' +
    '<path d="M8 38 C14 14, 34 4, 52 16 C42 18, 43 32, 48 39 Z" fill="url(#dz-sh-r)" stroke="#6B140B" stroke-width="1.2"/>' +
    '<path d="M51 15 C57 18, 59 24, 56 29 C51 28, 48 22, 51 15 Z" fill="#9E2215"/>' +
    '<circle cx="56" cy="29" r="6.2" fill="#FFFDF8" stroke="#E0D6C5" stroke-width="1"/>' +
    '<path d="M4 37 C12 31, 40 31, 51 37 C54 40, 52 46, 47 46 C36 44, 17 44, 8 46 C3 46, 1 40, 4 37 Z" fill="#FFFDF8" stroke="#DED3C0" stroke-width="1.2"/>' +
    '</svg>';

  var SNOWCAP_SVG =
    '<svg viewBox="0 0 320 26" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M 4 18 C 6 5, 28 1, 56 4 C 78 6, 94 1, 134 3 C 166 5, 188 1, 224 4 C 254 6, 286 2, 314 10 C 319 13, 317 20, 308 19 C 294 18, 286 25, 272 22 C 256 19, 246 15, 228 18 C 210 21, 198 25, 180 20 C 162 15, 146 17, 128 22 C 110 26, 98 18, 78 17 C 58 16, 46 24, 28 21 C 14 19, 4 22, 4 18 Z" fill="#FFFFFF" stroke="#D7E8F3" stroke-width="1.2"/>' +
    '</svg>';

  function makeFlakeSvg(color, size) {
    return (
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">' +
      '<line x1="12" y1="2" x2="12" y2="22"/><line x1="3.3" y1="7" x2="20.7" y2="17"/><line x1="20.7" y1="7" x2="3.3" y2="17"/>' +
      '<polyline points="9,4.5 12,7 15,4.5"/><polyline points="9,19.5 12,17 15,19.5"/>' +
      '<polyline points="5,10.5 7.5,9.5 6.8,6.5"/><polyline points="19,13.5 16.5,14.5 17.2,17.5"/>' +
      '<polyline points="17.2,6.5 16.5,9.5 19,10.5"/><polyline points="6.8,17.5 7.5,14.5 5,13.5"/></svg>'
    );
  }

  function makeFooterFairySvg() {
    var W = 1440;
    var segW = W / 6;
    var wire = 'M 0 3';
    for (var i = 0; i < 6; i++) {
      wire += ' Q ' + (i * segW + segW / 2) + ' 20 ' + ((i + 1) * segW) + ' 3';
    }
    var bulbs = '';
    var count = 24;
    for (var j = 0; j < count; j++) {
      var t = (j + 0.5) / count;
      var x = t * W;
      var sp = (t * 6) % 1;
      var y = 3 + 4 * sp * (1 - sp) * 17;
      var isRed = j % 5 === 2;
      var glow = isRed ? '#E54B37' : '#F3C05A';
      var core = isRed ? '#C93524' : '#FFF4CC';
      bulbs +=
        '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (y + 3).toFixed(1) + '" stroke="#D7A84A" stroke-width="1"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 5.5).toFixed(1) + '" r="10.5" fill="' + glow + '" opacity="0.34"/>' +
        '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 5.5).toFixed(1) + '" rx="2.6" ry="3.5" fill="' + core + '" stroke="' + (isRed ? '#8A1C10' : '#B98220') + '" stroke-width="0.7"/>';
    }
    return '<svg viewBox="0 0 1440 34" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + wire + '" fill="none" stroke="#E8B858" stroke-width="1.3" stroke-opacity="0.72"/>' +
      bulbs + '</svg>';
  }

  function addSnowLayer(container, count) {
    if (!container || container.querySelector('.dz-xmas-snow-layer')) return;
    var layer = document.createElement('div');
    layer.className = 'dz-xmas-snow-layer';
    layer.setAttribute('aria-hidden', 'true');

    // Deterministic, balanced spacing across edges & sky (avoids heavy clustering over headline text)
    var presets = [
      { x: 4, s: 18, c: '#FFFFFF', kind: 'svg', dur: 14, del: -2, drift: 22, op: 0.72, sy: 22 },
      { x: 12, s: 6, c: '#FFFFFF', kind: 'dot', dur: 11, del: -6, drift: -18, op: 0.62, sy: 48 },
      { x: 22, s: 13, c: '#F7DFA8', kind: 'svg', dur: 16, del: -9, drift: 26, op: 0.56, sy: 14 },
      { x: 35, s: 5, c: '#FFF2C6', kind: 'dot', dur: 12, del: -4, drift: -14, op: 0.58, sy: 34 },
      { x: 47, s: 16, c: '#FFFFFF', kind: 'svg', dur: 15, del: -1, drift: 20, op: 0.68, sy: 26 },
      { x: 53, s: 7, c: '#FFFFFF', kind: 'dot', dur: 10, del: -7, drift: -22, op: 0.64, sy: 62 },
      { x: 64, s: 15, c: '#FFFFFF', kind: 'svg', dur: 17, del: -5, drift: 24, op: 0.62, sy: 18 },
      { x: 75, s: 6, c: '#F7DFA8', kind: 'dot', dur: 13, del: -10, drift: -16, op: 0.66, sy: 44 },
      { x: 86, s: 14, c: '#F7DFA8', kind: 'svg', dur: 15, del: -3, drift: 18, op: 0.64, sy: 16 },
      { x: 94, s: 19, c: '#FFFFFF', kind: 'svg', dur: 14, del: -8, drift: -24, op: 0.74, sy: 40 },
      { x: 97, s: 6, c: '#FFFFFF', kind: 'dot', dur: 11, del: -2, drift: -12, op: 0.62, sy: 72 },
      { x: 7, s: 14, c: '#FFFFFF', kind: 'svg', dur: 16, del: -11, drift: 20, op: 0.60, sy: 76 }
    ];

    var n = Math.min(count || 10, presets.length);
    for (var i = 0; i < n; i++) {
      var p = presets[i];
      var el = document.createElement('span');
      el.className = 'dz-xmas-flake';
      el.style.left = p.x + '%';
      el.style.setProperty('--dz-dur', p.dur + 's');
      el.style.setProperty('--dz-delay', p.del + 's');
      el.style.setProperty('--dz-drift', p.drift + 'px');
      el.style.setProperty('--dz-op', String(p.op));
      el.style.setProperty('--dz-static-y', p.sy + '%');
      if (p.kind === 'svg') {
        el.innerHTML = makeFlakeSvg(p.c, p.s);
      } else {
        el.style.width = p.s + 'px';
        el.style.height = p.s + 'px';
        el.style.borderRadius = '999px';
        el.style.background = p.c;
      }
      layer.appendChild(el);
    }
    container.appendChild(layer);
  }

  var isHomeSpa = Boolean(document.getElementById('view-home'));
  var isGoiBo = Boolean(document.getElementById('guide-video'));
  var isStaticMenuOrDesserts = Boolean(!isHomeSpa && document.querySelector('header.topbar'));

  function getLangKey() {
    if (isGoiBo) return 'goibo';
    var l = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
    return I18N[l] ? l : 'fr';
  }

  function openHolidayAction(e) {
    if (isHomeSpa && typeof window.openHolidayPosterModal === 'function') {
      e.preventDefault();
      window.openHolidayPosterModal();
      return;
    }
    if (isHomeSpa && typeof window.navigateToView === 'function') {
      e.preventDefault();
      window.navigateToView('catering');
    }
  }

  var refs = {};

  function buildTopBar() {
    if (document.getElementById('dz-xmas-topbar')) return;
    var bar = document.createElement('div');
    bar.id = 'dz-xmas-topbar';
    bar.className = 'dz-xmas-topbar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Horaires des Fêtes');

    var span = document.createElement('span');
    span.className = 'dz-xmas-topbar-text';

    var cta = document.createElement('a');
    cta.className = 'dz-xmas-topbar-cta';
    cta.href = isHomeSpa ? '#catering' : '/#catering';
    cta.addEventListener('click', openHolidayAction);

    bar.appendChild(span);
    bar.appendChild(cta);
    document.body.insertBefore(bar, document.body.firstChild);
    refs.topText = span;
    refs.topCta = cta;
  }

  function decorateLogoSantaHat() {
    var logoContainer =
      document.querySelector('.site-header .brand-logo-tile') ||
      document.querySelector('.topbar .brand-tile') ||
      document.querySelector('.top-bar .brand-link');
    if (logoContainer && !logoContainer.querySelector('.dz-xmas-santa-hat')) {
      var hat = document.createElement('span');
      hat.className = 'dz-xmas-santa-hat';
      hat.innerHTML = SANTA_HAT_SVG;
      logoContainer.appendChild(hat);
    }
  }

  function decorateHomepage() {
    var hero = document.getElementById('hero');
    var heroCopy = document.querySelector('#hero .lk-hero-copy');
    var heroMedia = document.querySelector('#hero .lk-hero-media');
    var seal = document.querySelector('#hero .dz-artisan-seal');

    if (heroCopy && !heroCopy.querySelector('.dz-xmas-hero-pill')) {
      var pill = document.createElement('div');
      pill.className = 'dz-xmas-hero-pill';
      heroCopy.insertBefore(pill, heroCopy.firstChild);
      refs.heroPill = pill;

      var hours = document.createElement('div');
      hours.className = 'dz-xmas-hours-card';
      var strong = document.createElement('strong');
      var tail = document.createElement('span');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dz-xmas-hours-btn';
      btn.addEventListener('click', openHolidayAction);

      var textWrap = document.createElement('span');
      textWrap.appendChild(document.createTextNode('🎄 '));
      textWrap.appendChild(strong);
      textWrap.appendChild(tail);

      hours.appendChild(textWrap);
      hours.appendChild(btn);
      heroCopy.appendChild(hours);

      refs.hoursStrong = strong;
      refs.hoursTail = tail;
      refs.hoursBtn = btn;
    }

    if (heroMedia && !heroMedia.querySelector('.dz-xmas-frame-snowcap')) {
      var cap = document.createElement('div');
      cap.className = 'dz-xmas-frame-snowcap';
      cap.innerHTML = SNOWCAP_SVG;
      heroMedia.appendChild(cap);
    }

    if (seal && !seal.querySelector('.dz-xmas-seal-wreath')) {
      var wreath = document.createElement('img');
      wreath.className = 'dz-xmas-seal-wreath';
      wreath.src = '/assets/images/christmas-2026/wreath-royal.webp?v=20261212a';
      wreath.alt = '';
      wreath.width = 240;
      wreath.height = 242;
      wreath.decoding = 'async';
      seal.appendChild(wreath);
    }

    if (hero) addSnowLayer(hero, window.innerWidth <= 768 ? 6 : 12);

    // Subtle snow on SPA sub-view headers
    document.querySelectorAll('.lk-page-head').forEach(function (ph) {
      addSnowLayer(ph, 6);
    });

    // Inject festive holiday schedule pill into the gold ticker marquee
    var track = document.querySelector('.dz-gold-ticker-track');
    if (track && !track.querySelector('.dz-xmas-ticker-pill')) {
      track.querySelectorAll('.dz-ticker-dot').forEach(function (d) {
        d.textContent = '❄';
      });
      var pillA = document.createElement('span');
      pillA.className = 'dz-ticker-item dz-xmas-ticker-pill';
      var dotA = document.createElement('span');
      dotA.className = 'dz-ticker-dot';
      dotA.textContent = '❄';
      track.insertBefore(dotA, track.firstChild);
      track.insertBefore(pillA, track.firstChild);
      refs.tickerPill = pillA;
    }
  }

  function decorateStaticPages() {
    var staticHero = document.querySelector('section.hero');
    if (staticHero) {
      addSnowLayer(staticHero, window.innerWidth <= 768 ? 5 : 10);
    }

    var goiBoHead = document.querySelector('section.hero-head');
    if (goiBoHead) {
      addSnowLayer(goiBoHead, 6);
    }

    // Highlight key Holiday Feast / Dessert dishes on /menu and /desserts
    if (isStaticMenuOrDesserts) {
      var festiveIds = [
        'feast-ga-nuong-muoi-ot',
        'feast-lau-thai-tom-yum',
        'feast-goi-bo-khoai-mon',
        'pst-03',
        'ds-n20'
      ];
      refs.dishBadges = [];
      festiveIds.forEach(function (id) {
        var card = document.querySelector('[data-id="' + id + '"]');
        if (!card) return;
        var titleEl = card.querySelector('.dish-name');
        if (titleEl && !titleEl.querySelector('.dz-xmas-dish-tag')) {
          var badge = document.createElement('span');
          badge.className = 'dz-xmas-dish-tag';
          titleEl.appendChild(badge);
          refs.dishBadges.push(badge);
        }
      });
    }
  }

  function decorateFooter() {
    var footer = document.querySelector('.footer-section') || document.querySelector('footer.footer');
    if (footer) {
      if (!footer.querySelector('.dz-xmas-footer-lights')) {
        var lights = document.createElement('div');
        lights.className = 'dz-xmas-footer-lights';
        lights.innerHTML = makeFooterFairySvg();
        footer.appendChild(lights);
      }
      addSnowLayer(footer, window.innerWidth <= 768 ? 4 : 8);

      // Subtle snow toggle button in footer bottom
      var legalRow = footer.querySelector('.footer-legal-row') || footer.querySelector('.footer-bottom') || footer.querySelector('.container');
      if (legalRow && !document.getElementById('dz-xmas-snow-toggle')) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'dz-xmas-snow-toggle';
        btn.className = 'dz-xmas-snow-toggle';
        btn.addEventListener('click', function () {
          var paused = document.documentElement.classList.toggle('dz-xmas-snow-paused');
          try { window.localStorage.setItem('dzung_xmas_snow', paused ? 'off' : 'on'); } catch (_) {}
          syncLanguage();
        });
        legalRow.appendChild(btn);
        refs.snowToggle = btn;
      }
    }
  }

  function syncLanguage() {
    var key = getLangKey();
    var t = I18N[key] || I18N.fr;
    var isMob = window.innerWidth <= 640;

    if (refs.topText) refs.topText.textContent = isMob ? t.topTextMob : t.topText;
    if (refs.topCta) refs.topCta.textContent = isHomeSpa ? t.topCtaHome : t.topCtaSub;
    if (refs.heroPill && t.heroPill) refs.heroPill.textContent = t.heroPill;
    if (refs.hoursStrong && t.hoursStrong) refs.hoursStrong.textContent = t.hoursStrong;
    if (refs.hoursTail && t.hoursTail) refs.hoursTail.textContent = t.hoursTail;
    if (refs.hoursBtn && t.hoursBtn) refs.hoursBtn.textContent = t.hoursBtn;
    if (refs.tickerPill && t.tickerHoliday) refs.tickerPill.textContent = t.tickerHoliday;
    if (refs.dishBadges && t.dishBadge) {
      refs.dishBadges.forEach(function (b) { b.textContent = t.dishBadge; });
    }
    if (refs.snowToggle) {
      var paused = document.documentElement.classList.contains('dz-xmas-snow-paused');
      refs.snowToggle.textContent = paused ? t.snowOff : t.snowOn;
      refs.snowToggle.setAttribute('aria-pressed', paused ? 'false' : 'true');
    }
  }

  function init() {
    try {
      if (window.localStorage.getItem('dzung_xmas_snow') === 'off') {
        document.documentElement.classList.add('dz-xmas-snow-paused');
      }
    } catch (_) {}

    buildTopBar();
    decorateLogoSantaHat();
    if (isHomeSpa) decorateHomepage();
    else decorateStaticPages();
    decorateFooter();
    syncLanguage();

    // Live-sync whenever page language switches (FR / VI / EN / ZH)
    if (typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(function () {
        syncLanguage();
        // Re-ensure dish badges persist after /menu or /desserts translates .dish-name textContent
        if (isStaticMenuOrDesserts) {
          var key = getLangKey();
          var t = I18N[key] || I18N.fr;
          var festiveIds = [
            'feast-ga-nuong-muoi-ot',
            'feast-lau-thai-tom-yum',
            'feast-goi-bo-khoai-mon',
            'pst-03',
            'ds-n20'
          ];
          refs.dishBadges = [];
          festiveIds.forEach(function (id) {
            var card = document.querySelector('[data-id="' + id + '"]');
            if (!card) return;
            var titleEl = card.querySelector('.dish-name');
            if (titleEl) {
              var existing = titleEl.querySelector('.dz-xmas-dish-tag');
              if (!existing) {
                existing = document.createElement('span');
                existing.className = 'dz-xmas-dish-tag';
                titleEl.appendChild(existing);
              }
              existing.textContent = t.dishBadge;
              refs.dishBadges.push(existing);
            }
          });
        }
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    window.addEventListener('resize', syncLanguage, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
