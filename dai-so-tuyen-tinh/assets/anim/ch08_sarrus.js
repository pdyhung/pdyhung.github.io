/* Hoạt hình ch08 bài 3: quy tắc Sarrus. */
GeoAnim.register('ch08_sarrus', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = window.CH08A, P = [-1.2, 1.1], o = { dx: 1.35, dy: 1.25, size: 1.3 };
    var main = W.mat(S, K, [P[0] - 1.35, P[1]], [[2, 1, 3], [0, 4, 1], [5, 2, 1]], o);
    var ext = W.mat(S, K, [P[0] + 2.02, P[1]], [[2, 1], [0, 4], [5, 2]], { dx: 1.35, dy: 1.25, size: 1.3, color: K.grey });
    function pos(i, j) { return j < 3 ? main.at(i, j) : ext.at(i, j - 3); }
    function diag(t, color) {
      var a = t < 3 ? pos(0, t) : pos(0, t - 3 + 2), b = t < 3 ? pos(2, t + 2) : pos(2, t - 3), sx = (b[0] - a[0]) * 0.14, sy = (b[1] - a[1]) * 0.14;
      return S.segment([a[0] - sx, a[1] - sy], [b[0] + sx, b[1] + sy], { color: color + '55', width: 16 });
    }
    var d = [0, 1, 2].map(function (t) { return diag(t, K.blue); }).concat([3, 4, 5].map(function (t) { return diag(t, K.orange); }));
    var pl = S.tex([0, -1.9], '{\\color{#58a6ff} 2\\cdot4\\cdot1 + 1\\cdot1\\cdot5 + 3\\cdot0\\cdot2} = 8+5+0 = 13', { size: 1.15 });
    var mi = S.tex([0, -2.9], '{\\color{#ff9b4a} 3\\cdot4\\cdot5 + 2\\cdot1\\cdot2 + 1\\cdot0\\cdot1} = 60+4+0 = 64', { size: 1.15 });
    var fin = S.tex([0, -4.1], '\\det A = 13 - 64 = -51', { color: K.yellow, size: 1.35 });
    var lbl = S.text([0, 3.8], 'Chép lại hai cột đầu', { color: K.muted });

    S.step('Cho một ma trận $3 \\times 3$.', [S.create(main.all)]);
    S.step('Chép cột 1 và cột 2 sang bên phải.', [S.write(lbl), S.fadeIn([].concat.apply([], ext.cells), { delay: 0.4, shift: [-0.8, 0] })]);
    S.step('Ba đường chéo đi <b>xuống bên phải</b>: nhân ba số trên mỗi đường.', [S.create(d[0]), S.create(d[1], { delay: 0.7 }), S.create(d[2], { delay: 1.4 })]);
    S.step('Cộng ba tích ấy lại, được $13$.', [S.write(pl)]);
    S.step('Ba đường chéo đi <b>xuống bên trái</b>: cũng nhân, rồi cộng.', [S.fadeOut(d.slice(0, 3)), S.create(d[3], { delay: 0.5 }), S.create(d[4], { delay: 1.2 }), S.create(d[5], { delay: 1.9 })]);
    S.step('Tổng này bằng $64$, và ta sẽ <b>trừ</b> nó.', [S.write(mi)]);
    S.step('Định thức = tổng xuống phải trừ tổng xuống trái. Quy tắc này chỉ dùng cho cấp $3$.', [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
