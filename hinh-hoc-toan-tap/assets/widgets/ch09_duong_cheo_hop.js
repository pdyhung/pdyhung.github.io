(function () {
  'use strict';
  var f = function (x) { return String(Math.round(x * 100) / 100).replace('.', ','); };
  GeoWidget.register('ch09_duong_cheo_hop', function (ui, el) {
    var D = { a: 3, b: 4, c: 12 };
    var st = { a: D.a, b: D.b, c: D.c };
    var mk = function (k, label) { return ui.slider({ label: label, min: 1, max: 12, step: 0.5, value: st[k], decimals: 1, onInput: function (v) { st[k] = v; refresh(); build(); } }); };
    var sa = mk('a', 'Chiều dài a'), sb = mk('b', 'Chiều rộng b'), sc = mk('c', 'Chiều cao c');
    var row = ui.row();
    ui.button(row, 'Hình lập phương', function () { setS(5, 5, 5); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { setS(D.a, D.b, D.c); }, 'btn secondary');
    var out = ui.readout([['dn', 'Đường chéo đáy: √(a² + b²)'], ['d', 'Đường chéo hộp: √(a² + b² + c²)'], ['d2', 'a² + b² + c²'], ['alt', 'Kiểm tra: (đường chéo đáy)² + c²']]);
    var S = GeoWidget.scene3d(ui, { cam: [4.6, 3.2, 5.6], aria: 'Hình hộp chữ nhật với đường chéo đáy và đường chéo hộp' });
    var grp = null;
    function setS(a, b, c) { st.a = a; st.b = b; st.c = c; sa.set(a); sb.set(b); sc.set(c); refresh(); build(); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, n2 = a * a + b * b;
      out('dn', f(Math.sqrt(n2))); out('d', f(Math.sqrt(n2 + c * c))); out('d2', f(n2 + c * c)); out('alt', f(n2) + ' + ' + f(c * c) + ' = ' + f(n2 + c * c));
    }
    function build() {
      if (!S) return;
      var T = S.T;
      if (grp) S.dispose(grp);
      grp = new T.Group(); S.scene.add(grp);
      var a = st.a, b = st.b, c = st.c, hx = a / 2, hz = b / 2;
      var box = new T.Mesh(new T.BoxGeometry(a, c, b), S.mat(0x1f6feb, 0.12));
      box.position.set(0, c / 2, 0); grp.add(box);
      var eg = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(a, c, b)), new T.LineBasicMaterial({ color: 0x57606a }));
      eg.position.set(0, c / 2, 0); grp.add(eg);
      var A0 = [-hx, 0, hz], C0 = [hx, 0, -hz], B0 = [hx, 0, hz], G0 = [hx, c, -hz];
      grp.add(S.line(A0, C0, { color: 0x1a7f37 }));
      grp.add(S.line(C0, G0, { color: 0xe8590c, dashed: true }));
      grp.add(S.line(A0, G0, { color: 0xcf222e }));
      [A0, C0, G0].forEach(function (p) { grp.add(S.dot(p, 0x333333, 0.04)); });
      var mid = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]; };
      grp.add(S.label('a = ' + f(a), [0, 0, hz + 0.05 * S.K + 0.2], 0.28));
      grp.add(S.label('b = ' + f(b), [hx + 0.2, 0, 0], 0.28));
      grp.add(S.label('c = ' + f(c), [hx + 0.1, c / 2 + 0.3, -hz], 0.28));
      var m1 = mid(A0, C0); m1[1] = -0.2;
      grp.add(S.label('đáy: ' + f(Math.hypot(a, b)), m1, 0.28));
      var m2 = mid(A0, G0); m2[1] += 0.3;
      grp.add(S.label('d = ' + f(Math.sqrt(a * a + b * b + c * c)), m2, 0.3));
      var ext = Math.sqrt(a * a + b * b + c * c) / 2 + 0.5;
      S.setView(ext, 0, { targetY: c / 2 });
    }
    if (S) { S.onTheme(build); S.setView(7.3, 0, { reset: true, targetY: D.c / 2 }); build(); }
    refresh();
    el.__debug = function () { return st; };
  });
})();
