/* ch05 bài 2: hình học sling 4 điểm, móc trên trọng tâm. Mặt bằng (trên) và mặt đứng x–z (dưới).
   Phân phối tải đứng theo O.lift.split4 (hai cặp sling chéo chia tải như nhau). Lực tĩnh, chưa nhân hệ số. Đơn vị vẽ: m. */
(function () {
  'use strict';
  GeoWidget.register('ch05_luc_sling', function (ui, el) {
    var O = GeoWidget.Off, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { W: 250, Lx: 12, Ly: 8, xg: 6.6, yg: 4.4, h: 14 };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) {
      ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } });
    }
    sl('W', 'Trọng lượng W', 20, 1000, 1, 0, 't');
    sl('Lx', 'Khoảng cách padeye theo x (Lx)', 4, 30, 0.1, 1, 'm');
    sl('Ly', 'Khoảng cách padeye theo y (Ly)', 3, 20, 0.1, 1, 'm');
    sl('xg', 'Trọng tâm x_G', 0.5, 29.5, 0.05, 2, 'm');
    sl('yg', 'Trọng tâm y_G', 0.5, 19.5, 0.05, 2, 'm');
    sl('h', 'Chiều cao móc trên mặt phẳng padeye h', 3, 30, 0.1, 1, 'm');
    var row = ui.row();
    function preset(o) { st = Object.assign({}, D, o); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }
    ui.button(row, 'Ví dụ 1: trọng tâm giữa', function () { preset({ xg: 6, yg: 4 }); }, 'btn secondary');
    ui.button(row, 'Ví dụ 2: trọng tâm lệch', function () { preset({}); }, 'chip');
    var out = ui.readout([['V', 'Tải đứng V₁ ; V₂ ; V₃ ; V₄'], ['T', 'Lực sling T₁ ; T₂ ; T₃ ; T₄'], ['a', 'Góc sling (so với phương ngang)'], ['L', 'Chiều dài sling (tâm chốt → móc)'],
      ['N', 'Nén ngang: cạnh 1–2 ; 3–4 ; 1–4 ; 2–3'], ['r', 'T lớn nhất / T khi trọng tâm ở giữa'], ['kl', 'Kiểm tra']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-3, 30, 16, -3], axis: false, grid: false, ratio: 0.95, maxH: 560,
      hint: 'Trên: mặt bằng (đường nét đứt: hình chiếu sling) · Dưới: mặt đứng nhìn theo y · Độ dày cạnh tỉ lệ lực nén ngang', aria: 'Mặt bằng và mặt đứng bố trí 4 sling' });
    var cur = null;
    function calc() {
      st.xg = Math.min(st.xg, st.Lx - 0.1); st.yg = Math.min(st.yg, st.Ly - 0.1);
      var W = st.W * O.g, r = L5.lift4({ W: W, Lx: st.Lx, Ly: st.Ly, xg: st.xg, yg: st.yg, h: st.h });
      var s = L5.lift4({ W: W, Lx: st.Lx, Ly: st.Ly, xg: st.Lx / 2, yg: st.Ly / 2, h: st.h });
      r.Tsym = s.T[0]; r.ratio = r.Tmax / s.T[0]; r.W = W;
      return r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), c = cur, Y0 = st.h + 3.5, Lx = st.Lx, Ly = st.Ly;
      var nmax = Math.max(c.N12, c.N34, c.N14, c.N23, 1);
      var P = c.P.map(function (p) { return [p[0], Y0 + p[1]]; }), G = [st.xg, Y0 + st.yg];
      M.poly(P, { fill: C.bg, color: C.muted, width: 1 });
      [[0, 1, c.N12], [3, 2, c.N34], [0, 3, c.N14], [1, 2, c.N23]].forEach(function (e) {
        M.line(P[e[0]], P[e[1]], { color: C.orange, width: 1.5 + 5 * e[2] / nmax });
      });
      P.forEach(function (p, i) {
        M.line(p, G, { color: C.blue, width: 1.5, dash: 2 });
        M.dot(p, { size: 4, color: C.red });
        var ox = i === 0 || i === 3 ? -0.4 : 0.4, oy = i < 2 ? -0.7 : 0.7;
        M.text([p[0] + ox, p[1] + oy], (i + 1) + ': ' + fmt(c.V[i], 0) + ' kN', { size: 12, ax: ox < 0 ? 'right' : 'left', color: C.text });
      });
      M.dot(G, { size: 5, color: C.purple }); M.text([G[0] + 0.5, G[1] + 0.5], 'G, móc', { color: C.purple, size: 12, ax: 'left' });
      M.text([Lx / 2, Y0 + Ly + 1.6], 'Mặt bằng · số ở góc: tải đứng V', { color: C.muted, size: 12 });
      // mặt đứng (nhìn theo y): padeye 1,4 tại x = 0; 2,3 tại x = Lx
      M.poly([[-0.4, 0], [Lx + 0.4, 0], [Lx + 0.4, -1.4], [-0.4, -1.4]], { fill: C.bg, color: C.muted, width: 1 });
      var hk = [st.xg, st.h];
      M.line([0, 0], hk, { color: C.blue, width: 3 }); M.line([Lx, 0], hk, { color: C.blue, width: 3 });
      M.dot(hk, { size: 5, color: C.text }); M.dot([0, 0], { size: 4, color: C.red }); M.dot([Lx, 0], { size: 4, color: C.red });
      M.line([st.xg, -0.7], [st.xg, st.h], { color: C.purple, width: 1, dash: 2 });
      M.text([-0.6, st.h / 2], 'T₁,T₄', { color: C.blue, size: 12, ax: 'right' });
      M.text([Lx + 0.6, st.h / 2], 'T₂,T₃', { color: C.blue, size: 12, ax: 'left' });
      M.text([Lx / 2, -0.7], 'Mặt đứng (nhìn theo y)', { color: C.muted, size: 12 });
      M.dim([Lx + 2.2, 0], [Lx + 2.2, st.h], 'h', [0.3, 0], { tx: 0.6, ty: 0 });
    }
    function redraw() {
      cur = calc();
      var c = cur, f0 = function (a) { return a.map(function (x) { return fmt(x, 0); }).join(' ; '); };
      out('V', f0(c.V) + ' kN');
      out('T', f0(c.T) + ' kN');
      out('a', c.ang.map(function (x) { return fmt(x, 1); }).join(' ; ') + '°');
      out('L', c.len.map(function (x) { return fmt(x, 2); }).join(' ; ') + ' m');
      out('N', f0([c.N12, c.N34, c.N14, c.N23]) + ' kN');
      out('r', fmt(c.Tmax, 1) + ' / ' + fmt(c.Tsym, 1) + ' = ' + fmt(c.ratio, 3));
      out('kl', 'góc nhỏ nhất ' + fmt(c.angMin, 1) + '°' + (c.angMin >= 59.99 ? ' ≥ 60° ✓ (minh họa)' : ' < 60°: tăng h'));
      L5.view(ui, Bd, [-3.5, st.h + st.Ly + 6, st.Lx + 4.5, -2.4], 0.95, 560, draw);
    }
    redraw();
    el.__debug = function () { return { V: cur.V, T: cur.T, ang: cur.ang, len: cur.len, N: [cur.N12, cur.N34, cur.N14, cur.N23], ratio: cur.ratio }; };
  });
})();
