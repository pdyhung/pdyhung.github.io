(function () {
  'use strict';
  /* Mặt cắt chữ nhật 50 × 120 mm, vật liệu đàn hồi – dẻo σY = 250 MPa: lõi đàn hồi, ứng suất dư */
  GeoWidget.register('ch04_uon_deo', function (ui, el) {
    var b = 50, h = 120, c = 60, sY = 250, I = b * Math.pow(h, 3) / 12, MY = sY * I / c;
    var D = { m: 40 / 30, un: false };
    var st = Object.assign({}, D);
    var sm = ui.slider({ label: 'Tỉ số M / M_Y', min: 0, max: 1.49, step: 0.01, value: st.m, decimals: 2, onInput: function (v) { st.m = v; redraw(); } });
    var cu = ui.checkbox('Dỡ tải (xem ứng suất dư)', st.un, function (v) { st.un = v; redraw(); });
    var row = ui.row();
    ui.button(row, 'M = 1', function () { st.m = 1; sm.set(1); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sm.set(st.m); cu.checked = false; redraw(); }, 'btn secondary');
    var out = ui.readout([['M', 'Mômen M'], ['y', 'Nửa bề dày lõi đàn hồi y_Y'], ['k', 'Độ cong so với lúc vừa chảy ρ_Y/ρ'], ['r', 'Ứng suất dư ở thớ ngoài']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.5, 3, 5.5, -3], axis: false, grid: false, keepAspect: false, ratio: 0.58, maxH: 380,
      hint: 'Trái: mặt cắt (vùng dẻo màu cam). Phải: σ theo chiều cao; đỏ là ứng suất dư', aria: 'Vùng dẻo trên mặt cắt và biểu đồ ứng suất' });
    function yY(m) { return m <= 1 ? c : c * Math.sqrt(3 * (1 - m / 1.5)); }
    function sig(y, m) { var yy = yY(m); if (m <= 1) return -m * sY * y / c; return Math.abs(y) >= yy ? -sY * Math.sign(y) : -sY * y / yy; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), m = st.m, yy = yY(m), s = 4.4 / h;
      var Y = function (y) { return y * s; }, xs = -3.2, hw = b * s / 2 * 1.6;
      M.poly([[xs - hw, Y(-c)], [xs + hw, Y(-c)], [xs + hw, Y(c)], [xs - hw, Y(c)]], { fill: C.orange, color: C.text, width: 1.5 });
      M.poly([[xs - hw, Y(-Math.min(yy, c))], [xs + hw, Y(-Math.min(yy, c))], [xs + hw, Y(Math.min(yy, c))], [xs - hw, Y(Math.min(yy, c))]], { fill: C.fillBlue, color: C.blue, width: 1 });
      M.text([xs, 0], 'đàn hồi', { color: C.blue, size: 12 });
      if (m > 1) { M.text([xs + hw + 0.15, Y(c) - 0.2], 'dẻo', { color: C.orange, size: 12, ax: 'left' }); M.text([xs + hw + 0.15, Y(-c) + 0.2], 'dẻo', { color: C.orange, size: 12, ax: 'left' }); }
      var x0 = 2.2, k = 2.2 / sY, i, pts = [[x0, Y(-c)]];
      M.line([x0, Y(-c) - 0.2], [x0, Y(c) + 0.2], { color: C.muted, width: 1 });
      M.line([x0 - sY * k, Y(-c) - 0.1], [x0 - sY * k, Y(c) + 0.1], { color: C.border, width: 1, dash: 2 });
      M.line([x0 + sY * k, Y(-c) - 0.1], [x0 + sY * k, Y(c) + 0.1], { color: C.border, width: 1, dash: 2 });
      M.text([x0 + sY * k, Y(c) + 0.35], 'σ_Y', { color: C.muted, size: 11 }); M.text([x0 - sY * k, Y(c) + 0.35], '−σ_Y', { color: C.muted, size: 11 });
      for (i = 0; i <= 60; i++) { var y = -c + h * i / 60; pts.push([x0 + sig(y, m) * k, Y(y)]); }
      pts.push([x0, Y(c)]);
      M.poly(pts, { fill: C.fillBlue, color: C.blue, width: 2 });
      if (st.un) {
        var Mm = m * MY, rp = [];
        for (i = 0; i <= 60; i++) { var y2 = -c + h * i / 60; rp.push([x0 + (sig(y2, m) + Mm * y2 / I) * k, Y(y2)]); }
        board.create('curve', [rp.map(function (p) { return p[0]; }), rp.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false });
      }
      M.text([x0, Y(-c) - 0.45], 'kéo ở dưới, nén ở trên', { color: C.muted, size: 11 });
    }
    function redraw() {
      var m = st.m, yy = yY(m);
      out('M', GeoWidget.fmt(m * MY / 1e6, 2) + ' kN·m (M_Y = 30; M_p = 45)');
      out('y', m <= 1 ? 'cả mặt cắt còn đàn hồi' : GeoWidget.fmt(yy, 1) + ' mm');
      out('k', GeoWidget.fmt(m <= 1 ? m : c / yy, 2));
      out('r', st.un ? GeoWidget.fmt(Math.min(1, m) * sY - m * sY, 1) + ' MPa (thớ trước kia chịu kéo)' : '(bật "Dỡ tải")');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
