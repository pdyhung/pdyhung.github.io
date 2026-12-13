/* Hoạt hình ch17 bài 3: x²/(x−2) = 4/(x−2): giao điểm của hai đồ thị, nghiệm ngoại lai x = 2; rồi tỉ lệ nghịch xy = 4 */
GeoAnim.register('ch17_pt_huu_ti', {
  bbox: [-6.2, 5.2, 11.8, -4.8],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var y1 = function (x) { return x * x / (x - 2); }, y2 = function (x) { return 4 / (x - 2); };
    var hy = function (x) { return 4 / x; };
    var ax = S.segment([-5.6, 0], [5.6, 0], { color: K.grey, width: 1.5, show: true });
    var ay = S.segment([0, -4.4], [0, 4.8], { color: K.grey, width: 1.5, show: true });
    var E = S.tex([9, 3.8], '\\dfrac{x^2}{x-2}=\\dfrac{4}{x-2}', { size: 1.1 });
    var dk = S.tex([9, 2.1], 'x\\ne 2', { color: K.red, size: 1.0 });
    var g1 = [S.graph(y1, -5.6, 1.8, { color: K.blue, width: 3 }), S.graph(y1, 2.2, 5.6, { color: K.blue, width: 3 })];
    var g2 = [S.graph(y2, -5.6, 1.8, { color: K.green, width: 3 }), S.graph(y2, 2.2, 5.6, { color: K.green, width: 3 })];
    var va = S.line([2, -1], [2, 1], { color: K.red, dash: 8, width: 2 });
    var l1 = S.tex([-4.6, 3.2], 'y=\\dfrac{x^2}{x-2}', { color: K.blue, size: 0.85 });
    var l2 = S.tex([-4.6, 1.6], 'y=\\dfrac{4}{x-2}', { color: K.green, size: 0.85 });
    var A1 = S.tex([9, 0.4], 'x^2=4\\ \\Rightarrow\\ x=\\pm2', { size: 1.0 });
    var sol = S.point([-2, y1(-2)], { color: K.yellow, r: 7, label: '(-2;\\,' + S.fmt(y1(-2), 0) + ')', labelDir: [0.2, -0.7] });
    var bad = S.circle([2, 0], 0.22, { color: K.red, width: 3 });
    var A2 = S.tex([9, -1.3], 'x=-2:\\ \\dfrac{4}{-4}=\\dfrac{4}{-4}=-1\\ \\checkmark', { size: 0.85, color: K.yellow });
    var A3 = S.tex([9, -2.6], 'x=2:\\ \\dfrac{4}{0}\\text{ vô nghĩa}\\ \\times', { size: 0.85, color: K.red });
    var fin = S.tex([9, -3.9], 'S=\\{-2\\}', { size: 1.2, color: K.yellow });
    var h1 = S.graph(hy, 0.7, 5.6, { color: K.purple, width: 3 }), h2 = S.graph(hy, -5.6, -0.7, { color: K.purple, width: 3 });
    var xv = S.value(0.9);
    var P = S.point(function () { return [xv.s.v, hy(xv.s.v)]; }, { color: K.orange, r: 6 });
    var rect = S.polygon(function () { var x = xv.s.v, y = hy(x); return [[0, 0], [x, 0], [x, y], [0, y]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 2 });
    var HT = S.tex([9, 3.4], 'y=\\dfrac{4}{x}', { color: K.purple, size: 1.2 });
    var HR = S.tex([9, 1.6], function () { var x = xv.s.v; return 'x=' + S.fmt(x, 2) + ',\\ y=' + S.fmt(hy(x), 2); }, { color: K.orange, size: 0.9 });
    var HP = S.tex([9, 0.1], function () { var x = xv.s.v; return 'x\\cdot y=' + S.fmt(x * hy(x), 2); }, { color: K.yellow, size: 1.1 });

    S.step('Phương trình có <b>ẩn ở mẫu</b>: $\\dfrac{x^2}{x-2}=\\dfrac{4}{x-2}$. Việc đầu tiên là điều kiện xác định: mẫu khác $0$, tức $x\\ne2$.',
      [S.write(E), S.write(dk, { delay: 1.2 })]);
    S.step('Nhìn bằng đồ thị: vế trái là đường xanh dương, vế phải là đường xanh lá. <b>Nghiệm là hoành độ giao điểm</b> của hai đường.',
      [S.create(g1, { dur: 1.6 }), S.create(g2, { dur: 1.6, delay: 0.5 }), S.create(va, { delay: 1 }), S.write([l1, l2], { delay: 1.5 })]);
    S.step('Hai đường chỉ cắt nhau tại <b>một điểm</b>, ở $x=-2$. Ta thấy cả hai đường đều “bay vọt” quanh $x=2$.',
      [S.create(sol, { delay: 0.3 }), S.indicate(sol, { delay: 1 })]);
    S.step('Giải bằng đại số: nhân hai vế với $x-2$ được $x^2=4$, nên $x=2$ hoặc $x=-2$.',
      [S.write(A1)]);
    S.step('Thử lại: $x=-2$ cho hai vế cùng bằng $-1$, nhận. Còn $x=2$ làm mẫu bằng $0$ nên <b>không thỏa điều kiện</b>.',
      [S.write(A2), S.create(bad, { delay: 1 }), S.write(A3, { delay: 1.6 })]);
    S.step('Nghiệm $x=2$ gọi là <b>nghiệm ngoại lai</b>: nó xuất hiện khi khử mẫu nhưng phải loại. Tập nghiệm là $S=\\{-2\\}$.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 })]);
    S.step('Đổi chủ đề: hai đại lượng <b>tỉ lệ nghịch</b> có $y=\\dfrac{k}{x}$, đồ thị là hypebol. Lấy $k=4$.',
      [S.fadeOut([g1, g2, va, l1, l2, sol, bad, E, dk, A1, A2, A3, fin], { dur: 0.6 }), S.create([h1, h2], { delay: 0.7 }), S.write(HT, { delay: 1 })]);
    S.step('Kéo điểm cam: $x$ tăng thì $y$ giảm, nhưng tích $x\\cdot y$ luôn bằng $k=4$ (diện tích hình chữ nhật không đổi).',
      [S.fadeIn([P, rect, HR, HP], { delay: 0.2 }), S.set(xv, { v: 4.5, dur: 4, delay: 0.6, ease: 'inOut' })]);
    S.step('<b>Tóm lại:</b> giải phương trình hữu tỉ = ĐKXĐ, khử mẫu, giải, rồi loại nghiệm làm mẫu bằng $0$. Tỉ lệ nghịch: $xy=k$ không đổi.',
      [S.indicate(HP, { dur: 1.2 }), S.indicate(HT, { delay: 0.3 })], { wait: 1.5 });
  }
});
