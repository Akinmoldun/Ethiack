/*
 * ETHIACK MIRROR - EDITABLE FILE
 * ------------------------------------------------------------------
 * Change the settings below to edit the site. You do not need to
 * touch the minified files in /_nuxt/.
 *
 * - Credit text and link:     SITE_EDIT.madeBy
 * - Block all other links:    SITE_EDIT.lockLinks
 * - Customer section photos:  SITE_EDIT.customerPhotos
 * - Any text on the page:     SITE_EDIT.replaceText
 * - Styles:                   site/custom.css
 * - Page markup:              site/index.html
 * ------------------------------------------------------------------
 */
(function () {
  'use strict';

  var SITE_EDIT = {
    // Credit at the end of the page.
    // This is the only link that is allowed to leave the site.
    madeBy: {
      name: 'Akinmoladun',
      url: 'https://github.com/Akinmoldun/'
    },

    // true: every link except the madeBy link becomes a "#" placeholder
    // and clicks on it do nothing. false: no link changes are made.
    lockLinks: true,

    // Photos for the "Measured impact, real customers" section, in the
    // same order as the customer buttons (ANA Aeroportos, Bluepharma,
    // Universidade do Porto). They show as plain images when WebGL is
    // not available, so the section never has an empty photo box.
    customerPhotos: [
      '/images/ah5kp358/production/f41946c25a9bdc4aa7a0f2e48424e850bb888b9b-980x549.jpg',
      '/images/ah5kp358/production/3a52038e4466e1aed58ab45481433996d4a5f913-1078x1079.jpg',
      '/images/ah5kp358/production/8852a9df19708cdd484dc1f432e530706cdb0a40-907x907.png'
    ],

    // Text swaps for the whole page: "old text": "new text".
    replaceText: {
      'Made by Büro': 'Made by Akinmoladun'
    }
  };

  window.SITE_EDIT = SITE_EDIT;

  // ------------------------------------------------------------------
  // Sanity tag list: send the request through this local server
  // (/api/sanity) so the browser does not hit a CORS error.
  // ------------------------------------------------------------------
  var SANITY_ORIGIN = 'https://ah5kp358.apicdn.sanity.io';

  function localSanityUrl(url) {
    var text = typeof url === 'string' ? url : (url && url.href ? url.href : (url ? String(url) : ''));
    if (text.indexOf(SANITY_ORIGIN) === 0) {
      var rest = text.slice(SANITY_ORIGIN.length);
      var mark = rest.indexOf('?');
      var sanityPath = mark === -1 ? rest : rest.slice(0, mark);
      var query = mark === -1 ? '' : rest.slice(mark + 1);
      return '/api/sanity?path=' + encodeURIComponent(sanityPath) + (query ? '&' + query : '');
    }
    return url;
  }

  if (window.XMLHttpRequest && XMLHttpRequest.prototype && XMLHttpRequest.prototype.open) {
    var nativeOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      args[1] = localSanityUrl(url);
      return nativeOpen.apply(this, args);
    };
  }

  if (window.fetch) {
    var nativeFetch = window.fetch;
    window.fetch = function (input, init) {
      if (typeof input === 'string') {
        var next = localSanityUrl(input);
        if (next !== input) return nativeFetch.call(this, next, init);
      }
      return nativeFetch.call(this, input, init);
    };
  }

  // ------------------------------------------------------------------
  // Links
  // ------------------------------------------------------------------
  function isMadeByAnchor(anchor) {
    if (anchor.getAttribute('data-made-by') === '1') return true;
    return /^\s*Made by\b/i.test(anchor.textContent || '');
  }

  // Turn any link into a plain "#" placeholder.
  function hashFor(href) {
    var value = String(href || '').trim();
    if (!value || value.charAt(0) === '#') return value || '#';
    if (value.indexOf('javascript:') === 0) return '#';

    if (value.charAt(0) === '/') {
      var path = value.split('?')[0].split('#')[0];
      var slug = path.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
      return '#' + (slug || 'home');
    }

    var cleaned = value.replace(/^https?:\/\//i, '').replace(/^www\./i, '').toLowerCase();
    if (cleaned.indexOf('linkedin.com') === 0) return '#linkedin';
    if (cleaned.indexOf('x.com') === 0 || cleaned.indexOf('twitter.com') === 0) return '#x';
    if (cleaned.indexOf('youtube.com') === 0 || cleaned.indexOf('youtu.be') === 0) return '#youtube';
    if (cleaned.indexOf('github.com/ethiack') === 0) return '#github';
    if (cleaned.indexOf('portal.ethiack.com/signup') === 0) return '#try-ethiack';
    if (cleaned.indexOf('portal.ethiack.com/login') === 0) return '#login';
    if (cleaned.indexOf('meet.ethiack.com') === 0) return '#book-a-demo';
    if (cleaned.indexOf('trustcenter.ethiack.com') === 0) return '#trust-center';
    if (cleaned.indexOf('livroreclamacoes.pt') === 0) return '#complaint-book';
    if (cleaned.indexOf('github.com') === 0) return '#github';

    var slugAll = cleaned.split(/[?#]/)[0].replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return '#' + (slugAll || 'external');
  }

  function applyMadeBy() {
    var anchors = document.querySelectorAll('a');
    for (var i = 0; i < anchors.length; i++) {
      var anchor = anchors[i];
      if (!isMadeByAnchor(anchor)) continue;
      anchor.setAttribute('data-made-by', '1');
      if (anchor.getAttribute('href') !== SITE_EDIT.madeBy.url) anchor.setAttribute('href', SITE_EDIT.madeBy.url);
      if (anchor.getAttribute('target') !== '_blank') anchor.setAttribute('target', '_blank');
      if (anchor.getAttribute('rel') !== 'noopener noreferrer') anchor.setAttribute('rel', 'noopener noreferrer');
      var label = 'Made by ' + SITE_EDIT.madeBy.name;
      var inner = anchor.querySelector('span');
      var holder = inner || anchor;
      if (holder.textContent !== label) holder.textContent = label;
    }
  }

  function lockLinks() {
    if (!SITE_EDIT.lockLinks) return;
    var anchors = document.querySelectorAll('a[href]');
    for (var i = 0; i < anchors.length; i++) {
      var anchor = anchors[i];
      if (anchor.getAttribute('data-made-by') === '1' || isMadeByAnchor(anchor)) continue;
      var href = anchor.getAttribute('href') || '';
      if (href.charAt(0) !== '#') anchor.setAttribute('href', hashFor(href));
      if (anchor.hasAttribute('target')) anchor.removeAttribute('target');
      if (anchor.hasAttribute('rel')) anchor.removeAttribute('rel');
      if (anchor.hasAttribute('download')) anchor.removeAttribute('download');
    }
  }

  function findAnchor(event) {
    var node = event.target;
    while (node && node !== document) {
      if (node.tagName && node.tagName.toLowerCase() === 'a' && node.hasAttribute('href')) return node;
      node = node.parentNode;
    }
    return null;
  }

  // Capture phase: stop every anchor click except the madeBy link,
  // before the site's own router can send the visitor to another page.
  function guardClick(event) {
    if (!SITE_EDIT.lockLinks) return;
    var anchor = findAnchor(event);
    if (!anchor) return;
    if (isMadeByAnchor(anchor) && anchor.getAttribute('href') === SITE_EDIT.madeBy.url) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
  }

  window.addEventListener('click', guardClick, true);
  window.addEventListener('auxclick', guardClick, true);

  // ------------------------------------------------------------------
  // Text swaps
  // ------------------------------------------------------------------
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1 };

  function swapText(text) {
    if (!text) return text;
    var map = SITE_EDIT.replaceText || {};
    var keys = Object.keys(map);
    var next = text;
    for (var i = 0; i < keys.length; i++) {
      if (next.indexOf(keys[i]) !== -1) next = next.split(keys[i]).join(map[keys[i]]);
    }
    return next;
  }

  function applyTextEdits(root) {
    if (!root) return;
    if (!Object.keys(SITE_EDIT.replaceText || {}).length) return;
    if (root.nodeType === 3) {
      if (root.parentNode && !SKIP_TAGS[root.parentNode.nodeName]) {
        var next = swapText(root.nodeValue);
        if (next !== root.nodeValue) root.nodeValue = next;
      }
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && SKIP_TAGS[root.nodeName]) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.parentNode && SKIP_TAGS[node.parentNode.nodeName]) continue;
      var value = swapText(node.nodeValue);
      if (value !== node.nodeValue) node.nodeValue = value;
    }
  }

  // ------------------------------------------------------------------
  // "Measured impact, real customers": plain photo fallback
  // ------------------------------------------------------------------
  function syncWebglState() {
    var canvas = document.getElementById('webgl-canvas');
    var active = !!(canvas && canvas.classList.contains('is-loaded') && canvas.getAttribute('data-efc-lost') !== '1');
    document.documentElement.classList.toggle('efc-webgl-on', active);
  }

  function setupCustomerPhotos() {
    var photos = SITE_EDIT.customerPhotos || [];
    if (!photos.length) return;
    var boxes = document.querySelectorAll('.image[data-shader="featuredCards"]');
    Array.prototype.forEach.call(boxes, function (box) {
      var img = box.querySelector('img.efc-customer-photo');
      if (!img) {
        img = document.createElement('img');
        img.className = 'efc-customer-photo';
        img.alt = '';
        img.draggable = false;
        img.decoding = 'async';
        box.insertBefore(img, box.firstChild);
      }

      var card = box.closest('[data-component="featured-cards"]') || box.parentNode;
      function syncSlidePhoto() {
        var slides = card ? card.querySelectorAll('.slide') : [];
        var active = -1;
        for (var i = 0; i < slides.length; i++) {
          if (slides[i].classList.contains('active')) { active = i; break; }
        }
        if (active < 0) active = 0;
        var src = photos[active % photos.length];
        if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
      }

      syncSlidePhoto();
      if (card && !card.__efcPhotoWatch) {
        card.__efcPhotoWatch = true;
        var queued = false;
        new MutationObserver(function () {
          if (queued) return;
          queued = true;
          window.requestAnimationFrame(function () { queued = false; syncSlidePhoto(); });
        }).observe(card, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
    });
  }

  var canvasHooked = false;
  function hookWebglCanvas() {
    syncWebglState();
    var canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;
    if (!canvasHooked) {
      canvasHooked = true;
      canvas.addEventListener('webglcontextlost', function () {
        canvas.setAttribute('data-efc-lost', '1');
        syncWebglState();
      });
      canvas.addEventListener('webglcontextrestored', function () {
        canvas.removeAttribute('data-efc-lost');
        syncWebglState();
      });
      new MutationObserver(syncWebglState).observe(canvas, { attributes: true, attributeFilter: ['class'] });
      syncWebglState();
    }
  }

  // ------------------------------------------------------------------
  // Start: apply now, then apply again after Vue updates the page.
  // ------------------------------------------------------------------
  function applyAll(root) {
    applyMadeBy();
    lockLinks();
    applyTextEdits(root);
    setupCustomerPhotos();
    hookWebglCanvas();
  }

  function start() {
    applyAll(document.body);

    var queued = false;
    var pendingRoots = [];
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) pendingRoots.push(added[j]);
      }
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(function () {
        queued = false;
        var roots = pendingRoots;
        pendingRoots = [];
        applyMadeBy();
        lockLinks();
        hookWebglCanvas();
        setupCustomerPhotos();
        for (var k = 0; k < roots.length; k++) applyTextEdits(roots[k]);
      });
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['href', 'target', 'rel']
    });

    // The WebGL canvas can be added or replaced after start.
    new MutationObserver(function () { hookWebglCanvas(); }).observe(document.body, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
