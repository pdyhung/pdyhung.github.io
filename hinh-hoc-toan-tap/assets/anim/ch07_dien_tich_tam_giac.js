/* Hoạt hình ch07 bài 4: hai tam giác bằng nhau ghép thành hình bình hành; S = 1/2·a·h; đỉnh chạy song song đáy */
GeoAnim.register('ch07_dien_tich_tam_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 6, h = 4, yb = -2;
    var A = [-6, yb], B = [0, yb], C = [-2, yb + h], H = [-2, yb];
    var M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    var Ap = [B[0] + C[0] - A[0], B[1] + C[1] - A[1]];
    var tri = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var la = S.tex([-3, yb - 0.6], 'a = ' + a, { color: K.blue, size: 1.1 });
    var hs = S.segment(C, H, { color: K.green, dash: 8, width: 3 });
    var ang = S.angle(B, H, C, { right: true, r: 0.4, color: K.green });
    var lh = S.tex([-1.2, yb + h / 2], 'h = ' + h, { color: K.green, size: 1.1 });
    var tri2 = S.polygon([A, B, C], { color: K.orange, fill: K.orange, fillOpacity: 0.4, width: 3 });
    var para = S.polygon([A, B, Ap, C], { color: K.yellow, width: 4 });
    var e1 = S.tex([-1, 3.8], 'a \\cdot h = ' + a + ' \\cdot ' + h + ' = ' + (a * h), { size: 1.3, color: K.white });
    var e2 = S.tex([-1, -3.8], 'S = \\frac{1}{2}\\, a \\cdot h = \\frac{1}{2} \\cdot ' + a + ' \\cdot ' + h + ' = ' + (a * h / 2), { size: 1.4, color: K.yellow });
    var cx = S.value(-2);
    var Cd = function () { return [cx.s.v, yb + h]; };
    var dt = S.polygon([A, B, Cd], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var dh = S.segment(Cd, function () { return [cx.s.v, yb]; }, { color: K.green, dash: 8, width: 3 });
    var dext = S.segment(function () { return cx.s.v > B[0] ? B : cx.s.v < A[0] ? A : B; },
      function () { return cx.s.v > B[0] || cx.s.v < A[0] ? [cx.s.v, yb] : B; }, { color: K.grey, dash: 6, width: 2 });
    var par = S.line([-8, yb + h], [8, yb + h], { color: K.grey, dash: 4, width: 1.5 });
    var dC = S.point(Cd, { color: K.yellow, r: 7 });
    var dl = S.tex([4.8, 1.2], 'a = ' + a + ',\\ h = ' + h, { size: 1.1, color: K.white });
    var dS = S.tex([4.8, -0.4], 'S = \\frac{1}{2} \\cdot ' + a + ' \\cdot ' + h + ' = ' + (a * h / 2), { size: 1.2, color: K.yellow });
    var dla = S.tex([-3, yb - 0.6], 'a = ' + a, { color: K.blue, size: 1.1 });
    var fin = S.tex([4.8, -2], 'S = \\frac{1}{2}\\, a h', { size: 1.6, color: K.yellow });

    S.step('Một <b>tam giác</b> với đáy $a = ' + a + '$.', [S.create(tri, { dur: 1.3 }), S.write(la, { delay: 1 })]);
    S.step('Đường cao hạ từ đỉnh đối diện xuống đáy có độ dài $h = ' + h + '$.',
      [S.create(hs), S.create(ang, { delay: 0.6 }), S.write(lh, { delay: 0.8 })]);
    S.step('Lấy một bản sao của tam giác rồi <b>xoay nửa vòng</b> quanh trung điểm của cạnh $BC$…',
      [S.create(tri2, { dur: 0.6 }), S.rotate(tri2, 180, M, { delay: 0.8, dur: 2.2 })], { wait: 0.5 });
    S.step('…hai tam giác ghép thành một <b>hình bình hành</b> có đáy $a$, cao $h$: diện tích $a \\cdot h = ' + (a * h) + '$.',
      [S.create(para), S.write(e1, { delay: 0.6 })]);
    S.step('Tam giác chỉ bằng <b>một nửa</b> hình bình hành: $S = \\frac{1}{2} a h = ' + (a * h / 2) + '$.',
      [S.write(e2), S.indicate(tri, { delay: 0.6 })]);
    S.step('Cho đỉnh chạy dọc đường song song với đáy: chiều cao không đổi nên <b>diện tích không đổi</b>, kể cả khi chân đường cao nằm ngoài đáy.',
      [S.fadeOut([tri2, para, e1, e2, tri, hs, ang, lh, la], { dur: 0.6 }), S.fadeIn([dt, dh, dext, par, dC, dla], { delay: 0.7 }), S.fadeIn([dl, dS], { delay: 0.8 }),
       S.set(cx, { v: 6 }, { dur: 2.5, delay: 1.2 }), S.set(cx, { v: -7 }, { dur: 3.5, delay: 3.9 }), S.set(cx, { v: -2 }, { dur: 2, delay: 7.6 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> diện tích tam giác bằng nửa tích đáy với chiều cao tương ứng: $S = \\frac{1}{2} a h$.',
      [S.write(fin), S.indicate(fin, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
