/* ch13_cheo_hoa.js — A^k x trong hệ tọa độ riêng. */
(function () {
  'use strict';
  var PRE = { a: [[1, 0.5], [0.5, 1]], b: [[2, 1], [1, 2]], c: [[0.5, 0.5], [0, 1]], shear: [[1, 1], [0, 1]] };
  GeoWidget.register('ch13_cheo_hoa', function (ui, el) {
    var C3 = CH13, st = { A: PRE.a, x: [2.5, -1.5], k: 3 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); redo(); } });
    var row = ui.row('Ví dụ:');
    [['a', 'λ = 3/2; 1/2'], ['b', 'λ = 1; 3'], ['c', 'λ = 1/2; 1'], ['shear', 'Trượt']].forEach(function (o) {
      ui.button(row, o[1], function () { st.A = PRE[o[0]]; mi.set(st.A); redo(); }, 'chip');
    });
    var gx = ui.group('Vectơ x');
    var nx = [0, 1].map(function (i) { return ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; redo(); } }, gx); });
    var kl = ui.slider({ label: 'Số lần lặp k', min: 0, max: 8, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); redo(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.A = PRE.a; st.x = [2.5, -1.5]; st.k = 3; mi.set(st.A); kl.set(3); [0, 1].forEach(function (i) { var inp = nx[i] && (nx[i].input || nx[i]); if (inp && 'value' in inp) inp.value = st.x[i]; }); redo(); }, 'btn secondary');
    var out = ui.readout([['l', 'Trị riêng'], ['c', 'Tọa độ của x theo cơ sở riêng'], ['ck', 'Tọa độ của A^k x'], ['ak', 'A^k x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: false, aria: 'Quỹ đạo A mũ k nhân x trên lưới cơ sở riêng' });
    var P = LA.panel(ui);
    function basis() {
      var vs = [], ls = [];
      C3.eig(st.A).forEach(function (e) { e.basis.forEach(function (v) { vs.push(v); ls.push(e.l); }); });
      return vs.length === 2 ? { v: vs, l: ls } : null;
    }
    function coords(b, x) { var u = b.v[0], w = b.v[1], d = u[0] * w[1] - w[0] * u[1]; return [(x[0] * w[1] - w[0] * x[1]) / d, (u[0] * x[1] - x[0] * u[1]) / d]; }
    function orbit() { var p = [st.x.slice()]; for (var i = 1; i <= st.k; i++) p.push(C3.mv(st.A, p[i - 1])); return p; }
    function redo() {
      var b = basis(), o = orbit(), last = o[o.length - 1];
      var E = C3.eig(st.A);
      out('l', E.length ? E.map(function (e) { return C3.f(e.l) + (e.m > 1 ? ' (kép)' : ''); }).join('; ') : 'không có trị riêng thực');
      out('ak', C3.tup(last));
      if (b) {
        var c = coords(b, st.x), ck = [c[0] * Math.pow(b.l[0], st.k), c[1] * Math.pow(b.l[1], st.k)];
        out('c', C3.tup(c)); out('ck', C3.tup(ck));
        var Cm = [[b.v[0][0], b.v[1][0]], [b.v[0][1], b.v[1][1]]];
        P('$$C = ' + C3.matTex(Cm) + ',\\quad D = ' + C3.matTex([[b.l[0], 0], [0, b.l[1]]]) + ',\\quad A = CDC^{-1}$$$$A^{' + st.k + '}\\vec x = ' + C3.tex(c[0]) + '\\cdot(' + C3.tex(b.l[0]) + ')^{' + st.k + '}' + C3.colTex(b.v[0]) + ' + (' + C3.tex(c[1]) + ')\\cdot(' + C3.tex(b.l[1]) + ')^{' + st.k + '}' + C3.colTex(b.v[1]) + ' = ' + C3.colTex(last) + '$$');
      } else {
        out('c', '—'); out('ck', '—');
        P('<p>Ma trận này <b>không có cơ sở riêng</b> (trong $\\mathbb{R}^2$), nên không chéo hóa được. $A^k\\vec x$ vẫn tính được bằng cách nhân liên tiếp.</p>');
      }
      if (B) {
        var far = 5;
        o.forEach(function (p) { far = Math.max(far, Math.abs(p[0]), Math.abs(p[1])); });
        var h = Math.min(far * 1.25, 1e5);
        if (!B.board) B.build(draw);
        B.board.setBoundingBox([-h, h, h, -h], true); B.build(draw);
      }
    }
    function draw(board, C) {
      var b = basis(), bb = board.getBoundingBox(), h = Math.max(bb[2], bb[1]);
      if (b) {
        /* lưới song song với hai vectơ riêng, bước 1 đơn vị (giãn bước khi thu nhỏ) */
        var step = Math.max(1, Math.round(h / 7)), cols = [C.blue, C.orange];
        for (var j = 0; j < 2; j++) {
          var u = b.v[j], w = b.v[1 - j];
          for (var i = -8; i <= 8; i++) {
            var p = [w[0] * i * step, w[1] * i * step];
            board.create('line', [p, [p[0] + u[0], p[1] + u[1]]], { strokeColor: cols[j], strokeWidth: i ? 1 : 2.5, strokeOpacity: i ? 0.3 : 0.85, fixed: true, highlight: false });
          }
        }
        LA.arrow(board, [0, 0], b.v[0], C.blue, { strokeWidth: 4 }); LA.arrow(board, [0, 0], b.v[1], C.orange, { strokeWidth: 4 });
      }
      var o = orbit();
      for (var k = 1; k < o.length; k++) board.create('segment', [o[k - 1], o[k]], { strokeColor: C.green, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      o.forEach(function (p, i) {
        var last = i === o.length - 1;
        board.create('point', p, { name: i === 0 ? 'x' : last ? 'A^' + i + ' x' : '', size: i === 0 || last ? 5 : 3, color: i === 0 ? C.purple : C.green, fixed: true, label: { offset: [8, -10] } });
      });
    }
    redo();
    el.__debug = function () { return st; };
  });
})();
