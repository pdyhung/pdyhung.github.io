/* ch06_b2.js — Tra hệ số K: tấm có lỗ hoặc vai lượn, đổi kích thước, xem σmax. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b2', function (ui, el) {
    var dau = { loai: 'lo', w: 100, d: 20, D: 90, dv: 60, rr: 9, t: 8, P: 60 }, st = Object.assign({}, dau), B, tay, W = window.CH06, o = {};
    var f = GeoWidget.fmt;
    var sel = ui.select({ label: 'Chỗ gián đoạn', value: st.loai, options: [['lo', 'Lỗ tròn ở giữa'], ['vai', 'Vai thu hẹp có lượn']], onChange: function (v) { st.loai = v; if (v === 'vai' && st.t === 8) { st.t = 10; st.P = 45; o.t.value = 10; o.P.value = 45; } hien(); veLai(); } });
    var gl = ui.group('Tấm có lỗ (mm)'), gv = ui.group('Tấm có vai (mm)'), gc = ui.group('Chung');
    var so = function (k, label, min, max, g) { o[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: 0.5, onChange: function (v) { st[k] = v; chinh(k); ve(); } }, g); };
    so('w', 'Bề rộng w', 40, 300, gl); so('d', 'Đường kính lỗ d', 0, 200, gl);
    so('D', 'Bề rộng lớn D', 40, 300, gv); so('dv', 'Bề rộng nhỏ d', 20, 280, gv); so('rr', 'Bán kính lượn r', 1, 100, gv);
    so('t', 'Bề dày t (mm)', 2, 50, gc); so('P', 'Lực kéo P (kN)', 1, 500, gc);
    function chinh(k) {
      st.d = W.kep(st.d, 0, 0.7 * st.w); st.dv = W.kep(st.dv, 0.5 * st.D, 0.95 * st.D);
      var h = (st.D - st.dv) / 2; st.rr = W.kep(st.rr, Math.max(0.5, h / 15), h * 8);
      ['d', 'dv', 'rr'].forEach(function (q) { o[q].value = +st[q].toFixed(1); });
    }
    function hien() { gl.style.display = st.loai === 'lo' ? '' : 'none'; gv.style.display = st.loai === 'vai' ? '' : 'none'; }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.loai; Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); hien(); if (B) B.resetView(); veLai(); }, 'btn secondary');
    var out = ui.readout([['ti', 'Tỉ số hình học'], ['A', 'Tiết diện thực A'], ['tb', 'σtb = P/A'], ['K', 'Hệ số K'], ['m', 'σmax = K·σtb']]);
    var kq = function () {
      var lo = st.loai === 'lo', A = (lo ? st.w - st.d : st.dv) * st.t, K = lo ? VL.Klo(st.d, st.w) : VL.Kvai(st.D, st.dv, st.rr), tb = st.P * 1000 / A;
      return { A: A, K: K, tb: tb, m: K * tb };
    };
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5, 2.6, 5, -5.9], 0.85), ratio: 0.85, aria: 'Tấm chịu kéo có chỗ gián đoạn và đồ thị hệ số K', hint: 'Kéo chấm cam để đổi kích thước' });
    /* toạ độ đồ thị */
    var GX = function (x) { var lo = st.loai === 'lo'; return -3.8 + 7.6 * x / (lo ? 0.7 : 0.4); };
    var GY = function (k) { return -4.6 + 2.4 * (k - 1) / 2.4; };
    var xht = function () { return st.loai === 'lo' ? st.d / st.w : st.rr / st.dv; };
    function ve() {
      var q = kq(), lo = st.loai === 'lo';
      out('ti', lo ? 'd/w = ' + f(st.d / st.w, 3) : 'D/d = ' + f(st.D / st.dv, 2) + ';  r/d = ' + f(st.rr / st.dv, 3));
      out('A', f(q.A, 0) + ' mm²'); out('tb', f(q.tb, 1) + ' MPa'); out('K', f(q.K, 2)); out('m', f(q.m, 1) + ' MPa');
      if (B && B.board) { tay.dong(); B.board.update(); }
    }
    function veLai() { if (B) B.build(draw); ve(); }
    function draw(board, C) {
      var lo = st.loai === 'lo', H = 1.5;
      var k = function () { return 2 * H / (st.loai === 'lo' ? st.w : st.D); };
      if (lo) {
        CO.draw(board, [[[-3.2, -H], [3.2, -H], [3.2, H], [-3.2, H], [-3.2, -H]]], { color: C.text, fill: C.muted, opacity: 0.16 });
        CO.draw(board, function () { return st.d > 0 ? CO.shape.circle([0, 0], st.d / 2 * k()) : []; }, { color: C.text, width: 2 });
        CO.draw(board, function () { var a = st.d / 2 * k(); return [[[0, a], [0, H]], [[0, -a], [0, -H]]]; }, { color: C.red, width: 3 });
      } else {
        var mep = function (g) { return W.vai(st.D, st.dv, st.rr, 3.2 / k()).map(function (p) { return [Math.max(-3.2, Math.min(3.2, p[0] * k())), g * p[1] * k()]; }); };
        CO.draw(board, function () { var a = mep(1), b = mep(-1).reverse(); return [a.concat(b, [a[0]])]; }, { color: C.text, fill: C.muted, opacity: 0.16 });
      }
      CO.force(board, [3.2, 0], [1.3, 0], C.blue, { width: 4 }); CO.force(board, [-3.2, 0], [-1.3, 0], C.blue, { width: 4 });
      CO.text(board, [4.4, 0.35], 'P', C.blue); CO.text(board, [-4.4, 0.35], 'P', C.blue);
      /* đồ thị K */
      CO.draw(board, [[[-3.8, -4.6], [4, -4.6]], [[-3.8, -4.6], [-3.8, -2]]], { color: C.muted, width: 1.4 });
      [1, 2, 3].forEach(function (v) { CO.draw(board, [[[-3.8, GY(v)], [3.9, GY(v)]]], { color: C.muted, width: 0.6, dash: 2 }); CO.text(board, [-4.15, GY(v)], String(v), C.muted, { fontSize: 12 }); });
      (lo ? [0, 0.2, 0.4, 0.6] : [0, 0.1, 0.2, 0.3, 0.4]).forEach(function (v) { CO.text(board, [GX(v), -4.93], f(v, 1), C.muted, { fontSize: 12 }); });
      CO.text(board, [-3.8, -1.75], 'K', C.purple); CO.text(board, [4.45, -4.6], lo ? 'd/w' : 'r/d', C.muted, { fontSize: 13 });
      CO.draw(board, function () {
        var p = [], i, x;
        for (i = 0; i <= 80; i++) {
          x = st.loai === 'lo' ? 0.7 * i / 80 : 0.02 + 0.38 * i / 80;
          var v = st.loai === 'lo' ? VL.Klo(x, 1) : VL.Kvai(st.D, st.dv, x * st.dv);
          if (v <= 3.4) p.push([GX(x), GY(v)]);
        }
        return [p];
      }, { color: C.purple, width: 2.8 });
      board.create('point', [function () { return GX(Math.min(xht(), st.loai === 'lo' ? 0.7 : 0.4)); }, function () { return GY(Math.min(kq().K, 3.4)); }], { size: 4, color: C.red, name: '', fixed: true, highlight: false });
      if (lo) tay = W.keo(board, C.orange, function () { return [0, st.d / 2 * k()]; }, function (x, y) { st.d = Math.round(W.kep(2 * y / k(), 0, 0.7 * st.w)); o.d.value = st.d; ve(); });
      else tay = W.keo(board, C.orange, function () { var rr = st.rr * k(); return [rr, st.dv / 2 * k()]; }, function (x) { var h = (st.D - st.dv) / 2; st.rr = Math.round(W.kep(x / k(), Math.max(1, h / 15), 0.4 * st.dv) * 2) / 2; o.rr.value = st.rr; ve(); });
    }
    hien(); veLai();
    el.__debug = function () { return st; };
  });
})();
