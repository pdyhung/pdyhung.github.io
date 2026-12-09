/* Hoạt hình ch02 bài 1: ba điều kiện liên tục tại a; "nhấc bút" khi f(a) lệch khỏi giới hạn */
GeoAnim.register('ch02_lien_tuc_diem', {
  bbox: [-0.5, 5, 7.5, -1], axes: true,
  build: function (S, K) {
    var BG = K.bg || '#0f1117';
    var a = 3, f = function (x) { return 2 + 1.2 * Math.sin(x / 1.5); }, fa = f(a);
    var k = S.value(0), tl = S.value(0.6), tr = S.value(6.4);
    var G = S.graph(f, 0.2, 6.8, { color: K.blue, width: 3 });
    var guide = S.segment([a, 0], [a, fa], { color: K.grey, dash: 6, width: 1.5 });
    var la = S.tex([a, -0.45], 'a', { color: K.grey, size: 0.8 });
    var P = S.point(function () { return [a, fa + k.s.v]; }, { color: K.yellow, r: 6 });
    var H = S.circle([a, fa], 0.1, { color: K.blue, fill: BG, fillOpacity: 1, width: 2.5, visible: function () { return k.s.v > 0.15; } });
    var PL = S.point(function () { return [tl.s.v, f(tl.s.v)]; }, { color: K.orange, r: 5 });
    var PR = S.point(function () { return [tr.s.v, f(tr.s.v)]; }, { color: K.green, r: 5 });
    var X = 3.5;
    var c1 = S.tex([X, 4.6], function () { return '\\text{1) } f(a) = ' + S.fmt(fa + k.s.v, 2) + '\\ \\text{xác định}'; }, { color: K.yellow, size: 0.72, anchor: 'left' });
    var c2 = S.tex([X, 3.95], function () { return '\\text{2) } \\lim_{x \\to a} f(x) = ' + S.fmt(fa, 2); }, { color: K.blue, size: 0.72, anchor: 'left' });
    var c3 = S.tex([X, 3.3], '\\text{3) } \\lim_{x \\to a} f(x) = f(a)', { color: K.green, size: 0.72, anchor: 'left' });
    var bad = S.tex([X, 3.3], function () { return '\\lim_{x \\to a} f(x) = ' + S.fmt(fa, 2) + ' \\ne f(a)'; }, { color: K.red, size: 0.72, anchor: 'left' });
    var fin = S.tex([4.1, -0.5], 'f\\ \\text{liên tục tại}\\ a', { color: K.yellow, size: 0.8 });

    S.step('Hàm số $f$ có đồ thị liền nét: ta có thể vẽ qua điểm có hoành độ $a$ mà <b>không nhấc bút</b>. Ta sẽ biến trực giác đó thành ba điều kiện.',
      [S.create(G, { dur: 2.2 }), S.fadeIn(la, { delay: 1 }), S.create(guide, { delay: 1 })]);
    S.step('<b>Điều kiện 1:</b> $f(a)$ phải xác định, tức là đồ thị có điểm vàng tại hoành độ $a$.',
      [S.fadeIn(P, { scale: 0.2 }), S.write(c1, { delay: 0.5 })]);
    S.step('<b>Điều kiện 2:</b> cho $x$ tiến tới $a$ từ hai phía, giá trị $f(x)$ phải cùng tiến về một số, tức là giới hạn tồn tại.',
      [S.fadeIn([PL, PR]), S.set(tl, { v: 2.96, dur: 3, delay: 0.3, ease: 'inOut' }), S.set(tr, { v: 3.04, dur: 3, delay: 0.3, ease: 'inOut' }), S.write(c2, { delay: 2.5 })]);
    S.step('<b>Điều kiện 3:</b> giới hạn đó phải <b>bằng</b> giá trị $f(a)$: hai điểm tiến tới đúng chỗ điểm vàng đang đứng.',
      [S.write(c3), S.indicate(P, { delay: 0.6 })]);
    S.step('Cả ba điều kiện cùng đúng nên $f$ liên tục tại $a$.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 })]);
    S.step('Bây giờ giữ nguyên đồ thị nhưng <b>nhấc điểm vàng lên</b>: $f(a)$ đổi giá trị, còn giới hạn vẫn như cũ. Đồ thị bị “thủng” một lỗ.',
      [S.fadeOut([c3, fin, guide], { dur: 0.4 }), S.fadeIn(bad, { delay: 0.5 }), S.set(k, { v: 1.2, dur: 2.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Giới hạn $\\ne f(a)$: điều kiện 3 sai, ta phải nhấc bút nên $f$ <b>gián đoạn</b> tại $a$. Hạ điểm vàng xuống, đồ thị liền trở lại.',
      [S.indicate(bad, { dur: 1.2 }), S.set(k, { v: 0, dur: 2.5, delay: 1.2, ease: 'inOut' })]);
    S.step('<b>Ghi nhớ:</b> $f$ liên tục tại $a$ khi và chỉ khi $f(a)$ xác định, $\\lim\\limits_{x \\to a} f(x)$ tồn tại và $\\lim\\limits_{x \\to a} f(x) = f(a)$.',
      [S.indicate([c1, c2], { dur: 1.2 })], { wait: 1.5 });
  }
});
