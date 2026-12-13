/* Hoạt hình ch13 bài 6: P(x)=(x−1)(x²+1)(x²+4) bậc 5, đồ thị cắt trục 1 lần nhưng có đúng 5 nghiệm phức */
GeoAnim.register('ch13_dinh_ly_co_ban', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x) { return (x - 1) * (x * x + 1) * (x * x + 4); };
    var OX = -4.4, ux = 1.5, ky = 28;
    var gx = function (x) { return OX + ux * x; };
    var xax = S.arrow([-7.6, 0], [-1.1, 0], { color: K.grey, width: 1.5 });
    var yax = S.arrow([OX, -4.2], [OX, 4.3], { color: K.grey, width: 1.5 });
    var gr = S.graph(function (X) { return P((X - OX) / ux) / ky; }, gx(-1.9), gx(2.2), { color: K.blue, width: 3 });
    var r1 = S.point([gx(1), 0], { color: K.green, r: 7, label: '1', labelDir: [0.1, -0.6] });
    var Pt = S.tex([-4.4, 4.6], 'P(x) = (x-1)(x^2+1)(x^2+4)', { color: K.blue, size: 1 });
    var deg = S.tex([-4.4, -3.6], '\\deg P = 5', { color: K.white, size: 1.1 });
    var one = S.text([-4.4, -4.5], 'đồ thị chỉ cắt trục hoành $1$ lần', { color: K.text });
    // complex plane on the right
    var CX = 3.6, uc = 1.05;
    var cxr = S.arrow([CX - 3.2, 0], [CX + 3.2, 0], { color: K.grey, width: 1.5 });
    var cyi = S.arrow([CX, -3.6], [CX, 3.8], { color: K.grey, width: 1.5 });
    var re = S.tex([CX + 3.2, -0.45], '\\text{Re}', { color: K.grey, size: 0.8 });
    var im = S.tex([CX + 0.7, 3.8], '\\text{Im}', { color: K.grey, size: 0.8 });
    var z = [[1, 0, '1', K.green], [0, 1, 'i', K.orange], [0, -1, '-i', K.orange], [0, 2, '2i', K.purple], [0, -2, '-2i', K.purple]];
    var zp = z.map(function (c) { return S.point([CX + uc * c[0] * 1.5, uc * c[1] * 1.3], { color: c[3], r: 7, label: c[2], labelDir: c[1] >= 0 ? [0.55, 0.15] : [0.6, -0.2] }); });
    var cntV = S.value(0);
    var cnt = S.tex([CX, -4.5], function () { return '\\text{đếm nghiệm: }' + cntV.s.v.toFixed(0) + '\\,/\\,5'; }, { color: K.yellow, size: 1 });
    var fa = S.tex([0, 4.55], 'P(x) = (x-1)(x-i)(x+i)(x-2i)(x+2i)', { color: K.yellow, size: 1.1 });
    var prs = [S.segment([CX, uc * 1.3], [CX, -uc * 1.3], { color: K.orange, dash: 6, width: 2 }), S.segment([CX, uc * 2.6], [CX, -uc * 2.6], { color: K.purple, dash: 6, width: 2 })];
    var mult = S.tex([CX - 0.2, 4.5], 'x^3(x-2)^2(x^2+1):\\ 3 + 2 + 2 = 7', { color: K.teal, size: 0.95 });

    S.step('Hãy vẽ $P(x)=(x-1)(x^2+1)(x^2+4)$, một đa thức bậc $5$. Đồ thị chỉ cắt trục hoành <b>một</b> lần, tại $x=1$.',
      [S.create(xax), S.create(yax), S.create(gr, { dur: 2, delay: 0.3 }), S.write(Pt, { delay: 0.6 }), S.create(r1, { delay: 2 }), S.fadeIn(one, { delay: 2.3 }), S.write(deg, { delay: 2 })]);
    S.step('Vậy bậc $5$ mà chỉ thấy $1$ nghiệm? Các nghiệm còn lại không thực. Ta sang mặt phẳng phức.',
      [S.create(cxr), S.create(cyi), S.fadeIn([re, im], { delay: 0.5 }), S.create(zp[0], { delay: 0.8 }), S.set(cntV, { v: 1, dur: 0.5, delay: 0.8 }), S.fadeIn(cnt, { delay: 0.6 })]);
    S.step('$x^2+1=0$ cho $x=\\pm i$: một cặp nghiệm liên hợp, đối xứng qua trục thực.',
      [S.create(zp[1], { delay: 0.2 }), S.create(zp[2], { delay: 0.6 }), S.create(prs[0], { delay: 1 }), S.set(cntV, { v: 3, dur: 0.6, delay: 0.8 })]);
    S.step('$x^2+4=0$ cho $x=\\pm2i$: thêm một cặp nữa. Nghiệm không thực luôn đi theo <b>cặp liên hợp</b>.',
      [S.create(zp[3], { delay: 0.2 }), S.create(zp[4], { delay: 0.6 }), S.create(prs[1], { delay: 1 }), S.set(cntV, { v: 5, dur: 0.6, delay: 0.8 })]);
    S.step('Đủ $5$ nghiệm: <b>định lý cơ bản của đại số</b> — đa thức bậc $n$ có đúng $n$ nghiệm phức (tính cả bội). Nó phân tích thành $n$ nhân tử bậc nhất.',
      [S.fadeOut(Pt, { dur: 0.4 }), S.write(fa, { delay: 0.5 }), S.indicate(cnt, { delay: 1.3 })], { wait: 0.8 });
    S.step('Bội: nếu $(x-z)$ xuất hiện $m$ lần thì $z$ là nghiệm bội $m$. Ví dụ $x^3(x-2)^2(x^2+1)$: $3+2+1+1=7$ nghiệm, đúng bằng bậc.',
      [S.fadeOut([fa, deg, one], { dur: 0.5 }), S.write(mult, { delay: 0.6 })], { wait: 0.8 });
    S.step('<b>Tóm lại:</b> số nghiệm phức (kể bội) = bậc. Số nghiệm không thực là chẵn, nên bậc lẻ luôn có ít nhất một nghiệm thực.',
      [S.indicate(mult)], { wait: 1.2 });
  }
});
