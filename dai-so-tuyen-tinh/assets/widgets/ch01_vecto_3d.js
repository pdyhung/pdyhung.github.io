/* ch01_vecto_3d.js — Vectơ (x; y; z) trong R³: hộp chữ nhật tọa độ, hình chiếu xuống mặt phẳng Oxy.
   Khuôn chung cho widget 3D: st → rebuild() xóa nhóm cũ, dựng nhóm mới; mọi tọa độ toán đi qua LA.p3. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 1); };
  function triple(v) { return '(' + v.map(f).join('; ') + ')'; }
  function where(v) {
    var z = v.map(function (t) { return t === 0; }), n = z.filter(Boolean).length;
    if (n === 3) return 'gốc tọa độ O';
    if (n === 2) return 'trục O' + 'xyz'[z.indexOf(false)];
    if (n === 1) return 'mặt phẳng O' + ['yz', 'xz', 'xy'][z.indexOf(true)];
    return v[2] > 0 ? 'phía trên mặt phẳng Oxy' : 'phía dưới mặt phẳng Oxy';
  }

  GeoWidget.register('ch01_vecto_3d', function (ui, el) {
    var st = { v: [2, 3, 4], box: true }, sl = [];
    ['x', 'y', 'z'].forEach(function (name, i) {
      sl.push(ui.slider({ label: 'Thành phần ' + (i + 1) + ' (' + name + ')', min: -5, max: 5, step: 0.1, value: st.v[i], decimals: 1, onInput: function (t) { st.v[i] = t; rebuild(); } }));
    });
    function load(v) { st.v = v.slice(); v.forEach(function (t, i) { sl[i].set(t); }); rebuild(); }
    ui.checkbox('Hiện hộp tọa độ', st.box, function (b) { st.box = b; rebuild(); });
    var row = ui.row('Vectơ mẫu');
    [[2, 3, 4], [3, -2, 0], [0, 4, 2], [-3, 2, -3]].forEach(function (v) { ui.button(row, triple(v), function () { load(v); }, 'chip'); });
    var out = ui.readout([['v', 'Vectơ v'], ['p', 'Hình chiếu xuống Oxy'], ['w', 'Ngọn của v nằm ở']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Vectơ trong không gian ba chiều cùng hộp tọa độ' }), g = null;

    function rebuild() {
      var v = st.v;
      out('v', triple(v)); out('p', triple([v[0], v[1], 0])); out('w', where(v));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5.5, g);
      var O = [0, 0, 0], X = v[0], Y = v[1], Z = v[2];
      if (st.box) {
        var c = [[0, 0, 0], [X, 0, 0], [X, Y, 0], [0, Y, 0], [0, 0, Z], [X, 0, Z], [X, Y, Z], [0, Y, Z]];
        [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) {
          var p = c[e[0]], q = c[e[1]];
          if (p.some(function (t, i) { return t !== q[i]; })) g.add(S.line(LA.p3(p), LA.p3(q), { dashed: true, color: 0x8899aa }));
        });
        if (X || Y) g.add(S.line(LA.p3(O), LA.p3([X, Y, 0]), { color: 0xe8590c }));
      }
      LA.arrow3(S, O, v, 0x1f6feb, g, 0.022);
      if (v.some(Boolean)) g.add(S.label(triple(v), LA.p3([X, Y, Z + (Z >= 0 ? 0.6 : -0.6)]), 0.2));
    }
    if (S) { S.setView(6, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
