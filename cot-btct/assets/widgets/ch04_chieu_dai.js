(function () {
  'use strict';
  /* Widget ch04_chieu_dai: chiều dài tính toán l0 = ψ·l của cột theo liên kết hai đầu (sơ đồ Euler),
     hình dạng mất ổn định, điểm uốn, độ mảnh λ = l0/i so với giới hạn 14 (TCVN 5574:2018).
     Cấu hình: {"lk":"kk"|"nk"|"nn"|"nt"|"ntr"|"khung", "l":4.2 (m), "shape":"rect"|"circle", "h":400 (mm), "D":600 (mm)} */
  var CASES = {
    kk: { psi: 1.0, name: 'Hai đầu khớp', bot: 'pin', top: 'pin' },
    nk: { psi: 0.7, name: 'Chân ngàm, đầu khớp', bot: 'fix', top: 'pin' },
    nn: { psi: 0.5, name: 'Hai đầu ngàm', bot: 'fix', top: 'fix' },
    nt: { psi: 2.0, name: 'Chân ngàm, đầu tự do (công xôn)', bot: 'fix', top: 'free' },
    ntr: { psi: 1.0, name: 'Chân ngàm, đầu ngàm trượt', bot: 'fix', top: 'slide' },
    khung: { psi: 0.7, name: 'Cột khung nhiều tầng toàn khối (thói quen thiết kế)', bot: 'beam', top: 'beam' }
  };
  var B1 = 4.4934; // nghiệm tan β = β (ngàm – khớp)
  function shape(k, z) { // độ võng chuẩn hoá (biên độ ~1) tại cao độ tương đối z (có thể ngoài [0,1] cho phần kéo dài)
    switch (k) {
      case 'kk': return Math.sin(Math.PI * z);
      case 'nn': return (1 - Math.cos(2 * Math.PI * z)) / 2;
      case 'nt': return z <= 1 ? 1 - Math.cos(Math.PI * z / 2) : 2 - (1 - Math.cos(Math.PI * (2 - z) / 2));
      case 'ntr': return z <= 1 ? (1 - Math.cos(Math.PI * z)) / 2 : (1 - Math.cos(Math.PI * (2 - z))) / 2;
      case 'nk': { var u = 1 - z; return (Math.sin(B1 * u) - B1 * u * Math.cos(B1)) / 1.37; }
      default: return 0.72 * Math.sin(Math.PI * z) + 0.28 * (1 - Math.cos(2 * Math.PI * z)) / 2;
    }
  }
  var RANGE = { kk: [0, 1], nn: [0.25, 0.75], nt: [0, 2], ntr: [0.5, 1.5], nk: [1 - Math.PI / B1, 1], khung: [0.15, 0.85] };
  GeoWidget.register('ch04_chieu_dai', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { lk: cfg.lk || 'kk', l: cfg.l || 4.2, shape: cfg.shape || 'rect', h: cfg.h || 400, D: cfg.D || 600 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.lk = ui.select({ label: 'Liên kết hai đầu cột', value: st.lk, options: Object.keys(CASES).map(function (k) { return [k, CASES[k].name + ' (ψ = ' + F(CASES[k].psi, 1) + ')']; }), onChange: function (v) { st.lk = v; redraw(); } });
    W.l = ui.slider({ label: 'Chiều dài cột l', min: 2, max: 10, step: 0.1, decimals: 1, value: st.l, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    W.shape = ui.select({ label: 'Tiết diện', value: st.shape, options: [['rect', 'Chữ nhật (i = 0,289h)'], ['circle', 'Tròn (i = D/4)']], onChange: function (v) { st.shape = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h theo phương uốn (chữ nhật)', min: 200, max: 1200, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.D = ui.slider({ label: 'Đường kính D (tròn)', min: 300, max: 1500, step: 50, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = st[k]; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['psi', 'Hệ số ψ ; chiều dài tính toán l₀ = ψ·l'], ['i', 'Bán kính quán tính i'], ['lam', 'Độ mảnh λ = l₀/i ; l₀/h'], ['kl', 'So với giới hạn 14 (TCVN)'], ['ncr', 'Lực tới hạn Euler so với cột hai đầu khớp cùng chiều dài']]);
    var g = {};
    function solve() {
      var c = CASES[st.lk];
      g.c = c; g.psi = c.psi; g.l0 = c.psi * st.l;
      var hh = st.shape === 'circle' ? st.D : st.h;
      g.i = st.shape === 'circle' ? st.D / 4 : st.h / Math.sqrt(12);
      g.hh = hh;
      g.lam = g.l0 * 1000 / g.i;
      g.l0h = g.l0 * 1000 / hh;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 2.1, 1.9, -0.35], axis: false, grid: false, keepAspect: false, ratio: 0.8, maxH: 520,
      hint: 'Nét xanh: hình dạng mất ổn định · Chấm tím: điểm uốn · Nét đứt: phần kéo dài tưởng tượng · Thước bên phải: l₀', aria: 'Cột với liên kết hai đầu và hình dạng mất ổn định' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), k = st.lk, A = 0.32, n = 80, i, z;
      var r = RANGE[k], zmax = Math.max(1, r[1]);
      board.setBoundingBox([-1.5, Math.max(1.72, zmax + 0.12), 1.9, -0.42], false);
      // cột chưa biến dạng (nét mờ)
      Mh.line([0, 0], [0, 1], { color: C.border, width: 8 });
      // phần thật
      var xs = [], ys = [];
      for (i = 0; i <= n; i++) { z = i / n; xs.push(A * shape(k, z)); ys.push(z); }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      // phần kéo dài tưởng tượng
      if (zmax > 1) {
        var ex = [], ey = [];
        for (i = 0; i <= n; i++) { z = 1 + (zmax - 1) * i / n; ex.push(A * shape(k, z)); ey.push(z); }
        board.create('curve', [ex, ey], { strokeColor: C.blue, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      }
      // gối
      var s = 0.13, xt = A * shape(k, 1);
      var hatchH = function (y, x0, side) { Mh.hatch([x0 - 0.22, y], [x0 + 0.22, y], [0, side], 0.07, 7); };
      if (g.c.bot === 'fix') hatchH(0, 0, -1);
      if (g.c.bot === 'pin') Mh.pin([0, 0], s);
      if (g.c.top === 'fix') hatchH(1, 0, 1);
      if (g.c.top === 'pin') { // khớp đầu cột: chặn chuyển vị ngang
        Mh.line([0, 1], [-0.3, 1], { color: C.text, width: 2.5 });
        Mh.hatch([-0.3, 0.92], [-0.3, 1.08], [-1, 0], 0.07, 4);
        Mh.dot([0, 1], { size: 3, fill: C.bg }); Mh.dot([-0.3, 1], { size: 3, fill: C.bg });
      }
      if (g.c.top === 'slide') { // ngàm trượt: tấm cứng gắn đầu cột, lăn ngang được, không xoay
        Mh.line([xt - 0.2, 1], [xt + 0.2, 1], { color: C.text, width: 4 });
        board.create('circle', [[xt - 0.1, 1.045], 0.035], { fixed: true, highlight: false, strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5 });
        board.create('circle', [[xt + 0.1, 1.045], 0.035], { fixed: true, highlight: false, strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5 });
        hatchH(1.09, 0.1, 1);
      }
      if (g.c.bot === 'beam') { Mh.line([-0.5, 0], [0.5, 0], { color: C.text, width: 6 }); Mh.line([-0.06, 0], [0.06, -0.25], { color: C.border, width: 8 }); }
      if (g.c.top === 'beam') { Mh.line([-0.5, 1], [0.5, 1], { color: C.text, width: 6 }); }
      // lực nén P
      var py = g.c.top === 'slide' ? 1.14 : 1.02;
      Mh.force([xt, py + 0.32], [xt, py + 0.02], 'P', { color: C.red, width: 3, lx: -0.09, ly: 0.02 });
      // điểm uốn
      [r[0], r[1]].forEach(function (zz) {
        if (zz > 0.001 && zz < 0.999) Mh.dot([A * shape(k, zz), zz], { color: C.purple, size: 4 });
      });
      // kích thước
      Mh.dim([-0.55, 0], [-0.55, 1], 'l = ' + F(st.l, 1) + ' m', [-0.25, 0], { tx: -0.2, ty: 0, size: 13 });
      var xd = 0.95;
      Mh.line([A * shape(k, r[0]), r[0]], [xd + 0.08, r[0]], { color: C.purple, width: 1, dash: 2 });
      Mh.line([A * shape(k, r[1]), r[1]], [xd + 0.08, r[1]], { color: C.purple, width: 1, dash: 2 });
      board.create('arrow', [[xd, r[0]], [xd, r[1]]], { fixed: true, highlight: false, strokeColor: C.purple, strokeWidth: 2, firstArrow: { type: 2, size: 5 }, lastArrow: { type: 2, size: 5 } });
      Mh.text([xd + 0.08, (r[0] + r[1]) / 2], 'l₀ = ' + F(g.psi, 1) + 'l = ' + F(g.l0, 2) + ' m', { color: C.purple, size: 13, ax: 'left' });
      Mh.text([0.2, -0.33], g.c.name, { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      out('psi', F(g.psi, 1) + ' ; ' + F(g.l0, 2) + ' m');
      out('i', F(g.i, 1) + ' mm' + (st.shape === 'circle' ? ' (D/4)' : ' (h/√12)'));
      out('lam', F(g.lam, 1) + ' ; ' + F(g.l0h, 2));
      out('kl', g.lam <= 14 ? 'λ ≤ 14: bỏ qua uốn dọc, lấy η = 1' : 'λ > 14: phải xét uốn dọc (tính η, Chương 5 Bài 5)');
      out('ncr', '1/ψ² = ' + F(1 / (g.psi * g.psi), 2) + ' lần');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { psi: g.psi, l0: g.l0, i: g.i, lam: g.lam }; };
    redraw();
  });
})();
