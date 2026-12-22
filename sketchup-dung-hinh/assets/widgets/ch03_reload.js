/* ch03_reload.js — Reload thay mọi bản sao bằng tệp khác (giữ trục), Lock khung đỏ, sửa lệch trục bên trong (3D). */
(function () {
  'use strict';
  GeoWidget.register('ch03_reload', function (ui, el) {
    var st = { mau: 'cu', axis: 0, off: 0, lock: -1, msg: '' };
    var POS = [[-2.4, 0, 0], [-0.8, 0, 0], [0.8, 0, 0], [2.4, 0, 0]], cur = POS.map(function (p) { return p.slice(); });
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 2.6, 5.2], aria: 'Bốn ghế là bản sao của một component; ghế khóa có khung đỏ' }), g = null;
    function chair(G) {
      var wood = st.mau === 'cu' ? SK.COL.wood : 0x2f9e8f;
      if (st.mau === 'cu') {
        [[-0.22, -0.22], [0.18, -0.22], [-0.22, 0.18], [0.18, 0.18]].forEach(function (p) { SK.box(S, G, [p[0], p[1], 0], [p[0] + 0.04, p[1] + 0.04, 0.45], { color: wood }); });
        SK.box(S, G, [-0.24, -0.24, 0.45], [0.24, 0.24, 0.5], { color: wood }); SK.box(S, G, [-0.24, 0.2, 0.5], [0.24, 0.24, 0.95], { color: wood });
      } else {
        SK.lathe(S, G, [[0, 0], [0.26, 0], [0.26, 0.04], [0.04, 0.06], [0.04, 0.72], [0.22, 0.74], [0.22, 0.8], [0, 0.8]], [0, 0, 0], { color: wood });
        SK.box(S, G, [-0.18, 0.16, 0.8], [0.18, 0.2, 1.05], { color: wood });
      }
    }
    function draw(reset) {
      out('def', st.mau === 'cu' ? 'ghe_go.skp (ghế 4 chân)' : 'ghe_bar.skp (ghế bar)');
      out('n', '4 bản, cùng một định nghĩa: ' + (st.axis || st.off ? 'đều lệch giống nhau' : 'đúng tư thế'));
      out('lock', st.lock < 0 ? 'Không' : 'Ghế số ' + (st.lock + 1) + ' (khung đỏ)');
      out('msg', st.msg || '—');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(3.2, 0, { reset: reset, targetY: 0.4 });
      cur.forEach(function (p, i) {
        var outer = new THREE.Group(); outer.position.fromArray(SK.P(p[0], p[1], 0));
        var inner = new THREE.Group(); chair(inner);
        if (st.axis) { inner.rotation.x = Math.PI / 2; inner.position.y = 0.3; }
        if (st.off) inner.position.x = 0.5;
        outer.add(inner); g.add(outer);
        if (st.lock === i) { outer.updateMatrixWorld(true); g.add(new THREE.Box3Helper(new THREE.Box3().setFromObject(outer), new THREE.Color(0xd92d20))); }
        g.add(S.label(String(i + 1), SK.P(p[0], p[1] - 0.6, 0), 0.17));
      });
      SK.axes(S, g, 0.8);
    }
    var r1 = ui.row('Reload… (chuột phải một ghế)');
    ui.button(r1, 'Tệp ghế bar', function () { st.mau = 'moi'; st.axis = 1; st.off = 1; st.msg = 'Cả 4 ghế đổi mẫu. Tệp mới có gốc và trục khác nên ghế nằm ngang, lệch.'; draw(false); });
    ui.button(r1, 'Tệp ghế gỗ', function () { st.mau = 'cu'; st.axis = 0; st.off = 0; st.msg = 'Cả 4 ghế trở về mẫu gỗ.'; draw(false); }, 'btn secondary');
    var r2 = ui.row('Vào bên trong một ghế');
    ui.button(r2, 'Xoay dựng đứng', function () { st.axis = 0; st.msg = st.mau === 'moi' ? 'Sửa bên trong một bản: mọi bản đứng lên.' : 'Ghế đã đứng sẵn.'; draw(false); }, 'btn secondary');
    ui.button(r2, 'Dời về đúng chỗ', function () { st.off = 0; st.msg = 'Dời phần hình về gốc trục: mọi bản về đúng chỗ.'; draw(false); }, 'btn secondary');
    var a = ui.group('Lock / Unlock');
    ui.number({ label: 'Lock ghế số (0 = mở khóa)', value: 0, min: 0, max: 4, step: 1, onChange: function (v) { st.lock = Math.round(v) - 1; st.msg = st.lock < 0 ? 'Đã mở khóa.' : 'Đã khóa ghế ' + (st.lock + 1) + '.'; draw(false); } }, a);
    var r3 = ui.row('Move');
    ui.button(r3, 'Move ghế 2 lùi 0,8 m', function () {
      if (st.lock === 1) { st.msg = 'Ghế 2 đang Lock: không di chuyển được. Unlock trước.'; } else { cur[1][1] = cur[1][1] ? 0 : 0.8; st.msg = 'Đã di chuyển ghế 2.'; }
      draw(false);
    }, 'btn secondary');
    var out = ui.readout([['def', 'Định nghĩa đang dùng'], ['n', 'Các bản'], ['lock', 'Đang khóa'], ['msg', 'Kết quả']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, { pos: cur }); };
  });
})();
