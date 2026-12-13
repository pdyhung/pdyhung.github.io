/* Hoạt hình ch03 bài 2: công W = F d cos θ — thành phần dọc độ dời, diện tích dưới đồ thị, dấu của công, định lí công–động năng */
GeoAnim.register('ch03_cong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var F = 20, D = 5, M = 2, SC = 1.2, CX0 = -6, GY = 1.5, RAD = Math.PI / 180;
    var TH = S.value(0), SP = S.value(0);
    function cx() { return CX0 + SP.s.v * SC; }
    function cy() { return GY + 0.5; }
    function fp() { return F * Math.cos(TH.s.v * RAD); }
    function Wn() { return F * SP.s.v * Math.cos(TH.s.v * RAD); }
    function gyF(f) { return -4.2 + f * 0.14; }
    function gt(a) { return -6 + a / 15; }
    function gyW(w) { return -2.85 + w * 0.0155; }
    function bl(j) { return j * 0.05; }
    function Kn() { var v = Math.max(0, Wn()); return v; }

    var floor = S.segment([-7.6, GY], [7.6, GY], { color: K.grey, width: 2.5 });
    var block = S.polygon(function () { var x = cx(); return [[x - 0.7, GY], [x + 0.7, GY], [x + 0.7, GY + 1], [x - 0.7, GY + 1]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var aF = S.arrow(function () { return [cx(), cy()]; }, function () { return [cx() + 0.1 * F * Math.cos(TH.s.v * RAD), cy() + 0.1 * F * Math.sin(TH.s.v * RAD)]; }, { color: K.blue, width: 4.5 });
    var lF = S.tex(function () { var a = TH.s.v * RAD; return [cx() + (0.1 * F + 0.5) * Math.cos(a), cy() + (0.1 * F + 0.5) * Math.sin(a)]; }, '\\vec F', { color: K.blue, size: 0.9 });
    var aP = S.arrow(function () { return [cx(), cy()]; }, function () { return [cx() + 0.1 * fp(), cy()]; },
      { color: K.teal, width: 4, visible: function () { return TH.s.v > 3 && TH.s.v < 177; } });
    var sP = S.segment(function () { return [cx() + 0.1 * fp(), cy()]; }, function () { var a = TH.s.v * RAD; return [cx() + 0.1 * F * Math.cos(a), cy() + 0.1 * F * Math.sin(a)]; },
      { color: K.grey, dash: 6, width: 2, visible: function () { return TH.s.v > 3 && TH.s.v < 177; } });
    var lP = S.tex(function () { return [cx() + 0.05 * fp(), cy() - 0.55]; }, 'F\\cos\\theta', { color: K.teal, size: 0.75, visible: function () { return TH.s.v > 3 && TH.s.v < 177; } });
    var aD = S.arrow(function () { return [CX0, 0.9]; }, function () { return [cx(), 0.9]; }, { color: K.green, width: 4, visible: function () { return SP.s.v > 0.05; } });
    var lD = S.tex(function () { return [(CX0 + cx()) / 2, 0.3]; }, function () { return 'd = ' + S.fmt(SP.s.v, 1) + '\\text{ m}'; }, { color: K.green, size: 0.8, visible: function () { return SP.s.v > 0.05; } });
    var th = S.arc(function () { return [cx(), cy()]; }, 0.9, 0, function () { return TH.s.v; }, { color: K.pink, width: 3 });
    var lth = S.tex(function () { var a = TH.s.v * RAD / 2; return [cx() + 1.35 * Math.cos(a), cy() + 1.35 * Math.sin(a) - 0.1]; }, '\\theta', { color: K.pink, size: 0.8, visible: function () { return TH.s.v > 12 && TH.s.v < 168; } });

    var fm = S.tex([4.9, 4.3], 'W = F\\,d', { color: K.yellow, size: 1.3 });
    var rw = S.tex([4.9, 3.3], function () { return 'W = ' + F + '\\cdot ' + S.fmt(SP.s.v, 1) + '\\cdot\\cos ' + S.fmt(TH.s.v, 0) + '^\\circ = ' + S.fmt(Wn(), 1) + '\\text{ J}'; }, { color: K.white, size: 0.78 });
    var rth = S.tex([4.9, 2.5], function () { return '\\theta = ' + S.fmt(TH.s.v, 0) + '^\\circ'; }, { color: K.pink, size: 0.85 });

    // đồ thị A: F// theo quãng đường
    var axA = S.arrow([-6, gyF(0)], [1.2, gyF(0)], { color: K.grey, width: 2 });
    var ayA = S.arrow([-6, gyF(0)], [-6, -1.0], { color: K.grey, width: 2 });
    var tA = S.tex([-5.2, -1.1], 'F_\\parallel', { color: K.teal, size: 0.85 });
    var sA = S.tex([1.8, gyF(0)], 's\\ (\\text{m})', { color: K.muted, size: 0.7 });
    var tkA = [0, 1, 2, 3, 4, 5].map(function (s) { return S.tex([CX0 + s * SC, gyF(0) - 0.4], String(s), { color: K.muted, size: 0.6 }); });
    var lineA = S.segment(function () { return [CX0, gyF(fp())]; }, function () { return [CX0 + D * SC, gyF(fp())]; }, { color: K.teal, width: 3 });
    var rect = S.polygon(function () { var x = cx(), y = gyF(fp()); return [[CX0, gyF(0)], [x, gyF(0)], [x, y], [CX0, y]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 2 });
    var lWA = S.tex(function () { return [(CX0 + cx()) / 2 + 0.01, (gyF(0) + gyF(fp())) / 2]; }, 'W', { color: K.yellow, size: 1, visible: function () { return SP.s.v > 0.8; } });

    // đồ thị B: W theo góc
    var zB = S.arrow([-6.5, gyW(0)], [6.9, gyW(0)], { color: K.grey, width: 2 });
    var yB = S.arrow([-6, -4.6], [-6, -1.0], { color: K.grey, width: 2 });
    var tB = S.tex([-5.0, -1.1], 'W\\ (\\text{J})', { color: K.yellow, size: 0.75 });
    var aB = S.tex([7.3, gyW(0)], '\\theta', { color: K.pink, size: 0.85 });
    var tkB = [[0, '0^\\circ'], [90, '90^\\circ'], [180, '180^\\circ']].map(function (a) { return S.tex([gt(a[0]), -4.75], a[1], { color: K.muted, size: 0.6 }); })
      .concat([[100, '+100'], [-100, '-100']].map(function (a) { return S.tex([-6.9, gyW(a[0])], a[1], { color: K.muted, size: 0.6 }); }));
    var pts = [], a0; for (a0 = 0; a0 <= 180.01; a0 += 3) pts.push([gt(a0), gyW(F * D * Math.cos(a0 * RAD))]);
    var cB = S.path(pts, { color: K.yellow, width: 3.5 });
    var dB = S.point(function () { return [gt(TH.s.v), gyW(F * D * Math.cos(TH.s.v * RAD))]; }, { r: 7, color: function () { var w = F * D * Math.cos(TH.s.v * RAD); return w > 1 ? K.green : w < -1 ? K.red : K.white; } });

    // thanh năng lượng
    var vv = function () { return Math.sqrt(2 * Math.max(0, Wn()) / M); };
    var bW = S.polygon(function () { var l = bl(Wn()); return [[-5, -2.0], [-5 + l, -2.0], [-5 + l, -2.8], [-5, -2.8]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 2 });
    var bK = S.polygon(function () { var l = bl(0.5 * M * vv() * vv()); return [[-5, -3.4], [-5 + l, -3.4], [-5 + l, -4.2], [-5, -4.2]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var nW = S.tex([-5.9, -2.4], 'W', { color: K.yellow, size: 1 });
    var nK = S.tex([-5.9, -3.8], 'K', { color: K.orange, size: 1 });
    var vW = S.tex(function () { return [-5 + bl(Wn()) + 1.0, -2.4]; }, function () { return S.fmt(Wn(), 0) + '\\text{ J}'; }, { color: K.yellow, size: 0.8 });
    var vK = S.tex(function () { return [-5 + bl(0.5 * M * vv() * vv()) + 1.0, -3.8]; }, function () { return S.fmt(0.5 * M * vv() * vv(), 0) + '\\text{ J}'; }, { color: K.orange, size: 0.8 });
    var rv = S.tex([4.9, 3.3], function () { return 'v = \\sqrt{2K/m} = ' + S.fmt(vv(), 1) + '\\text{ m/s}'; }, { color: K.orange, size: 0.85 });
    var wk = S.tex([4.9, 4.3], 'W_{\\text{net}} = \\Delta K', { color: K.yellow, size: 1.3 });
    var res = S.tex([4.9, 2.3], 'W = Fd\\cos\\theta', { color: K.yellow, size: 1.0 });
    var fin = S.tex([4.9, 1.0], '\\theta<90^\\circ\\!:\\ W>0;\\quad \\theta=90^\\circ\\!:\\ W=0;\\quad \\theta>90^\\circ\\!:\\ W<0', { color: K.white, size: 0.6 });

    var W2 = F * D * Math.cos(40 * RAD);
    function slide(delay, dur) { return S.set(SP, { v: D, delay: delay, dur: dur, ease: 'linear' }); }
    function reset(dur) { return S.set(SP, { v: 0, dur: dur || 0.6 }); }

    S.step('Lực $F = 20$ N kéo vật trượt đi $d = 5$ m, <b>cùng chiều</b> chuyển động. Lực truyền năng lượng cho vật: công $W = Fd = 100$ J.',
      [S.create(floor), S.create(block, { delay: 0.2 }), S.create([aF], { delay: 0.5 }), S.write(lF, { delay: 0.8 }), S.fadeIn(aD, { delay: 1.2 }), S.write([fm, rw], { delay: 1.2 }), slide(1.5, 3.5), S.fadeIn(lD, { delay: 1.5 })], { wait: 0.8 });
    S.step('Nếu dây kéo <b>xiên</b> một góc $\\theta = 40^\\circ$, chỉ thành phần $F\\cos\\theta$ theo hướng độ dời mới có ích: $W = Fd\\cos\\theta \\approx ' + S.fmt(W2, 1) + '$ J.',
      [reset(0.6), S.set(TH, { v: 40, delay: 0.6, dur: 1.5, ease: 'inOut' }), S.create(th, { delay: 0.8 }), S.fadeIn([lth, aP, sP, lP, rth], { delay: 1.8 }), S.retex(fm, 'W = F\\,d\\cos\\theta', { delay: 1.8 }), slide(2.6, 3)], { wait: 0.8 });
    S.step('Lực không đổi nên $F_\\parallel$ là đường ngang; công bằng <b>diện tích hình chữ nhật</b> dưới đồ thị: $F_\\parallel \\cdot d$.',
      [reset(0.6), S.fadeIn([axA, ayA, tA, sA].concat(tkA), { delay: 0.3 }), S.create(lineA, { delay: 0.8 }), S.fadeIn([rect, lWA], { delay: 1.2 }), slide(1.4, 3.5)], { wait: 0.8 });
    S.step('Tăng góc $\\theta$: thành phần dọc độ dời nhỏ dần, công giảm. Tại $\\theta = 90^\\circ$ lực vuông góc với độ dời nên $W = 0$.',
      [S.fadeOut([axA, ayA, tA, sA, lineA, rect, lWA].concat(tkA), { dur: 0.5 }), S.fadeIn([zB, yB, tB, aB, cB].concat(tkB), { delay: 0.5 }), S.fadeIn(dB, { delay: 1 }), S.set(TH, { v: 90, delay: 1.2, dur: 3.5, ease: 'inOut' })], { wait: 0.8 });
    S.step('Vượt $90^\\circ$, lực có thành phần <b>ngược chiều</b> độ dời: công <b>âm</b>. Ở $180^\\circ$ (như lực ma sát) $W = -Fd = -100$ J: vật bị lấy bớt năng lượng.',
      [S.set(TH, { v: 180, dur: 4, ease: 'inOut' })], { wait: 0.8 });
    S.step('Công đổi thành động năng. Không ma sát, $F = 20$ N đẩy vật $m = 2$ kg đi $5$ m: $W_{\\text{net}} = \\Delta K = 100$ J, nên $v = ' + S.fmt(Math.sqrt(2 * F * D / M), 0) + '$ m/s.',
      [S.fadeOut([zB, yB, tB, aB, cB, dB, rw, rth, th, lth, fm].concat(tkB), { dur: 0.5 }), S.set(TH, { v: 0, dur: 0.8 }), reset(0.8),
       S.fadeIn([bW, bK, nW, nK, vW, vK, rv, wk], { delay: 1 }),
       S.tween(function (t) { SP.s.v = D * t * t; }, { delay: 1.8, dur: 4, ease: 'linear' })], { wait: 0.8 });
    S.step('<b>Tổng kết:</b> $W = Fd\\cos\\theta$; công dương khi $\\theta < 90^\\circ$, bằng $0$ khi vuông góc, âm khi $\\theta > 90^\\circ$. Tổng công của các lực bằng độ biến thiên động năng.',
      [S.fadeOut([rv], { dur: 0.4 }), S.write(res, { delay: 0.3 }), S.write(fin, { delay: 1 }), S.indicate(wk, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
