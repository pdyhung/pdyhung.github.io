(function () {
  'use strict';
  /* Chân cột liên kết ngàm: ứng suất dưới bản đế σ = N/(BL) ± 6M/(BL²), vùng nén c, lực kéo bulông neo Z = (M − N a)/y,
     chiều dày bản đế theo mômen ô bản (công xôn, kê 3 cạnh, kê 4 cạnh).
     cfg: {"N":1000,"M":300,"B":46,"L":100,"yb":45,"nb":2,"Rb":13.8,"cell":"3","a":18,"b":20} */
  GeoWidget.register('ch01b_ban_de', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { N: 1000, M: 300, B: 46, L: 100, yb: 45, nb: 2, Rb: 13.8, cell: '3', a: 18, b: 20, f: 210, fba: 150, hc: 60 };
    Object.keys(cfg).forEach(function (k) { D0[k] = cfg[k]; });
    var st = JSON.parse(JSON.stringify(D0)), Lb = GeoWidget.ch01b, R = {};
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('N', 'Lực nén N', 0, 3000, 10, 'kN', 0);
    S('M', 'Mômen chân cột M', 0, 800, 5, 'kN·m', 0);
    S('B', 'Bề rộng bản đế B', 30, 100, 1, 'cm', 0);
    S('L', 'Chiều dài bản đế L', 50, 160, 1, 'cm', 0);
    S('yb', 'Khoảng cách trục cột → bulông neo', 20, 90, 1, 'cm', 0);
    S('Rb', 'Cường độ ép cục bộ bê tông ψR_b', 6, 25, 0.1, 'MPa', 1);
    var sN = ui.select({ label: 'Số bulông neo mỗi phía', value: String(st.nb), options: [['2', '2 bulông'], ['3', '3 bulông'], ['4', '4 bulông']], onChange: function (v) { st.nb = +v; redraw(); } });
    var sC = ui.select({ label: 'Ô bản nguy hiểm nhất', value: st.cell, options: [['c', 'Ô công xôn (dài a)'], ['3', 'Ô kê 3 cạnh (cạnh tự do a, cạnh kia b)'], ['4', 'Ô kê 4 cạnh (cạnh ngắn a, cạnh dài b)']], onChange: function (v) { st.cell = v; redraw(); } });
    S('a', 'Kích thước ô a', 3, 60, 0.5, 'cm', 1);
    S('b', 'Kích thước ô b', 3, 80, 0.5, 'cm', 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.nb = D0.nb; sN.value = String(st.nb); st.cell = D0.cell; sC.value = st.cell; redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'σ_max · σ_min dưới bản đế'], ['c', 'Vùng nén c · cánh tay đòn a · y'], ['z', 'Lực kéo bulông neo Z (cả phía)'], ['t', 'α ô bản · mômen M_b · chiều dày t']]);
    var tab = Lb.table(ui, 'Kiểm tra');
    var B = GeoWidget.board2d(ui, { bbox: [-95, 70, 95, -74], axis: false, grid: false, ratio: 0.66, maxH: 480,
      hint: 'Mặt đứng chân cột theo phương L (mômen làm mép phải nén). Xanh: ứng suất nén lên bản đế; phần cam gạch: vùng "kéo" mà bê tông không chịu được nên bulông neo phải nhận.', aria: 'Chân cột, bản đế và biểu đồ ứng suất dưới bản đế' });
    function compute() {
      var Bm = st.B * 10, Lm = st.L * 10, N = st.N * 1e3, M = st.M * 1e6, r = {};
      r.s0 = N / (Bm * Lm); r.s1 = 6 * M / (Bm * Lm * Lm);
      r.smax = r.s0 + r.s1; r.smin = r.s0 - r.s1;
      if (r.smin >= 0 || r.smax <= 0) { r.c = Lm; r.Z = 0; r.a = 0; r.y = 0; }
      else {
        r.c = r.smax * Lm / (r.smax - r.smin);
        r.a = Lm / 2 - r.c / 3; r.y = st.yb * 10 + r.a;
        r.Z = Math.max(0, (M - N * r.a) / r.y) / 1e3;   // kN
      }
      r.Ab = r.Z * 1e3 / (st.nb * st.fba) / 100;          // cm² mỗi bulông
      var ratio = st.b / st.a, al;
      if (st.cell === 'c') { al = 0.5; r.cellNote = 'công xôn: M = σa²/2'; }
      else if (st.cell === '3') {
        if (ratio < 0.5) { al = 0.5 * ratio * ratio; r.cellNote = 'b/a < 0,5: tính như công xôn dài b'; }
        else { al = Lb.alpha3(ratio); r.cellNote = 'kê 3 cạnh, b/a = ' + GeoWidget.fmt(ratio, 2); }
      } else { var rr = Math.max(ratio, 1 / ratio); al = Lb.alpha4(rr); if (ratio < 1) al = al * ratio * ratio; r.cellNote = 'kê 4 cạnh, cạnh dài/cạnh ngắn = ' + GeoWidget.fmt(rr, 2); }
      r.al = al; r.Mb = al * Math.max(r.smax, 0) * st.a * st.a * 100;   // N·mm/mm
      r.t = Math.sqrt(6 * r.Mb / st.f);
      R = r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), sc = 70 / Math.max(st.L, 90), Lp = st.L / 2 * sc;   // đơn vị bảng / cm
      var tP = 3, hTr = 14, hc = st.hc * sc / 2, F = GeoWidget.fmt;
      // bê tông móng
      M.poly([[-Lp - 14, -1], [Lp + 14, -1], [Lp + 14, -13], [-Lp - 14, -13]], { fill: C.fillGreen, color: C.muted, width: 1 });
      M.text([-Lp - 12, -7], 'móng', { color: C.muted, size: 12, ax: 'left' });
      // bản đế, dầm đế, cột
      M.poly([[-hc, tP], [hc, tP], [hc, 50], [-hc, 50]], { fill: C.fillBlue, color: C.blue });
      M.poly([[-Lp, tP], [Lp, tP], [Lp, tP + 7], [Lp * 0.72, tP + hTr], [-Lp * 0.72, tP + hTr], [-Lp, tP + 7]], { fill: C.fillPurple, color: C.muted, width: 1 });
      M.poly([[-Lp, 0], [Lp, 0], [Lp, tP], [-Lp, tP]], { fill: C.blue, color: C.blue });
      M.text([0, 34], 'cột', { color: C.muted, size: 12 });
      M.text([0, tP + 5], 'dầm đế', { color: C.muted, size: 11 });
      M.text([Lp + 2, 1.5], 'bản đế', { color: C.muted, size: 11, ax: 'left' });
      // lực
      M.force([0, 66], [0, 51], 'N = ' + F(st.N, 0) + ' kN', { color: C.red, labelAt: [2.5, 62], anchorX: 'left' });
      if (st.M > 0) {
        var ax = [], ay = []; for (var i = 0; i <= 24; i++) { var t = Math.PI * (0.85 - 0.7 * i / 24); ax.push(13 * Math.cos(t)); ay.push(40 + 5 * Math.sin(t)); }
        board.create('curve', [ax, ay], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false, lastArrow: { type: 2, size: 4 } });
        M.text([-hc - 2, 44], 'M = ' + F(st.M, 0) + ' kN·m', { color: C.red, size: 13, ax: 'right' });
      }
      // biểu đồ ứng suất dưới bản đế
      var y0 = -24, big = Math.max(Math.abs(R.smax), Math.abs(R.smin), 1), k = 22 / big, xL = -Lp, xR = Lp;
      M.line([xL, y0], [xR, y0], { color: C.text, width: 1.2 });
      M.line([xL, 0], [xL, y0], { color: C.muted, width: 1, dash: 2 }); M.line([xR, 0], [xR, y0], { color: C.muted, width: 1, dash: 2 });
      if (R.smin >= 0 || R.smax <= 0) {
        M.poly([[xL, y0], [xR, y0], [xR, y0 - R.smax * k], [xL, y0 - R.smin * k]], { fill: C.fillBlue, color: C.blue, width: 2 });
      } else {
        var xc = xR - R.c / 10 * sc, xr = xR - R.c / 30 * sc, xb = -st.yb * sc;
        M.poly([[xc, y0], [xR, y0], [xR, y0 - R.smax * k]], { fill: C.fillBlue, color: C.blue, width: 2 });
        M.poly([[xL, y0], [xc, y0], [xL, y0 - R.smin * k]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
        M.text([xL, y0 - 8], 'bê tông không chịu kéo', { color: C.orange, size: 11, ax: 'left' });
        M.force([xr, y0 - 26], [xr, -1.5], '', { color: C.blue, width: 2.5 });
        M.text([xr - 1.5, y0 - 24], 'hợp lực nén', { color: C.blue, size: 11, ax: 'right' });
        M.line([xb, -12], [xb, tP + 9], { color: C.purple, width: 3 });
        if (R.Z > 0) M.force([xb, 30], [xb, tP + 10], 'Z = ' + F(R.Z, 1) + ' kN', { color: C.purple, labelAt: [xb - 2, 26], anchorX: 'right' });
        M.dim([xc, y0], [xR, y0], 'c = ' + F(R.c / 10, 1) + ' cm', [0, -32], { ty: -3.5 });
      }
      M.text([xR + 1.5, y0 - R.smax * k], F(R.smax, 2) + ' MPa', { color: C.blue, size: 12, ax: 'left' });
      M.text([xL - 1.5, y0 - R.smin * k], F(R.smin, 2) + ' MPa', { color: R.smin < 0 ? C.orange : C.blue, size: 12, ax: 'right' });
      M.dim([xL, y0], [xR, y0], 'L = ' + F(st.L, 0) + ' cm', [0, -44], { ty: -3.5 });
    }
    function redraw() {
      compute();
      var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
      out('s', F(R.smax) + ' MPa · ' + F(R.smin) + ' MPa');
      out('c', R.smin >= 0 ? 'toàn bộ bản đế chịu nén' : F(R.c / 10, 1) + ' cm · ' + F(R.a / 10, 1) + ' cm · ' + F(R.y / 10, 1) + ' cm');
      out('z', R.Z > 0 ? F(R.Z, 1) + ' kN → mỗi bulông ' + F(R.Z / st.nb, 1) + ' kN, cần A_bn ≥ ' + F(R.Ab, 2) + ' cm²' : '0: bulông neo đặt theo cấu tạo');
      out('t', F(R.al, 3) + ' (' + R.cellNote + ') · ' + F(R.Mb / 1000, 1) + ' kN·mm/mm · ' + F(R.t, 1) + ' mm');
      tab([['Ép mặt bê tông σ_max', F(R.smax) + ' MPa', F(st.Rb, 1) + ' MPa', R.smax / st.Rb],
        ['Chiều dày bản đế t', F(R.t, 1) + ' mm', '40 mm', R.t / 40]],
        'f_ba = ' + st.fba + ' MPa (cường độ kéo bulông neo, giá trị minh họa); f = ' + st.f + ' MPa cho bản đế. Bản đế dày quá khoảng 40 mm thì nên thêm sườn để chia nhỏ ô bản. Hệ số α tính theo lý thuyết tấm đàn hồi (ν = 0,3).');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
