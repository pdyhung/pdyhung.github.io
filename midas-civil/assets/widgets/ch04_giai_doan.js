/* ch04_giai_doan.js — Kích hoạt gối giữa ở giai đoạn 2: Deformed (giữ nguyên biến dạng) hay Original (kéo về vị trí ban đầu) */
(function () {
  'use strict';
  GeoWidget.register('ch04_giai_doan', function (ui, el) {
    var st = { L: 30, q1: 40, q2: 20, EI: 6e7, pos: 'def' };
    var N = 8, res = null;
    var g = ui.group('Hai nhịp bằng nhau');
    ui.number({ label: 'Nhịp mỗi bên L (m)', value: st.L, min: 5, max: 100, step: 1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Tải giai đoạn 1: q1 (kN/m)', value: st.q1, min: 0, max: 300, step: 1, onChange: function (v) { st.q1 = v; draw(); } }, g);
    ui.number({ label: 'Tải giai đoạn 2: q2 (kN/m)', value: st.q2, min: 0, max: 300, step: 1, onChange: function (v) { st.q2 = v; draw(); } }, g);
    ui.number({ label: 'Độ cứng EI (kN·m²)', value: st.EI, min: 1e5, max: 1e10, step: 1e6, onChange: function (v) { st.EI = v; draw(); } }, g);
    ui.select({ label: 'Vị trí kích hoạt gối giữa (GĐ 2)', value: st.pos, options: [['def', 'Deformed: giữ nguyên biến dạng'], ['orig', 'Original: về vị trí ban đầu']], onChange: function (v) { st.pos = v; draw(); } });
    var out = ui.readout([['d1', 'Võng giữa GĐ 1 (dầm 2L)'], ['Mf', 'M tại gối giữa, kết quả cuối'], ['M1', 'M tại gối giữa, tính một lần'], ['Mp', 'M dương lớn nhất, kết quả cuối'], ['Rf', 'Phản lực gối giữa, cuối'], ['R1', 'Phản lực gối giữa, một lần']]);
    var K = MK.svg(ui, 600, 410, draw);

    function beam(spans, q, seg) {
      var m = MK.fem.beam(spans, { seg: seg, E: 3e7, A: 0.15, I: st.EI / 3e7, left: 'pin', right: 'roller' });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -q }); }); return m;
    }
    function Mnodes(s, ne, Le) { var a = []; for (var k = 0; k <= ne; k++) a.push(k < ne ? s.at(k, 0).M : s.at(ne - 1, Le).M); return a; }
    function solve() {
      var le = st.L / N, ne = 2 * N;
      var s1 = MK.fem.solve(beam([2 * st.L], st.q1, ne));
      var s2 = MK.fem.solve(beam([st.L, st.L], st.q2, N));
      var sa = MK.fem.solve(beam([st.L, st.L], st.q1 + st.q2, N));
      var M1 = Mnodes(s1, ne, le), M2 = Mnodes(s2, ne, le), Ma = Mnodes(sa, ne, le);
      var fin = st.pos === 'def' ? M1.map(function (v, i) { return v + M2[i]; }) : Ma;
      var mid = s2.R && Object.keys(s2.R).length ? N : N;
      var Rmid2 = s2.R[N][1], Rmida = sa.R[N][1];
      return { fin: fin, one: Ma, Mf: fin[N], M1: Ma[N], sag: Math.max.apply(null, fin), Rf: st.pos === 'def' ? Rmid2 : Rmida, R1: Rmida, d1: -s1.d[N][1] };
    }
    function draw() {
      var C = K.C(); K.clear(); var r = res = solve();
      var x0 = 60, w = 480, y = 70, xm = x0 + w / 2;
      K.line(x0, y, x0 + w, y, { stroke: C.blue, 'stroke-width': 6 });
      K.line(x0, y - 36, x0 + w, y - 36, { stroke: C.red }); for (var k = 0; k <= 14; k++) K.arrow(x0 + w * k / 14, y - 36, x0 + w * k / 14, y - 8, C.red, 1.5);
      K.text(x0 + w / 2, y - 44, 'q1 = ' + MK.f(st.q1, 0) + ' (GĐ 1), q2 = ' + MK.f(st.q2, 0) + ' kN/m (GĐ 2)', { 'text-anchor': 'middle', fill: C.red, 'font-size': 19 });
      [x0, x0 + w].forEach(function (x) { K.poly([[x, y + 3], [x - 14, y + 28], [x + 14, y + 28]], { fill: C.fillBlue, stroke: C.text, 'stroke-width': 2 }); });
      K.poly([[xm, y + 3], [xm - 14, y + 28], [xm + 14, y + 28]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
      K.text(xm, y + 56, 'gối giữa lắp ở GĐ 2', { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 });
      var base = 255, mxa = 1e-9; r.fin.concat(r.one).forEach(function (v) { mxa = Math.max(mxa, Math.abs(v)); });
      var sc = 70 / mxa;
      K.text(x0, 150, 'Biểu đồ M (vẽ về phía thớ căng)', { fill: C.muted, 'font-size': 18 });
      K.line(x0, base, x0 + w, base, { stroke: C.muted });
      function pl(a) { var p = [[x0, base]]; a.forEach(function (v, i) { p.push([x0 + w * i / (2 * N), base + v * sc]); }); p.push([x0 + w, base]); return p; }
      K.poly(pl(r.fin), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      K.poly(pl(r.one), { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
      K.text(xm, base + r.Mf * sc + (r.Mf >= 0 ? 24 : -8), MK.f(r.Mf, 0), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
      K.line(x0, 392, x0 + 30, 392, { stroke: C.blue, 'stroke-width': 3 }); K.text(x0 + 38, 398, 'theo giai đoạn', { fill: C.text, 'font-size': 18 });
      K.line(x0 + 230, 392, x0 + 260, 392, { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '6 4' }); K.text(x0 + 268, 398, 'tính một lần', { fill: C.text, 'font-size': 18 });
      out('d1', MK.f(r.d1 * 1000, 1) + ' mm'); out('Mf', MK.f(r.Mf, 1) + ' kN·m'); out('M1', MK.f(r.M1, 1) + ' kN·m');
      out('Mp', MK.f(r.sag, 1) + ' kN·m'); out('Rf', MK.f(r.Rf, 1) + ' kN'); out('R1', MK.f(r.R1, 1) + ' kN');
    }
    draw();
    el.__debug = function () { return { st: st, r: res }; };
  });
})();
