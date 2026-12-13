/* Hoạt hình ch23 bài 1: vectơ, điểm đầu - điểm cuối, tọa độ = cuối trừ đầu, hai vectơ bằng nhau */
GeoAnim.register('ch23_khai_niem_vecto', {
  bbox: [-6, 6.5, 12, -4.5], grid: true, axes: true,
  build: function (S, K) {
    var A = [-3, -2], B = [4, 3];
    var dx = B[0] - A[0], dy = B[1] - A[1];
    var t1 = S.text([-4.6, 5.6], 'Nhiệt độ $30^{\\circ}$C: chỉ cần một số', { color: K.blue, anchor: 'left' });
    var t2 = S.text([-4.6, 4.7], 'Gió $20$ km/h: cần cả <b>hướng</b>', { color: K.orange, anchor: 'left' });
    var wind = S.arrow([-3, 0.5], [1, 3], { color: K.orange, width: 4 });
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [-0.5, -0.5] });
    var pB = S.point(B, { color: K.white, label: 'B', labelDir: [0.3, 0.4] });
    var ab = S.arrow(A, B, { color: K.yellow, width: 4 });
    var lab = S.tex([0.2, 1.1], '\\overrightarrow{AB}', { color: K.yellow, size: 1.1 });
    var h = S.segment(A, [B[0], A[1]], { color: K.green, width: 3, dash: 8 });
    var v = S.segment([B[0], A[1]], B, { color: K.red, width: 3, dash: 8 });
    var lh = S.tex([0.5, -2.6], dx + '\\text{ sang phải}', { color: K.green, size: 0.9 });
    var lv = S.tex([6.4, 0.5], dy + '\\text{ lên}', { color: K.red, size: 0.9 });
    var f1 = S.tex([-5.8, 5.5], '\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A)', { color: K.white, size: 1, anchor: 'left' });
    var f2 = S.tex([-5.8, 4.4], '= (' + (B[0]) + ' - (' + A[0] + ');\\; ' + B[1] + ' - (' + A[1] + ')) = (' + dx + ';\\; ' + dy + ')', { color: K.yellow, size: 1, anchor: 'left' });
    var O = [0, 0];
    var cp = S.arrow(O, [dx, dy], { color: K.purple, width: 3, dash: 8 });
    var C = [1, -3], D = [1 + dx, -3 + dy];
    var pC = S.point(C, { color: K.white, label: 'C', labelDir: [-0.5, -0.5] });
    var pD = S.point(D, { color: K.white, label: 'D', labelDir: [0.3, 0.4] });
    var cd = S.arrow(C, D, { color: K.yellow, width: 4 });
    var eq = S.tex([8.2, -3.6], '\\overrightarrow{AB} = \\overrightarrow{CD}', { color: K.yellow, size: 1.1 });

    S.step('Nhiệt độ chỉ cần một số. Còn gió thì phải nói rõ <b>thổi về đâu</b>: đó là đại lượng <b>có hướng</b>.',
      [S.write(t1), S.write(t2, { delay: 1 }), S.create(wind, { delay: 1.5 })]);
    S.step('Ta vẽ đại lượng có hướng bằng một <b>vectơ</b>: đoạn thẳng có mũi tên, từ <b>điểm đầu</b> $A$ đến <b>điểm cuối</b> $B$.',
      [S.fadeOut([t1, t2, wind]), S.create([pA, pB], { delay: 0.5 }), S.create(ab, { delay: 1, dur: 1.4 }), S.write(lab, { delay: 2 })]);
    S.step('Đi từ $A$ đến $B$: sang phải $' + dx + '$ đơn vị, rồi lên $' + dy + '$ đơn vị. Hai số này là <b>thành phần</b> của vectơ.',
      [S.create(h, { dur: 1.2 }), S.create(v, { delay: 1.2, dur: 1.2 }), S.write(lh, { delay: 1 }), S.write(lv, { delay: 2.2 })]);
    S.step('Tọa độ vectơ bằng <b>tọa độ điểm cuối trừ tọa độ điểm đầu</b>.',
      [S.write(f1), S.write(f2, { delay: 1.5 })]);
    S.step('Tịnh tiến vectơ về gốc $O$: ta được vectơ $(' + dx + ';\\ ' + dy + ')$ có điểm cuối đúng tại tọa độ ấy.',
      [S.fadeOut([lh, lv, h, v]), S.create(cp, { dur: 1.4 })]);
    S.step('Vectơ $\\overrightarrow{CD}$ ở chỗ khác nhưng cùng độ dài và cùng hướng. Hai vectơ <b>bằng nhau</b> dù điểm đầu khác nhau.',
      [S.create([pC, pD]), S.create(cd, { delay: 0.5, dur: 1.4 }), S.write(eq, { delay: 2 })]);
    S.step('Tổng kết: vectơ $=$ độ lớn $+$ hướng; tọa độ $=$ <b>cuối trừ đầu</b>; hai vectơ bằng nhau khi các tọa độ tương ứng bằng nhau.',
      [S.indicate([f2, eq], { dur: 1.3 }), S.indicate([ab, cd], { delay: 0.5 })], { wait: 1.5 });
  }
});
