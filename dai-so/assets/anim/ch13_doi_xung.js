/* Hoạt hình ch13 bài 8: hàm chẵn (đối xứng qua trục tung), hàm lẻ (đối xứng qua gốc) */
GeoAnim.register('ch13_doi_xung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sx = 1.5;
    var ev = function (x) { return x * x * x * x - 4 * x * x; };
    var od = function (x) { return x * x * x - 3 * x; };
    var ne = function (x) { return x * x + x; };
    var xax = S.arrow([-4.8, 0], [4.8, 0], { color: K.grey, width: 1.5 });
    var yax = S.arrow([0, -4.6], [0, 4.7], { color: K.grey, width: 1.5 });
    var ge = S.graph(function (X) { return ev(X / sx); }, -2.2 * sx, 2.2 * sx, { color: K.blue, width: 3 });
    var go = S.graph(function (X) { return od(X / sx); }, -2.2 * sx, 2.2 * sx, { color: K.orange, width: 3 });
    var gn = S.graph(function (X) { return ne(X / sx) * 1.2; }, -2.2 * sx, 1.9 * sx, { color: K.purple, width: 3 });
    var a = S.value(0.4);
    var A = S.point(function () { return [sx * a.s.v, ev(a.s.v)]; }, { color: K.green, r: 6 });
    var B = S.point(function () { return [-sx * a.s.v, ev(-a.s.v)]; }, { color: K.green, r: 6 });
    var hl = S.segment(function () { return [-sx * a.s.v, ev(a.s.v)]; }, function () { return [sx * a.s.v, ev(a.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var te = S.tex([5.6, 3.4], 'f(x) = x^4 - 4x^2', { color: K.blue, size: 1 });
    var te2 = S.tex([5.6, 2.2], function () { return 'f(\\pm' + S.fmt(a.s.v, 1) + ') = ' + S.fmt(ev(a.s.v), 2); }, { color: K.green, size: 0.9 });
    var te3 = S.tex([5.6, 0.9], 'f(-x) = f(x)', { color: K.yellow, size: 1.1 });
    var te4 = S.text([5.6, -0.4], 'đối xứng qua <b>trục tung</b>', { color: K.text });
    var b = S.value(0.4);
    var C = S.point(function () { return [sx * b.s.v, od(b.s.v)]; }, { color: K.green, r: 6 });
    var D = S.point(function () { return [-sx * b.s.v, od(-b.s.v)]; }, { color: K.green, r: 6 });
    var thr = S.segment(function () { return [sx * b.s.v, od(b.s.v)]; }, function () { return [-sx * b.s.v, od(-b.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var O = S.point([0, 0], { color: K.yellow, r: 5 });
    var to = S.tex([5.6, 3.4], 'g(x) = x^3 - 3x', { color: K.orange, size: 1 });
    var to2 = S.tex([5.6, 2.2], function () { return 'g(\\pm' + S.fmt(b.s.v, 1) + ') = ' + (od(b.s.v) < 0 ? '\\mp ' : '\\pm ') + S.fmt(Math.abs(od(b.s.v)), 2); }, { color: K.green, size: 0.9 });
    var to3 = S.tex([5.6, 0.9], 'g(-x) = -g(x)', { color: K.yellow, size: 1.1 });
    var to4 = S.text([5.6, -0.4], 'đối xứng qua <b>gốc $O$</b>', { color: K.text });
    var tp = S.tex([-6.2, 3.4], '\\text{số hạng bậc chẵn: }\\ x^4,\\ x^2', { color: K.blue, size: 0.85 });
    var tq = S.tex([-6.2, 2.2], '\\text{số hạng bậc lẻ: }\\ x^3,\\ x', { color: K.orange, size: 0.85 });
    var hn = S.tex([5.6, 3.4], 'h(x) = x^2 + x', { color: K.purple, size: 1 });
    var h1 = S.point([sx * 1, ne(1) * 1.2], { color: K.green, r: 6, label: 'h(1)=2', labelDir: [0.3, 0.45] });
    var h2 = S.point([-sx * 1, ne(-1) * 1.2], { color: K.red, r: 6, label: 'h(-1)=0', labelDir: [-2.3, 0.5] });
    var hr = S.tex([5.6, 2.2], 'h(-1) = 0 \\neq \\pm h(1)', { color: K.red, size: 0.95 });
    var hs = S.text([5.6, 1.0], 'không chẵn, không lẻ', { color: K.text });
    var sm = S.tex([0, -4.5], 'P(x) = \\dfrac{P(x)+P(-x)}{2} + \\dfrac{P(x)-P(-x)}{2}', { color: K.yellow, size: 1.1 });

    S.step('Hàm $f(x)=x^4-4x^2$. Lấy điểm $A$ có hoành độ $a$ và điểm $B$ có hoành độ $-a$. Cho $a$ chạy từ $0{,}4$ tới $1{,}6$.',
      [S.create(xax), S.create(yax), S.create(ge, { dur: 1.8 }), S.write(te, { delay: 0.8 }), S.fadeIn([A, B, hl, te2], { delay: 1.8 }), S.set(a, { v: 1.6, dur: 3.2, delay: 2.4, ease: 'inOut' })]);
    S.step('Hai điểm luôn <b>cùng độ cao</b>: $f(-a)=f(a)$. Đồ thị đối xứng qua trục tung: $f$ là <b>hàm chẵn</b>.',
      [S.write(te3), S.fadeIn(te4, { delay: 0.6 }), S.indicate(yax, { color: K.yellow, delay: 0.4 })]);
    S.step('Bây giờ $g(x)=x^3-3x$. Điểm $C$ ở $b$ và điểm $D$ ở $-b$: hai điểm luôn nằm hai phía của gốc $O$, <b>đối xứng qua $O$</b>.',
      [S.fadeOut([ge, A, B, hl, te, te2, te3, te4], { dur: 0.6 }), S.create(go, { delay: 0.7, dur: 1.6 }), S.write(to, { delay: 1 }), S.fadeIn([C, D, thr, O, to2], { delay: 2 }), S.set(b, { v: 1.6, dur: 3, delay: 2.5, ease: 'inOut' })]);
    S.step('$g(-x)=-g(x)$: $g$ là <b>hàm lẻ</b>, và $g(0)=0$.',
      [S.write(to3), S.fadeIn(to4, { delay: 0.6 }), S.indicate(O, { delay: 0.4 })]);
    S.step('Nhận biết nhanh: đa thức có <b>mọi số hạng bậc chẵn</b> là hàm chẵn; <b>mọi số hạng bậc lẻ</b> là hàm lẻ.',
      [S.write(tp), S.write(tq, { delay: 1 }), S.indicate(go, { delay: 1.5 })]);
    S.step('Trộn bậc chẵn và lẻ thì thường không chẵn không lẻ: $h(x)=x^2+x$ có $h(1)=2$ nhưng $h(-1)=0$.',
      [S.fadeOut([go, C, D, thr, O, to, to2, to3, to4, tp, tq], { dur: 0.6 }), S.create(gn, { delay: 0.7 }), S.write(hn, { delay: 0.8 }), S.create(h1, { delay: 1.8 }), S.create(h2, { delay: 2.2 }), S.write(hr, { delay: 2.4 }), S.fadeIn(hs, { delay: 3 })], { wait: 0.8 });
    S.step('<b>Tóm lại:</b> chẵn $f(-x)=f(x)$ (trục tung), lẻ $f(-x)=-f(x)$ (gốc). Mọi đa thức là tổng một phần chẵn và một phần lẻ.',
      [S.write(sm)], { wait: 1.2 });
  }
});
