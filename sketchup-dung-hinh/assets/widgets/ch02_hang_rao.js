/* ch02_hang_rao.js — Hàng rào đủ cột 4 góc: copy tới góc đối diện rồi /n; lỗi bắt nhầm điểm làm cột lòi ra ngoài. */
(function () {
  'use strict';
GeoWidget.register('ch02_hang_rao', function (ui, el) {
    var f = SK.f, st = { n: 15, side: 10000, bad: false };
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 3.8, 4.6], aria: 'Hàng rào quanh khu đất vuông' }), g = null;
    var G0 = ui.group('Đề bài');
    ui.number({ label: 'Số cột mỗi cạnh (kể cả 2 góc)', value: st.n, min: 2, max: 30, step: 1, onChange: function (v) { st.n = Math.round(v); draw(false); } }, G0);
    ui.number({ label: 'Cạnh đất (mm)', value: st.side, min: 4000, max: 12000, step: 500, onChange: function (v) { st.side = v; draw(false); } }, G0);
    ui.checkbox('Lỗi: bắt điểm góc TRONG của cột (không phải góc ngoài)', st.bad, function (v) { st.bad = v; draw(false); });
    var out = ui.readout([['cmd', 'Gõ'], ['step', 'Bước tim – tim'], ['clear', 'Thông thủy'], ['total', 'Tổng số cột 4 cạnh'], ['kq', 'Cột góc cuối']]);
    function draw(reset) {
      var k = st.n - 1, L = st.side, travel = st.bad ? L : L - 200, step = travel / k;
      out('cmd', '/' + k); out('step', f(step, 1) + ' mm'); out('clear', f(step - 200, 1) + ' mm');
      out('total', 4 * k + ' (4 × ' + st.n + ' − 4)');
      out('kq', st.bad ? 'Lòi ra ngoài đất 200 mm (cột đỏ)' : 'Nằm trọn trong đất, khít góc');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var s = L / 1000;
      S.setView(s * 0.94, -1, { reset: reset, noGrid: true, targetY: -0.5 });
      var G = new THREE.Group(); G.position.set(-s / 2, -0.7, s / 2); g.add(G);
      SK.face(S, G, [[0, 0, 0], [s, 0, 0], [s, s, 0], [0, s, 0]], { color: 0xdde5d5 });
      var w = 0.2, H = 1.4, seen = {};
      for (var i = 0; i <= k; i++) {
        var t = i * step / 1000;
        [[t, 0], [t, s - w], [0, t], [s - w, t]].forEach(function (p) {
          var key = p[0].toFixed(3) + '_' + p[1].toFixed(3); if (seen[key]) return; seen[key] = 1;
          var over = p[0] + w > s + 0.001 || p[1] + w > s + 0.001;
          SK.box(S, G, [p[0], p[1], 0], [p[0] + w, p[1] + w, H], { color: over ? 0xe5534b : 0xffffff });
        });
      }
      SK.dim(S, G, [0, 0, 0], [s, 0, 0], f(L, 0), [0, -0.9, 0]);
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
