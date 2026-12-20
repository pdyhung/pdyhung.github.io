/* ch05 bài 4: tiết diện hai thép góc ghép chữ T qua bản mã — chiều dài tính toán l_x, l_y theo loại thanh, i_x, i_y và hai độ mảnh */
(function () {
  'use strict';
  GeoWidget.register('ch05_hai_thep_goc', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { kind: 'dai', B: 125, b: 80, t: 7, tg: 10, mem: 'dau', l: 3.905, k: 1 };
    var st = Object.assign({}, D), ctl = {};
    ctl.kind = ui.select({ label: 'Kiểu ghép', value: st.kind, options: [['deu', 'Hai thép góc đều cạnh'], ['ngan', 'Không đều cạnh, ghép cạnh ngắn'], ['dai', 'Không đều cạnh, ghép cạnh dài']], onChange: function (v) { st.kind = v; redraw(); } });
    ctl.B = ui.slider({ label: 'Cạnh dài B (đều cạnh: cạnh b)', min: 40, max: 160, step: 5, value: st.B, unit: 'mm', onInput: function (v) { st.B = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Cạnh ngắn (không đều cạnh)', min: 25, max: 100, step: 1, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày thép góc t', min: 4, max: 14, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.tg = ui.slider({ label: 'Chiều dày bản mã (khe giữa hai góc)', min: 6, max: 16, step: 1, value: st.tg, unit: 'mm', onInput: function (v) { st.tg = v; redraw(); } });
    ctl.mem = ui.select({ label: 'Loại thanh', value: st.mem, options: [['canh', 'Thanh cánh: l_x = l, l_y = l₁'], ['dau', 'Xiên / đứng đầu dàn: l_x = l_y = l'], ['bung', 'Thanh bụng khác: l_x = 0,8l, l_y = l']], onChange: function (v) { st.mem = v; redraw(); } });
    ctl.l = ui.slider({ label: 'Chiều dài thanh l (tâm mắt đến tâm mắt)', min: 1.5, max: 6, step: 0.005, value: st.l, decimals: 3, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    ctl.k = ui.slider({ label: 'Thanh cánh: l₁ / l', min: 1, max: 4, step: 1, value: st.k, unit: '', onInput: function (v) { st.k = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Xiên đầu dàn mẫu', function () { set(D); }, 'btn secondary');
    ui.button(row, 'Cánh trên mẫu', function () { set({ kind: 'deu', B: 90, b: 90, t: 7, tg: 10, mem: 'canh', l: 3.015, k: 1 }); }, 'chip');
    function set(o) { st = Object.assign({}, o); ['B', 'b', 't', 'tg', 'l', 'k'].forEach(function (q) { ctl[q].set(st[q]); }); ctl.kind.value = st.kind; ctl.mem.value = st.mem; redraw(); }
    var out = ui.readout([['A', 'A (hai góc)'], ['i', 'i_x ; i_y'], ['r', 'i_y / i_x so với l_y / l_x'], ['l', 'l_x ; l_y'], ['lam', 'λ_x ; λ_y'], ['nx', 'Nhận xét']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-200, 230, 200, -90], axis: false, grid: false, ratio: 0.7, maxH: 420,
      hint: 'Tiết diện vẽ theo tỉ lệ (mm) · Cam: bản mã · Trục x nằm ngang: uốn trong mặt phẳng dàn; trục y dọc bản mã: uốn ngoài mặt phẳng', aria: 'Tiết diện hai thép góc ghép chữ T' });
    var cur = null;
    function calc() {
      var bb = st.kind === 'deu' ? st.B : Math.min(st.b, st.B);
      var s = L5.twoL(st.kind, st.B, bb, st.t, st.tg), l = st.l * 1000;
      var lx = st.mem === 'bung' ? 0.8 * l : l, ly = st.mem === 'canh' ? st.k * l : l, lim = st.mem === 'bung' ? 150 : 120;
      return { s: s, lx: lx, ly: ly, lax: lx / s.ix, lay: ly / s.iy, lim: lim };
    }
    function draw(board, C) {
      var s = cur.s, M = GeoWidget.mech(board, C), sc = 1;
      L5.drawTwoL(board, C, s, 0, 60, sc);
      var y0 = 60 - s.yc, W = s.H + s.tg / 2;
      M.dim([-W, y0], [W, y0], fmt(2 * s.H + s.tg, 0) + ' mm', [0, -0.3 * s.V - 22], { ty: -10 });
      M.dim([W, y0], [W, y0 + s.V], fmt(s.V, 0), [22, 0], { tx: 18, ty: 0 });
      M.text([0, -70], (s.kind === 'deu' ? '2L ' + s.V + '×' + s.t : '2L ' + Math.max(s.V, s.H) + '×' + Math.min(s.V, s.H) + '×' + s.t + (s.kind === 'ngan' ? ' (ghép cạnh ngắn)' : ' (ghép cạnh dài)')) + ', bản mã ' + s.tg + ' mm', { size: 13 });
    }
    function redraw() {
      cur = calc();
      var c = cur, s = c.s, lam = Math.max(c.lax, c.lay), d = Math.abs(c.lax - c.lay) / lam, nx;
      if (lam > c.lim) nx = 'λ = ' + fmt(lam, 1) + ' > [λ] = ' + c.lim + ' ✗';
      else if (d < 0.12) nx = 'λ_x ≈ λ_y: tiết diện ổn định đều ✓';
      else nx = (c.lax > c.lay ? 'λ_x quyết định: i_x còn thiếu, i_y thừa' : 'λ_y quyết định: i_y còn thiếu, i_x thừa') + ' (lệch ' + fmt(100 * d, 0) + ' %)';
      out('A', fmt(s.A / 100, 2) + ' cm²');
      out('i', fmt(s.ix / 10, 2) + ' cm ; ' + fmt(s.iy / 10, 2) + ' cm');
      out('r', fmt(s.iy / s.ix, 2) + ' so với ' + fmt(c.ly / c.lx, 2));
      out('l', fmt(c.lx / 1000, 3) + ' m ; ' + fmt(c.ly / 1000, 3) + ' m');
      out('lam', fmt(c.lax, 1) + ' ; ' + fmt(c.lay, 1) + '   ([λ] = ' + c.lim + ')');
      out('nx', nx);
      var Wd = Math.max(140, (s.H + s.tg / 2) * 1.35 + 30), top = 60 - s.yc + s.V * 1.6, bot = -90;
      L5.view(ui, Bd, [-Wd, Math.max(top, 120), Wd, bot], 0.7, 420, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, A: cur.s.A, ix: cur.s.ix, iy: cur.s.iy, lax: cur.lax, lay: cur.lay }; };
  });
})();
