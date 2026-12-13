/* Hoạt hình ch04 bài 4: từ thông, định luật Faraday và định luật Lenz */
GeoAnim.register('ch04_dinh_luat_faraday', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI;
    // ---- Giai đoạn 1: từ thông qua khung đặt nghiêng (nhìn ngang)
    var th = S.value(0), Lh = 2.0;
    var lines = [];
    for (var k = -6; k <= 6; k++) (function (y) {
      lines.push(S.arrow([-6.4, y], [-0.2, y], { color: function () { return Math.abs(y) <= Lh * Math.cos(th.s.v) + 1e-6 ? K.yellow : K.teal; }, width: 2.5 }));
    })(k * 0.5);
    var Bl = S.tex([-6.9, 3.5], '\\vec B', { color: K.teal });
    var loopS = S.segment(function () { return [-3.3 + Lh * Math.sin(th.s.v), -Lh * Math.cos(th.s.v)]; }, function () { return [-3.3 - Lh * Math.sin(th.s.v), Lh * Math.cos(th.s.v)]; }, { color: K.orange, width: 6 });
    var nA = S.arrow([-3.3, 0], function () { return [-3.3 + 1.5 * Math.cos(th.s.v), 1.5 * Math.sin(th.s.v)]; }, { color: K.purple, width: 3 });
    var nl = S.tex(function () { return [-3.3 + 1.95 * Math.cos(th.s.v), 1.95 * Math.sin(th.s.v)]; }, '\\vec n', { color: K.purple });
    var BA = 0.5 * 0.02;
    var Pf = S.tex([4.3, 3.3], '\\Phi=BA\\cos\\theta', { color: K.yellow, size: 1.15 });
    var Pn = S.tex([4.3, 1.8], function () { var d = th.s.v * 180 / PI; return '\\theta=' + S.fmt(d, 0) + '^\\circ'; }, { color: K.purple, size: 1.0 });
    var Pv = S.tex([4.3, 0.5], function () { return '\\Phi=' + S.fmt(BA * Math.cos(th.s.v) * 1e3, 1) + '\\ \\text{mWb}'; }, { color: K.yellow, size: 1.0 });
    var Pd = S.text([4.3, -0.9], '($B=0{,}5$ T, $A=0{,}02$ m²)', { color: K.grey, size: 0.8 });
    var stage1 = lines.concat([Bl, loopS, nA, nl, Pf, Pn, Pv, Pd]);

    // ---- Giai đoạn 2: đồ thị Phi(t) và E(t)
    var N = 100, A = 0.02;
    function Bt(t) { return t < 0.3 ? 0.2 : (t < 0.6 ? 0.2 + 0.6 * (t - 0.3) / 0.3 : 0.8); }
    function px(t) { return -6.4 + 7.4 * t; }
    function pyF(F) { return 0.7 + F * 1e3 * 0.17; }              // mWb
    function pyE(e) { return -2.4 + e * 0.42; }
    function Fl(t) { return Bt(t) * A; }
    function El(t) { return t > 0.3 && t < 0.6 ? -N * A * 0.6 / 0.3 : 0; }
    var tv = S.value(0);
    var axF = [S.arrow([px(0) - 0.2, pyF(0)], [px(1) + 0.5, pyF(0)], { color: K.grey, width: 2 }), S.arrow([px(0), pyF(0) - 0.2], [px(0), 4.4], { color: K.grey, width: 2 })];
    var axE = [S.arrow([px(0) - 0.2, pyE(0)], [px(1) + 0.5, pyE(0)], { color: K.grey, width: 2 }), S.arrow([px(0), pyE(-4) - 0.3], [px(0), pyE(1.5)], { color: K.grey, width: 2 })];
    var lF = S.tex([px(0) + 0.75, 4.4], '\\Phi\\ (\\text{mWb})', { color: K.yellow, size: 0.85 });
    var lE = S.tex([px(0) + 0.6, pyE(1.5) + 0.1], '\\mathcal{E}\\ (\\text{V})', { color: K.red, size: 0.85 });
    var lt = S.tex([px(1) + 0.4, pyF(0) - 0.5], 't', { color: K.grey, size: 0.9 }), lt2 = S.tex([px(1) + 0.4, pyE(0) + 0.5], 't', { color: K.grey, size: 0.9 });
    var gF = S.graph(function (x) { return pyF(Fl((x + 6.4) / 7.4)); }, px(0), px(1), { color: K.yellow, width: 3.5 });
    var gE = S.graph(function (x) { return pyE(El((x + 6.4) / 7.4)); }, px(0), px(1), { color: K.red, width: 3.5 });
    var cur = S.segment(function () { return [px(tv.s.v), pyE(-3.9)]; }, function () { return [px(tv.s.v), 4.0]; }, { color: K.white, width: 1.5, dash: 5 });
    var pF = S.point(function () { return [px(tv.s.v), pyF(Fl(tv.s.v))]; }, { color: K.yellow, r: 6 });
    var pE = S.point(function () { return [px(tv.s.v), pyE(El(tv.s.v))]; }, { color: K.red, r: 6 });
    var d1 = S.tex([5.6, 2.6], '\\Phi_1=' + S.fmt(Fl(0) * 1e3, 0) + '\\ \\text{mWb}', { color: K.yellow, size: 0.85 });
    var d2 = S.tex([5.6, 1.4], '\\Phi_2=' + S.fmt(Fl(1) * 1e3, 0) + '\\ \\text{mWb}', { color: K.yellow, size: 0.85 });
    var Ef = S.tex([5.2, -0.9], '\\mathcal{E}=-N\\dfrac{\\Delta\\Phi}{\\Delta t}', { color: K.red, size: 1.05 });
    var En = S.tex([5.2, -2.9], '|\\mathcal{E}|=100\\cdot\\dfrac{' + S.fmt((Fl(1) - Fl(0)) * 1e3, 0) + '\\cdot10^{-3}}{0{,}3}=' + S.fmt(Math.abs(El(0.45)), 0) + '\\ \\text{V}', { color: K.white, size: 0.85 });
    var Ez = S.text([-2.6, -4.65], '$\\Phi$ không đổi thì $\\mathcal{E}=0$, dù $\\Phi$ lớn', { color: K.red, size: 0.85 });
    var stage2 = [].concat(axF, axE, [lF, lE, lt, lt2, gF, gE, cur, pF, pE, d1, d2, Ef, En, Ez]);

    // ---- Giai đoạn 3: Lenz, nam châm rơi qua vòng dây
    var my = S.value(3.4);
    function mag(sg) { return S.polygon(function () { var y = my.s.v; return sg > 0 ? [[-0.4, y - 1.2], [0.4, y - 1.2], [0.4, y], [-0.4, y]] : [[-0.4, y], [0.4, y], [0.4, y + 1.2], [-0.4, y + 1.2]]; }, { color: sg > 0 ? K.red : K.blue, fill: sg > 0 ? K.red : K.blue, fillOpacity: 0.6, width: 2 }); }
    var mN = mag(1), mS = mag(-1);
    var mt = S.tex(function () { return [0, my.s.v - 0.6]; }, 'N', { color: K.white, size: 0.9 }), mt2 = S.tex(function () { return [0, my.s.v + 0.6]; }, 'S', { color: K.white, size: 0.9 });
    var ringL = S.segment([-2.2, 0], [2.2, 0], { color: K.orange, width: 4 });
    var wl = [-2.2, 0], wr = [2.2, 0];
    function sym(c, kind, vis) { var d = 0.2; if (kind === 'dot') return [S.circle(c, 0.3, { color: K.orange, width: 2.5, visible: vis }), S.point(c, { color: K.orange, r: 4, visible: vis })]; return [S.circle(c, 0.3, { color: K.orange, width: 2.5, visible: vis }), S.segment([c[0] - d, c[1] - d], [c[0] + d, c[1] + d], { color: K.orange, width: 2.5, visible: vis }), S.segment([c[0] - d, c[1] + d], [c[0] + d, c[1] - d], { color: K.orange, width: 2.5, visible: vis })]; }
    function appr() { return my.s.v > 0.4; }
    function leave() { return my.s.v < -0.4; }
    var syms = [].concat(sym(wl, 'dot', appr), sym(wr, 'x', appr), sym(wl, 'x', leave), sym(wr, 'dot', leave));
    var Ilab = S.tex([-1.4, -0.65], 'I_{cu}', { color: K.orange, size: 0.9 });
    var Bc = S.arrow([1.3, 0], function () { return [1.3, my.s.v > 0 ? 1.4 : -1.4]; }, { color: K.teal, width: 3, visible: function () { return appr() || leave(); } });
    var Bcl = S.tex(function () { return [1.95, my.s.v > 0 ? 1.0 : -1.0]; }, '\\vec B_{cu}', { color: K.teal, visible: function () { return appr() || leave(); } });
    var Fm = S.arrow([2.3, 3.0], [2.3, 3.0], { color: K.red, width: 3 });
    var txtA = S.text([5.2, 1.6], 'Nam châm <b>lại gần</b>:<br>$\\Phi$ hướng xuống <b>tăng</b><br>$\\Rightarrow\\ \\vec B_{cu}$ hướng <b>lên</b>', { color: K.white, size: 0.9, visible: function () { return my.s.v > 0; } });
    var txtL = S.text([5.2, 1.6], 'Nam châm <b>ra xa</b>:<br>$\\Phi$ hướng xuống <b>giảm</b><br>$\\Rightarrow\\ \\vec B_{cu}$ hướng <b>xuống</b>', { color: K.white, size: 0.9, visible: function () { return my.s.v <= 0; } });
    var txtR = S.text([5.2, -1.2], 'dòng cảm ứng luôn <b>cản</b><br>sự biến thiên của $\\Phi$', { color: K.yellow, size: 0.9 });
    var stage3 = [].concat([mN, mS, mt, mt2, ringL], syms, [Ilab, Bc, Bcl, txtA, txtL, txtR]);
    var sum = [S.tex([0, 2.6], '\\Phi=BA\\cos\\theta', { color: K.yellow, size: 1.2 }),
      S.tex([0, 0.8], '\\mathcal{E}=-N\\dfrac{\\Delta\\Phi}{\\Delta t}', { color: K.red, size: 1.2 }),
      S.text([0, -1.2], '<b>Lenz</b>: dòng cảm ứng chống lại sự biến thiên của từ thông', { color: K.teal, size: 1.0 })];

    S.step('Đặt một khung dây trong từ trường đều $\\vec B$. Những đường sức <b>xuyên qua khung</b> (màu vàng) nhiều hay ít cho ta khái niệm <b>từ thông</b>.',
      [S.lag(S.create(lines, { dur: 0.7 }), 0.08), S.write(Bl, { delay: 1 }), S.create([loopS, nA, nl], { delay: 1.4 }), S.write(Pf, { delay: 2 })]);
    S.step('Xoay khung: pháp tuyến $\\vec n$ hợp với $\\vec B$ góc $\\theta$. Số đường sức xuyên qua giảm dần, $\\Phi=BA\\cos\\theta$ giảm từ cực đại đến $0$ khi khung song song $\\vec B$.',
      [S.fadeIn([Pn, Pv, Pd]), S.set(th, { v: PI / 2 }, { dur: 4, delay: 0.5, ease: 'inOut' }), S.set(th, { v: 0 }, { dur: 2, delay: 5 })], { wait: 0.5 });
    S.step('Bây giờ giữ khung đứng yên và thay đổi $B$: cuộn dây $N=100$ vòng, $A=0{,}02$ m². Đồ thị cho thấy từ thông theo thời gian: $B$ tăng từ $0{,}2$ T đến $0{,}8$ T trong $0{,}3$ s.',
      [S.fadeOut(stage1, { dur: 0.6 }), S.create(axF, { delay: 0.7 }), S.fadeIn(lF, { delay: 0.9 }), S.fadeIn(lt, { delay: 0.9 }), S.create(gF, { dur: 1.8, delay: 1.2 }), S.create(pF, { delay: 1.2 }), S.fadeIn([d1, d2], { delay: 2.5 }),
       S.fadeIn(cur, { delay: 1.2 }), S.set(tv, { v: 1 }, { dur: 4, delay: 1.2, ease: 'linear' })], { wait: 0.3 });
    S.step('<b>Định luật Faraday</b>: từ thông biến thiên sinh suất điện động $\\mathcal{E}=-N\\dfrac{\\Delta\\Phi}{\\Delta t}$. Chỉ khi $\\Phi$ <b>đang thay đổi</b> mới có $\\mathcal{E}$; lúc $\\Phi$ không đổi thì $\\mathcal{E}=0$.',
      [S.set(tv, { v: 0 }, { dur: 0.6 }), S.create(axE, { delay: 0.5 }), S.fadeIn([lE, lt2], { delay: 0.7 }), S.create(gE, { dur: 1.6, delay: 1 }), S.create(pE, { delay: 1 }), S.write(Ef, { delay: 1.6 }), S.set(tv, { v: 1 }, { dur: 4, delay: 1.8, ease: 'linear' }),
       S.write(En, { delay: 4.2 }), S.fadeIn(Ez, { delay: 5 })], { wait: 0.5 });
    S.step('<b>Định luật Lenz</b>: chiều dòng cảm ứng sao cho từ trường nó sinh ra <b>chống lại</b> sự biến thiên của từ thông. Xét nam châm (cực N hướng xuống) rơi vào vòng dây.',
      [S.fadeOut(stage2, { dur: 0.6 }), S.fadeIn([mN, mS, mt, mt2], { delay: 0.7 }), S.create(ringL, { delay: 1 }), S.fadeIn(Ilab, { delay: 1.4 }), S.show(syms.concat([Bc, Bcl]), { delay: 1.4 })], { wait: 0.8 });
    S.step('Nam châm <b>lại gần</b>: từ thông hướng xuống <b>tăng</b>, nên $\\vec B_{cu}$ hướng <b>lên</b>. Vòng dây thành cực N hướng xuống, <b>đẩy</b> nam châm, làm nó rơi chậm.',
      [S.set(my, { v: 0.9 }, { dur: 3, delay: 0.3 }), S.show([txtA, txtL]), S.indicate(Bc, { delay: 3.3 })], { wait: 0.6 });
    S.step('Nam châm <b>đi qua và ra xa</b>: từ thông giảm, nên $\\vec B_{cu}$ hướng <b>xuống</b>, vòng dây hút nam châm. Cả hai giai đoạn dòng cảm ứng đều cản chuyển động, đúng bảo toàn năng lượng.',
      [S.set(my, { v: -3.4 }, { dur: 5, delay: 0.3 }), S.fadeIn(txtR, { delay: 3 })], { wait: 0.6 });
    S.step('Tổng kết: từ thông $\\Phi=BA\\cos\\theta$; suất điện động tỉ lệ với <b>tốc độ biến thiên</b> của $\\Phi$; dấu trừ là định luật Lenz.',
      [S.fadeOut(stage3, { dur: 0.7 }), S.lag(sum.map(function (x) { return S.write(x); }), 0.5, 0.8), S.indicate(sum[1], { delay: 3 })], { wait: 1.5 });
  }
});
