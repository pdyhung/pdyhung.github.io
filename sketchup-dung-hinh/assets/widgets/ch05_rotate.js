/* ch05_rotate.js — Rotate: khóa trục bằng phím mũi tên, tâm quay, gõ số góc hoặc rê chuột. */
(function () {
  'use strict';
  var D = [1.2, 0.4, 1.6];
  GeoWidget.register('ch05_rotate', function (ui, el) {
    var st = { axis: 'z', ang: 90, pivot: 'corner', copy: true, drag: false };
    var S = GeoWidget.scene3d(ui, { cam: [4.6, 4.2, 5.6], aria: 'Khối hộp quay quanh một trục' }), g = null;
    var AX = { x: { v: [1, 0, 0], c: 0xd92d20, n: 'đỏ (phím →)' }, y: { v: [0, 0, -1], c: 0x2f9e44, n: 'xanh lá (phím ←)' }, z: { v: [0, 1, 0], c: 0x1f5fe0, n: 'xanh dương (phím ↑)' } };
    function real() { return st.drag ? +(st.ang - 1.3).toFixed(1) : st.ang; }
    function draw() {
      var a = real(), ax = AX[st.axis];
      var pv = st.pivot === 'corner' ? [0, 0, 0] : [D[0] / 2, D[1] / 2, D[2] / 2];
      var lech = 3000 * 2 * Math.sin(Math.abs(a - st.ang) * Math.PI / 360);
      out('axis', ax.n); out('ang', SK.f(a, 1) + '°'); out('pv', st.pivot === 'corner' ? 'góc dưới của khối' : 'giữa khối');
      out('err', st.drag ? 'lệch 1,3°: cánh dài 3000 mm hở ' + SK.f(lech, 0) + ' mm' : 'đúng số đã gõ');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      SK.axes(S, g, 2.2);
      function block(angle, o) {
        var G = new THREE.Group(); SK.box(S, G, [-pv[0], -pv[1], -pv[2]], [D[0] - pv[0], D[1] - pv[1], D[2] - pv[2]], o);
        G.position.fromArray(SK.P(pv[0], pv[1], pv[2])); G.quaternion.setFromAxisAngle(new THREE.Vector3().fromArray(ax.v), angle * Math.PI / 180); g.add(G);
      }
      if (st.copy) block(0, { color: 0xbcc4cc, opacity: 0.45 });
      block(a, { select: true });
      var ring = [], i;
      for (i = 0; i <= 48; i++) { var t = i / 48 * 2 * Math.PI, c = 0.55 * Math.cos(t), s = 0.55 * Math.sin(t); ring.push(st.axis === 'z' ? [pv[0] + c, pv[1] + s, pv[2]] : st.axis === 'x' ? [pv[0], pv[1] + c, pv[2] + s] : [pv[0] + c, pv[1], pv[2] + s]); }
      SK.poly(S, g, ring, { color: ax.c });
      var e = st.axis === 'z' ? [0, 0, 1.9] : st.axis === 'x' ? [1.9, 0, 0] : [0, 1.9, 0];
      g.add(S.line(SK.P(pv[0] - e[0], pv[1] - e[1], pv[2] - e[2]), SK.P(pv[0] + e[0], pv[1] + e[1], pv[2] + e[2]), { color: ax.c, dashed: true }));
    }
    if (S) S.setView(2.4, -1.7, { reset: true, targetY: 0.3 });
    ui.select({ label: 'Trục quay (khóa bằng mũi tên)', value: st.axis, options: [['z', '↑ xanh dương'], ['x', '→ đỏ'], ['y', '← xanh lá']], onChange: function (v) { st.axis = v; draw(); } });
    ui.select({ label: 'Tâm quay (cú bấm 1)', value: st.pivot, options: [['corner', 'Góc khối (như bản lề)'], ['mid', 'Giữa khối']], onChange: function (v) { st.pivot = v; draw(); } });
    ui.slider({ label: 'Góc (độ)', min: -180, max: 180, step: 1, value: st.ang, onInput: function (v) { st.ang = v; draw(); } });
    ui.checkbox('Bật copy (bấm Ctrl)', st.copy, function (v) { st.copy = v; draw(); });
    ui.checkbox('Lỗi hay gặp: rê chuột cho "gần đúng" mà không gõ số', st.drag, function (v) { st.drag = v; draw(); });
    var out = ui.readout([['axis', 'Trục quay'], ['pv', 'Tâm quay'], ['ang', 'Góc thực tế'], ['err', 'Độ chính xác']]);
    draw(); el.__debug = function () { return st; };
  });
})();
