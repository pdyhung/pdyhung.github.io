/* ch04_neo_dat.js — Neo đất: EA cáp, độ cứng đoạn tự do, giãn dài khi kích, lực ngang trên mỗi mét; vải địa kỹ thuật J = T/ε */
(function () {
  'use strict';
  GeoWidget.register('ch04_neo_dat', function (ui, el) {
    var st = { n: 4, Lf: 12, Lb: 6, al: 15, Ls: 2.5, P0: 600, E: 195000, T: 12, ep: 2 };
    var g = ui.group('Neo dự ứng lực (mỗi tao cáp 140 mm²)'), g2 = ui.group('Vải địa kỹ thuật');
    function num(key, label, min, max, step, grp) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp); }
    num('n', 'Số tao cáp n', 1, 20, 1, g); num('Lf', 'Chiều dài tự do Lf (m)', 3, 40, 0.5, g); num('Lb', 'Chiều dài bầu neo Lb (m)', 2, 20, 0.5, g); num('al', 'Góc nghiêng α dưới phương ngang (độ)', 0, 45, 1, g);
    num('Ls', 'Khoảng cách neo theo phương dọc tường Ls (m)', 0.5, 6, 0.1, g); num('P0', 'Lực kích mỗi neo P0 (kN)', 50, 3000, 10, g); num('E', 'E cáp (MPa)', 150000, 230000, 1000, g);
    num('T', 'Lực kéo T của vải tại ε (kN/m)', 1, 500, 1, g2); num('ep', 'Biến dạng ε (%)', 0.5, 20, 0.5, g2);
    var out = ui.readout([['EA', 'EA của cáp'], ['k', 'Độ cứng đoạn tự do EA/Lf'], ['dl', 'Giãn dài khi kích P0·Lf/EA'], ['pm', 'P0 trên mỗi mét tường'], ['ph', 'Thành phần ngang P0·cosα/Ls'], ['J', 'Vải: EA = J = T/ε']]);
    var K = MK.svg(ui, 600, 330, draw);
    function calc() { var EA = st.E * 1000 * st.n * 140e-6, ca = Math.cos(st.al * Math.PI / 180); return { EA: EA, k: EA / st.Lf, dl: st.P0 * st.Lf / EA * 1000, pm: st.P0 / st.Ls, ph: st.P0 * ca / st.Ls, J: st.T / (st.ep / 100) }; }
    function draw() {
      var C = K.C(), c = calc(), a = st.al * Math.PI / 180, L = st.Lf + st.Lb, sc = Math.min(30, 440 / (L * Math.cos(a)), 215 / (L * Math.sin(a) + 0.01)), xw = 70, y0 = 70;
      K.clear();
      K.poly([[xw, 40], [590, 40], [590, 300], [xw, 300]], { fill: C.soil, stroke: C.border });
      K.line(xw - 6, 30, xw - 6, 310, { stroke: C.text, 'stroke-width': 10 });
      K.line(xw - 30, 40, 590, 40, { stroke: C.muted, 'stroke-dasharray': '6 4' }); K.text(xw + 4, 32, 'mặt đất', { 'font-size': 18, fill: C.muted });
      var x1 = xw + st.Lf * sc * Math.cos(a), y1 = y0 + st.Lf * sc * Math.sin(a), x2 = xw + L * sc * Math.cos(a), y2 = y0 + L * sc * Math.sin(a);
      K.line(xw, y0, x1, y1, { stroke: C.blue, 'stroke-width': 3 }); K.line(x1, y1, x2, y2, { stroke: C.orange, 'stroke-width': 12, 'stroke-linecap': 'round' });
      K.circle(xw, y0, 6, { fill: C.red });
      K.text(xw + 14, y0 - 12, 'P0 = ' + MK.f(st.P0, 0) + ' kN', { 'font-size': 18, fill: C.red });
      K.text((xw + x1) / 2 - 20, (y0 + y1) / 2 - 12, 'Lf = ' + MK.f(st.Lf, 1) + ' m (cáp tự do)', { 'font-size': 18, fill: C.blue, 'text-anchor': 'middle' });
      K.text((x1 + x2) / 2 + 12, (y1 + y2) / 2 + 36, 'Lb = ' + MK.f(st.Lb, 1) + ' m (bầu neo)', { 'font-size': 18, fill: C.orange, 'text-anchor': 'middle' });
      K.text(xw + 70, y0 + 36, 'α = ' + MK.f(st.al, 0) + '°', { 'font-size': 18, fill: C.text });
      K.text(300, 322, 'Neo: node-to-node anchor cho Lf, Geogrid cho Lb', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('EA', MK.f(c.EA, 0) + ' kN'); out('k', MK.f(c.k, 0) + ' kN/m'); out('dl', MK.f(c.dl, 1) + ' mm'); out('pm', MK.f(c.pm, 1) + ' kN/m'); out('ph', MK.f(c.ph, 1) + ' kN/m'); out('J', MK.f(c.J, 0) + ' kN/m');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
