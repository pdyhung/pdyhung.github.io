/* ch04_dung_luong.js — Số mặt trong mô hình so với lượng hình học phải lưu: component dùng chung so với hình rời (3D, sk3d). Dung lượng là mô hình ước lượng ví dụ. */
(function () {
  'use strict';
  GeoWidget.register('ch04_dung_luong', function (ui, el) {
    var f = SK.f;
    var st = { n: 40, faces: 100, mode: 'com', one: false, speed: 20 };
    var S = GeoWidget.scene3d(ui, { cam: [2.2, 3.2, 4.2], aria: 'Nhiều ghế giống nhau xếp thành hàng' }), g = null;
    function calc() {
      var total = st.n * st.faces, stored = st.mode === 'com' ? st.faces : total;
      var mb = (500000 + stored * 150 + st.n * 300) / 1e6;
      return { total: total, stored: stored, mb: mb, save: mb / st.speed, blocks: st.one ? 1 : st.n, per: st.one ? total : st.faces };
    }
    function draw() {
      var r = calc();
      out('total', f(r.total, 0) + ' mặt (Statistics, tích Show nested components)');
      out('stored', f(r.stored, 0) + ' mặt phải lưu');
      out('mb', '≈ ' + f(r.mb, 2) + ' MB');
      out('save', '≈ ' + f(r.save, 2) + ' giây mỗi lần ghi');
      out('per', f(r.per, 0) + ' mặt/khối (' + r.blocks + ' khối)' + (st.one ? '. Một khối khổng lồ: khó chọn, khó ẩn, sửa là giật!' : ''));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var cols = Math.ceil(Math.sqrt(st.n * 1.4)), rows = Math.ceil(st.n / cols), d = 0.8;
      var W = cols * d, D = rows * d;
      S.setView(Math.max(W, D) * 0.62 + 0.4, -0.5, {});
      var G = new THREE.Group(); G.position.y = -0.4; g.add(G);
      for (var i = 0; i < st.n; i++) {
        var x = -W / 2 + (i % cols) * d, y = -D / 2 + Math.floor(i / cols) * d;
        var c = st.one ? 0xadb5bd : st.mode === 'com' ? 0x8a63d2 : [0xf08c00, 0x2f9e44, 0x1f5fe0, 0xd6336c, 0x0ca678, 0xf59f00, 0x7048e8][i % 7];
        SK.box(S, G, [x, y, 0.3], [x + 0.5, y + 0.5, 0.4], { color: c, edges: st.n <= 60 });
        SK.box(S, G, [x, y + 0.42, 0.4], [x + 0.5, y + 0.5, 0.85], { color: c, edges: st.n <= 60 });
        SK.box(S, G, [x + 0.04, y + 0.04, 0], [x + 0.12, y + 0.12, 0.3], { color: c, edges: false });
        SK.box(S, G, [x + 0.38, y + 0.38, 0], [x + 0.46, y + 0.46, 0.3], { color: c, edges: false });
      }
      if (st.one) SK.bbox(S, G, [-W / 2 - 0.1, -D / 2 - 0.1, 0], [W / 2 - 0.2, D / 2 - 0.2, 0.95]);
    }
    var a = ui.group('Phòng nhiều ghế giống nhau');
    ui.number({ label: 'Số ghế', value: st.n, min: 1, max: 200, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, a);
    ui.number({ label: 'Số mặt mỗi ghế', value: st.faces, min: 6, max: 20000, step: 10, onChange: function (v) { st.faces = Math.round(v); draw(); } }, a);
    SK.selectIn(ui, { label: 'Cách tạo bản sao', value: st.mode, options: [['com', 'Component (chung định nghĩa)'], ['free', 'Hình học riêng từng ghế']], onChange: function (v) { st.mode = v; draw(); } }, a);
    ui.checkbox('Lỗi: gom cả phòng thành một khối', false, function (v) { st.one = v; draw(); }, a);
    ui.number({ label: 'Tốc độ ghi ổ đĩa (MB/s, ví dụ)', value: st.speed, min: 1, max: 500, step: 1, onChange: function (v) { st.speed = v; draw(); } }, a);
    var out = ui.readout([['total', 'Faces trong mô hình'], ['stored', 'Hình học lưu trong tệp'], ['mb', 'Dung lượng (ước lượng ví dụ)'], ['save', 'Thời gian auto-save'], ['per', 'Độ lớn mỗi khối']]);
    draw();
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
