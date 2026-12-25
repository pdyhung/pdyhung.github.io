/* Chương 4 bài 1: cắt dầm 6 m (P = 18 kN tại 2 m) để thấy V và M. */
GeoAnim.register('ch04_mat_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 6, P = 18, a = 2, Ay = P * (L - a) / L, By = P * a / L, k = 1.75;
    var X = function (x) { return -6.6 + x * k; }, c = S.value(4), d = S.value(0), y = 1.6;
    var cx = function () { return X(c.s.v); };
    var trai = CH04.aBeam(S, K, [X(0), y], function () { return [cx(), y]; });
    var phai = CH04.aBeam(S, K, function () { return [cx() + d.s.v, y]; }, function () { return [X(L) + d.s.v, y]; });
    var gA = CH04.aShape(S, CO.shape.pin([X(0), y - 0.12], 0.6), { color: K.grey });
    var gB = [S.polyline(function () { var b = X(L) + d.s.v; return [[b, y - 0.12], [b - 0.3, y - 0.5], [b + 0.3, y - 0.5], [b, y - 0.12]]; }, { color: K.grey, width: 2.5 }), S.segment(function () { return [X(L) + d.s.v - 0.55, y - 0.65]; }, function () { return [X(L) + d.s.v + 0.55, y - 0.65]; }, { color: K.grey, width: 2.5 })];
    var fP = S.arrow([X(a), y + 1.7], [X(a), y + 0.14], { color: K.blue, width: 5 }), tP = S.tex([X(a), y + 2.05], 'P = 18\\text{ kN}', { color: K.blue });
    var rA = S.arrow([X(0), y - 2], [X(0), y - 0.75], { color: K.orange, width: 5 }), tA = S.tex([X(0) + 0.15, y - 2.35], 'A_y = ' + S.fmt(Ay, 1), { color: K.orange });
    var rB = S.arrow(function () { return [X(L) + d.s.v, y - 2]; }, function () { return [X(L) + d.s.v, y - 0.75]; }, { color: K.orange, width: 5 }), tB = S.tex(function () { return [X(L) + d.s.v - 0.15, y - 2.35]; }, 'B_y = ' + S.fmt(By, 1), { color: K.orange });
    var cat = S.segment(function () { return [cx(), y + 1]; }, function () { return [cx(), y - 1]; }, { color: K.red, width: 3, dash: 8 });
    var tC = S.tex(function () { return [cx() + 0.3, y + 1.3]; }, 'C', { color: K.red });
    var vT = S.arrow(function () { return [cx() + 0.15, y]; }, function () { return [cx() + 0.15, y - 1.3]; }, { color: K.green, width: 5 });
    var vP = S.arrow(function () { return [cx() + d.s.v - 0.15, y]; }, function () { return [cx() + d.s.v - 0.15, y + 1.3]; }, { color: K.green, width: 5 });
    var cung = function (tam, a0, a1, cw) { return [S.arc(tam, 0.8, a0, a1, { color: K.purple, width: 4 }), S.arrow(function () { var p = tam(), g = (cw ? a0 + 8 : a1 - 8) * Math.PI / 180; return [p[0] + 0.8 * Math.cos(g), p[1] + 0.8 * Math.sin(g)]; }, function () { var p = tam(), g = (cw ? a0 : a1) * Math.PI / 180; return [p[0] + 0.8 * Math.cos(g), p[1] + 0.8 * Math.sin(g)]; }, { color: K.purple, width: 4 })]; };
    var mT = cung(function () { return [cx(), y]; }, -65, 65, false), mP = cung(function () { return [cx() + d.s.v, y]; }, 115, 245, true);
    var nT = [S.tex(function () { return [cx() + 0.5, y - 1.45]; }, 'V', { color: K.green }), S.tex(function () { return [cx() + 1.15, y + 0.55]; }, 'M', { color: K.purple })];
    var nP = [S.tex(function () { return [cx() + d.s.v - 0.5, y + 1.45]; }, 'V', { color: K.green }), S.tex(function () { return [cx() + d.s.v - 1.15, y - 0.55]; }, 'M', { color: K.purple })];
    var eV = S.tex([-1.6, -2], '\\sum F_y = 0:\\; 12 - 18 - V = 0 \\Rightarrow V = -6\\text{ kN}', { color: K.green });
    var eM = S.tex([-1.4, -3.1], '\\sum M_C = 0:\\; M - 12\\cdot 4 + 18\\cdot 2 = 0 \\Rightarrow M = 12', { color: K.purple });
    var eK = S.tex([0, -4.2], '\\text{Phần phải: } V = -B_y = -6,\\qquad M = B_y\\cdot 2 = 12', { color: K.yellow });
    var V = function () { return c.s.v > a ? Ay - P : Ay; }, M = function () { return c.s.v > a ? Ay * c.s.v - P * (c.s.v - a) : Ay * c.s.v; };
    var song = S.tex([0, -2.6], function () { return 'x = ' + S.fmt(c.s.v, 1) + '\\text{ m}:\\quad V = ' + S.fmt(V(), 1) + '\\text{ kN},\\quad M = ' + S.fmt(M(), 1) + '\\text{ kN}\\cdot\\text{m}'; }, { color: K.yellow, size: 1.1 });

    S.step('Dầm $AB$ dài $6$ m chịu lực $18$ kN. Bên trong dầm đang truyền lực gì?', [S.create([trai, phai]), S.create(gA), S.create(gB), S.create(fP), S.write(tP)]);
    S.step('Trước hết tìm <b>phản lực</b> từ cả dầm: $A_y = 12$ kN, $B_y = 6$ kN.', [S.create([rA, rB]), S.write(tA), S.write(tB)]);
    S.step('Muốn biết nội lực tại $C$ (cách $A$ $4$ m), ta tưởng tượng <b>cắt</b> dầm ở đó.', [S.create(cat), S.fadeIn(tC)]);
    S.step('Tách hai phần. Mỗi phần phải tự cân bằng, nên tại mặt cắt có <b>lực cắt</b> $V$ và <b>mômen uốn</b> $M$. Hai mặt nhận lực ngược nhau.', [S.set(d, { v: 3.1 }, { dur: 1.2 }), S.create([vT, vP], { delay: 1.2 }), S.create(mT.concat(mP), { delay: 1.2 }), S.fadeIn(nT.concat(nP), { delay: 1.6 })]);
    S.step('Phần trái, lực đứng: $V = -6$ kN. Dấu âm nghĩa là chiều thật ngược với mũi tên đã vẽ.', [S.write(eV), S.indicate(vT)]);
    S.step('Lấy mômen ngay tại $C$ để $V$ biến mất: $M = 12$ kN·m, căng thớ dưới.', [S.write(eM), S.indicate(mT[0])]);
    S.step('Tính bằng <b>phần phải</b> ra đúng hai số đó, mà gọn hơn. Hãy luôn chọn phần ít lực.', [S.write(eK)]);
    S.step('Ghép lại và trượt mặt cắt: $V$ và $M$ phụ thuộc vị trí $x$. Qua lực $18$ kN, $V$ nhảy từ $12$ xuống $-6$.', [S.fadeOut([vT, vP, eV, eM, eK].concat(mT, mP, nT, nP)), S.set(d, { v: 0 }), S.fadeIn(song, { delay: 1 }), S.set(c, { v: 0.6 }, { delay: 1, dur: 1 }), S.set(c, { v: 5 }, { delay: 2.2, dur: 4, ease: 'linear' })]);
  }
});
