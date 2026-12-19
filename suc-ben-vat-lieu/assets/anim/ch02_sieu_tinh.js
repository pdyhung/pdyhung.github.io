/* Hoạt hình ch02 bài 4: thanh hai đầu ngàm, bỏ ngàm B, δ_P + δ_R = 0 */
GeoAnim.register('ch02_sieu_tinh', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var xa = -6, xb = 3, xc = -3, h = 0.55, y = 1.2;
    var u = S.value(0), wallOp = S.value(1);
    var wA = S.segment([xa, y - 1.4], [xa, y + 1.4], { color: K.grey, width: 5 });
    var wB = S.segment([xb, y - 1.4], [xb, y + 1.4], { color: K.grey, width: 5 });
    var bar = S.polygon(function () { return [[xa, y - h], [xb + u.s.v, y - h], [xb + u.s.v, y + h], [xa, y + h]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var P = S.arrow([xc - 1.6, y + 1.1], [xc, y + 1.1], { color: K.red, width: 4 });
    var lP = S.tex([xc - 0.8, y + 1.6], 'P', { color: K.red });
    var mark = S.segment([xc, y - h], [xc, y + 1.1], { color: K.red, width: 1.5, dash: 5 });
    var lA = S.tex([xa - 0.4, y - 1.8], 'A', { color: K.white }), lB = S.tex([xb + 0.4, y - 1.8], 'B', { color: K.white }), lC = S.tex([xc, y - 1.0], 'C', { color: K.white });
    var q = S.text([0, -1.4], '2 ẩn ($R_A$, $R_B$) nhưng chỉ 1 phương trình cân bằng: $R_A + R_B = P$', { color: K.white, size: 0.8 });
    var dP = S.tex([xb + 0.9, y + 1.9], '\\delta_P = \\dfrac{P\\,a}{EA}', { color: K.yellow, size: 0.85 });
    var RB = S.arrow(function () { return [xb + u.s.v + 1.8, y]; }, function () { return [xb + u.s.v + 0.05, y]; }, { color: K.orange, width: 4 });
    var lRB = S.tex(function () { return [xb + u.s.v + 1.1, y + 0.55]; }, 'R_B', { color: K.orange, size: 0.85 });
    var dR = S.tex([xb + 2.6, y - 1.6], '\\delta_R = -\\dfrac{R_B\\,L}{EA}', { color: K.orange, size: 0.85 });
    var eq = S.tex([0, -2.7], '\\delta_P + \\delta_R = 0 \\;\\Rightarrow\\; R_B = P\\,\\dfrac{a}{L}, \\quad R_A = P\\,\\dfrac{b}{L}', { color: K.white, size: 0.95 });
    var la = S.tex([(xa + xc) / 2, y - 1.0], 'a', { color: K.grey, size: 0.85 }), lb = S.tex([(xc + xb) / 2, y - 1.0], 'b', { color: K.grey, size: 0.85 });
    S.step('Thanh $AB$ ngàm hai đầu, chịu lực $P$ tại $C$. Hai phản lực chưa biết nhưng chỉ có một phương trình cân bằng: bài toán <b>siêu tĩnh</b>.',
      [S.create([wA, wB]), S.create(bar, { delay: 0.4 }), S.create([P, mark], { delay: 0.9 }), S.write([lP, lA, lB, lC, la, lb], { delay: 1.2 }), S.write(q, { delay: 1.8 })], { wait: 0.5 });
    S.step('Bỏ ngàm $B$ (liên kết thừa). Dưới lực $P$, chỉ đoạn $AC$ bị kéo, đầu $B$ dời ra một đoạn $\\delta_P$.',
      [S.fadeOut([wB, q]), S.set(u, { v: 1.4 }, { dur: 1.8, delay: 0.6 }), S.write(dP, { delay: 2.2 })]);
    S.step('Đặt phản lực $R_B$ vào đầu $B$, ép thanh lại. Cả thanh dài $L$ bị nén, đầu $B$ lùi một đoạn $\\delta_R$.',
      [S.create(RB), S.write(lRB, { delay: 0.5 }), S.set(u, { v: 0 }, { dur: 1.8, delay: 1 }), S.write(dR, { delay: 2.6 })]);
    S.step('Ngàm thật không cho $B$ dời: tổng hai chuyển vị phải bằng 0. Phương trình này là <b>phương trình tương thích</b>.',
      [S.create(wB), S.write(eq, { delay: 0.6 })], { wait: 0.6 });
    S.step('Kết quả: đầu ngàm <b>gần</b> lực hơn gánh phần lớn hơn, vì đoạn ngắn cứng hơn.',
      [S.indicate(eq), S.indicate(wA, { delay: 0.6 })], { wait: 1 });
  }
});
