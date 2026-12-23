/* Hoạt hình ch12 bài 3: quay và lật giữ độ dài, góc; phép trượt thì không. M = Quay(t)·Trượt(k)·diag(1, s). */
GeoAnim.register('ch12_truc_giao', {
  bbox: [-4.4, 4, 8, -3.6], axes: true, grid: false,
  build: function (S, K) {
    var t = S.value(0), s = S.value(1), k = S.value(0);
    function ap(v) {
      var y = s.s.v * v[1], x = v[0] + k.s.v * y, r = t.s.v * Math.PI / 180;
      return [Math.cos(r) * x - Math.sin(r) * y, Math.sin(r) * x + Math.cos(r) * y];
    }
    var a = [2.4, 0.4], b = [0.6, 1.9];
    var F = [[0, 0], [1.2, 0], [1.2, 0.35], [0.4, 0.35], [0.4, 0.8], [0.9, 0.8], [0.9, 1.15], [0.4, 1.15], [0.4, 1.6], [0, 1.6]];
    function img(v) { return function () { return ap(v); }; }
    function out(v) { return function () { var w = ap(v), n = Math.hypot(w[0], w[1]) || 1; return [w[0] * (1 + 0.45 / n), w[1] * (1 + 0.45 / n)]; }; }
    function len(v) { return Math.hypot(v[0], v[1]); }
    function ang() { var p = ap(a), q = ap(b); return Math.acos((p[0] * q[0] + p[1] * q[1]) / (len(p) * len(q))) * 180 / Math.PI; }
    var shape = S.polygon(function () { return F.map(ap); }, { color: K.teal, width: 2, fill: K.teal, fillOpacity: 0.3 });
    var va = S.arrow([0, 0], img(a), { color: K.blue, width: 5 }), vb = S.arrow([0, 0], img(b), { color: K.orange, width: 5 });
    var ta = S.tex(out(a), 'a', { color: K.blue, size: 1.2 }), tb = S.tex(out(b), 'b', { color: K.orange, size: 1.2 });
    var fa = S.tex([5.6, 2.8], function () { return '\\|a\\|=' + S.fmt(len(ap(a)), 2); }, { color: K.blue });
    var fb = S.tex([5.6, 1.8], function () { return '\\|b\\|=' + S.fmt(len(ap(b)), 2); }, { color: K.orange });
    var fg = S.tex([5.6, 0.8], function () { return '\\text{góc}=' + S.fmt(ang(), 1) + '^\\circ'; }, { color: K.yellow });
    var m1 = S.tex([5.6, -1], 'Q^TQ=I', { color: K.green, size: 1.4 });
    var m2 = S.tex([5.6, -2.3], '\\|Q\\vec x\\|=\\|\\vec x\\|', { color: K.green, size: 1.2 });
    var m3 = S.tex([5.6, -1], 'M^TM\\neq I', { color: K.red, size: 1.4 });

    S.step('Một hình chữ F và hai vectơ $a, b$. Hãy để ý ba số bên phải: hai độ dài và góc giữa $a, b$.',
      [S.create(shape), S.create([va, vb], { delay: 0.8 }), S.write([ta, tb], { delay: 1.2 }), S.write([fa, fb, fg], { delay: 1.4 })]);
    S.step('<b>Quay</b> cả mặt phẳng. Hình đổi hướng, nhưng ba số đứng yên.',
      [S.set(t, { v: 110 }, { dur: 3 })], { wait: 0.6 });
    S.step('<b>Lật</b> (đối xứng) cũng vậy: chữ F bị ngược, độ dài và góc vẫn như cũ.',
      [S.set(t, { v: 0 }, { dur: 1.2 }), S.set(s, { v: -1 }, { delay: 1.4, dur: 2 })], { wait: 0.6 });
    S.step('Ma trận của phép quay và phép đối xứng là <b>ma trận trực giao</b>: các cột vuông góc, dài $1$, tức $Q^TQ = I$.',
      [S.write(m1), S.write(m2, { delay: 0.8 })]);
    S.step('So sánh với phép <b>trượt</b> $M$ có hai cột $(1;0)$ và $(1;1)$: cả độ dài lẫn góc đều thay đổi.',
      [S.fadeOut([m1, m2], { dur: 0.5 }), S.set(s, { v: 1 }, { dur: 1 }), S.set(k, { v: 1 }, { delay: 1.2, dur: 2.5 }), S.write(m3, { delay: 1.2 })], { wait: 1 });
    S.step('Bỏ phép trượt, quay tiếp: các số trở lại và lại đứng yên. Ma trận trực giao chỉ di chuyển hình, không làm méo.',
      [S.fadeOut(m3, { dur: 0.5 }), S.set(k, { v: 0 }, { dur: 1.2 }), S.set(t, { v: -60 }, { delay: 1.4, dur: 2 }), S.fadeIn([m1, m2], { delay: 1.4 })], { wait: 1 });
  }
});
