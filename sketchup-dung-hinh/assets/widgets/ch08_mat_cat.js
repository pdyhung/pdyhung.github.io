/* ch08_mat_cat.js — Mặt cắt trong SketchUp: cấp model cắt tất cả, cấp component chỉ cắt trong component; Alt+P, Alt+O, Hide (K). sk3d, mét. */
(function () {
  'use strict';
  GeoWidget.register('ch08_mat_cat', function (ui, el) {
    var f = SK.f;
    var st = { y: 0, show: true, cut: true, hidden: false, comp: false, cx: 7 };
    var S = GeoWidget.scene3d(ui, { cam: [-4.2, 4.6, 6.6], aria: 'Ngôi nhà và khối nhà xe bị cắt bởi mặt phẳng cắt' }), g = null, first = true;
    function visible() { return st.show && !st.hidden; }
    function draw() {
      var T = window.THREE;
      out('plane', st.hidden ? 'đã Hide (K)' : (st.show ? 'đang thấy' : 'tắt hiển thị (Alt+P)'));
      out('cut', st.cut ? 'đang cắt tại y = ' + f(st.y) + ' m' : 'đã tắt: nhà nguyên vẹn');
      out('comp', st.comp ? 'chỉ cắt nhà xe, x = ' + f(st.cx) + ' m' : 'chưa có');
      out('tip', st.cut && !visible() ? 'Mất hình: đang cắt mà không thấy mặt cắt' : '—');
      if (!S) return;
      if (g) S.dispose(g); g = new T.Group(); g.position.x = -2; S.scene.add(g);
      S.setView(6 * (ui.stage.clientWidth < 420 ? 1.3 : 1), 0, { reset: first, targetY: 1.6 }); first = false;
      var main = st.cut ? [new T.Plane(new T.Vector3(0, 0, -1), -(st.y))] : [];
      /* điểm (x,y,z) → Three (x, z, -y): giữ phần y >= st.y nghĩa là -zT >= st.y */
      var comp = st.cut && st.comp ? [new T.Plane(new T.Vector3(-1, 0, 0), st.cx - 2)] : [];
      var house = new T.Group(), car = new T.Group(); g.add(house); g.add(car);
      var boxes = [];
      function bx(a, b, col) { SK.box(S, house, a, b, { color: col }); boxes.push([a, b]); }
      bx([-4, -3, 0], [4, 3, 0.2], 0xcfd4da);
      bx([-4, -3, 0.2], [-3.75, 3, 3], 0xf1efe9); bx([3.75, -3, 0.2], [4, 3, 3], 0xf1efe9);
      bx([-3.75, 2.75, 0.2], [3.75, 3, 3], 0xf1efe9);
      bx([-3.75, -3, 0.2], [-2.6, -2.75, 3], 0xf1efe9); bx([-1.4, -3, 0.2], [1, -2.75, 3], 0xf1efe9); bx([2.6, -3, 0.2], [3.75, -2.75, 3], 0xf1efe9);
      bx([-2.6, -3, 2.3], [-1.4, -2.75, 3], 0xf1efe9); bx([1, -3, 2.3], [2.6, -2.75, 3], 0xf1efe9); bx([1, -3, 0.2], [2.6, -2.75, 1], 0xf1efe9);
      bx([-4, -3, 3], [4, 3, 3.2], 0xcfd4da);
      bx([-0.2, -2.75, 0.2], [0, 2.75, 3], 0xe9d8c3);
      SK.box(S, house, [1.2, 0.5, 0.2], [2.8, 2.2, 0.8], { color: 0xb0793f });
      [[[-4.4, -3.4, 3.2], [4.4, -3.4, 3.2], [4.4, 0, 5.9], [-4.4, 0, 5.9]], [[4.4, 3.4, 3.2], [-4.4, 3.4, 3.2], [-4.4, 0, 5.9], [4.4, 0, 5.9]]].forEach(function (p) { SK.face(S, house, p, { color: 0x9a6a5a }); });
      SK.box(S, car, [5.6, -2, 0], [8.4, 2, 0.2], { color: 0xcfd4da });
      SK.box(S, car, [5.6, -2, 0.2], [5.8, 2, 2.4], { color: 0xf1efe9 }); SK.box(S, car, [8.2, -2, 0.2], [8.4, 2, 2.4], { color: 0xf1efe9 });
      SK.box(S, car, [5.6, -2, 2.4], [8.4, 2, 2.6], { color: 0x5c6470 });
      SK.box(S, car, [6.2, -1.2, 0.5], [7.8, 1.2, 1.3], { color: 0x3b6fb0 });
      function clip(grp, planes) { grp.traverse(function (o) { if (o.material) { o.material.clippingPlanes = planes; o.material.needsUpdate = true; } }); }
      clip(house, main); clip(car, main.concat(comp));
      if (st.cut) boxes.forEach(function (b) {
        if (b[0][1] < st.y && b[1][1] > st.y) SK.poly(S, g, [[b[0][0], st.y, b[0][2]], [b[1][0], st.y, b[0][2]], [b[1][0], st.y, b[1][2]], [b[0][0], st.y, b[1][2]]], { close: true, color: 0x111111 });
      });
      if (visible()) SK.poly(S, g, [[-5, st.y, -0.2], [9, st.y, -0.2], [9, st.y, 6.3], [-5, st.y, 6.3]], { close: true, color: 0xf08c00 });
      if (st.comp && st.show) SK.poly(S, g, [[st.cx, -2.6, -0.1], [st.cx, 2.6, -0.1], [st.cx, 2.6, 3.2], [st.cx, -2.6, 3.2]], { close: true, color: 0xf08c00 });
    }
    ui.slider({ label: 'Vị trí mặt cắt cấp model (trục xanh lá)', min: -3.5, max: 3, step: 0.25, value: st.y, decimals: 2, unit: ' m', onInput: function (v) { st.y = v; draw(); } });
    ui.checkbox('Section Planes: hiện mặt phẳng cắt (Alt+P)', st.show, function (v) { st.show = v; draw(); });
    ui.checkbox('Section Cuts: cho phép cắt (Alt+O)', st.cut, function (v) { st.cut = v; draw(); });
    var hideBox = ui.checkbox('Đã Hide mặt cắt cấp model (K); bỏ tích = Unhide', st.hidden, function (v) { st.hidden = v; draw(); });
    ui.checkbox('Thêm mặt cắt bên trong component nhà xe', st.comp, function (v) { st.comp = v; draw(); });
    ui.slider({ label: 'Vị trí mặt cắt trong nhà xe (trục đỏ)', min: 5.9, max: 8.3, step: 0.1, value: st.cx, decimals: 1, unit: ' m', onInput: function (v) { st.cx = v; draw(); } });
    var out = ui.readout([['plane', 'Mặt phẳng cắt'], ['cut', 'Hiệu lực cắt'], ['comp', 'Mặt cắt trong component'], ['tip', 'Chẩn đoán']]);
    draw();
    el.__debug = function () { return Object.assign({}, st, { visible: visible() }); };
  });
})();
