/* ch02_he_so_lan.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }



  /* Động cơ xếp xe: dầm giản đơn, đường ảnh hưởng, vị trí bất lợi (đúng ở các điểm gãy của đường ảnh hưởng) */
  function axT(v) { return [[0, 35], [4.3, 145], [4.3 + v, 145]]; }
  function axD() { return [[0, 110], [1.2, 110]]; }
  function ilM(L, a, x) { return x < 0 || x > L ? 0 : (x <= a ? x * (L - a) / L : a * (L - x) / L); }
  function ilV(L, a, x) { return x < 0 || x > L ? 0 : (x < a ? -x / L : (L - x) / L); }
  function ilR(L, x) { return x < 0 || x > 2 * L ? 0 : (x <= L ? x / L : (2 * L - x) / L); }
  function effOf(ax, s, d, fn) { var t = 0; for (var i = 0; i < ax.length; i++) t += ax[i][1] * fn(s + d * ax[i][0]); return t; }
  function best(ax, brk, fn) {
    var b = { v: -1e18, s: 0, d: 1 };
    [1, -1].forEach(function (d) { ax.forEach(function (a) { brk.forEach(function (k) { var s = k - d * a[0], v = effOf(ax, s, d, fn); if (v > b.v + 1e-9) b = { v: v, s: s, d: d }; }); }); });
    return b;
  }
  function arrow(K, x, y1, y2, col, w) {
    K.line(x, y1, x, y2 - 7, { stroke: col, 'stroke-width': w || 2.5 });
    K.poly([[x - 6, y2 - 11], [x + 6, y2 - 11], [x, y2]], { fill: col });
  }

  GeoWidget.register('ch02_he_so_lan', function (ui, el) {
    var st = { L: 32.4, w: 8, le: 1, im: 33, ped: 3 };
    var g = ui.group('Số liệu');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 6, max: 60, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng phần xe chạy w (m)', value: st.w, min: 3, max: 20, step: 0.5, onChange: function (v) { st.w = v; draw(); } }, g);
    ui.number({ label: 'Lực xung kích IM (%)', value: st.im, min: 0, max: 75, step: 1, onChange: function (v) { st.im = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng lề người đi mỗi bên (m)', value: st.le, min: 0, max: 4, step: 0.25, onChange: function (v) { st.le = v; draw(); } }, g);
    ui.number({ label: 'Tải trọng người đi bộ (kN/m²)', value: st.ped, min: 0, max: 6, step: 0.1, onChange: function (v) { st.ped = v; draw(); } }, g);
    var out = ui.readout([['N', 'Số làn thiết kế = phần nguyên(w/3,5)'], ['m', 'Hệ số làn m khi xếp N làn'], ['xe', 'M giữa nhịp: xe tải | xe hai trục'], ['xim', 'Xe lớn hơn × (1 + IM)'], ['la', 'M làn (không nhân IM)'], ['m1', 'M giữa nhịp LL+IM của một làn'], ['mt', 'N·m·(LL+IM): toàn bộ N làn (chưa phân bố ngang)'], ['pd', 'M người đi bộ: một bên | hai bên']]);
    var K = svgKit(ui, 820, 340, draw);
    var mf = function (k) { return k <= 1 ? 1.2 : (k === 2 ? 1 : (k === 3 ? 0.85 : 0.65)); };
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, N = Math.floor(st.w / 3.5 + 1e-9), fn = function (x) { return ilM(L, L / 2, x); };
      var mT = best(axT(4.3), [0, L / 2, L], fn).v, mD = best(axD(), [0, L / 2, L], fn).v, mLn = 9.3 * L * L / 8;
      var big = Math.max(mT, mD), xim = big * (1 + st.im / 100), m1 = xim + mLn, mm = N ? mf(N) : 0;
      var q = st.ped * st.le, mp = q * L * L / 8;
      /* trái: cột chồng một làn */
      var yb = 280, hs = 200 / Math.max(m1, 1), bx = 90, bw = 120;
      K.line(40, yb, 400, yb, { stroke: C.muted });
      var h1 = big * hs, h2 = (xim - big) * hs, h3 = mLn * hs;
      K.el('rect', { x: bx, y: yb - h1, width: bw, height: h1, fill: C.orange, opacity: 0.6, stroke: C.orange });
      K.el('rect', { x: bx, y: yb - h1 - h2, width: bw, height: Math.max(h2, 0), fill: C.red, opacity: 0.6, stroke: C.red });
      K.el('rect', { x: bx, y: yb - h1 - h2 - h3, width: bw, height: h3, fill: C.blue, opacity: 0.6, stroke: C.blue });
      K.text(bx + bw + 10, yb - h1 / 2 + 6, 'Xe ' + f(big, 0), { fill: C.orange, 'font-size': 19 });
      K.text(bx + bw + 10, yb - h1 - h2 / 2 + 6, '+IM ' + f(xim - big, 0), { fill: C.red, 'font-size': 19 });
      K.text(bx + bw + 10, yb - h1 - h2 - h3 / 2 + 6, 'Làn ' + f(mLn, 0), { fill: C.blue, 'font-size': 19 });
      K.text(bx + bw / 2, yb + 28, 'Một làn: ' + f(m1, 0) + ' kN·m', { fill: C.text, 'text-anchor': 'middle', 'font-size': 19 });
      /* phải: N·m_N theo số làn xếp tải k */
      var kmax = Math.max(N, 1), x0 = 470, bw2 = 60, hs2 = 170 / (kmax * 1.25 + 0.01 > 1 ? Math.max.apply(null, [1, 2, 3, 4, 5].slice(0, kmax).map(function (k) { return k * mf(k); })) : 1);
      K.line(x0 - 20, yb, 790, yb, { stroke: C.muted });
      for (var k = 1; k <= Math.min(kmax, 5); k++) {
        var v = k * mf(k), h = v * hs2, xx = x0 + (k - 1) * (bw2 + 20), on = k === N;
        K.el('rect', { x: xx, y: yb - h, width: bw2, height: h, fill: on ? C.green : C.concrete2, opacity: 0.8, stroke: C.text });
        K.text(xx + bw2 / 2, yb - h - 8, f(v, 2), { fill: C.text, 'text-anchor': 'middle', 'font-size': 19 });
        K.text(xx + bw2 / 2, yb + 24, k + ' làn', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
        K.text(xx + bw2 / 2, yb + 46, 'm=' + f(mf(k), 2), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 16 });
      }
      K.text(x0 - 20, 40, 'k·m (số làn quy đổi)', { fill: C.green, 'font-size': 20 });
      K.text(40, 40, 'Thành phần mô men một làn', { fill: C.text, 'font-size': 20 });
      out('N', N + ' làn'); out('m', N ? f(mm, 2) : '—'); out('xe', f(mT, 1) + ' | ' + f(mD, 1) + ' kN·m'); out('xim', f(xim, 1) + ' kN·m');
      out('la', f(mLn, 1) + ' kN·m'); out('m1', f(m1, 1) + ' kN·m'); out('mt', f(N * mm * m1, 1) + ' kN·m'); out('pd', f(mp, 1) + ' | ' + f(2 * mp, 1) + ' kN·m');
      st.N = N; st.mT = mT; st.m1 = m1; st.mp = mp;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
