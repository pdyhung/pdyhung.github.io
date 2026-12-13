/* Hoạt hình ch17 bài 6: (x − 1)/(x + 2) ≥ 0: dấu của thương theo đồ thị, điểm tới hạn x = 1 (lấy), x = −2 (loại), S = (−∞; −2) ∪ [1; +∞) */
GeoAnim.register('ch17_bpt_huu_ti', {
  bbox: [-6.2, 5.2, 11.8, -4.8],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return (x - 1) / (x + 2); };
    var ax = S.segment([-5.6, 0], [5.6, 0], { color: K.grey, width: 1.5, show: true });
    var ay = S.segment([0, -4.4], [0, 4.8], { color: K.grey, width: 1.5, show: true });
    var T0 = S.tex([9, 3.9], '\\dfrac{x-1}{x+2}\\ge0', { size: 1.3 });
    var gL = S.graph(f, -5.6, -2.25, { color: K.blue, width: 3 });
    var gR = S.graph(f, -1.75, 5.6, { color: K.blue, width: 3 });
    var va = S.line([-2, -1], [-2, 1], { color: K.red, dash: 8, width: 2 });
    var xv = S.value(-5);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: function () { return f(xv.s.v) >= 0 ? K.green : K.red; }, r: 7 });
    var drop = S.segment(function () { return [xv.s.v, 0]; }, function () { return [xv.s.v, f(xv.s.v)]; }, { color: function () { return f(xv.s.v) >= 0 ? K.green : K.red; }, dash: 6, width: 2 });
    var R1 = S.tex([9, 2.2], function () { var x = xv.s.v, y = f(x); return 'x=' + S.fmt(x, 1) + ':\\ \\dfrac{x-1}{x+2}=' + S.fmt(y, 2) + (y >= 0 ? '\\ \\ (\\ge0)' : '\\ \\ (<0)'); }, { color: K.orange, size: 0.85 });
    var pA = S.point([1, 0], { color: K.green, r: 6, label: '1', labelDir: [0.1, -0.7] });
    var pB = S.circle([-2, 0], 0.15, { color: K.red, fill: bg, fillOpacity: 1, width: 3 });
    var lB = S.tex([-2, -0.8], '-2', { color: K.red, size: 0.9 });
    var C1 = S.text([9, 0.6], 'tử $=0$ tại $x=1$: <b>lấy</b>', { color: K.green, size: 0.85 });
    var C2 = S.text([9, -0.5], 'mẫu $=0$ tại $x=-2$: <b>loại</b>', { color: K.red, size: 0.85 });
    var s1 = S.segment([-5.6, 0], [-2.1, 0], { color: K.green, width: 8 });
    var s2 = S.segment([-1.9, 0], [0.95, 0], { color: K.red, width: 8 });
    var s3 = S.segment([1, 0], [5.6, 0], { color: K.green, width: 8 });
    var m1 = S.tex([-3.8, 0.7], '+', { color: K.green, size: 1.4 });
    var m2 = S.tex([-0.5, -0.8], '-', { color: K.red, size: 1.6 });
    var m3 = S.tex([3.4, 0.7], '+', { color: K.green, size: 1.4 });
    var ans = [S.tex([9, -1.5], 'S=(-\\infty;-2)', { size: 1.0, color: K.yellow }), S.tex([9, -2.5], '\\cup[1;+\\infty)', { size: 1.0, color: K.yellow })];
    var W1 = S.tex([9, -3.5], '\\text{Nhân chéo: }x-1\\ge0\\Rightarrow x\\ge1', { size: 0.8, color: K.red });
    var W2 = S.text([9, -4.3], 'sai: mất nghiệm $x<-2$', { size: 0.8, color: K.red });
    var wr = S.segment([-5.6, 0], [-2.1, 0], { color: K.red, width: 3, dash: 6 });

    S.step('Giải $\\dfrac{x-1}{x+2}\\ge0$: tìm các $x$ để thương <b>không âm</b>. Vẽ đồ thị $y=\\dfrac{x-1}{x+2}$; ta cần phần đồ thị <b>nằm trên hoặc chạm trục hoành</b>.',
      [S.write(T0), S.create([gL, gR], { dur: 1.6, delay: 0.5 }), S.create(va, { delay: 1 })]);
    S.step('Kéo điểm trên đồ thị: xanh lá khi $y\\ge0$, đỏ khi $y<0$. Dấu của thương đổi tại hai chỗ: tử bằng $0$ và mẫu bằng $0$.',
      [S.fadeIn([P, drop, R1]), S.set(xv, { v: -2.4, dur: 2, delay: 0.3, ease: 'inOut' }), S.set(xv, { v: -1.4, dur: 0.1, delay: 2.4 }), S.set(xv, { v: 5, dur: 3, delay: 2.6, ease: 'inOut' })], { wait: 0.8 });
    S.step('Hai <b>điểm tới hạn</b>: $x=1$ (nghiệm của tử, lấy vì có dấu $=$) và $x=-2$ (nghiệm của mẫu, luôn loại).',
      [S.fadeOut([P, drop, R1], { dur: 0.4 }), S.create(pA, { delay: 0.5 }), S.create(pB, { delay: 0.8 }), S.write(lB, { delay: 1 }), S.write([C1, C2], { delay: 1.3 })]);
    S.step('Hai điểm này chia trục số thành ba khoảng. Xét dấu: $x>1$ thương dương; $-2<x<1$ thương âm; $x<-2$ thương lại dương.',
      [S.create(s1, { delay: 0.2 }), S.create(s2, { delay: 0.9 }), S.create(s3, { delay: 1.6 }), S.write([m1, m2, m3], { delay: 1.8 })]);
    S.step('Chọn các khoảng <b>dương</b>: đầu mút $1$ đặc (lấy), đầu mút $-2$ rỗng (loại). Tập nghiệm $S=(-\\infty;-2)\\cup[1;+\\infty)$.',
      [S.fadeOut([C1, C2], { dur: 0.4 }), S.write(ans, { delay: 0.5 }), S.indicate([s1, s3], { delay: 1.3 })]);
    S.step('Lỗi hay gặp: nhân chéo. Mẫu $x+2$ có thể <b>âm</b> nên không được giữ chiều bất đẳng thức; cách này chỉ ra $x\\ge1$, mất nửa $x<-2$.',
      [S.write([W1, W2], { delay: 0.2 }), S.indicate(s1, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> chuyển vế để một vế bằng $0$, tìm điểm tới hạn của tử và mẫu, xét dấu rồi chọn khoảng; nghiệm của mẫu luôn bị loại.',
      [S.fadeOut([W1, W2, T0], { dur: 0.4 }), S.indicate(ans, { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
