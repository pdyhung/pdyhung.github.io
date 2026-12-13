/* ch06_cat_giao_dien.js */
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



  var L = 32.4, A = 564700, yb = 818, Hg = 1650, I = 1.930e11, ts = 200, Hc = Hg + ts;
  var Sb = I / yb, St = I / (Hg - yb), aps1 = 98.7, fpu = 1860, fpj = 0.75 * fpu;
  var wg = 13.84, wsl = 0.2 * 2.2 * 24.5 + 5 * 0.2 * 1.1 * 2 * 24.5 / 32.4, wdc2 = 2 * (6 + 0.15 * 24.5) / 5, wdw = 0.075 * 22.5 * 8 / 5, Lb = 33; /* Chương 4: DC1 = dầm + bản + dầm ngang, DC2 = lan can 6 kN/m + lề */
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  var nm = Ec(30) / Ec(45);
  var ybc = 1180.5625949319133, Ic = 384779833581.044; /* mặt cắt liên hợp, Chương 4 */
  var Sbc = Ic / ybc, Stc = Ic / (Hc - ybc), Stgc = Ic / (Hg - ybc);
  function Pforce(N, f) { return N * aps1 * f / 1000; } /* f: ứng suất cáp (MPa) */
  function Mw(w, x) { x = x === undefined ? L / 2 : x; return w * x * (L - x) / 2; }
  function ypcAt(x, ym, ye) { return ym + (ye - ym) * Math.pow(1 - 2 * (x + 0.3) / Lb, 2); }
  function beta1(fc) { return Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)); }
  function flex(Aps, dp, b, hf, bw, fc) {
    var k = 0.28, b1 = beta1(fc), den0 = 0.85 * fc * b1 * b + k * Aps * fpu / dp;
    var c = Aps * fpu / den0, T = false;
    if (b1 * c > hf) { T = true; c = (Aps * fpu - 0.85 * fc * (b - bw) * hf) / (0.85 * fc * b1 * bw + k * Aps * fpu / dp); }
    var a = b1 * c, fps = fpu * (1 - k * c / dp), Mn = Aps * fps * (dp - a / 2);
    if (T) Mn += 0.85 * fc * (b - bw) * hf * (a / 2 - hf / 2);
    var et = 0.003 * (dp - c) / c, phi = et >= 0.005 ? 1 : (et <= 0.002 ? 0.75 : 0.75 + 0.25 * (et - 0.002) / 0.003);
    return { b1: b1, c: c, a: a, T: T, fps: fps, Mn: Mn / 1e6, et: et, phi: phi, phiMn: phi * Mn / 1e6, cdp: c / dp };
  }
  function pct(ok) { return ok ? 'ĐẠT' : 'KHÔNG ĐẠT'; }
  function fillOK(C, ok) { return ok ? C.green : C.red; }

  GeoWidget.register('ch06_cat_giao_dien', function (ui, el) {
    var SURF = { rough: { c: 1.9, mu: 1.0, K1: 0.3, K2: 9.0, t: 'Bản đổ tại chỗ trên mặt dầm sạch, nhám 6 mm' }, smooth: { c: 0.52, mu: 0.6, K1: 0.2, K2: 5.5, t: 'Mặt dầm sạch, không tạo nhám' } };
    var st = { Vu: 1314, dv: 1332, bvi: 800, Av: 157, s: 200, fc: 30, surf: 'rough' };
    var g = ui.group('Mặt tiếp xúc bản – dầm');
    ui.number({ label: 'Lực cắt tính toán Vu (kN)', value: st.Vu, min: 0, max: 4000, step: 10, onChange: function (v) { st.Vu = v; draw(); } }, g);
    ui.number({ label: 'dv (mm)', value: st.dv, min: 600, max: 1800, step: 10, onChange: function (v) { st.dv = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng mặt tiếp xúc bvi (mm)', value: st.bvi, min: 200, max: 1500, step: 10, onChange: function (v) { st.bvi = v; draw(); } }, g);
    ui.select({ label: 'Tình trạng mặt tiếp xúc', value: 'rough', options: [['rough', SURF.rough.t], ['smooth', SURF.smooth.t]], onChange: function (v) { st.surf = v; draw(); } });
    ui.select({ label: 'Thép đai chui vào bản (2 nhánh)', value: '157', options: [['0', 'Không có'], ['101', 'd8 (Av = 101 mm²)'], ['157', 'd10 (Av = 157 mm²)'], ['226', 'd12 (Av = 226 mm²)']], onChange: function (v) { st.Av = +v; draw(); } });
    ui.number({ label: 'Bước đai s (mm)', value: st.s, min: 50, max: 600, step: 10, onChange: function (v) { st.s = v; draw(); } }, g);
    ui.number({ label: "f'c của bản (MPa)", value: st.fc, min: 20, max: 50, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    var out = ui.readout([['vui', 'vui = Vu / (bvi·dv)'], ['req', 'Yêu cầu vni = vui / φ (φ = 0,9)'], ['c', 'c, μ'], ['avf', 'Avf hiện có / tối thiểu (mm²/mm)'], ['vni', 'vni = c + μ·Avf·fy / bvi'], ['cap', 'Giới hạn trên min(K1·f\'c; K2)'], ['phivn', 'φ·vni (đã kẹp)'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var S = SURF[st.surf], vui = st.Vu * 1e3 / (st.bvi * st.dv), avf = st.Av / st.s, vn = S.c + S.mu * avf * 400 / st.bvi, cap = Math.min(S.K1 * st.fc, S.K2), vnc = Math.min(vn, cap);
      var avmin = 0.35 * st.bvi / 400, phi = 0.9, okV = phi * vnc >= vui, okA = st.Av === 0 ? false : avf >= avmin - 1e-9;
      var x0 = 40, w = 440, yi = 150;
      K.el('rect', { x: x0, y: yi - 60, width: w, height: 60, fill: C.concrete2, stroke: C.text });
      K.text(x0 + 10, yi - 34, 'Bản mặt cầu đổ tại chỗ (f\'c ' + f(st.fc, 0) + ' MPa)', { fill: C.text, 'font-size': 18 });
      K.el('rect', { x: x0 + 100, y: yi, width: w - 200, height: 90, fill: C.concrete, stroke: C.text });
      K.text(x0 + w / 2, yi + 54, 'Cánh trên dầm I, bvi = ' + f(st.bvi, 0) + ' mm', { fill: C.text, 'text-anchor': 'middle', 'font-size': 18 });
      K.line(x0, yi, x0 + w, yi, { stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '8 4' });
      K.text(x0 + w + 8, yi + 6, 'mặt tiếp xúc', { fill: C.red, 'font-size': 17 });
      if (st.Av > 0) { var step = Math.max(14, st.s * 0.45); for (var xx = x0 + 120; xx < x0 + w - 110; xx += step) K.line(xx, yi - 45, xx, yi + 60, { stroke: C.green, 'stroke-width': 3 }); }
      K.line(x0 + 20, yi - 90, x0 + w - 20, yi - 90, { stroke: C.orange, 'stroke-width': 4 });
      K.poly([[x0 + w - 20, yi - 90], [x0 + w - 36, yi - 98], [x0 + w - 36, yi - 82]], { fill: C.orange });
      K.text(x0 + w / 2, yi - 100, 'dòng lực cắt dọc mặt tiếp xúc', { fill: C.orange, 'text-anchor': 'middle', 'font-size': 18 });
      K.text(x0, yi + 124, S.t, { fill: C.muted, 'font-size': 17 });
      /* cột so sánh */
      var bx = 580, by = 60, bh = 200, vmax = Math.max(vui / phi, vn, cap, 1) * 1.15, Yv = function (v) { return by + bh - v / vmax * bh; };
      [['vui/φ', vui / phi, C.red], ['vni', vnc, okV ? C.green : C.orange]].forEach(function (b, i) {
        K.el('rect', { x: bx + i * 90, y: Yv(b[1]), width: 60, height: b[1] / vmax * bh, fill: b[2], 'fill-opacity': 0.6, stroke: b[2] });
        K.text(bx + i * 90 + 30, by + bh + 22, b[0], { fill: C.text, 'text-anchor': 'middle', 'font-size': 17 });
        K.text(bx + i * 90 + 30, Yv(b[1]) - 6, f(b[1], 2), { fill: C.text, 'text-anchor': 'middle', 'font-size': 17 });
      });
      K.line(bx - 6, Yv(cap), bx + 170, Yv(cap), { stroke: C.purple, 'stroke-dasharray': '6 4' });
      K.text(bx + 170, Yv(cap) - 6, 'trần ' + f(cap, 1), { fill: C.purple, 'text-anchor': 'end', 'font-size': 16 });
      K.text(bx, by - 14, 'Ứng suất cắt giao diện (MPa)', { fill: C.muted, 'font-size': 17 });
      out('vui', f(vui, 3) + ' MPa'); out('req', f(vui / phi, 3) + ' MPa'); out('c', f(S.c, 2) + ' MPa; ' + f(S.mu, 1));
      out('avf', f(avf, 3) + ' / ' + f(avmin, 3)); out('vni', f(vn, 3) + ' MPa'); out('cap', f(cap, 2) + ' MPa'); out('phivn', f(phi * vnc, 3) + ' MPa');
      out('chk', okV && okA ? 'ĐẠT' : (okV ? 'Đủ cường độ nhưng thiếu cốt thép tối thiểu' : 'KHÔNG ĐẠT'));
      st.q = { vui: vui, vn: vn, cap: cap, avf: avf, avmin: avmin, ok: okV && okA };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
