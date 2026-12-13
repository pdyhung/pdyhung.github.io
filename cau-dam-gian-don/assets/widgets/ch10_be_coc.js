/* ch10_be_coc.js */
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



  function solvePiles(piles, N, Mx, My) {
    var n = piles.length, Sx = 0, Sy = 0, Sxx = 0, Sxy = 0, Syy = 0;
    piles.forEach(function (p) { Sx += p.x; Sy += p.y; Sxx += p.x * p.x; Sxy += p.x * p.y; Syy += p.y * p.y; });
    var m = [[n, Sx, Sy], [Sx, Sxx, Sxy], [Sy, Sxy, Syy]], rhs = [N, My, Mx];
    function det(a) { return a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]); }
    var D0 = det(m), sol = [N / n, 0, 0], ok = Math.abs(D0) > 1e-9;
    if (ok) { sol = [0, 1, 2].map(function (k) { var mk = m.map(function (row, i) { var c = row.slice(); c[k] = rhs[i]; return c; }); return det(mk) / D0; }); }
    var P = piles.map(function (p) { return sol[0] + sol[1] * p.x + sol[2] * p.y; });
    return { P: P, Sxx: Sxx, Syy: Syy, Sx: Sx, Sy: Sy, ok: ok };
  }

  GeoWidget.register('ch10_be_coc', function (ui, el) {
    var st = { B: 11, Lc: 5, D: 1.0, nx: 4, ny: 2, sx: 3, sy: 3, N: 15900, Mx: 2400, My: 4500, QR: 3225, piles: [] };
    function regrid() {
      st.piles = [];
      for (var j = 0; j < st.ny; j++) for (var i = 0; i < st.nx; i++) st.piles.push({ x: Math.round(((i - (st.nx - 1) / 2) * st.sx) * 1000) / 1000, y: Math.round((((st.ny - 1) / 2 - j) * st.sy) * 1000) / 1000 });
    }
    regrid();
    var g = ui.group('Tải tại đáy bệ (tổ hợp tính toán)');
    ui.number({ label: 'Lực dọc N (kN)', value: st.N, min: 0, max: 100000, step: 100, onChange: function (v) { st.N = v; draw(); } }, g);
    ui.number({ label: 'Mô men Mx quanh trục x (kN·m)', value: st.Mx, min: -50000, max: 50000, step: 100, onChange: function (v) { st.Mx = v; draw(); } }, g);
    ui.number({ label: 'Mô men My quanh trục y (kN·m)', value: st.My, min: -50000, max: 50000, step: 100, onChange: function (v) { st.My = v; draw(); } }, g);
    ui.number({ label: 'Sức kháng tính toán 1 cọc QR (kN)', value: st.QR, min: 100, max: 50000, step: 50, onChange: function (v) { st.QR = v; draw(); } }, g);
    var g2 = ui.group('Lưới cọc (kéo từng cọc trên hình để dời vị trí)');
    ui.number({ label: 'Số cọc theo x (ngang cầu)', value: st.nx, min: 1, max: 6, step: 1, onChange: function (v) { st.nx = Math.round(v); regrid(); draw(); } }, g2);
    ui.number({ label: 'Số cọc theo y (dọc cầu)', value: st.ny, min: 1, max: 4, step: 1, onChange: function (v) { st.ny = Math.round(v); regrid(); draw(); } }, g2);
    ui.number({ label: 'Khoảng cách sx (m)', value: st.sx, min: 1, max: 6, step: 0.1, onChange: function (v) { st.sx = v; regrid(); draw(); } }, g2);
    ui.number({ label: 'Khoảng cách sy (m)', value: st.sy, min: 1, max: 6, step: 0.1, onChange: function (v) { st.sy = v; regrid(); draw(); } }, g2);
    ui.button(g2, 'Xếp lại lưới đều', function () { regrid(); draw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số cọc n'], ['S', 'Σx² ; Σy² (m²)'], ['avg', 'N/n'], ['Pmax', 'Pmax (cọc chịu nén lớn nhất)'], ['Pmin', 'Pmin (cọc chịu ít nhất)'], ['chk', 'Kiểm tra Pmax ≤ QR'], ['up', 'Kiểm tra nhổ (Pmin ≥ 0)']]);
    var K = svgKit(ui, 820, 330, draw);
    K.svg.style.touchAction = 'pan-y';
    var drag = -1, geo = {};
    function toModel(e) {
      var rc = K.svg.getBoundingClientRect(), k = 820 / rc.width;
      return { x: ((e.clientX - rc.left) * k - geo.cx) / geo.sc, y: -((e.clientY - rc.top) * k - geo.cy) / geo.sc };
    }
    K.svg.addEventListener('pointerdown', function (e) {
      var t = e.target; if (!t.getAttribute || t.getAttribute('data-i') === null) return;
      drag = +t.getAttribute('data-i'); try { K.svg.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault();
    });
    K.svg.addEventListener('pointermove', function (e) {
      if (drag < 0) return;
      var m = toModel(e), lx = st.B / 2 - st.D / 2, ly = st.Lc / 2 - st.D / 2;
      st.piles[drag].x = Math.max(-lx, Math.min(lx, Math.round(m.x * 20) / 20)); st.piles[drag].y = Math.max(-ly, Math.min(ly, Math.round(m.y * 20) / 20));
      draw();
    });
    function end() { drag = -1; }
    K.svg.addEventListener('pointerup', end); K.svg.addEventListener('pointercancel', end);
    function draw() {
      var C = K.C(); K.clear();
      var sc = Math.min(740 / st.B, 215 / st.Lc), cx = 410, cy = 150; geo = { sc: sc, cx: cx, cy: cy };
      var s = solvePiles(st.piles, st.N, st.Mx, st.My), n = st.piles.length, pm = -1e9, pn = 1e9;
      s.P.forEach(function (p) { pm = Math.max(pm, p); pn = Math.min(pn, p); });
      K.el('rect', { x: cx - st.B * sc / 2, y: cy - st.Lc * sc / 2, width: st.B * sc, height: st.Lc * sc, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.line(cx - 22, cy, cx + 22, cy, { stroke: C.red, 'stroke-width': 2 }); K.line(cx, cy - 22, cx, cy + 22, { stroke: C.red, 'stroke-width': 2 });
      K.text(cx + 26, cy - 6, 'x', { fill: C.red, 'font-size': 20 }); K.text(cx + 6, cy - 26, 'y', { fill: C.red, 'font-size': 20 });
      st.piles.forEach(function (p, i) {
        var P = s.P[i], col = P > st.QR + 1e-9 ? C.red : (P < 0 ? C.purple : C.blue);
        K.el('circle', { cx: cx + p.x * sc, cy: cy - p.y * sc, r: st.D * sc / 2, fill: C.concrete2, stroke: col, 'stroke-width': 3, 'data-i': i, style: 'cursor:grab' });
        K.text(cx + p.x * sc, cy - p.y * sc + 6, f(P, 0), { fill: C.text, 'text-anchor': 'middle', 'font-size': 17, 'pointer-events': 'none' });
      });
      K.text(30, 318, 'Số trong cọc: phản lực đầu cọc Pi (kN). Xanh: đạt; đỏ: vượt QR; tím: bị nhổ.', { fill: C.muted, 'font-size': 17 });
      out('n', n + ' cọc'); out('S', f(s.Sxx, 2) + ' ; ' + f(s.Syy, 2)); out('avg', f(st.N / n, 1) + ' kN');
      out('Pmax', f(pm, 1) + ' kN'); out('Pmin', f(pn, 1) + ' kN');
      out('chk', pm <= st.QR ? 'Đạt (' + f(st.QR / pm, 2) + ' lần)' : 'Không đạt'); out('up', pn >= 0 ? 'Không có cọc chịu nhổ' : 'Có cọc chịu nhổ');
      st.P = s.P; st.Pmax = pm; st.Pmin = pn; st.ok = s.ok; st.Sxx = s.Sxx; st.Syy = s.Syy;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
