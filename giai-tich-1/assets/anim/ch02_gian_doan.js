/* Hoạt hình ch02 bài 2: ba loại gián đoạn tại x = 0 — khử được, bước nhảy, vô cực */
GeoAnim.register('ch02_gian_doan', {
  bbox: [-5, 4, 5, -5.4], axes: true,
  build: function (S, K) {
    var BG = K.bg || '#0f1117';
    var hole = function (p, col) { return S.circle(p, 0.11, { color: col, fill: BG, fillOpacity: 1, width: 2.5 }); };
    var mark = S.segment([0, -3.7], [0, 3.8], { color: K.grey, dash: 6, width: 1.5 });
    /* loại 1: khử được */
    var g1 = S.graph(function (x) { return x + 1; }, -4.5, 4.5, { color: K.green, width: 3 });
    var h1 = hole([0, 1], K.green), d1 = S.point([0, -1], { color: K.yellow, r: 6 });
    var t1 = S.tex([0, -4.3], '\\lim_{x \\to 0^-} f = \\lim_{x \\to 0^+} f = 1,\\quad f(0) = -1', { size: 0.68 });
    var n1 = S.tex([0, -4.95], '\\text{Gián đoạn khử được: giới hạn hữu hạn nhưng} \\ne f(0)', { color: K.green, size: 0.62 });
    /* loại 2: bước nhảy */
    var gl = S.graph(function (x) { return x + 2; }, -4.5, 0, { color: K.orange, width: 3 });
    var gr = S.graph(function (x) { return 0.5 * x - 1; }, 0, 4.5, { color: K.orange, width: 3 });
    var h2 = hole([0, 2], K.orange), d2 = S.point([0, -1], { color: K.orange, r: 6 });
    var t2 = S.tex([0, -4.3], '\\lim_{x \\to 0^-} f = 2,\\quad \\lim_{x \\to 0^+} f = -1', { size: 0.68 });
    var n2 = S.tex([0, -4.95], '\\text{Gián đoạn bước nhảy: hai giới hạn một phía khác nhau}', { color: K.orange, size: 0.62 });
    /* loại 3: vô cực */
    var gp = S.graph(function (x) { return 1 / x; }, 0.28, 4.5, { color: K.red, width: 3 });
    var gn = S.graph(function (x) { return 1 / x; }, -4.5, -0.28, { color: K.red, width: 3 });
    var as = S.segment([0, -3.7], [0, 3.8], { color: K.red, dash: 8, width: 2 });
    var t3 = S.tex([0, -4.3], '\\lim_{x \\to 0^+} \\dfrac{1}{x} = +\\infty,\\quad \\lim_{x \\to 0^-} \\dfrac{1}{x} = -\\infty', { size: 0.68 });
    var n3 = S.tex([0, -4.95], '\\text{Gián đoạn vô cực: tiệm cận đứng } x = 0', { color: K.red, size: 0.62 });
    /* tổng kết */
    var s1 = S.tex([-4.6, 2.6], '\\text{Khử được: giới hạn hữu hạn} \\ne f(a)\\ \\text{(hoặc } f(a) \\text{ không có)}', { color: K.green, size: 0.62, anchor: 'left' });
    var s2 = S.tex([-4.6, 0.6], '\\text{Bước nhảy: hai giới hạn một phía hữu hạn, khác nhau}', { color: K.orange, size: 0.62, anchor: 'left' });
    var s3 = S.tex([-4.6, -1.4], '\\text{Vô cực: giới hạn là } \\pm\\infty \\text{ (tiệm cận đứng)}', { color: K.red, size: 0.62, anchor: 'left' });

    S.step('Hàm liên tục khi cả ba điều kiện đúng. Nếu một điều kiện hỏng ta nói $f$ <b>gián đoạn</b>. Hãy xét ba kiểu hỏng thường gặp tại $x = 0$.',
      [S.create(mark)]);
    S.step('<b>Kiểu 1.</b> Đồ thị là đường thẳng $y = x + 1$ nhưng bị thủng tại $x = 0$, còn $f(0) = -1$ nằm lệch hẳn.',
      [S.create(g1, { dur: 1.5 }), S.create(h1, { delay: 1.2 }), S.fadeIn(d1, { delay: 1.5 })]);
    S.step('Hai giới hạn một phía đều bằng $1$, nhưng $f(0) = -1$. Đây là gián đoạn <b>khử được</b>: sửa $f(0) = 1$ là đồ thị liền lại.',
      [S.write(t1), S.write(n1, { delay: 1 })]);
    S.step('<b>Kiểu 2.</b> Đồ thị gồm hai nhánh thẳng, nhánh trái đến độ cao $2$, nhánh phải xuất phát từ độ cao $-1$.',
      [S.fadeOut([g1, h1, d1, t1, n1], { dur: 0.5 }), S.create(gl, { delay: 0.6 }), S.create(gr, { delay: 1.4 }), S.create(h2, { delay: 2 }), S.fadeIn(d2, { delay: 2.2 })]);
    S.step('Hai giới hạn một phía hữu hạn nhưng khác nhau, đồ thị “nhảy” một bước: gián đoạn <b>bước nhảy</b>, không thể sửa bằng cách đổi $f(0)$.',
      [S.write(t2), S.write(n2, { delay: 1 })]);
    S.step('<b>Kiểu 3.</b> Với $f(x) = \\dfrac{1}{x}$, đồ thị vọt lên vô cực hai bên đường thẳng đứng $x = 0$.',
      [S.fadeOut([gl, gr, h2, d2, t2, n2, mark], { dur: 0.5 }), S.create(gp, { delay: 0.6 }), S.create(gn, { delay: 1.2 }), S.create(as, { delay: 1.8 })]);
    S.step('Các giới hạn một phía là $+\\infty$ và $-\\infty$: gián đoạn <b>vô cực</b>, đường $x = 0$ là tiệm cận đứng.',
      [S.write(t3), S.write(n3, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> xem hai giới hạn một phía để phân loại. Kiểu 1 sửa được, kiểu 2 và kiểu 3 thì không.',
      [S.fadeOut([gp, gn, as, t3, n3], { dur: 0.5 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.4 }), S.write(s3, { delay: 2.2 })], { wait: 1.5 });
  }
});
