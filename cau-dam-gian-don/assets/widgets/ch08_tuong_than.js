/* ch08_tuong_than.js */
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




  function arrow(K, x1, y1, x2, y2, col, w) {
    K.line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w || 2.5 });
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11;
    K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]], { fill: col, stroke: col });
  }
  function vdim(K, x, y1, y2, s, col) {
    K.line(x, y1, x, y2, { stroke: col }); K.line(x - 5, y1, x + 5, y1, { stroke: col }); K.line(x - 5, y2, x + 5, y2, { stroke: col });
    K.text(x - 8, (y1 + y2) / 2 + 7, s, { fill: col, 'text-anchor': 'end', 'font-size': 20 });
  }

  GeoWidget.register('ch08_tuong_than', function (ui, el) {
    var PRE = { B: { Mu: 742.8, Vu: 225.7, h: 1600, cov: 75, dia: 22, s: 200, fc: 30 }, W: { Mu: 271.4, Vu: 180.9, h: 500, cov: 60, dia: 20, s: 150, fc: 30 } };
    var st = { Mu: 742.8, Vu: 225.7, h: 1600, cov: 75, dia: 22, s: 200, fc: 30, fy: 400 }, inp = {};
    var g = ui.group('Dải 1 m bề rộng (đơn vị mm, kN, MPa)');
    function num(label, key, min, max, step) { inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    ui.select({ label: 'Nạp số liệu mẫu', value: 'B', options: [['B', 'Tường thân, mặt cắt B-B'], ['W', 'Tường cánh (dải ở đáy)'], ['X', 'Tự nhập']], onChange: function (v) { if (!PRE[v]) return; for (var k in PRE[v]) { st[k] = PRE[v][k]; inp[k].value = st[k]; } draw(); } });
    num('Mô men tính toán Mu (kN·m/m)', 'Mu', 0, 3000, 1); num('Lực cắt tính toán Vu (kN/m)', 'Vu', 0, 1500, 1); num('Chiều dày h (mm)', 'h', 300, 2500, 10); num('Lớp bảo vệ đến mép thanh (mm)', 'cov', 30, 120, 5);
    num('Đường kính thanh chịu kéo (mm)', 'dia', 10, 40, 1); num('Khoảng cách thanh s (mm)', 's', 75, 300, 5); num("f'c (MPa)", 'fc', 20, 50, 1); num('fy (MPa)', 'fy', 280, 500, 10);
    var out = ui.readout([['d', 'd = h − bảo vệ − dia/2 (mm)'], ['As', 'As (mm²/m)'], ['a', 'a = As·fy / (0,85 f\'c b) (mm)'], ['cd', 'c / d (và β1)'], ['phi', 'φ'], ['Mr', 'φMn (kN·m/m)'], ['dcr', 'Mu / φMn'], ['min', 'Cốt thép tối thiểu: φMn ≥ min(1,2Mcr ; 1,33Mu)'], ['Vr', 'φVc (kN/m)'], ['dv', 'dv (mm)']]);
    var K = svgKit(ui, 820, 420, draw);
    function draw() {
      var C = K.C(); K.clear();
      var b = 1000, d = st.h - st.cov - st.dia / 2, As = Math.PI * st.dia * st.dia / 4 * b / st.s, a = As * st.fy / (0.85 * st.fc * b);
      var b1 = Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (st.fc - 28) / 7)), c = a / b1, et = 0.003 * (d / c - 1);
      var phi = Math.max(0.75, Math.min(0.9, 0.75 + 0.15 * (et - 0.002) / 0.003)), Mn = As * st.fy * (d - a / 2) / 1e6, Mr = phi * Mn;
      var fr = 0.63 * Math.sqrt(st.fc), Mcr = fr * b * st.h * st.h / 6 / 1e6, Mneed = Math.min(1.2 * Mcr, 1.33 * st.Mu);
      var dv = Math.max(0.9 * d, 0.72 * st.h, d - a / 2), Vc = 0.083 * 2 * Math.sqrt(st.fc) * b * dv / 1000, Vr = 0.9 * Vc;
      var hh = 300, sc = hh / st.h, x0 = 90, yt = 50, w = 120;
      K.el('rect', { x: x0, y: yt, width: w, height: hh, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: x0, y: yt, width: w, height: Math.max(a * sc, 1), fill: C.blue, 'fill-opacity': 0.35, stroke: C.blue });
      K.text(x0 + w / 2, yt - 12, 'mặt chịu nén', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(x0 + w / 2, yt + hh + 26, 'mặt chịu kéo (phía đất)', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      for (var i = 0; i < 4; i++) K.el('circle', { cx: x0 + 20 + i * 27, cy: yt + hh - (st.cov + st.dia / 2) * sc, r: 6, fill: C.red });
      vdim(K, x0 - 14, yt, yt + hh, 'h=' + f(st.h, 0), C.text);
      var xs = x0 + w + 150, wc = 80, ws = Math.min(wc * et / 0.003, 150);
      K.text(xs - 30, yt - 12, 'Biến dạng', { fill: C.text, 'font-size': 20 });
      K.line(xs, yt, xs, yt + hh, { stroke: C.muted });
      K.poly([[xs - wc, yt], [xs, yt + c * sc], [xs + ws, yt + d * sc], [xs, yt + d * sc], [xs, yt]], { fill: C.purple, 'fill-opacity': 0.18, stroke: C.purple });
      K.text(xs - wc, yt - 4, 'εc = 0,003', { fill: C.purple, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(xs + ws + 6, yt + d * sc + 6, 'εs = ' + f(et, 4), { fill: C.purple, 'font-size': 20 });
      K.text(xs + 8, yt + c * sc - 6, 'c = ' + f(c, 0) + ' mm', { fill: C.blue, 'font-size': 20 });
      K.text(xs + 8, yt + 70, 'a = ' + f(a, 0) + ' mm', { fill: C.blue, 'font-size': 20 });
      K.line(x0 + w + 10, yt + a * sc, xs - 20, yt + a * sc, { stroke: C.blue, 'stroke-dasharray': '4 4' });
      var ok = Mr >= st.Mu, okm = Mr >= Mneed, okv = Vr >= st.Vu;
      K.text(420, 405, 'Uốn: ' + (ok ? 'ĐẠT' : 'KHÔNG ĐẠT') + '   Tối thiểu: ' + (okm ? 'ĐẠT' : 'KHÔNG ĐẠT') + '   Cắt: ' + (okv ? 'ĐẠT' : 'KHÔNG ĐẠT'), { fill: ok && okm && okv ? C.green : C.red, 'text-anchor': 'middle', 'font-weight': 'bold' });
      out('d', f(d, 1)); out('As', f(As, 0)); out('a', f(a, 1)); out('cd', f(c / d, 3) + ' (β1 = ' + f(b1, 3) + ')'); out('phi', f(phi, 2)); out('Mr', f(Mr, 1)); out('dcr', f(st.Mu / Mr, 3));
      out('min', f(Mr, 0) + ' ≥ ' + f(Mneed, 0) + (okm ? ' : đạt' : ' : chưa đạt')); out('Vr', f(Vr, 1) + (okv ? ' ≥ ' : ' < ') + f(st.Vu, 1)); out('dv', f(dv, 0));
      st.res = { d: d, As: As, a: a, c: c, phi: phi, Mr: Mr, Mcr: Mcr, Vr: Vr };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
