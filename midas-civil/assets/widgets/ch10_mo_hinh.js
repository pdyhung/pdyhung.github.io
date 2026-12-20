/* ch10_mo_hinh.js — Bài 2: dầm liên hợp giản đơn quy đổi thành mặt cắt chữ nhật tương đương, sinh MCT, kết quả mong đợi */
(function () {
  'use strict';
  GeoWidget.register('ch10_mo_hinh', function (ui, el) {
    var st = { L: 32.4, n: 12, DC: 17.88, DW: 5.83, q: 6.1, ts: 0.2, Es: 200000, Ec: 29440 };
    var g = ui.group('Nhịp và tải (kN, m)'), g2 = ui.group('Mặt cắt liên hợp');
    [['L', 'Nhịp tính toán L (m)', 5, 100, 0.1], ['n', 'Số phần tử n (chẵn)', 2, 60, 2], ['DC', 'Tĩnh tải DC (kN/m)', 0, 200, 0.01], ['DW', 'Tĩnh tải DW (kN/m)', 0, 100, 0.01], ['q', 'Tải làn nhân g (kN/m)', 0, 100, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(2, Math.round(v / 2) * 2) : v; draw(); } }, g);
    });
    [['ts', 'Dày bản ts (m)', 0.1, 0.4, 0.01], ['Es', 'Es thép (MPa)', 190000, 210000, 1000], ['Ec', 'Ec bê tông (MPa)', 15000, 45000, 100]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var row = ui.row();
    ui.button(row, '⬇ Tải tệp .mct', function () {
      var blob = new Blob([st.text.replace(/\n/g, '\r\n')], { type: 'text/plain' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'ch10_gian_don_L' + st.L + '.mct'; document.body.appendChild(a); a.click(); a.remove();
    }, 'btn');
    var out = ui.readout([['nn', 'Số nút / phần tử'], ['sec', 'Tương đương: A, I'], ['rect', 'Chữ nhật b × h (m)'], ['R', 'Phản lực DC (mỗi gối)'], ['M1', 'M giữa nhịp: DC'], ['M2', 'M giữa nhịp: DW'], ['M3', 'M giữa nhịp: làn'], ['f', 'Độ võng giữa nhịp: DC']]);
    var K = MK.svg(ui, 600, 190, draw);
    var pre = document.createElement('textarea'); pre.readOnly = true; pre.rows = 10; pre.style.cssText = 'width:100%;box-sizing:border-box;font:12px ui-monospace,monospace;margin-top:6px;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:6px';
    ui.stage.appendChild(pre);
    function solveQ(q, E, A, I) {
      var m = MK.fem.beam([st.L], { seg: st.n, E: E, A: A, I: I });
      m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -q }); });
      return MK.fem.solve(m);
    }
    function draw() {
      var C = K.C(); K.clear();
      var n = st.Es / st.Ec, p = Object.assign({}, CH10.P0, { ts: st.ts }); p.bc = CH10.beff(st.L, 2.8, p.ts, p.b1, p.tw);
      var s = CH10.sec(p, n), heq = Math.sqrt(12 * s.I / s.A), beq = s.A / heq, E = st.Es * 1000, h = st.L / st.n, k = st.n / 2;
      var s1 = solveQ(st.DC, E, s.A, s.I), s2 = solveQ(st.DW, E, s.A, s.I), s3 = solveQ(st.q, E, s.A, s.I);
      st.res = { n: n, A: s.A, I: s.I, heq: heq, beq: beq, R: s1.R[0][1], M1: s1.at(k, 0).M, M2: s2.at(k, 0).M, M3: s3.at(k, 0).M, f: -s1.d[k][1] * 1000 };
      out('nn', (st.n + 1) + ' nút, ' + st.n + ' phần tử'); out('sec', MK.f(s.A, 4) + ' m², ' + MK.f(s.I, 4) + ' m⁴');
      out('rect', MK.f(beq, 4) + ' × ' + MK.f(heq, 3)); out('R', MK.f(st.res.R, 2) + ' kN');
      out('M1', MK.f(st.res.M1, 1) + ' kN·m'); out('M2', MK.f(st.res.M2, 1) + ' kN·m'); out('M3', MK.f(st.res.M3, 1) + ' kN·m'); out('f', MK.f(st.res.f, 1) + ' mm');
      var x0 = 50, w = 500, y = 90;
      K.line(x0, y, x0 + w, y, { stroke: C.blue, 'stroke-width': 6 });
      for (var i = 0; i <= st.n; i++) { var x = x0 + w * i / st.n; K.circle(x, y, 4, { fill: C.text }); if (st.n <= 12 || i % 2 === 0) K.text(x, y + 40, String(i + 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      K.poly([[x0, y + 4], [x0 - 12, y + 26], [x0 + 12, y + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); K.poly([[x0 + w, y + 4], [x0 + w - 12, y + 26], [x0 + w + 12, y + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.line(x0, y - 44, x0 + w, y - 44, { stroke: C.red, 'stroke-width': 2 });
      for (i = 0; i <= 12; i++) K.arrow(x0 + w * i / 12, y - 44, x0 + w * i / 12, y - 9, C.red, 1.5);
      K.text(x0 + w / 2, y - 54, 'DC + DW + làn', { 'text-anchor': 'middle', fill: C.red, 'font-size': 20 });
      K.dim(x0, x0 + w, y + 78, 'L = ' + MK.f(st.L, 1) + ' m, mỗi phần tử ' + MK.f(h, 2) + ' m', C.muted);
      var op = [];
      st.text = MK.mct.build({ plane: 'XZ', mats: [{ id: 1, name: 'THEP', E: E, nu: 0.3, a: 1.17e-5, g: 78.5 }], secs: [{ id: 1, name: 'LH_n', b: beq, h: heq }],
        nodes: (function () { var a = []; for (var j = 0; j <= st.n; j++) a.push([j + 1, st.L * j / st.n, 0, 0]); return a; })(),
        elems: (function () { var a = []; for (var j = 1; j <= st.n; j++) a.push([j, 'BEAM', 1, 1, j, j + 1, 0]); return a; })(),
        cons: [['1', '111100'], [String(st.n + 1), '011100']],
        cases: [['DC', 'D', 'Tinh tai giai doan I'], ['DW', 'D', 'Tinh tai giai doan II'], ['LANE', 'L', 'Tai lan nhan he so phan bo']],
        loads: { DC: { beam: [['1to' + st.n, -st.DC]] }, DW: { beam: [['1to' + st.n, -st.DW]] }, LANE: { beam: [['1to' + st.n, -st.q]] } } });
      pre.value = st.text;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
