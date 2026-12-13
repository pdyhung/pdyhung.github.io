/* Hoạt hình ch09 bài 5: khoảng cách cọc, cọc là lò xo đứng k = P/delta, đọc phản lực đầu cọc trong SAFE */
GeoAnim.register('ch09_lo_xo_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var th = function (x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
    var Ptk = 350, dl = 0.01, k = Ptk / dl, N = 800, sc = 80, gy = -3.5;
    // mặt bằng: 1 đơn vị = 125 mm
    var cap = S.polygon([[-5, -2], [5, -2], [5, 2], [-5, 2]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var colP = S.polygon([[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var pP = [-3, 3].map(function (x) { return S.polygon([[x - 1, -1], [x + 1, -1], [x + 1, 1], [x - 1, 1]], { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 2.5 }); });
    var pc = [-3, 3].map(function (x) { return S.point([x, 0], { color: K.yellow, r: 4 }); });
    var sp1 = S.arrow([-3, -3], [3, -3], { color: K.yellow, width: 2.5 }), sp2 = S.arrow([3, -3], [-3, -3], { color: K.yellow, width: 2.5 });
    var spT = S.tex([0, -2.55], '3D=750\\ \\text{mm}', { color: K.yellow, size: 0.85 });
    var e1 = S.arrow([-5, 2.8], [-3, 2.8], { color: K.green, width: 2.5 }), e2 = S.arrow([-3, 2.8], [-5, 2.8], { color: K.green, width: 2.5 });
    var e3 = S.arrow([3, 2.8], [5, 2.8], { color: K.green, width: 2.5 }), e4 = S.arrow([5, 2.8], [3, 2.8], { color: K.green, width: 2.5 });
    var eT1 = S.tex([-4, 3.55], '1D=250', { color: K.green, size: 0.8 }), eT2 = S.tex([4, 3.55], '1D=250', { color: K.green, size: 0.8 });
    var tot = S.tex([0, -4.2], '250+750+250=1250\\ \\text{mm}', { size: 0.9 });
    var planAll = [cap, colP].concat(pP, pc, [sp1, sp2, spT, e1, e2, e3, e4, eT1, eT2, tot]);
    // mặt đứng với lò xo
    var d = S.value(0), cnt = S.value(2);
    function ybot() { return gy + 3.2 - d.s.v * sc; }
    function spring(x, vis) {
      return S.polyline(function () {
        var y0 = gy, y1 = ybot(), pts = [[x, y0]], i, n = 10;
        for (i = 1; i < 2 * n; i++) pts.push([x + (i % 2 ? 0.3 : -0.3), y0 + (y1 - y0) * i / (2 * n)]);
        pts.push([x, y1]);
        return pts;
      }, { color: K.teal, width: 3, show: !!vis, visible: vis });
    }
    var sL = spring(-3), sR = spring(3), sM = spring(0, function () { return cnt.s.v > 2.5; });
    var gnd = S.segment([-6, gy], [6, gy], { color: K.white, width: 3 });
    var capE = S.polygon(function () { var b = ybot(); return [[-4.5, b], [4.5, b], [4.5, b + 0.8], [-4.5, b + 0.8]]; }, { color: K.white, fill: K.white, fillOpacity: 0.14, width: 3 });
    var colE = S.polygon(function () { var t = ybot() + 0.8; return [[-0.5, t], [0.5, t], [0.5, t + 1.6], [-0.5, t + 1.6]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var Narr = S.arrow([0, 4.5], function () { return [0, ybot() + 2.45]; }, { color: K.blue, width: 4 });
    var Nt = S.tex([1.9, 3.7], 'N=' + N + '\\ \\text{kN}', { color: K.blue, size: 0.85 });
    var kT = S.tex([-4.2, 3.9], 'k=\\dfrac{P_{tt}}{\\delta}=\\dfrac{350}{0{,}01}=' + th(k) + '\\ \\text{kN/m}', { color: K.yellow, size: 0.9 });
    var cl = function (x) { return K.green; };
    function pc2(v) { return v > Ptk + 1e-6 ? K.red : K.green; }
    function lab(x, nm, vis) {
      return S.tex([x, gy - 0.8], function () { return nm + '=' + f(k * d.s.v, 1) + '\\ \\text{kN}'; }, { size: 0.8, color: function () { return pc2(k * d.s.v); }, show: !!vis, visible: vis });
    }
    var l1 = lab(-3, 'P'), l2 = lab(3, 'P'), l3 = lab(0, 'P', function () { return cnt.s.v > 2.5; });
    var over = S.text([-4.6, 2.0], '$P_i>P_{tk}$: quá tải', { color: K.red });
    var d2 = N / (2 * k), d3 = N / (3 * k);

    S.step('Đài 2 cọc nhìn từ trên xuống (SAFE, đơn vị m và kN). Cột ở giữa, hai cọc vuông $250\\times250$ đặt hai bên.',
      [S.create(cap), S.create(colP, { delay: 0.3 }), S.lag(S.create(pP), 0.3, 0.6), S.fadeIn(pc, { delay: 1.2 })]);
    S.step('Khoảng cách tim đến tim giữa hai cọc là $3D=3\\cdot250=750$ mm.',
      [S.create(sp1), S.create(sp2), S.write(spT, { delay: 0.6 })]);
    S.step('Từ tim cọc đến mép đài là $1D=250$ mm. Cộng lại: đài dài $250+750+250=1250$ mm, rộng $500$ mm.',
      [S.create([e1, e2, e3, e4]), S.write([eT1, eT2], { delay: 0.5 }), S.write(tot, { delay: 1.2 })]);
    S.step('Khi vào mô hình, mỗi cọc là một <b>lò xo đứng</b> có độ cứng $k=P_{tt}/\\delta$: với $P_{tt}=350$ kN và độ lún chọn $\\delta=10$ mm, $k=' + th(k) + '$ kN/m.',
      [S.fadeOut(planAll, { dur: 0.5 }), S.create(gnd, { delay: 0.5 }), S.fadeIn([sL, sR, capE, colE], { delay: 0.7 }), S.write(kT, { delay: 1.2 })]);
    S.step('Đặt tải cột $N=' + N + '$ kN: đài lún xuống và mỗi lò xo (2 cọc) nhận $P=k\\delta=' + f(N / 2, 0) + '$ kN, ứng với $\\delta=' + f(d2 * 1000, 1) + '$ mm.',
      [S.fadeIn([Narr, Nt]), S.fadeIn([l1, l2], { delay: 0.8 }), S.set(d, { v: d2, dur: 2.2, delay: 0.5, ease: 'inOut' })]);
    S.step('$' + f(N / 2, 0) + '$ kN vượt $P_{tk}=350$ kN: cọc quá tải. Nơi nào đọc phản lực đầu cọc vượt $P_{tk}$ thì phải thêm cọc hoặc tăng đường kính.',
      [S.fadeIn(over), S.indicate([l1, l2], { dur: 1.2, delay: 0.3 })]);
    S.step('Thêm cọc giữa (đài 3 cọc): tải chia cho ba lò xo, độ lún giảm còn $\\delta=' + f(d3 * 1000, 1) + '$ mm và $P=' + f(N / 3, 1) + '$ kN, đạt.',
      [S.fadeOut(over, { dur: 0.3 }), S.set(cnt, { v: 3, dur: 0.6 }), S.set(d, { v: d3, dur: 2, delay: 0.5, ease: 'inOut' })]);
    S.step('<b>Tóm lại:</b> tim cọc cách nhau $3D$, cách mép đài $1D$; cọc là lò xo $k=P_{tt}/\\delta$; đọc phản lực đầu cọc và bảo đảm $P_i\\le P_{tk}$.',
      [S.indicate([kT, l1, l2, l3], { dur: 1.2 })], { wait: 1.5 });
  }
});
