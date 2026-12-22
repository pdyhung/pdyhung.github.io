/* ch05_mang_tron.js — Mảng tròn: Rotate + Ctrl rồi gõ /n (chia) hoặc xn (nhân). Đếm cả khối trùng. */
(function () {
  'use strict';
  GeoWidget.register('ch05_mang_tron', function (ui, el) {
    var st = { mode: 'x', total: 360, n: 16, step: 360 / 17 };
    var S = GeoWidget.scene3d(ui, { cam: [0.5, 8.6, 4.2], aria: 'Các khối xếp quanh một tâm' }), g = null;
    function angles() {
      var a = [], i;
      if (st.mode === 'd') for (i = 0; i <= st.n; i++) a.push(st.total * i / st.n);
      else for (i = 0; i <= st.n; i++) a.push(st.step * i);
      return a;
    }
    function draw() {
      var a = angles(), seen = [], dup = [];
      a.forEach(function (x) { var m = ((x % 360) + 360) % 360, hit = seen.some(function (y) { var d = Math.abs(m - y); return Math.min(d, 360 - d) < 0.6; }); dup.push(hit); if (!hit) seen.push(m); });
      var nd = dup.filter(Boolean).length, step = st.mode === 'd' ? st.total / st.n : st.step;
      out('cmd', st.mode === 'd' ? 'quay ' + SK.f(st.total, 1) + '° rồi gõ /' + st.n : 'quay ' + SK.f(st.step, 2) + '° rồi gõ x' + st.n);
      out('step', SK.f(step, 2) + '°'); out('all', a.length + ' đối tượng'); out('see', seen.length + ' vị trí');
      out('dup', nd ? nd + ' khối nằm chồng (tô cam): phải xóa' : 'không có khối trùng');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      a.forEach(function (x, i) {
        var G = new THREE.Group(); SK.box(S, G, [2.1, -0.19, 0], [2.85, 0.19, 0.25], { color: dup[i] ? 0xf08c00 : (i === 0 ? 0x74b9ff : 0xffffff) });
        if (dup[i]) G.position.y = 0.27;
        G.rotation.y = x * Math.PI / 180; g.add(G);
      });
      SK.poly(S, g, [[-0.25, 0, 0], [0.25, 0, 0]], { color: 0xd92d20 }); SK.poly(S, g, [[0, -0.25, 0], [0, 0.25, 0]], { color: 0x2f9e44 });
    }
    if (S) S.setView(3.9, 0, { reset: true });
    ui.select({ label: 'Cách gõ sau khi quay-copy', value: st.mode, options: [['x', 'xn: nhân theo bước'], ['d', '/n: chia tổng góc']], onChange: function (v) { st.mode = v; sn.set(st.n = v === 'd' ? 17 : 16); draw(); } });
    var sn = ui.slider({ label: 'Số n', min: 1, max: 36, step: 1, value: st.n, onInput: function (v) { st.n = v; draw(); } });
    ui.slider({ label: 'Góc một bước, dùng cho xn (độ)', min: 5, max: 120, step: 0.01, value: +st.step.toFixed(2), decimals: 2, onInput: function (v) { st.step = v; draw(); } });
    ui.slider({ label: 'Tổng góc, dùng cho /n (độ)', min: 30, max: 360, step: 1, value: st.total, onInput: function (v) { st.total = v; draw(); } });
    var out = ui.readout([['cmd', 'Lệnh đã làm'], ['step', 'Góc giữa hai khối'], ['all', 'Trong mô hình'], ['see', 'Mắt nhìn thấy'], ['dup', 'Kiểm tra']]);
    draw(); el.__debug = function () { return st; };
  });
})();
