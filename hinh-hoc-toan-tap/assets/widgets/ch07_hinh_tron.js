(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_hinh_tron', function (ui, el) {
    var D = { r: 3, n: 12 };
    var st = { r: D.r, n: D.n, arr: false };
    var sr = ui.slider({ label: 'Bán kính r', min: 1, max: 4, step: 0.5, value: st.r, decimals: 1, onInput: function (v) { st.r = v; rebuild(); } });
    var sn = ui.slider({ label: 'Số hình quạt n (chẵn)', min: 4, max: 60, step: 2, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v / 2) * 2; rebuild(); } });
    var row = ui.row();
    ui.checkbox('Cắt và xếp các hình quạt', st.arr, function (v) { st.arr = v; rebuild(); }, row);
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.r = D.r; st.n = D.n; st.arr = false; sr.set(D.r); sn.set(D.n); rebuild(); }, 'btn secondary');
    var out = ui.readout([['C', 'Chu vi C = 2πr'], ['S', 'Diện tích S = πr²'], ['w', 'Chiều dài hình xếp (xấp xỉ)'], ['hh', 'Chiều cao hình xếp (xấp xỉ)'], ['prod', 'Dài × cao (xấp xỉ S)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10.5, 15, -1.5], axis: false, grid: false, aria: 'Hình tròn cắt thành các hình quạt rồi xếp thành hình gần như chữ nhật' });
    function refresh() {
      var r = st.r, n = st.n, hf = Math.PI / n;
      var w = n * r * Math.sin(hf), hh = r * Math.cos(hf);
      out('C', f3(2 * Math.PI * r));
      out('S', f3(Math.PI * r * r));
      out('w', st.arr ? f3(w) + ' (≈ πr = ' + f3(Math.PI * r) + ')' : 'xếp lại để xem');
      out('hh', st.arr ? f3(hh) + ' (≈ r = ' + f3(r) + ')' : 'xếp lại để xem');
      out('prod', st.arr ? f3(w * hh) : 'xếp lại để xem');
    }
    function rebuild() { refresh(); if (B && B.board) B.build(draw); }
    function sector(cx, cy, mid, hf, r, k) {
      var pts = [[cx, cy]], m = Math.max(3, Math.ceil(48 / st.n));
      for (var i = 0; i <= m; i++) { var a = mid - hf + 2 * hf * i / m; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      return pts;
    }
    function draw(board, C) {
      var n = st.n, r = st.r, hf = Math.PI / n, k;
      for (k = 0; k < n; k++) {
        var col = k % 2 ? [C.fillOrange, C.orange] : [C.fillBlue, C.blue], pts;
        if (!st.arr) pts = sector(5, 4.5, 2 * hf * k, hf, r);
        else if (k % 2 === 0) pts = sector(1.5 + k * r * Math.sin(hf), 2.5, Math.PI / 2, hf, r);
        else pts = sector(1.5 + k * r * Math.sin(hf), 2.5 + r * Math.cos(hf), -Math.PI / 2, hf, r);
        board.create('polygon', pts, { fillColor: col[0], fillOpacity: 0.95, borders: { strokeColor: col[1], strokeWidth: 1.2 }, vertices: { visible: false }, highlight: false, fixed: true });
      }
      if (st.arr) {
        T(board, C, 1.5 + n * r * Math.sin(hf) / 2, 1.2, 'dài ≈ πr ≈ ' + f(Math.PI * r));
        T(board, C, 0.8, 2.5 + r / 2, 'r', 'right');
      } else {
        T(board, C, 5, 4.5 - r - 0.8, 'chia thành ' + n + ' hình quạt');
      }
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
