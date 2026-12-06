/* ch02_nhiem_dien.js — Nhiễm điện do hưởng ứng, tiếp xúc, nối đất; phân cực điện môi.
   Mô hình đếm: quả cầu có 6 điện tích dương cố định (ion) và ne electron tự do; điện tích dư = 6 − ne (đơn vị tuỳ ý). */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var ION = [[-0.7, 0.7], [-0.7, 0], [-0.7, -0.7], [0.7, 0.7], [0.7, 0], [0.7, -0.7]];
  var NEAR = [[-1.05, 0.7], [-1.05, 0], [-1.05, -0.7], [-0.4, 0.7], [-0.4, 0], [-0.4, -0.7]];
  var FAR = [[1.05, 0.7], [1.05, 0], [1.05, -0.7], [0.4, 0.7], [0.4, 0], [0.4, -0.7]];
  function sg(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
  GeoWidget.register('ch02_nhiem_dien', function (ui, el) {
    var st = { sgn: -1, d: 1.5, grounded: false, ne: 6, qr: 6, obj: 'metal' };
    var cur = {}, first = true, sD = null, cG = null;
    function p() { return Math.max(0, Math.min(1, 1 - st.d / 4)); }
    function kk() { return Math.round(3 * p()); }
    function sync() { if (st.obj === 'metal' && st.grounded) st.ne = 6 + (st.sgn > 0 ? 1 : -1) * kk() * (st.qr > 0 ? 1 : 0); }
    function geom() {
      var k = kk(), near, far, net = 6 - st.ne;
      if (st.obj === 'metal') {
        var base = Math.floor(st.ne / 2), mv = (st.sgn > 0 ? 1 : -1) * k * (st.qr > 0 ? 1 : 0);
        near = Math.max(0, Math.min(6, base + mv)); far = Math.max(0, Math.min(6, st.ne - near));
        var qn = 3 - near, qf = 3 - far;
        return { near: near, far: far, qn: qn, qf: qf, net: net };
      }
      return { near: 3, far: 3, qn: -st.sgn * k, qf: st.sgn * k, net: 0, polar: k };
    }
    ui.select({ label: 'Vật bị hưởng ứng', value: 'metal', options: [['metal', 'Quả cầu kim loại (vật dẫn)'], ['diel', 'Mẩu giấy (điện môi)']], onChange: function (v) { st.obj = v; hardReset(); } });
    ui.select({ label: 'Dấu điện tích của thanh', value: '-1', options: [['-1', 'Thanh nhiễm điện âm'], ['1', 'Thanh nhiễm điện dương']], onChange: function (v) { st.sgn = +v; hardReset(); } });
    sD = ui.slider({ label: 'Khoảng cách thanh – vật d', min: 0, max: 4, step: 0.1, value: st.d, decimals: 1, unit: 'cm', onInput: function (v) { st.d = v; refresh(); } });
    cG = ui.checkbox('Nối quả cầu với đất', false, function (v) { st.grounded = v; refresh(); });
    var row = ui.row();
    ui.button(row, 'Chạm thanh vào vật', function () {
      if (st.obj !== 'metal' || st.grounded || st.qr <= 0) return;
      var t = Math.min(2, st.qr); st.d = 0; sD.set(0); st.ne += st.sgn > 0 ? -t : t; st.qr -= t; refresh();
    });
    ui.button(row, 'Đưa thanh ra xa', function () { st.d = 4; sD.set(4); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Làm mới', function () { hardReset(); }, 'btn secondary');
    var out = ui.readout([['net', 'Điện tích dư của vật (đơn vị)'], ['near', 'Mặt gần thanh'], ['far', 'Mặt xa thanh'], ['pol', 'Mức hưởng ứng (số electron dời)'], ['rod', 'Điện tích còn lại trên thanh'], ['f', 'Lực giữa thanh và vật']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 4, 7, -4], axis: false, grid: false, aria: 'Thanh nhiễm điện lại gần quả cầu trung hòa: các điện tích dịch chuyển trong quả cầu', hint: 'Đổi khoảng cách d, bật nối đất, chạm thanh vào vật rồi đưa thanh ra xa' });
    function hardReset() { st.d = 1.5; st.grounded = false; st.ne = 6; st.qr = 6; sD.set(1.5); cG.checked = false; refresh(); }
    function refresh() {
      sync();
      var g = geom(); cur = g;
      out('net', sg(g.net));
      if (st.obj === 'metal') {
        out('near', sg(g.qn)); out('far', sg(g.qf));
        out('pol', kk() + ' / 3 · ' + (st.grounded ? 'đang nối đất' : 'cách ly'));
      } else { out('near', st.sgn > 0 ? 'âm (phía electron)' : 'dương (phía hạt nhân)'); out('far', st.sgn > 0 ? 'dương' : 'âm'); out('pol', 'phân tử bị lệch: ' + f(100 * p(), 0) + '%'); }
      out('rod', sg(st.sgn * st.qr) + ' đơn vị');
      var dd = st.d + 0.5, S = (g.qn / (dd * dd) + g.qf / ((dd + 2) * (dd + 2))) * st.sgn;
      out('f', st.qr <= 0 ? 'không có (thanh hết điện tích)' : Math.abs(S) < 0.02 ? 'gần như bằng 0' : S < 0 ? 'hút' : 'đẩy');
      cur.S = S;
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (first) { fitTo(B, -7.5, 4, 5.5, -4); first = false; }
      var isM = function () { return st.obj === 'metal'; };
      var cx = function () { return 0; };
      board.create('circle', [[0, 0], 1.5], { strokeColor: C.green, fillColor: C.fillGreen, strokeWidth: 3, fixed: true, highlight: false, visible: isM });
      board.create('polygon', [[-1.5, -1.0], [1.5, -1.0], [1.5, 1.0], [-1.5, 1.0]], { borders: { strokeColor: C.orange }, fillColor: C.fillOrange, fixed: true, highlight: false, vertices: { visible: false }, visible: function () { return st.obj === 'diel'; } });
      var rx = function () { return -1.5 - st.d; };
      board.create('segment', [[function () { return rx() - 3.6; }, 0], [rx, 0]], { strokeColor: C.purple, strokeWidth: 14, fixed: true, highlight: false });
      for (var i = 0; i < 5; i++) (function (i) {
        board.create('text', [function () { return rx() - 0.5 - i * 0.7 - 0.12; }, -0.2, function () { return st.qr > 0 ? (st.sgn > 0 ? '+' : '−') : ''; }], { fontSize: 20, color: C.text, fixed: true, strokeColor: '#ffffff' });
      })(i);
      board.create('segment', [[0, -1.5], [0, -2.6]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false, visible: function () { return isM() && st.grounded; } });
      board.create('segment', [[-0.6, -2.6], [0.6, -2.6]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return isM() && st.grounded; } });
      board.create('segment', [[-0.4, -2.85], [0.4, -2.85]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return isM() && st.grounded; } });
      board.create('segment', [[-0.2, -3.1], [0.2, -3.1]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return isM() && st.grounded; } });
      board.create('text', [0.8, -3.0, 'đất'], { fontSize: 13, color: C.muted, fixed: true, visible: function () { return isM() && st.grounded; } });
      ION.forEach(function (q) { board.create('text', [function () { return isM() ? q[0] - 0.12 : q[0] * 1.15 - 0.12; }, function () { return q[1] - 0.15; }, '+'], { fontSize: 20, color: C.red, fixed: true }); });
      for (var j = 0; j < 6; j++) (function (j) {
        board.create('text', [function () { return NEAR[j][0] - 0.1; }, function () { return NEAR[j][1] - 0.15; }, '−'], { fontSize: 22, color: C.blue, fixed: true, visible: function () { return isM() && j < cur.near; } });
        board.create('text', [function () { return FAR[j][0] - 0.1; }, function () { return FAR[j][1] - 0.15; }, '−'], { fontSize: 22, color: C.blue, fixed: true, visible: function () { return isM() && j < cur.far; } });
      })(j);
      ION.forEach(function (q) { board.create('text', [function () { return q[0] * 1.15 - 0.1 + (st.sgn > 0 ? -1 : 1) * 0.5 * p(); }, function () { return q[1] - 0.45; }, '−'], { fontSize: 22, color: C.blue, fixed: true, visible: function () { return st.obj === 'diel'; } }); });
      board.create('text', [-6.9, 3.5, 'đỏ + : điện tích dương cố định (hạt nhân/ion) · xanh − : electron'], { fontSize: 12, color: C.muted, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, near: cur.near, far: cur.far, net: cur.net, qn: cur.qn, qf: cur.qf, S: cur.S, p: p(), k: kk() }; };
  });
})();
