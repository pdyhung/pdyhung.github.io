/* ch10_giai_doan.js — Bài 3: ứng suất cộng dồn theo giai đoạn (dầm thép → liên hợp 3n → liên hợp n) */
(function () {
  'use strict';
  GeoWidget.register('ch10_giai_doan', function (ui, el) {
    var st = { L: 32.4, S: 2.8, ts: 0.2, DC: 17.88, DW: 5.83, g: 0.656, IM: 1.25, k: 3, Ec: 29440, Es: 200000 };
    var g = ui.group('Nhịp, mặt cắt (kN, m)'), g2 = ui.group('Tải và hệ số');
    [['L', 'Nhịp L (m)', 8, 80, 0.1], ['S', 'Khoảng cách dầm S (m)', 1.5, 5, 0.05], ['ts', 'Dày bản ts (m)', 0.1, 0.4, 0.01], ['Ec', 'Ec bê tông (MPa)', 15000, 45000, 100]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    [['DC', 'DC lên dầm thép (kN/m)', 0, 200, 0.01], ['DW', 'DW lên liên hợp (kN/m)', 0, 100, 0.01], ['g', 'Hệ số phân bố ngang g', 0.1, 2, 0.001], ['IM', 'Hệ số xung kích 1+IM', 1, 1.5, 0.05], ['k', 'Bội của n khi tải dài hạn', 1, 4, 0.5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['M1', 'M giữa nhịp: DC (GĐ1)'], ['M2', 'M giữa nhịp: DW (GĐ2)'], ['M3', 'M giữa nhịp: HT (GĐ3)'], ['b1', 'σ đáy GĐ1 (thép)'], ['b2', 'σ đáy GĐ2 (3n)'], ['b3', 'σ đáy GĐ3 (n)'], ['bt', 'σ đáy dầm: tổng'], ['t', 'σ cánh trên thép: tổng'], ['c', 'σ mặt trên bản: tổng'], ['w', 'Gộp mọi tải lên MC n: σ đáy']]);
    function F(x, d) { return MK.f(x, d).replace(/ /g, '\xa0'); }
    var K = MK.svg(ui, 600, 450, draw);
    function draw() {
      var C = K.C(); K.clear();
      var n = st.Es / st.Ec, p = Object.assign({}, CH10.P0, { ts: st.ts }); p.bc = CH10.beff(st.L, st.S, p.ts, p.b1, p.tw);
      var s0 = CH10.sec(p, 0), sk = CH10.sec(p, st.k * n), s1 = CH10.sec(p, n), xm = st.L / 2;
      var M1 = st.DC * st.L * st.L / 8, M2 = st.DW * st.L * st.L / 8, v = CH10.veh(st.L, xm, 'truck'), M3 = st.g * (st.IM * v.M + CH10.lane(st.L, xm).M);
      var ss = [[M1, s0, 1], [M2, sk, st.k * n], [M3, s1, n]], H = s0.H, ytop = s1.yslab;
      function sg(i, y, conc) { var a = ss[i]; return CH10.sig(a[0], a[1], y) / (conc ? a[2] : 1) / 1000; }
      var res = { n: n, M: [M1, M2, M3], bot: [0, 1, 2].map(function (i) { return sg(i, 0); }), top: [0, 1, 2].map(function (i) { return sg(i, H); }), slab: [0, 1, 2].map(function (i) { return i === 0 ? 0 : sg(i, ytop, true); }) };
      res.sum = { bot: res.bot[0] + res.bot[1] + res.bot[2], top: res.top[0] + res.top[1] + res.top[2], slab: res.slab[1] + res.slab[2] };
      res.wrong = CH10.sig(M1 + M2 + M3, s1, 0) / 1000; st.res = res;
      out('M1', F(M1, 0) + ' kN·m'); out('M2', F(M2, 0) + ' kN·m'); out('M3', F(M3, 0) + ' kN·m');
      out('b1', F(res.bot[0], 1) + ' MPa'); out('b2', F(res.bot[1], 1) + ' MPa'); out('b3', F(res.bot[2], 1) + ' MPa'); out('bt', F(res.sum.bot, 1) + ' MPa (kéo)');
      out('t', F(res.sum.top, 1) + ' MPa'); out('c', F(res.sum.slab, 1) + ' MPa'); out('w', F(res.wrong, 1) + ' MPa (thiên thấp)');
      var all = [res.bot, res.top, res.slab].reduce(function (a, b) { return a.concat(b); }, []).concat([res.sum.bot, res.sum.top, res.sum.slab]);
      var mx = Math.max.apply(null, all.map(Math.abs)) || 1, kx = 60 / mx, base = 380, sy = 280 / ytop;
      function Y(y) { return base - y * sy; }
      var titles = ['GĐ1: thép', 'GĐ2: DW, 3n', 'GĐ3: HT, n', 'Tổng'];
      for (var i = 0; i < 4; i++) {
        var cx = 80 + i * 145, b = i < 3 ? res.bot[i] : res.sum.bot, t = i < 3 ? res.top[i] : res.sum.top, c = i === 0 ? 0 : (i < 3 ? res.slab[i] : res.sum.slab);
        K.text(cx, 24, titles[i], { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
        K.poly([[cx, Y(0)], [cx + b * kx, Y(0)], [cx + t * kx, Y(H)], [cx, Y(H)]], { fill: b > 0 ? C.fillRed : C.fillBlue, stroke: b > 0 ? C.red : C.blue, 'stroke-width': 2 });
        if (i > 0) {
          var cH = (i < 3 ? sg(i, H, true) : sg(1, H, true) + sg(2, H, true));
          K.poly([[cx, Y(H)], [cx + cH * kx, Y(H)], [cx + c * kx, Y(ytop)], [cx, Y(ytop)]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 });
        }
        K.line(cx, Y(0), cx, Y(ytop), { stroke: C.muted });
        K.text(cx + (b >= 0 ? 4 : -4), Y(0) + 24, MK.f(b, 0), { 'text-anchor': b >= 0 ? 'start' : 'end', 'font-size': 18, fill: b > 0 ? C.red : C.blue });
        if (i > 0) K.text(cx + 4, Y(ytop) - 6, MK.f(c, 0), { 'font-size': 18, fill: C.orange });
      }
      K.text(10, 442, 'MPa; thép: đỏ = kéo, xanh = nén; bản BT: cam', { 'font-size': 17, fill: C.muted });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
