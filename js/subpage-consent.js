/* Pâtisserie Dzung — Québec Law 25 Consent Banner for Subpages (/menu, /desserts, /goi-bo) */
(function () {
  if (document.getElementById('consent-banner') || document.getElementById('dz-subpage-consent')) return;

  var CONSENT_KEY = 'dzung_consent_v1';
  var CONSENT_TS_KEY = 'dzung_consent_ts_v1';
  var CONSENT_VER_KEY = 'dzung_consent_ver_v1';
  var CONSENT_VERSION = '2026-12';
  var CONSENT_TTL_MS = 365 * 24 * 60 * 60 * 1000;
  var CLARITY_ID = 'zibylbhr9v';

  var COPY = {
    fr: {
      aria: 'Préférences de confidentialité',
      title: '🔒 Confidentialité & Témoins (Loi 25)',
      desc: 'Nous utilisons Google Analytics 4 et Microsoft Clarity pour améliorer notre menu et votre expérience. Aucun témoin analytique n\'est activé sans votre accord.',
      accept: 'Accepter',
      decline: 'Refuser',
      policy: 'Politique (Loi 25)',
      footerLink: '🔒 Confidentialité (Loi 25)',
      modalTitle: 'Politique de confidentialité & Témoins (Loi 25)',
      closeAria: 'Fermer',
      statusGranted: '✅ Témoins analytiques acceptés',
      statusDenied: '🛡️ Témoins analytiques refusés',
      statusUnset: '⏳ En attente de votre choix',
      intro: 'Conformément à la Loi 25 du Québec sur la protection des renseignements personnels, Pâtisserie Dzung recueille uniquement des statistiques anonymisées avec votre consentement explicite.',
      toolsH: 'Outils utilisés (uniquement si vous acceptez)',
      toolGa: 'Google Analytics 4 (Consent Mode v2) : mesure la fréquentation du menu et des clics de commande.',
      toolCl: 'Microsoft Clarity : amélioration ergonomique avec masquage automatique des données sensibles.',
      toolLs: 'Stockage local essentiel : mémorise votre choix de langue et votre préférence de témoins.',
      officerH: 'Responsable de la protection des renseignements personnels',
      officerP: 'Pâtisserie Dzung · 5918 Avenue Auteuil, Brossard, QC J4Z 1N2 · patisseriedzung@gmail.com · (514) 880-8388.'
    },
    vi: {
      aria: 'Tùy chọn quyền riêng tư',
      title: '🔒 Quyền riêng tư & Cookie (Luật 25 Québec)',
      desc: 'Chúng tôi dùng Google Analytics 4 và Microsoft Clarity để cải thiện thực đơn và trải nghiệm trang web. Cookie phân tích chỉ bật khi bạn đồng ý.',
      accept: 'Đồng ý',
      decline: 'Từ chối',
      policy: 'Chính sách (Luật 25)',
      footerLink: '🔒 Quyền riêng tư (Luật 25)',
      modalTitle: 'Chính sách quyền riêng tư & Cookie (Luật 25 Québec)',
      closeAria: 'Đóng',
      statusGranted: '✅ Đã chấp nhận cookie phân tích',
      statusDenied: '🛡️ Đã từ chối cookie phân tích',
      statusUnset: '⏳ Chưa chọn',
      intro: 'Tuân thủ Luật 25 Québec về bảo vệ dữ liệu cá nhân, Pâtisserie Dzung chỉ thu thập thống kê ẩn danh khi có sự đồng ý rõ ràng của bạn.',
      toolsH: 'Công cụ sử dụng (chỉ chạy khi bạn đồng ý)',
      toolGa: 'Google Analytics 4 (Consent Mode v2): đo lượt xem thực đơn và lượt bấm gọi đặt món.',
      toolCl: 'Microsoft Clarity: tối ưu giao diện với chế độ tự động che dữ liệu nhạy cảm.',
      toolLs: 'Bộ nhớ cục bộ thiết yếu: lưu lựa chọn ngôn ngữ và tùy chọn cookie của bạn.',
      officerH: 'Phụ trách bảo vệ dữ liệu cá nhân',
      officerP: 'Pâtisserie Dzung · 5918 Avenue Auteuil, Brossard, QC J4Z 1N2 · patisseriedzung@gmail.com · (514) 880-8388.'
    },
    en: {
      aria: 'Privacy preferences',
      title: '🔒 Privacy & Cookies (Québec Law 25)',
      desc: 'We use Google Analytics 4 and Microsoft Clarity to improve our menu and site experience. No analytics cookies are enabled without your consent.',
      accept: 'Accept',
      decline: 'Decline',
      policy: 'Privacy Policy',
      footerLink: '🔒 Privacy (Law 25)',
      modalTitle: 'Privacy & Cookie Policy (Québec Law 25)',
      closeAria: 'Close',
      statusGranted: '✅ Analytics cookies accepted',
      statusDenied: '🛡️ Analytics cookies declined',
      statusUnset: '⏳ Pending your choice',
      intro: 'In compliance with Québec Law 25, Pâtisserie Dzung collects anonymized usage analytics only with your explicit opt-in consent.',
      toolsH: 'Tools used (only if you accept)',
      toolGa: 'Google Analytics 4 (Consent Mode v2): measures menu views and order clicks.',
      toolCl: 'Microsoft Clarity: usability improvements with automatic sensitive-data masking.',
      toolLs: 'Essential local storage: remembers your language and cookie preference.',
      officerH: 'Privacy Officer',
      officerP: 'Pâtisserie Dzung · 5918 Avenue Auteuil, Brossard, QC J4Z 1N2 · patisseriedzung@gmail.com · (514) 880-8388.'
    },
    zh: {
      aria: '隐私偏好设置',
      title: '🔒 隐私与 Cookie 偏好 (魁北克第 25 号法案)',
      desc: '我们使用 Google Analytics 4 和 Microsoft Clarity 来优化菜单和浏览体验。未经您同意，不会启用任何分析类 Cookie。',
      accept: '同意',
      decline: '拒绝',
      policy: '隐私政策',
      footerLink: '🔒 隐私政策 (第25号法案)',
      modalTitle: '隐私与 Cookie 政策 (魁北克第 25 号法案)',
      closeAria: '关闭',
      statusGranted: '✅ 已接受分析 Cookie',
      statusDenied: '🛡️ 已拒绝分析 Cookie',
      statusUnset: '⏳ 待选择',
      intro: '根据魁北克第 25 号法案，Pâtisserie Dzung 仅在获得您明确同意后才收集匿名访问统计数据。',
      toolsH: '使用的工具（仅在您同意后启用）',
      toolGa: 'Google Analytics 4 (Consent Mode v2)：统计菜单浏览量与点餐点击。',
      toolCl: 'Microsoft Clarity：体验优化，并自动遮蔽敏感信息。',
      toolLs: '必要本地存储：仅用于记住您的语言和 Cookie 偏好。',
      officerH: '个人信息保护负责人',
      officerP: 'Pâtisserie Dzung · 5918 Avenue Auteuil, Brossard, QC J4Z 1N2 · patisseriedzung@gmail.com · (514) 880-8388.'
    }
  };

  function getLang() {
    var raw = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
    return COPY[raw] ? raw : 'fr';
  }

  function getSavedConsent() {
    try {
      var val = window.localStorage.getItem(CONSENT_KEY);
      if (val !== 'granted' && val !== 'denied') return null;
      var ts = Number(window.localStorage.getItem(CONSENT_TS_KEY) || 0);
      if (ts > 0 && (Date.now() - ts) > CONSENT_TTL_MS) {
        window.localStorage.removeItem(CONSENT_KEY);
        window.localStorage.removeItem(CONSENT_TS_KEY);
        window.localStorage.removeItem(CONSENT_VER_KEY);
        return null;
      }
      return val;
    } catch (_) {
      return null;
    }
  }

  function loadClarity() {
    if (window.__dzungAnalyticsBlocked || window.__dzungClarityLoaded || typeof window.clarity === 'function') return;
    window.__dzungClarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function injectStyles() {
    if (document.getElementById('dz-sub-consent-style')) return;
    var style = document.createElement('style');
    style.id = 'dz-sub-consent-style';
    style.textContent = [
      '.dz-sub-consent{position:fixed;right:18px;bottom:18px;z-index:950;width:min(400px,calc(100vw - 24px));background:#FFFDF9;color:#23312A;border:2px solid #143D2B;border-radius:16px;box-shadow:5px 5px 0 #E8A838,0 14px 30px rgba(14,43,30,.22);padding:14px 16px;display:flex;flex-direction:column;gap:10px;font-family:inherit;}',
      '.dz-sub-consent[hidden]{display:none !important;}',
      '.dz-sub-consent-title{font-size:.88rem;font-weight:800;color:#143D2B;line-height:1.3;}',
      '.dz-sub-consent-desc{font-size:.78rem;line-height:1.48;color:#4A5951;margin:0;}',
      '.dz-sub-consent-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}',
      '.dz-sub-btn{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;padding:7px 14px;font-size:.78rem;font-weight:800;min-height:34px;cursor:pointer;font-family:inherit;border:1.5px solid #143D2B;transition:transform .12s ease,background .12s ease;}',
      '.dz-sub-btn:hover{transform:translateY(-1px);}',
      '.dz-sub-btn-gold{background:#E8A838;color:#143D2B;}',
      '.dz-sub-btn-gold:hover{background:#F0B64C;}',
      '.dz-sub-btn-outline{background:#FFFDF9;color:#143D2B;}',
      '.dz-sub-btn-outline:hover{background:#F4EBDC;}',
      '.dz-sub-link{margin-left:auto;background:transparent;border:none;color:#143D2B;font-size:.76rem;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:4px;font-family:inherit;}',
      '.dz-sub-link:hover{color:#A32A1A;}',
      '.dz-sub-footer-btn{background:transparent;border:none;color:inherit;font:inherit;font-weight:700;cursor:pointer;padding:0;text-decoration:none;}',
      '.dz-sub-footer-btn:hover{color:#FFFFFF;text-decoration:underline;}',
      '.dz-sub-privacy{margin:auto;width:min(540px,calc(100vw - 24px));max-height:85dvh;border:2px solid #143D2B;border-radius:18px;padding:0;background:#FFFDF9;color:#23312A;box-shadow:0 20px 48px rgba(14,43,30,.28);}',
      '.dz-sub-privacy::backdrop{background:rgba(14,43,30,.58);backdrop-filter:blur(2px);}',
      '.dz-sub-privacy-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:#143D2B;color:#FCF8F0;border-bottom:2px solid #E8A838;}',
      '.dz-sub-privacy-head h2{font-size:1rem;font-weight:800;margin:0;line-height:1.3;}',
      '.dz-sub-privacy-close{background:transparent;border:1px solid rgba(252,248,240,.4);color:#FCF8F0;border-radius:999px;width:32px;height:32px;cursor:pointer;font-size:.95rem;flex-shrink:0;}',
      '.dz-sub-privacy-body{padding:16px 18px;font-size:.84rem;line-height:1.55;overflow-y:auto;max-height:58dvh;}',
      '.dz-sub-privacy-body h3{font-size:.88rem;color:#143D2B;margin:12px 0 6px;font-weight:800;}',
      '.dz-sub-privacy-body ul{padding-left:18px;margin:0 0 8px;}',
      '.dz-sub-privacy-body li{margin-bottom:5px;}',
      '.dz-sub-status{display:inline-block;padding:4px 10px;border-radius:999px;background:#F4EBDC;color:#143D2B;font-weight:800;font-size:.76rem;margin-bottom:10px;}',
      '.dz-sub-privacy-foot{display:flex;gap:8px;justify-content:flex-end;padding:12px 18px;border-top:1px solid #DFD5C3;background:#FCF8F0;}',
      '@media (max-width:600px){.dz-sub-consent{left:12px;right:12px;width:auto;bottom:14px;padding:12px 14px;}.dz-sub-consent.has-mob-bar{bottom:68px;}}'
    ].join('');
    document.head.appendChild(style);
  }

  function init() {
    injectStyles();

    var hasMobBar = !!document.querySelector('.mob-bar');
    var banner = document.createElement('aside');
    banner.id = 'dz-subpage-consent';
    banner.className = 'dz-sub-consent' + (hasMobBar ? ' has-mob-bar' : '');
    banner.hidden = true;
    banner.innerHTML =
      '<div class="dz-sub-consent-title" data-dz-c="title"></div>' +
      '<p class="dz-sub-consent-desc" data-dz-c="desc"></p>' +
      '<div class="dz-sub-consent-actions">' +
        '<button type="button" class="dz-sub-btn dz-sub-btn-gold" id="dz-sub-accept" data-dz-c="accept"></button>' +
        '<button type="button" class="dz-sub-btn dz-sub-btn-outline" id="dz-sub-decline" data-dz-c="decline"></button>' +
        '<button type="button" class="dz-sub-link" id="dz-sub-policy" data-dz-c="policy"></button>' +
      '</div>';

    var modal = document.createElement('dialog');
    modal.id = 'dz-subpage-privacy';
    modal.className = 'dz-sub-privacy';
    modal.setAttribute('aria-labelledby', 'dz-sub-privacy-title');
    modal.innerHTML =
      '<div class="dz-sub-privacy-head">' +
        '<h2 id="dz-sub-privacy-title" data-dz-c="modalTitle"></h2>' +
        '<button type="button" class="dz-sub-privacy-close" id="dz-sub-close">✕</button>' +
      '</div>' +
      '<div class="dz-sub-privacy-body">' +
        '<div class="dz-sub-status" id="dz-sub-status"></div>' +
        '<p data-dz-c="intro"></p>' +
        '<h3 data-dz-c="toolsH"></h3>' +
        '<ul>' +
          '<li data-dz-c="toolGa"></li>' +
          '<li data-dz-c="toolCl"></li>' +
          '<li data-dz-c="toolLs"></li>' +
        '</ul>' +
        '<h3 data-dz-c="officerH"></h3>' +
        '<p data-dz-c="officerP"></p>' +
      '</div>' +
      '<div class="dz-sub-privacy-foot">' +
        '<button type="button" class="dz-sub-btn dz-sub-btn-gold" id="dz-sub-modal-accept" data-dz-c="accept"></button>' +
        '<button type="button" class="dz-sub-btn dz-sub-btn-outline" id="dz-sub-modal-decline" data-dz-c="decline"></button>' +
      '</div>';

    document.body.appendChild(banner);
    document.body.appendChild(modal);

    // Add persistent Law 25 preferences button to footer so users can update consent anytime
    var footerLinks = document.querySelector('.footer-links');
    var footerMeta = !footerLinks ? document.querySelector('.footer-meta') : null;
    var footerBtn = null;
    if (footerLinks || footerMeta) {
      footerBtn = document.createElement('button');
      footerBtn.type = 'button';
      footerBtn.className = 'dz-sub-footer-btn';
      footerBtn.id = 'dz-sub-footer-privacy';
      footerBtn.addEventListener('click', openModal);
      if (footerLinks) {
        footerLinks.appendChild(footerBtn);
      } else {
        footerMeta.appendChild(document.createTextNode(' · '));
        footerBtn.style.textDecoration = 'underline';
        footerMeta.appendChild(footerBtn);
      }
    }

    function renderCopy() {
      var c = COPY[getLang()];
      banner.setAttribute('aria-label', c.aria);
      var closeBtn = document.getElementById('dz-sub-close');
      if (closeBtn) closeBtn.setAttribute('aria-label', c.closeAria);
      var nodes = document.querySelectorAll('[data-dz-c]');
      for (var i = 0; i < nodes.length; i++) {
        var k = nodes[i].getAttribute('data-dz-c');
        if (c[k]) nodes[i].textContent = c[k];
      }
      if (footerBtn) footerBtn.textContent = c.footerLink;
      updateStatus();
    }

    function updateStatus() {
      var c = COPY[getLang()];
      var statusEl = document.getElementById('dz-sub-status');
      if (!statusEl) return;
      var s = getSavedConsent();
      statusEl.textContent = s === 'granted' ? c.statusGranted : (s === 'denied' ? c.statusDenied : c.statusUnset);
    }

    function applyChoice(choice) {
      var norm = choice === 'granted' ? 'granted' : 'denied';
      try {
        window.localStorage.setItem(CONSENT_KEY, norm);
        window.localStorage.setItem(CONSENT_TS_KEY, String(Date.now()));
        window.localStorage.setItem(CONSENT_VER_KEY, CONSENT_VERSION);
      } catch (_) {}

      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: norm,
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      }

      if (norm === 'granted') {
        loadClarity();
        if (typeof window.clarity === 'function') {
          try { window.clarity('consent', true); } catch (_) {}
        }
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'consent_updated', {
            consent_state: 'granted',
            page_path: window.location.pathname
          });
        }
      } else if (typeof window.clarity === 'function') {
        try { window.clarity('consent', false); } catch (_) {}
      }

      banner.hidden = true;
      updateStatus();
      if (modal.open) modal.close();
    }

    function openModal() {
      renderCopy();
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', '');
      }
    }

    document.getElementById('dz-sub-accept').addEventListener('click', function () { applyChoice('granted'); });
    document.getElementById('dz-sub-decline').addEventListener('click', function () { applyChoice('denied'); });
    document.getElementById('dz-sub-policy').addEventListener('click', openModal);
    document.getElementById('dz-sub-modal-accept').addEventListener('click', function () { applyChoice('granted'); });
    document.getElementById('dz-sub-modal-decline').addEventListener('click', function () { applyChoice('denied'); });
    document.getElementById('dz-sub-close').addEventListener('click', function () { modal.close(); });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.close();
    });

    renderCopy();

    var saved = getSavedConsent();
    if (saved !== 'granted' && saved !== 'denied') {
      banner.hidden = false;
    }

    // Keep banner & modal synced with 4-language switcher on /menu and /desserts
    if (typeof MutationObserver === 'function') {
      new MutationObserver(renderCopy).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
