/* Hoạt hình ch06 bài 2: nâng dần mặt nghiêng, μs = 0,5. */
GeoAnim.register('ch06_doc_nghieng', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var mu = 0.5, ph = Math.atan(mu) / D, th = S.value(0), sp = S.value(6.2);
    var O = [-6, -2.6];
    var at = function (s, m) { var c = Math.cos(th.s.v * D), n = Math.sin(th.s.v * D); return [O[0] + s * c - m * n, O[1] + s * n + m * c]; };
    var f = function (s, m) { return function () { return at(s(), m); }; };
    var C = function (m) { return function () { return at(sp.s.v, m); }; };
    var nen = S.segment(O, [4.6, -2.6], { color: K.grey, width: 3 });
    var van = S.segment(O, function () { return at(10, 0); }, { color: K.white, width: 6 });
    var goc = S.arc(O, 1.8, 0, function () { return th.s.v; }, { color: K.yellow });
    var tg = S.tex([-2.6, -3.2], function () { return '\\theta = ' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.yellow });
    var vat = S.polygon(function () { var s = sp.s.v; return [at(s - 1, 0), at(s + 1, 0), at(s + 1, 1.4), at(s - 1, 1.4)]; }, { color: K.white, fill: K.teal, fillOpacity: 0.3 });
    var G = C(0.7), W = 2.6;
    var add = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
    var mW = S.arrow(G, function () { return add(G(), [0, -W]); }, { color: K.blue, width: 6 });
    var tW = S.tex(function () { return add(G(), [0.4, -W + 0.3]); }, 'W', { color: K.blue });
    var mN = S.arrow(C(0), function () { return at(sp.s.v, W * Math.cos(th.s.v * D)); }, { color: K.orange, width: 6 });
    var tN = S.tex(function () { return at(sp.s.v + 0.45, W * Math.cos(th.s.v * D)); }, 'N', { color: K.orange });
    var Fm = function () { return Math.min(W * Math.sin(th.s.v * D), mu * W * Math.cos(th.s.v * D)); };
    var mF = S.arrow(C(0), function () { return at(sp.s.v + Fm(), 0); }, { color: K.orange, width: 6, visible: function () { return th.s.v > 3; } });
    var tF = S.tex(function () { return at(sp.s.v + Fm() + 0.3, -0.55); }, 'F_{ms}', { color: K.orange, visible: function () { return th.s.v > 3; } });
    var ray = function (sg) { return S.segment(C(0), function () { var a = (90 + th.s.v + sg * ph) * D, o = C(0)(); return [o[0] + 4 * Math.cos(a), o[1] + 4 * Math.sin(a)]; }, { color: K.purple, width: 3, dash: 8 }); };
    var n1 = ray(1), n2 = ray(-1), tn = S.tex(function () { var a = (90 + th.s.v + ph) * D, o = C(0)(); return [o[0] + 4.4 * Math.cos(a), o[1] + 4.4 * Math.sin(a)]; }, '\\varphi_s', { color: K.purple });
    var R = S.arrow(C(0), function () { var o = C(0)(), a = Math.min(th.s.v, ph); var b = (90 + th.s.v - a) * D, L = 3; return [o[0] + L * Math.cos(b), o[1] + L * Math.sin(b)]; }, { color: K.green, width: 7 });
    var tR = S.tex(function () { var o = C(0)(), b = (90 + th.s.v - Math.min(th.s.v, ph)) * D; return [o[0] + 3.4 * Math.cos(b) + 0.35, o[1] + 3.4 * Math.sin(b)]; }, 'R', { color: K.green });
    var c1 = S.tex([-4.3, 4], 'N = W\\cos\\theta,\\quad F_{ms} = W\\sin\\theta', { color: K.white });
    var c2 = S.tex([4.8, 2.6], '\\frac{F_{ms}}{N} = \\tan\\theta \\le \\mu_s', { color: K.yellow });
    var c3 = S.tex([4.8, 4], '\\mu_s = 0{,}5 \\Rightarrow \\varphi_s = 26{,}6^\\circ', { color: K.purple });
    S.step('Một khối nằm trên tấm ván. Ta sẽ nâng dần một đầu ván.', [S.create([nen, van, vat]), S.create(goc), S.write(tg, { delay: 0.6 }), S.create([mW, mN], { delay: 0.8 }), S.write([tW, tN], { delay: 1.3 }), S.show([mF, tF])]);
    S.step('Nghiêng $15^\\circ$: khối muốn tụt xuống, nên ma sát hướng <b>lên</b> dốc.', [S.set(th, { v: 15 }, { dur: 2.2 })]);
    S.step('Cân bằng theo hai trục của mặt dốc cho $N$ và $F_{ms}$.', [S.write(c1)]);
    S.step('Gộp $N$ và $F_{ms}$ thành phản lực $R$. Trọng lực thẳng đứng nên $R$ cũng thẳng đứng.', [S.fadeOut([tN]), S.create(R), S.write(tR, { delay: 0.6 })]);
    S.step('<b>Nón ma sát</b> nửa góc $\\varphi_s$ quanh pháp tuyến: $R$ chỉ được nằm trong nón.', [S.create([n1, n2]), S.write([tn, c3], { delay: 0.6 })]);
    S.step('Tăng tới $26{,}6^\\circ$: $R$ chạm mép nón. Khối <b>sắp trượt</b>.', [S.set(th, { v: ph }, { dur: 2.5 }), S.write(c2, { delay: 1 })]);
    S.step('Nghiêng quá $\\varphi_s$: $R$ không thể thẳng đứng nữa, khối trượt xuống.', [S.set(th, { v: 33 }, { dur: 1.5 }), S.set(sp, { v: 3 }, { dur: 2.2, delay: 1.2, ease: 'inOut' })]);
    S.step('Kết luận: vật tự trượt khi $\\tan\\theta > \\mu_s$. Trọng lượng không xuất hiện.', [S.indicate(c2)], { wait: 1.5 });
  }
});
