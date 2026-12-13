/* Hoạt hình ch17 bài 4: f(x) = (2x² − 2)/(x² − x − 2) = 2(x − 1)/(x − 2): lỗ hổng x = −1, tiệm cận đứng x = 2, tiệm cận ngang y = 2, không điểm x = 1 */
GeoAnim.register('ch17_tiem_can_gian_doan', {
  bbox: [-6.2, 5.2, 11.8, -4.8],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return 2 * (x - 1) / (x - 2); };
    var ax = S.segment([-5.6, 0], [5.6, 0], { color: K.grey, width: 1.5, show: true });
    var ay = S.segment([0, -4.4], [0, 4.8], { color: K.grey, width: 1.5, show: true });
    var T1 = S.tex([9, 4.0], 'f(x)=\\dfrac{2x^2-2}{x^2-x-2}', { size: 1.0 });
    var T2 = S.tex([9, 2.4], '=\\dfrac{2(x-1)\\textcolor{' + K.yellow + '}{(x+1)}}{(x-2)\\textcolor{' + K.yellow + '}{(x+1)}}', { size: 0.95 });
    var T3 = S.tex([9, 0.9], '=\\dfrac{2(x-1)}{x-2}', { size: 1.0, color: K.blue });
    var vl1 = S.line([2, -1], [2, 1], { color: K.red, dash: 8, width: 2 });
    var vl2 = S.line([-1, -1], [-1, 1], { color: K.red, dash: 8, width: 2 });
    var g = [S.graph(f, -5.6, 1.9, { color: K.blue, width: 3 }), S.graph(f, 2.1, 5.6, { color: K.blue, width: 3 })];
    var hole = S.circle([-1, f(-1)], 0.13, { color: K.blue, fill: bg, fillOpacity: 1, width: 2.5 });
    var hl = S.text([-1, f(-1) - 0.9], 'lỗ hổng $(-1;\\,' + S.fmt(f(-1), 2) + ')$', { color: K.yellow, size: 0.8 });
    var tl = S.value(-4), tr = S.value(4);
    var PL = S.point(function () { return [tl.s.v, f(tl.s.v)]; }, { color: K.orange, r: 6 });
    var PR = S.point(function () { return [tr.s.v, f(tr.s.v)]; }, { color: K.green, r: 6 });
    var RL = S.tex([9, -0.7], function () { var x = tl.s.v; return 'x=' + S.fmt(x, 2) + '\\Rightarrow f=' + S.fmt(f(x), 1); }, { color: K.orange, size: 0.8 });
    var RR = S.tex([9, -1.9], function () { var x = tr.s.v; return 'x=' + S.fmt(x, 2) + '\\Rightarrow f=' + S.fmt(f(x), 1); }, { color: K.green, size: 0.8 });
    var ha = S.segment([-5.6, 2], [5.6, 2], { color: K.yellow, dash: 8, width: 2 });
    var hat = S.tex([-4.5, 2.6], 'y=2', { color: K.yellow, size: 0.9 });
    var zero = S.point([1, 0], { color: K.pink, r: 7, label: '1', labelDir: [0.1, -0.6] });
    var S1 = S.text([9, -2.6], '$x=2$: tiệm cận đứng', { color: K.red, size: 0.8 });
    var S2 = S.text([9, -3.2], '$x=-1$: lỗ hổng', { color: K.yellow, size: 0.8 });
    var S3 = S.text([9, -3.8], '$y=2$: tiệm cận ngang', { color: K.orange, size: 0.8 });
    var S4 = S.text([9, -4.4], '$x=1$: không điểm', { color: K.pink, size: 0.8 });

    S.step('Cho hàm hữu tỉ $f(x)=\\dfrac{2x^2-2}{x^2-x-2}$. Tập xác định: mọi $x$ làm mẫu khác $0$. Ta phân tích tử và mẫu thành nhân tử.',
      [S.write(T1), S.write(T2, { delay: 1.3, dur: 1.6 })]);
    S.step('Mẫu bằng $0$ tại $x=2$ và $x=-1$: đồ thị bị đứt ở hai nơi này. Nhưng hai chỗ đứt có <b>cùng kiểu</b> không?',
      [S.create([vl1, vl2], { dur: 1.2 }), S.indicate(T2, { delay: 0.5 })]);
    S.step('Nhân tử $x+1$ có ở <b>cả tử và mẫu</b>: sau khi rút gọn $f(x)=\\dfrac{2(x-1)}{x-2}$. Tại $x=-1$ đồ thị chỉ thiếu <b>một điểm</b>: đó là <b>lỗ hổng</b>.',
      [S.write(T3), S.fadeOut(vl2, { dur: 0.6, delay: 0.5 }), S.create(g, { dur: 1.6, delay: 0.6 }), S.create(hole, { delay: 2 }), S.write(hl, { delay: 2.2 })]);
    S.step('Nhân tử $x-2$ vẫn còn ở mẫu: khi $x$ tiến tới $2$, $|f(x)|$ lớn vô hạn. Đường $x=2$ là <b>tiệm cận đứng</b>.',
      [S.fadeIn([PL, PR, RL, RR], { dur: 0.5 }), S.set(tl, { v: 1.99, dur: 3, delay: 0.5, ease: 'inOut' }), S.set(tr, { v: 2.01, dur: 3, delay: 0.5, ease: 'inOut' })], { wait: 1 });
    S.step('Cho $x$ ra rất xa ($x\\to\\pm\\infty$): bậc tử bằng bậc mẫu nên $f(x)$ tiến sát tỉ số hệ số cao nhất $\\dfrac21=2$. Đó là <b>tiệm cận ngang</b> $y=2$.',
      [S.set(tl, { v: -5.4, dur: 3.5, ease: 'inOut' }), S.set(tr, { v: 5.4, dur: 3.5, ease: 'inOut' }), S.create(ha, { delay: 1 }), S.write(hat, { delay: 1.4 })]);
    S.step('<b>Không điểm</b> là nghiệm của tử sau khi rút gọn: $2(x-1)=0$, tức $x=1$. (Nghiệm $x=-1$ bị triệt tiêu nên chỉ cho lỗ hổng.)',
      [S.fadeOut([PL, PR, RL, RR], { dur: 0.4 }), S.create(zero, { delay: 0.5 }), S.indicate(zero, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> nhân tử chung của tử và mẫu cho lỗ hổng; nhân tử còn ở mẫu cho tiệm cận đứng; so sánh bậc cho tiệm cận ngang.',
      [S.write([S1, S2, S3, S4], { dur: 1 }), S.indicate(hole, { delay: 0.5 })], { wait: 1.5 });
  }
});
