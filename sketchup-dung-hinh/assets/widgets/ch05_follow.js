/* ch05_follow.js — Follow Me quanh mặt trên khối hộp: chọn đường dẫn, phía đặt mặt cắt. */
(function () {
  'use strict';
  GeoWidget.register('ch05_follow', function (ui, el) {
    var st = { path: 'loop', inside: false, w: 300, h: 300, L: 4000, D: 2600 };
    var S = GeoWidget.scene3d(ui, { cam: [4.4, 3.2, 6.2], aria: 'Phào chỉ chạy quanh đỉnh khối hộp' }), g = null;
    function profile(w, h) {
      var p = [[0, 0], [w * 0.2, 0], [w * 0.2, h * 0.18], [w * 0.38, h * 0.18], [w * 0.38, h * 0.36]], i;
      for (i = 1; i <= 6; i++) { var t = i / 6 * Math.PI / 2; p.push([w * 0.38 + w * 0.62 * (1 - Math.cos(t)), h * 0.36 + h * 0.44 * Math.sin(t)]); }
      p.push([w, h], [0, h]); return p;
    }
    function draw() {
      var L = st.L / 1000, D = st.D / 1000, w = st.w / 1000, h = st.h / 1000, H = 2;
      var len = st.path === 'loop' ? 2 * (st.L + st.D) : st.path === 'three' ? st.L + 2 * st.D : st.L;
      out('how', st.path === 'loop' ? 'chọn mặt trên (hoặc 4 cạnh)' : st.path === 'three' ? 'chọn 3 cạnh liền nhau' : 'chọn 1 cạnh');
      out('len', SK.f(len / 1000, 2) + ' m');
      out('res', st.inside ? 'phào chui vào trong khối: mặt cắt đặt sai phía' : 'phào đua ra ngoài ' + st.w + ' mm');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var x0 = -L / 2, x1 = L / 2, y0 = -D / 2, y1 = D / 2, z = H - h;
      SK.box(S, g, [x0, y0, 0], [x1, y1, H], st.inside ? { opacity: 0.3 } : { color: 0xe9e6dc });
      var path = st.path === 'loop' ? [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] : st.path === 'three' ? [[x0, y1], [x0, y0], [x1, y0], [x1, y1]] : [[x0, y0], [x1, y0]];
      var pr = profile(w, h).map(function (q) { return [st.inside ? -q[0] : q[0], q[1]]; });
      SK.follow(S, g, pr, path.map(function (p) { return [p[0], p[1], z]; }), { close: st.path === 'loop', color: 0x9fb4cc, angle: 30 });
      SK.poly(S, g, path.map(function (p) { return [p[0], p[1], H + 0.004]; }), { close: st.path === 'loop', color: 0x0050ff });
      SK.poly(S, g, pr.map(function (q) { return [x0, y0 - q[0] - 0.001, z + q[1]]; }), { close: true, color: 0xf08c00 });
    }
    if (S) S.setView(2.9, -1, { reset: true });
    function redo() { draw(); }
    ui.select({ label: 'Đường dẫn chọn trước', value: st.path, options: [['loop', 'Vòng kín quanh mặt trên'], ['three', 'Ba cạnh'], ['one', 'Một cạnh']], onChange: function (v) { st.path = v; redo(); } });
    ui.slider({ label: 'Bề đua mặt cắt (mm)', min: 50, max: 600, step: 10, value: st.w, onInput: function (v) { st.w = v; redo(); } });
    ui.slider({ label: 'Cao mặt cắt (mm)', min: 100, max: 700, step: 10, value: st.h, onInput: function (v) { st.h = v; redo(); } });
    ui.slider({ label: 'Dài khối (mm)', min: 1500, max: 6000, step: 100, value: st.L, onInput: function (v) { st.L = v; redo(); } });
    ui.checkbox('Lỗi: mặt cắt quay vào trong khối', st.inside, function (v) { st.inside = v; redo(); });
    var out = ui.readout([['how', 'Bước 1: chọn'], ['len', 'Dài đường dẫn'], ['res', 'Kết quả']]);
    draw(); el.__debug = function () { return st; };
  });
})();
