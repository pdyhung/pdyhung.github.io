/* Chương 4 bài 6: dầm ngàm – khớp – gối: tách tại khớp, vẽ V và M, đặt thép. */
GeoAnim.register('ch04_xuong_dam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var G = CH04.solve({ L: 7, fixed: 0, P: [[1.5, 10]], q: [[3, 7, 8, 8]], khop: [3], roller: [7] });
    var X = function (x) { return -6 + x * 1.7; }, yb = 2.6, yv = -0.4, ym = -2.6, kv = 0.04, km = 0.026, d = S.value(0);
    var trai = CH04.aBeam(S, K, [X(0), yb], [X(3), yb]);
    var phai = CH04.aBeam(S, K, function () { return [X(3), yb - d.s.v]; }, function () { return [X(7), yb - d.s.v]; });
    var ngam = CO.anim(S, CO.shape.fixed([X(0), yb], 0.8), { color: K.grey });
    var goi = S.polyline(function () { var p = X(7), y = yb - d.s.v - 0.12; return [[p, y], [p - 0.3, y - 0.45], [p + 0.3, y - 0.45], [p, y]]; }, { color: K.grey, width: 2.5 });
    var khop = [S.circle([X(3), yb], 0.16, { color: K.yellow, width: 3 }), S.circle(function () { return [X(3), yb - d.s.v]; }, 0.16, { color: K.yellow, width: 3 })];
    var q = []; for (var i = 0; i <= 7; i++) (function (x) { q.push(S.arrow(function () { return [x, yb - d.s.v + 0.95]; }, function () { return [x, yb - d.s.v + 0.14]; }, { color: K.blue, width: 2.5 })); })(X(3) + i * (X(7) - X(3)) / 7);
    q.push(S.segment(function () { return [X(3), yb - d.s.v + 0.95]; }, function () { return [X(7), yb - d.s.v + 0.95]; }, { color: K.blue, width: 2 }));
    var tq = S.tex(function () { return [X(5), yb - d.s.v + 1.35]; }, '8\\text{ kN/m}', { color: K.blue });
    var fP = S.arrow([X(1.5), yb + 1.5], [X(1.5), yb + 0.14], { color: K.blue, width: 5 }), tP = S.tex([X(1.5), yb + 1.85], '10\\text{ kN}', { color: K.blue });
    var ten = [S.tex([X(0) + 0.35, yb - 0.55], 'A', { color: K.white }), S.tex([X(3) - 0.35, yb - 0.5], 'C', { color: K.yellow }), S.tex(function () { return [X(7) + 0.45, yb - d.s.v - 0.3]; }, 'B', { color: K.white })];
    var cB = S.arrow(function () { return [X(7), yb - d.s.v - 1.7]; }, function () { return [X(7), yb - d.s.v - 0.62]; }, { color: K.orange, width: 5 }), tB = S.tex(function () { return [X(7) + 0.55, yb - d.s.v - 1.4]; }, '16', { color: K.orange });
    var cC = S.arrow(function () { return [X(3), yb - d.s.v - 1.2]; }, function () { return [X(3), yb - d.s.v - 0.16]; }, { color: K.orange, width: 5 }), tC = S.tex(function () { return [X(3) + 0.5, yb - d.s.v - 1]; }, '16', { color: K.orange });
    var cC2 = S.arrow([X(3), yb + 1.4], [X(3), yb + 0.2], { color: K.orange, width: 5 }), tC2 = S.tex([X(3) + 0.5, yb + 1.2], '16', { color: K.orange });
    var rA = S.tex([X(1.2), yb - 1.15], 'A_y = 26,\\; M_A = 63', { color: K.orange });
    var truc = [S.segment([X(0), yv], [X(7), yv], { color: K.grey, width: 2 }), S.segment([X(0), ym], [X(7), ym], { color: K.grey, width: 2 }), S.tex([X(7) + 0.45, yv], 'V', { color: K.green }), S.tex([X(7) + 0.45, ym], 'M', { color: K.purple })];
    var duong = function (c, y0, s) { return S.polyline([[X(0), y0]].concat(CH04.points(G, c, 0, 7).map(function (p) { return [X(p[0]), y0 + s * p[1]]; }), [[X(7), y0]]), { color: c === 'V' ? K.green : K.purple, width: 4 }); };
    var dv = duong('V', yv, kv), dm = duong('M', ym, -km);
    var nv = [S.tex([X(0) - 0.45, yv + kv * 26], '26', { color: K.green }), S.tex([X(7) + 0.55, yv - kv * 16], '-16', { color: K.green })];
    var nm = [S.tex([X(0) - 0.55, ym + km * 63], '-63', { color: K.purple }), S.tex([X(5), ym - km * 16 - 0.4], '16', { color: K.purple }), S.tex([X(3) + 0.2, ym + 0.4], '0', { color: K.yellow })];
    var thep = [S.segment([X(0), yb + 0.05], [X(2.9), yb + 0.05], { color: K.red, width: 5 }), S.segment([X(3.1), yb - 0.05], [X(7), yb - 0.05], { color: K.red, width: 5 })];
    var tt = S.tex([0, -4.65], '\\text{thép chịu kéo: trên ở đoạn AC, dưới ở đoạn CB}', { color: K.red });

    S.step('Dầm ngàm tại $A$, gối tại $B$ và một <b>khớp trong</b> $C$. Khớp không truyền mômen.', [S.create([trai, phai]), S.create(ngam), S.create(goi), S.create(khop), S.create(q), S.write(tq), S.create(fP), S.write(tP), S.fadeIn(ten)]);
    S.step('Tách tại $C$: đoạn $CB$ đang tựa lên đầu đoạn $AC$.', [S.set(d, { v: 2.3 }, { dur: 1.5 })]);
    S.step('Giải $CB$ trước, như một dầm gối đơn: mỗi đầu đỡ $8\\cdot 4/2 = 16$ kN.', [S.create([cB, cC]), S.fadeIn([tB, tC])]);
    S.step('Đoạn $AC$ nhận lại $16$ kN <b>hướng xuống</b>. Ngàm đỡ $26$ kN và mômen $63$ kN·m.', [S.create(cC2), S.fadeIn(tC2), S.write(rA, { delay: 0.8 })]);
    S.step('Ghép lại và vẽ biểu đồ lực cắt cho cả dầm.', [S.fadeOut([cB, cC, cC2, tB, tC, tC2, rA]), S.set(d, { v: 0 }), S.create(truc, { delay: 1 }), S.create(dv, { delay: 1.5, dur: 2 }), S.fadeIn(nv, { delay: 3.2 })]);
    S.step('Mômen: bắt đầu từ $-63$ ở ngàm, qua $0$ đúng tại khớp, đỉnh $+16$ giữa $CB$.', [S.create(dm, { dur: 2.5 }), S.fadeIn(nm, { delay: 2.2 }), S.indicate(khop, { delay: 2.5 })]);
    S.step('Biểu đồ cho biết thớ căng, từ đó đặt cốt thép chịu kéo.', [S.create(thep), S.write(tt)]);
  }
});
