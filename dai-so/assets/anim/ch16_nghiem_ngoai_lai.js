/* Hoạt hình ch16 bài 2: căn(x+2) = x − 4 — nghiệm ngoại lai nằm trên nhánh căn âm */
GeoAnim.register('ch16_nghiem_ngoai_lai', {
  bbox: [-3.5, 6.6, 12, -5], axes: 'numbers',
  build: function (S, K) {
    var up = function (x) { return Math.sqrt(x + 2); };
    var tc = S.value(4);
    var g1 = S.graph(up, -2, 12, { color: K.blue, width: 3 });
    var low = S.graph(function (x) { return -up(x); }, -2, 6, { color: K.red, width: 2.5, dash: 8 });
    var ln = S.line(function () { return [0, -tc.s.v]; }, function () { return [1, 1 - tc.s.v]; }, { color: K.orange, width: 3 });
    var neg = S.segment([0, -4], [4, 0], { color: K.red, width: 5 });
    function roots() { var c = tc.s.v, d = Math.sqrt(4 * c + 9); return [(2 * c + 1 + d) / 2, (2 * c + 1 - d) / 2]; }
    var PT = S.point(function () { var x = roots()[0]; return [x, x - tc.s.v]; }, { color: K.green, r: 6 });
    var PE = S.point(function () { var x = roots()[1]; return [x, x - tc.s.v]; }, { color: K.red, r: 6 });
    var t0 = S.tex([-3.2, 5.7], '\\sqrt{x+2} = x - 4', { color: K.white, size: 1.1, anchor: 'left' });
    var tOk = S.tex([7.6, 4.6], '(7;\\,3):\\ \\sqrt{9} = 3 = 7-4\\ \\checkmark', { color: K.green, size: 0.85, anchor: 'left' });
    var sq = S.tex([-3.2, 4.6], '(x-4)^2 = x+2 \\iff x^2 - 9x + 14 = 0', { color: K.white, size: 0.85, anchor: 'left' });
    var sq2 = S.tex([-3.2, 3.7], '(x-2)(x-7) = 0 \\Rightarrow x = 2\\ \\text{hoặc}\\ x = 7', { color: K.green, size: 0.85, anchor: 'left' });
    var tBad = S.tex([5.6, -3.2], 'x = 2:\\ \\ x - 4 = -2 < 0', { color: K.red, size: 0.9, anchor: 'left' });
    var rule = S.tex([-3.2, 5.7], '\\sqrt{A} = B \\iff B \\ge 0,\\ A = B^2', { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Xét $\\sqrt{x+2} = x - 4$. Vế trái là nửa parabola xanh, vế phải là đường thẳng cam $y = x - 4$.',
      [S.create(g1, { dur: 1.4 }), S.create(ln, { delay: 0.8, dur: 1.2 }), S.write(t0, { delay: 1.2 })]);
    S.step('Hai đồ thị cắt nhau tại $(7; 3)$. Thử lại: $\\sqrt{9} = 3 = 7 - 4$, đúng. Vậy $x = 7$ là nghiệm thật.',
      [S.create(PT, { dur: 0.6 }), S.write(tOk, { delay: 0.5 })]);
    S.step('Bây giờ thử giải bằng đại số: bình phương hai vế được phương trình bậc hai với hai giá trị $x = 2$ và $x = 7$.',
      [S.write(sq, { dur: 1.3 }), S.write(sq2, { delay: 1.4, dur: 1.3 })]);
    S.step('Phương trình bình phương còn chứa cả $-\\sqrt{x+2} = x - 4$. Nhánh đỏ nét đứt cắt đường thẳng tại $x = 2$ — giá trị “thừa” này gọi là <b>nghiệm ngoại lai</b>.',
      [S.fadeOut([sq, sq2, t0], { dur: 0.4 }), S.create(low, { dur: 1.2 }), S.create(PE, { delay: 1.1 })]);
    S.step('Dấu hiệu nhận biết: tại $x = 2$ vế phải $x - 4 = -2 < 0$, mà căn bậc hai không bao giờ âm. Phần đường thẳng dưới trục $Ox$ không thể là nghiệm.',
      [S.create(neg, { dur: 1 }), S.write(tBad, { delay: 0.8 }), S.fadeOut(tOk, { dur: 0.4 })]);
    S.step('Kéo đường thẳng xuống $y = x - c$ (giảm $c$ từ $4$ về $1$): điểm xanh vẫn là nghiệm thật, điểm đỏ ngoại lai di chuyển theo trên nhánh âm.',
      [S.fadeOut([neg, tBad], { dur: 0.4 }), S.set(tc, { v: 1, dur: 3.5, delay: 0.4, ease: 'inOut' })]);
    S.step('Quy tắc: $\\sqrt{A} = B \\iff B \\ge 0$ và $A = B^2$. Giải xong, nhớ kiểm tra <b>dấu của vế phải</b> để loại nghiệm ngoại lai.',
      [S.write(rule), S.indicate(PE, { delay: 0.8 }), S.indicate(PT, { delay: 1.2 })], { wait: 1.5 });
  }
});
