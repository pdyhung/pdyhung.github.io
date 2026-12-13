/* Hoạt hình ch03 bài 4: bảo toàn năng lượng — tàu lượn không ma sát (K + U = const), có ma sát (K + U + E_th = const), biểu đồ cột năng lượng */
GeoAnim.register('ch03_bao_toan_nang_luong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = 2, G = 9.8, MU0 = 0.12, DT = 0.01, X0 = -5.5, XE = 6.4;
    function h(x) {
      if (x < -1) return 2 + 2 * Math.cos(Math.PI * (x + 6) / 5);
      if (x < 3) return 1 - Math.cos(Math.PI * (x + 1) / 4);
      return 1 + Math.cos(Math.PI * (x - 3) / 3.5);
    }
    function yv(hh) { return -4.2 + 0.75 * hh; }
    function sim(mu) {
      var x = X0, vs = 0, t = 0, eth = 0, dt = 0.001, out = [], n = 0, hp, w, a, f;
      while (t < 12 && x < XE && x > -5.9) {
        if (n++ % 10 === 0) out.push([x, vs, eth]);
        hp = (h(x + 1e-4) - h(x - 1e-4)) / 2e-4; w = Math.sqrt(1 + hp * hp);
        a = -G * hp / w; f = mu * G / w;
        if (Math.abs(vs) > 1e-9) a -= f * (vs > 0 ? 1 : -1);
        vs += a * dt; x += vs / w * dt; eth += M * f * Math.abs(vs) * dt; t += dt;
      }
      return out;
    }
    var tabF = sim(0), tabR = sim(MU0);
    var TF = (tabF.length - 1) * DT, TR = (tabR.length - 1) * DT, SLOW = 1.4;
    var h0 = h(X0), E0 = M * G * h0;
    var T = S.value(0), MU = S.value(0);
    function st() {
      var tab = MU.s.v > 0.5 ? tabR : tabF, i = Math.max(0, Math.min(tab.length - 1, Math.floor(T.s.v / DT + 0.5)));
      return tab[i];
    }
    function Kn() { var s = st(); return 0.5 * M * s[1] * s[1]; }
    function Un() { return M * G * h(st()[0]); }
    function En() { return st()[2]; }
    function cart() { var x = st()[0]; return [x, yv(h(x)) + 0.22]; }

    var tp = [], x1; for (x1 = -6; x1 <= 6.501; x1 += 0.1) tp.push([x1, yv(h(x1))]);
    var track = S.path(tp, { color: K.grey, width: 3.5 });
    var lvl = S.segment([-6.4, yv(h0)], [6.9, yv(h0)], { color: K.yellow, dash: 7, width: 2 });
    var lvll = S.tex([6.9, yv(h0) + 0.35], 'h_0', { color: K.yellow, size: 0.75 });
    var car = S.point(cart, { r: 10, color: K.white });
    var va = S.arrow(cart, function () {
      var x = st()[0], s = st()[1], hp = (h(x + 1e-3) - h(x - 1e-3)) / 2e-3 * 0.75, w = Math.sqrt(1 + hp * hp), p = cart();
      return [p[0] + 0.13 * s / w, p[1] + 0.13 * s * hp / w];
    }, { color: K.teal, width: 4, visible: function () { return Math.abs(st()[1]) > 0.3; } });
    var OX = -5, BS = 0.09;
    function bar(vf, y, col) {
      return S.polygon(function () { var l = Math.max(0, vf()) * BS; return [[OX, y - 0.28], [OX + l, y - 0.28], [OX + l, y + 0.28], [OX, y + 0.28]]; },
        { color: col, fill: col, fillOpacity: 0.45, width: 2 });
    }
    var bK = bar(Kn, 4.1, K.orange), bU = bar(Un, 3.2, K.green), bE = bar(En, 2.3, K.red);
    var ax0 = S.segment([OX, 1.9], [OX, 4.5], { color: K.grey, width: 2 });
    var nK = S.tex([-5.7, 4.1], 'K', { color: K.orange, size: 0.95 });
    var nU = S.tex([-5.7, 3.2], 'U', { color: K.green, size: 0.95 });
    var nE = S.tex([-5.7, 2.3], 'E_{\\text{th}}', { color: K.red, size: 0.8 });
    var vK = S.tex([6.2, 4.1], function () { return S.fmt(Kn(), 1) + '\\text{ J}'; }, { color: K.orange, size: 0.75 });
    var vU = S.tex([6.2, 3.2], function () { return S.fmt(Un(), 1) + '\\text{ J}'; }, { color: K.green, size: 0.75 });
    var vE = S.tex([6.2, 2.3], function () { return S.fmt(En(), 1) + '\\text{ J}'; }, { color: K.red, size: 0.75 });
    var tot = S.tex([0.5, 1.2], function () {
      return (MU.s.v > 0.5 ? 'K + U + E_{\\text{th}} = ' : 'K + U = ') + S.fmt(Kn() + Un() + En(), 1) + '\\text{ J}';
    }, { color: K.yellow, size: 0.95 });
    var vv = S.tex([0.5, 0.1], function () { return 'v = \\sqrt{2g(h_0 - h)} = ' + S.fmt(Math.sqrt(Math.max(0, 2 * G * (h0 - h(st()[0])))), 1) + '\\text{ m/s}'; }, { color: K.teal, size: 0.85 });
    var fr = S.tex([0.5, 0.1], 'f_k = \\mu mg\\cos\\alpha,\\ \\ E_{\\text{th}} = f_k d', { color: K.red, size: 0.85 });
    var eq = S.tex([0.5, 0.1], 'K_1 + U_1 + W_{\\text{ext}} = K_2 + U_2 + E_{\\text{th}}', { color: K.yellow, size: 0.95 });
    var fin = S.tex([0.5, -0.5], 'E_{\\text{cơ}} = K + U\\ \\text{bảo toàn nếu chỉ có lực thế}', { color: K.white, size: 0.7 });

    function run(tab, delay) {
      return S.tween(function (t) { T.s.v = t * (tab.length - 1) * DT; }, { delay: delay || 0, dur: (tab.length - 1) * DT * SLOW, ease: 'linear' });
    }
    function rewind(d) { return S.set(T, { v: 0, dur: d || 0.5 }); }

    S.step('Tàu lượn $m = 2$ kg đứng yên ở độ cao $h_0 \\approx ' + S.fmt(h0, 1) + '$ m: toàn bộ năng lượng là thế năng $U = mgh_0 = ' + S.fmt(E0, 1) + '$ J. Chọn hệ tàu–Trái Đất–đường ray.',
      [S.create(track, { dur: 1.5 }), S.fadeIn([car, ax0, bK, bU, bE, nK, nU, vK, vU, nE, vE], { delay: 1 }), S.write(tot, { delay: 1.6 })], { wait: 0.8 });
    S.step('Không ma sát, hệ <b>cô lập</b>: tàu lao xuống, $U$ giảm đúng bấy nhiêu thì $K$ tăng; qua đỉnh đồi nhỏ thì ngược lại. Tổng $K + U$ không đổi.',
      [run(tabF, 0.3)], { wait: 0.8 });
    S.step('Cơ năng bảo toàn nên tốc độ chỉ phụ thuộc <b>độ cao</b>, không phụ thuộc hình dạng đường: $v = \\sqrt{2g(h_0 - h)}$. Nhìn lại một lần nữa.',
      [rewind(0.6), S.fadeIn([lvl, lvll, va], { delay: 0.3 }), S.fadeOut(tot, { dur: 0.3 }), S.fadeIn(vv, { delay: 0.6 }), run(tabF, 1)], { wait: 0.8 });
    S.step('Thêm <b>ma sát</b> $\\mu = ' + S.fmt(MU0, 2) + '$: cơ năng giảm dần, phần mất đi thành nhiệt $E_{\\text{th}} = f_k d$. Giờ phải cộng cả cột nhiệt: $K + U + E_{\\text{th}}$.',
      [rewind(0.6), S.set(MU, { v: 1, dur: 0.1 }), S.fadeOut(vv, { dur: 0.3 }), S.fadeIn([fr, tot], { delay: 0.6 }), run(tabR, 1.2)], { wait: 0.8 });
    var fe = tabR[tabR.length - 1];
    S.step('Cuối đường: $K + U = ' + S.fmt(0.5 * M * fe[1] * fe[1] + M * G * h(fe[0]), 1) + '$ J, nhiệt $E_{\\text{th}} = ' + S.fmt(fe[2], 1) + '$ J. Nhiệt chỉ phụ thuộc quãng đường trượt, và tổng ba cột vẫn là $' + S.fmt(E0, 1) + '$ J.',
      [S.indicate([bE, vE], { dur: 1.2 }), S.indicate(tot, { delay: 1.2, dur: 1.2 })], { wait: 1 });
    S.step('Nếu có thêm <b>ngoại lực</b> sinh công $W_{\\text{ext}}$ (động cơ, người kéo) thì năng lượng đưa vào hệ cũng phải được kế toán: ' + 'ta có phương trình năng lượng tổng quát.',
      [S.fadeOut([fr], { dur: 0.4 }), S.write(eq, { delay: 0.5 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> chỉ có lực thế thì $K + U$ không đổi; có ma sát thì $K + U + E_{\\text{th}}$ không đổi; có ngoại lực thì cộng thêm $W_{\\text{ext}}$ vào vế đầu.',
      [S.indicate(eq, { dur: 1.2 })], { wait: 1.5 });
  }
});
