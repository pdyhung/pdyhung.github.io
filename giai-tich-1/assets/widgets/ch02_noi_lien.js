/* ch02_noi_lien — hàm từng khúc có tham số: kéo hai tham số để nối liền đồ thị */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var val = function (t, d) { return typeof t === 'function' ? t() : (t == null ? d : t); };
  function hole(board, C, xy, col) {
    return board.create('point', xy, { name: '', fixed: true, size: 4, strokeWidth: 2, strokeColor: col, fillColor: C.bg, highlightFillColor: C.bg, highlightStrokeColor: col, showInfobox: false });
  }
  function dot(board, C, xy, col, name) {
    return board.create('point', xy, { name: name || '', fixed: true, size: 4, strokeColor: col, fillColor: col, showInfobox: false });
  }
  /* đường cong lấy mẫu theo khung nhìn, ngắt nét khi hàm vô cực/không xác định */
  function sampled(board, fx, col, w, lo, hi, dash) {
    var c = board.create('curve', [[0], [0]], { strokeColor: col, strokeWidth: w, highlight: false, fixed: true, dash: dash || 0 });
    c.updateDataArray = function () {
      var bb = board.getBoundingBox(), a = Math.max(bb[0], val(lo, -Infinity)), b = Math.min(bb[2], val(hi, Infinity)), xs = [], ys = [], n = 1600;
      for (var i = 0; i <= n; i++) {
        var x = a + (b - a) * i / n, y = fx(x);
        if (!isFinite(y) || Math.abs(y) > 1e4) { xs.push(NaN); ys.push(NaN); } else { xs.push(x); ys.push(y); }
      }
      this.dataX = xs; this.dataY = ys;
    };
    return c;
  }
  function vline(board, C, xf, col) {
    return board.create('line', [[xf, 0], [xf, 1]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
  }
  function hline(board, C, yf, col) {
    return board.create('line', [[0, yf], [1, yf]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_noi_lien', function (ui, el) {
    var D = { a: 2, p: 0, q: 1 };
    var st = { a: D.a, p: D.p, q: D.q };
    var sa = ui.slider({ label: 'Điểm nối a', min: 1, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; view(); } });
    var sp = ui.slider({ label: 'Tham số p (nhánh trái x² + p)', min: -4, max: 4, step: 0.1, value: st.p, decimals: 1, onInput: function (v) { st.p = v; view(); } });
    var sq = ui.slider({ label: 'Tham số q (nhánh phải qx − 1)', min: -1, max: 4, step: 0.1, value: st.q, decimals: 1, onInput: function (v) { st.q = v; view(); } });
    var row = ui.row();
    ui.button(row, 'Chọn q để nối liền', function () { st.q = clamp(+((st.a * st.a + st.p + 1) / st.a).toFixed(2), -1, 4); sq.set(st.q); view(); }, 'btn secondary');
    ui.button(row, 'Chọn p để nối liền', function () { st.p = clamp(+(st.q * st.a - 1 - st.a * st.a).toFixed(2), -4, 4); sp.set(st.p); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.p = D.p; st.q = D.q; sa.set(st.a); sp.set(st.p); sq.set(st.q); view(); }, 'btn secondary');
    var out = ui.readout([['Ll', 'Giới hạn trái a² + p'], ['Lr', 'Giới hạn phải qa − 1'], ['fa', 'f(a) = qa − 1'], ['jump', 'Bước nhảy (phải − trái)'], ['kq', 'Kết luận'], ['need', 'Điều kiện nối liền: a² + p = qa − 1']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 12, 7, -4], axis: true, grid: true, keepAspect: false, hint: 'Kéo điểm xanh lá hoặc xanh dương theo phương thẳng đứng để đổi p, q', aria: 'Hàm từng khúc hai nhánh, nối liền khi hai đầu trùng nhau' });
    var PL, PR;
    function refresh() {
      var a = st.a, Ll = a * a + st.p, Lr = st.q * a - 1, j = Lr - Ll, ok = Math.abs(j) < 0.005;
      out('Ll', F(Ll, 2)); out('Lr', F(Lr, 2)); out('fa', F(Lr, 2)); out('jump', F(j, 2));
      out('kq', ok ? 'liên tục tại x = ' + F(a, 1) + ' (nên liên tục trên ℝ)' : 'gián đoạn bước nhảy tại x = ' + F(a, 1));
      out('need', 'p = ' + F(Lr - a * a, 2) + ' (khi q = ' + F(st.q, 1) + ');  q = ' + F((a * a + st.p + 1) / a, 2) + ' (khi p = ' + F(st.p, 1) + ')');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var a = st.a;
      sampled(board, function (x) { return x * x + st.p; }, C.blue, 3, -Infinity, function () { return st.a; });
      sampled(board, function (x) { return st.q * x - 1; }, C.green, 3, function () { return st.a; }, Infinity);
      vline(board, C, function () { return st.a; }, C.muted);
      PL = board.create('point', [a, a * a + st.p], { name: '', size: 5, strokeColor: C.blue, fillColor: C.bg, strokeWidth: 2, showInfobox: false });
      PR = board.create('point', [a, st.q * a - 1], { name: 'f(a)', size: 5, color: C.green, showInfobox: false, label: { offset: [8, -14] } });
      PL.on('drag', function () { st.p = clamp(Math.round((PL.Y() - st.a * st.a) * 10) / 10, -4, 4); PL.moveTo([st.a, st.a * st.a + st.p]); sp.set(st.p); refresh(); });
      PR.on('drag', function () { st.q = clamp(Math.round((PR.Y() + 1) / st.a * 10) / 10, -1, 4); PR.moveTo([st.a, st.q * st.a - 1]); sq.set(st.q); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
