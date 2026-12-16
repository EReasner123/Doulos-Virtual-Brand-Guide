/* Doulos Partners — Brand Guide */
(function () {
  'use strict';
  var B = window.BRAND;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var color = function (name) { return B.colors.filter(function (c) { return c.name === name; })[0].hex; };
  var logoById = {};
  B.logos.forEach(function (l) { logoById[l.id] = l; });

  /* Colorways, each pairing taken from the brand file */
  var WAYS = [
    { id: 'black-white',  name: 'Soft Black on Pure White', fg: 'Soft Black', bg: 'Pure White' },
    { id: 'sand-navy',    name: 'Sand on Deep Navy',        fg: 'Sand',       bg: 'Deep Navy' },
    { id: 'brown-navy',   name: 'Warm Brown on Deep Navy',  fg: 'Warm Brown', bg: 'Deep Navy' },
    { id: 'olive-olive',  name: 'Muted Olive on Deep Olive', fg: 'Muted Olive', bg: 'Deep Olive' },
    { id: 'sand-black',   name: 'Sand on Soft Black',       fg: 'Sand',       bg: 'Soft Black' },
    { id: 'white-charcoal', name: 'Pure White on Charcoal', fg: 'Pure White', bg: 'Charcoal' }
  ];
  var way = WAYS[0];
  try { var saved = localStorage.getItem('doulos-way'); WAYS.forEach(function (w) { if (w.id === saved) way = w; }); } catch (e) {}

  /* ---------- SVG builders ---------- */
  function inlineSVG(l) {
    return '<svg viewBox="0 0 ' + l.w + ' ' + l.h + '" aria-hidden="true" focusable="false">' +
      l.paths.map(function (p) { return '<path class="' + p[0] + '" d="' + p[1] + '"/>'; }).join('') + '</svg>';
  }
  function fileSVG(l, fg, ko) {
    return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + l.w + ' ' + l.h + '" width="' + l.w + '" height="' + l.h + '">\n' +
      l.paths.map(function (p) { return '<path fill="' + (p[0] === 'ko' ? ko : fg) + '" d="' + p[1] + '"/>'; }).join('\n') + '\n</svg>\n';
  }
  function patternSVG(stroke, bg, opacity, w, h) {
    // Interlocking capsules: a 170 × 330 repeat, capsule 205 × 365
    var P = 170, V = 330, CW = 205, CH = 365, r = CW / 2, rects = '';
    [-P, 0, P].forEach(function (dx) {
      [-V, 0, V].forEach(function (dy) {
        rects += '<rect x="' + (dx + 1) + '" y="' + (dy + 1) + '" width="' + CW + '" height="' + CH + '" rx="' + r + '"/>';
      });
    });
    w = w || P; h = h || V;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      (bg ? '<rect width="100%" height="100%" fill="' + bg + '"/>' : '') +
      '<defs><pattern id="d" width="' + P + '" height="' + V + '" patternUnits="userSpaceOnUse">' +
      '<g fill="none" stroke="' + stroke + '" stroke-opacity="' + opacity + '" stroke-width="1.5">' + rects + '</g></pattern></defs>' +
      '<rect width="100%" height="100%" fill="url(#d)"/></svg>';
  }
  function asBg(svg, scale) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  /* ---------- Place logos ---------- */
  $$('[data-logo]').forEach(function (el) {
    var l = logoById[el.getAttribute('data-logo')];
    if (l) el.innerHTML = inlineSVG(l);
  });

  /* ---------- Type specimens (vector outlines from the brand deck) ---------- */
  var SPEC = window.TYPE_SPECIMENS || {};
  $$('[data-spec]').forEach(function (el) {
    var s = SPEC[el.getAttribute('data-spec')];
    if (s) el.innerHTML = s;
  });

  /* ---------- Cover ---------- */
  var cover = $('[data-pattern="cover"]');
  cover.style.backgroundImage = asBg(patternSVG(color('Slate Blue'), null, 0.32));
  cover.style.backgroundSize = '170px 330px';

  /* ---------- Logo cards ---------- */
  var SIZE = { primary: '52%', secondary: '68%', horizontal: '76%', wordmark: '56%', icon: '26%', 'square-icon': '26%' };
  var logos = $('#logos');
  B.logos.forEach(function (l) {
    var card = document.createElement('div');
    card.className = 'logo-card';
    card.innerHTML =
      '<div class="logo-card__stage"><div style="--w:' + SIZE[l.id] + ';--ar:' + l.w + '/' + l.h + '" role="img" aria-label="' + l.name + ' logo">' + inlineSVG(l) + '</div></div>' +
      '<div class="logo-card__meta"><span class="label">' + l.name + '</span>' +
      '<span class="logo-card__dl"><button class="link" data-dl="svg" data-id="' + l.id + '">SVG</button>' +
      '<button class="link" data-dl="png" data-id="' + l.id + '">PNG</button></span></div>';
    logos.appendChild(card);
  });

  /* ---------- Colorway picker ---------- */
  var ways = $('#ways');
  WAYS.forEach(function (w) {
    var b = document.createElement('button');
    b.className = 'way';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-label', w.name);
    b.title = w.name;
    b.style.background = color(w.bg);
    b.style.setProperty('--b', color(w.fg));
    b.addEventListener('click', function () { setWay(w); });
    ways.appendChild(b);
  });
  function setWay(w) {
    way = w;
    try { localStorage.setItem('doulos-way', w.id); } catch (e) {}
    var root = document.documentElement.style;
    root.setProperty('--way-bg', color(w.bg));
    root.setProperty('--way-fg', color(w.fg));
    $$('.way', ways).forEach(function (b, i) { b.setAttribute('aria-checked', WAYS[i] === w ? 'true' : 'false'); });
    var band = $('[data-pattern="band"]');
    band.style.backgroundImage = asBg(patternSVG(color(w.fg), null, 0.38));
    band.style.backgroundSize = '170px 330px';
    band.style.backgroundPosition = 'center';
  }
  setWay(way);

  /* ---------- Downloads ---------- */
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  /* Inside a claude.ai artifact, files are saved through the platform's
     downloads capability; on a normal website, through a plain link. */
  var dlP = (window.claude && window.claude.use) ? window.claude.use('downloads').catch(function () { return null; }) : null;
  if (dlP) dlP.then(function (d) { if (!d) document.documentElement.classList.add('no-dl'); });
  function save(blob, name) {
    if (dlP) return dlP.then(function (d) {
      if (!d) { toast('Downloads are not available in this view'); return false; }
      return d.save({ filename: name, data: blob }).then(function () { return true; }, function (e) {
        if (!e || e.code !== 'declined') toast('Could not download here');
        return false;
      });
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    return Promise.resolve(true);
  }
  function svgBlob(l) {
    return new Blob([fileSVG(l, color(way.fg), color(way.bg))], { type: 'image/svg+xml' });
  }
  function pngBlob(l) {
    return new Promise(function (resolve, reject) {
      var long = 3000, s = long / Math.max(l.w, l.h);
      var img = new Image();
      var url = URL.createObjectURL(svgBlob(l));
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = Math.round(l.w * s); c.height = Math.round(l.h * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(resolve, 'image/png');
      };
      img.onerror = reject;
      img.src = url;
    });
  }
  function fileName(l, ext) { return 'doulos-' + l.id + '-' + way.id + '.' + ext; }

  logos.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dl]');
    if (!b) return;
    var l = logoById[b.getAttribute('data-id')];
    if (b.getAttribute('data-dl') === 'svg') save(svgBlob(l), fileName(l, 'svg')).then(function (ok) { if (ok) toast('Downloaded ' + l.name + ' SVG'); });
    else pngBlob(l).then(function (blob) { return save(blob, fileName(l, 'png')); }).then(function (ok) { if (ok) toast('Downloaded ' + l.name + ' PNG'); });
  });

  var zipBtn = $('#zip');
  window.addEventListener('load', function () {
    if (!window.JSZip) return;
    zipBtn.hidden = false;
    zipBtn.addEventListener('click', function () {
      var zip = new JSZip(), dir = zip.folder('doulos-logos-' + way.id);
      Promise.all(B.logos.map(function (l) {
        dir.file(fileName(l, 'svg'), fileSVG(l, color(way.fg), color(way.bg)));
        return pngBlob(l).then(function (b) { dir.file(fileName(l, 'png'), b); });
      })).then(function () { return zip.generateAsync({ type: 'blob' }); })
        .then(function (blob) { return save(blob, 'doulos-logos-' + way.id + '.zip'); })
        .then(function (ok) { if (ok) toast('Downloaded all logos'); });
    });
  });

  $('#pattern-dl').addEventListener('click', function () {
    var svg = '<?xml version="1.0" encoding="UTF-8"?>\n' + patternSVG(color(way.fg), color(way.bg), 0.38, 1700, 990);
    save(new Blob([svg], { type: 'image/svg+xml' }), 'doulos-pattern-' + way.id + '.svg').then(function (ok) { if (ok) toast('Downloaded pattern'); });
  });

  /* ---------- Color ---------- */
  function lum(rgb) {
    var a = rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  var sw = $('#swatches');
  B.colors.forEach(function (c) {
    var rgb = c.rgb.join(', '), cmyk = c.cmyk.join(' ');
    var el = document.createElement('div');
    el.className = 'swatch';
    el.innerHTML =
      '<button class="swatch__chip" style="--c:' + c.hex + ';--on:' + (lum(c.rgb) > 0.4 ? '#20201F' : '#FFFFFF') + '" data-copy="' + c.hex + '" data-swatch="' + c.hex + '" aria-label="Copy ' + c.name + ' ' + c.hex + '"></button>' +
      '<span class="swatch__name">' + c.name + '</span>' +
      '<div class="swatch__vals">' +
      '<button class="val" data-copy="' + c.hex + '" data-swatch="' + c.hex + '"><b>HEX</b>' + c.hex + '</button>' +
      '<button class="val" data-copy="rgb(' + rgb + ')" data-swatch="' + c.hex + '"><b>RGB</b>' + c.rgb.join(' ') + '</button>' +
      '<button class="val" data-copy="C' + c.cmyk[0] + ' M' + c.cmyk[1] + ' Y' + c.cmyk[2] + ' K' + c.cmyk[3] + '" data-swatch="' + c.hex + '"><b>CMYK</b>' + cmyk + '</button>' +
      (c.pantone ? '<button class="val" data-copy="' + (/^\d/.test(c.pantone) || /^Black/.test(c.pantone) ? 'Pantone ' : '') + c.pantone + '" data-swatch="' + c.hex + '"><b>PMS</b>' + c.pantone + '</button>' : '') +
      '</div>';
    sw.appendChild(el);
  });

  /* ---------- Pairings ---------- */
  var pg = $('#pairings-grid');
  (B.pairings || []).forEach(function (row) {
    var bg = color(row.bg);
    var el = document.createElement('div');
    el.className = 'pairing';
    el.innerHTML = '<span class="pairing__name">' + row.bg + '</span><div class="pairing__chips">' +
      row.text.map(function (t) {
        var fg = color(t);
        return '<button class="pair" style="background:' + bg + ';color:' + fg + '" title="' + t + ' on ' + row.bg + '" aria-label="' + t + ' text on ' + row.bg + '"' +
          ' data-copy="color: ' + fg + '; background: ' + bg + ';" data-swatch="' + fg + '">Aa</button>';
      }).join('') + '</div>';
    pg.appendChild(el);
  });

  /* ---------- Logo misuse (drawn from the primary logo) ---------- */
  (function () {
    var L = logoById.primary, P = L.paths;
    var icon = P.slice(0, 2), word = P.slice(2, 8), partners = P.slice(8);
    var g = function (paths, attrs) { return '<g ' + (attrs || '') + '>' + paths.map(function (p) { return '<path d="' + p[1] + '"/>'; }).join('') + '</g>'; };
    var cx = L.w / 2, cy = L.h / 2;
    var all = function (attrs) { return g(P, attrs); };
    var RULES = [
      ['Do not change the size or position of the icon and logotype',
        g(icon, 'transform="translate(' + cx + ' 47) scale(1.75) translate(' + -cx + ' -47)"') +
        g(word.concat(partners), 'transform="translate(' + cx + ' 330) scale(.7) translate(' + -cx + ' -300)"')],
      ['Do not use drop shadows or any other effects',
        '<defs><filter id="misuse-shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="6" dy="10" stdDeviation="7" flood-color="#000" flood-opacity=".45"/></filter></defs>' + all('filter="url(#misuse-shadow)"')],
      ['Do not use different colors', all('fill="#E4572E"')],
      ['Do not recreate using any other typeface',
        g(icon) + '<text x="' + cx + '" y="329" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="168">DOULOS</text>' +
        '<text x="' + cx + '" y="423" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="46" letter-spacing="12">PARTNERS</text>'],
      ['Do not use multiple brand colors',
        g(icon, 'fill="' + color('Warm Brown') + '"') + g(word, 'fill="' + color('Deep Navy') + '"') + g(partners, 'fill="' + color('Warm Brown') + '"')],
      ['Do not outline logotype', all('fill="none" stroke="currentColor" stroke-width="2.4"')],
      ['Do not distort the logo', all('transform="translate(' + cx + ' ' + cy + ') scale(1.32 .78) translate(' + -cx + ' ' + -cy + ')"')],
      ['Do not rotate any type of the logo', all('transform="rotate(-14 ' + cx + ' ' + cy + ')"')]
    ];
    $('#misuse-grid').innerHTML = RULES.map(function (r) {
      return '<figure><div class="misuse__stage"><svg viewBox="0 0 ' + L.w + ' ' + L.h + '" fill="currentColor" role="img" aria-label="Incorrect: ' + r[0] + '">' + r[1] + '</svg></div>' +
        '<figcaption><b aria-hidden="true">✕</b><span>' + r[0] + '</span></figcaption></figure>';
    }).join('');
  })();

  $('#copy-css').addEventListener('click', function () {
    var css = ':root {\n' + B.colors.map(function (c) { return '  --doulos-' + slug(c.name) + ': ' + c.hex + ';'; }).join('\n') + '\n}';
    copy(css, 'Copied CSS variables');
  });
  $('#copy-tagline').addEventListener('click', function () {
    copy($('#tagline').textContent.trim(), 'Copied tagline');
  });

  /* ---------- Copy + toast ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (b) copy(b.getAttribute('data-copy'), 'Copied ' + b.getAttribute('data-copy'), b.getAttribute('data-swatch'));
  });
  function copy(text, msg, swatch) {
    var done = function (ok) { toast(ok ? msg : 'Copy blocked here: ' + text.split('\n')[0], swatch); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacy(text)); });
    else done(legacy(text));
  }
  function legacy(text) {
    var t = document.createElement('textarea'), ok = false;
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove();
    return ok;
  }
  var tEl = $('#toast'), tTimer;
  function toast(msg, swatch) {
    tEl.innerHTML = (swatch ? '<i style="background:' + swatch + '"></i>' : '') + '<span></span>';
    tEl.lastChild.textContent = msg;
    tEl.classList.add('is-on');
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { tEl.classList.remove('is-on'); }, 1800);
  }

  /* ---------- Nav ---------- */
  var nav = $('#nav');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      nav.classList.toggle('is-light', !en[0].isIntersecting);
    }, { rootMargin: '-60px 0px 0px 0px' }).observe($('#cover'));
  }
})();
