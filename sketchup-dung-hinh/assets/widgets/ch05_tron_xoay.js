/* ch05_tron_xoay.js — Follow Me quanh đường tròn: cầu, bình, vành khuyên; lỗi mặt cắt cắt qua trục. */
(function () {
  'use strict';
  GeoWidget.register('ch05_tron_xoay', function (ui, el) {
    var st = { kind: 'cau', seg: 24, psec: 12 };
    var S = GeoWidget.scene3d(ui, { cam: [3.6, 2.8, 5.2], aria: 'Khối tròn xoay' }), g = null;
    function prof() {
      var p = [], i, m = st.psec, t;
      if (st.kind === 'cau') { for (i = 0; i <= m; i++) { t = -Math.PI / 2 + Math.PI * i / m; p.push([Math.max(0.001, Math.cos(t)), Math.sin(t)]); } }
      else if (st.kind === 'vanh') { for (i = 0; i <= m; i++) { t = 2 * Math.PI * i / m; p.push([1.2 + 0.35 * Math.cos(t), 0.35 * Math.sin(t)]); } }
      else if (st.kind === 'binh') p = [[0.001, -1.2], [0.55, -1.2], [0.85, -0.7], [0.9, -0.2], [0.6, 0.3], [0.3, 0.65], [0.3, 0.95], [0.5, 1.2]];
      else { for (i = 0; i <= m; i++) { t = 2 * Math.PI * i / m; p.push([0.35 * Math.cos(t), Math.sin(t)]); } }
      return p;
    }
    function draw() {
      var p = prof(), bad = st.kind === 'sai', faces = (p.length - 1) * st.seg;
      out('pr', st.kind === 'cau' ? 'nửa hình tròn (một phía trục)' : st.kind === 'vanh' ? 'hình tròn cách trục' : st.kind === 'binh' ? 'đường sinh tự vẽ' : 'cả hình tròn nằm đè lên trục');
      out('n', (p.length - 1) + ' đoạn × ' + st.seg + ' đoạn'); out('faces', 'khoảng ' + faces + ' mặt');
      out('res', bad ? 'hai nửa quét chồng lên nhau: mặt trùng, lỗi' : 'khối sạch');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      SK.lathe(S, g, p, [0, 0, 0], { seg: st.seg, color: bad ? 0xf4a261 : 0xcfdbea, angle: 1 });
      var cut = p.map(function (q) { return [q[0] * 1.004, -0.004, q[1]]; });
      SK.poly(S, g, cut, { color: 0xf08c00 });
      g.add(S.line(SK.P(0, 0, -1.7), SK.P(0, 0, 1.7), { color: 0x1f5fe0, dashed: true }));
      var ring = [], r = st.kind === 'vanh' ? 1.2 : 0.9, i; for (i = 0; i <= st.seg; i++) ring.push([r * Math.cos(2 * Math.PI * i / st.seg), r * Math.sin(2 * Math.PI * i / st.seg), -1.6]);
      SK.poly(S, g, ring, { color: 0x0050ff });
    }
    if (S) S.setView(2.5, -1.7, { reset: true });
    ui.select({ label: 'Mặt cắt (biên dạng)', value: st.kind, options: [['cau', 'Nửa tròn → quả cầu'], ['binh', 'Đường sinh → bình hoa'], ['vanh', 'Tròn cách trục → vành khuyên'], ['sai', 'Lỗi: cả hình tròn qua trục']], onChange: function (v) { st.kind = v; draw(); } });
    ui.slider({ label: 'Số đoạn đường dẫn tròn', min: 6, max: 72, step: 1, value: st.seg, onInput: function (v) { st.seg = v; draw(); } });
    ui.slider({ label: 'Số đoạn của biên dạng cong', min: 4, max: 36, step: 1, value: st.psec, onInput: function (v) { st.psec = v; draw(); } });
    var out = ui.readout([['pr', 'Biên dạng'], ['n', 'Số đoạn'], ['faces', 'Số mặt'], ['res', 'Kết quả']]);
    draw(); el.__debug = function () { return st; };
  });
})();
