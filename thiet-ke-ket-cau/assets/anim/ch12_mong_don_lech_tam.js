/* Hoạt hình ch12 b3: móng đơn lệch tâm — e = M/N, nhân móng B/6, hình thang -> tam giác */
GeoAnim.register('ch12_mong_don_lech_tam', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var Q = 300, Bf = 1.6, Lf = 1.2, kk = Bf / 6, us = 3, sc = 0.0085, cx = -4, yb = -0.1;
    var mv = S.value(0), u = S.value(0);
    function ee() { return mv.s.v / Q; }
    function tri() { return ee() > kk + 1e-9; }
    function qmax() { var e = ee(); return tri() ? 4 * Q / (3 * Lf * (Bf - 2 * e)) : Q / (Bf * Lf) * (1 + 6 * e / Bf); }
    function qmin() { var e = ee(); return tri() ? 0 : Q / (Bf * Lf) * (1 - 6 * e / Bf); }
    function lc() { return tri() ? 3 * (Bf / 2 - ee()) : Bf; }
    var half = Bf * us / 2, xl = cx - half, xr = cx + half;
    var ground = S.segment([-7.8, 0.8], [-0.4, 0.8], { color: K.muted, width: 2 });
    var foot = S.polygon([[xl, 0.8], [xr, 0.8], [xr, yb], [xl, yb]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var col = S.polygon([[cx - 0.5, 0.8], [cx - 0.5, 2.8], [cx + 0.5, 2.8], [cx + 0.5, 0.8]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var aN = S.arrow(function () { return [cx + ee() * us, 4.6]; }, function () { return [cx + ee() * us, 0.95]; }, { color: K.blue, width: 4 });
    var tN = S.tex(function () { return [cx + ee() * us + 0.25, 4.1]; }, 'N = 300', { color: K.blue, anchor: 'left', size: 0.9 });
    var tMt = S.tex([-7.7, 2.6], function () { return 'M = ' + S.fmt(mv.s.v, 0); }, { color: K.purple, anchor: 'left', size: 0.9 });
    var base = S.segment([xl - 0.3, yb], [xr + 0.3, yb], { color: K.muted, width: 1.5 });
    var kl = S.point([cx - kk * us, yb], { color: K.yellow, r: 5 });
    var kr = S.point([cx + kk * us, yb], { color: K.yellow, r: 5 });
    var kt = S.tex([cx + kk * us, yb + 0.45], 'B/6', { color: K.yellow, size: 0.8 });
    var ktl = S.tex([cx - kk * us, yb + 0.45], 'B/6', { color: K.yellow, size: 0.8 });
    var pres = S.polygon(function () {
      var r = u.s.v;
      if (tri()) { var x0 = xr - lc() * us; return [[xr, yb], [x0, yb], [xr, yb - qmax() * sc * r]]; }
      return [[xl, yb], [xr, yb], [xr, yb - qmax() * sc * r], [xl, yb - qmin() * sc * r]];
    }, { color: function () { return tri() ? K.red : K.orange; }, fill: function () { return tri() ? K.red : K.orange; }, fillOpacity: 0.35, width: 3 });
    var gap = S.segment(function () { return [xl, yb - 0.25]; }, function () { return [tri() ? xr - lc() * us : xl, yb - 0.25]; }, { color: K.red, width: 3, dash: 6, visible: function () { return tri(); } });
    var tgap = S.text(function () { return [(xl + xr - lc() * us) / 2 - 0.0, yb - 0.75]; }, 'đất bị tách', { color: K.red, visible: function () { return tri(); } });
    var tq = S.tex([cx, -4.1], function () { return 'q_{\\max} = ' + S.fmt(qmax(), 1) + '\\ \\mathrm{kPa}' + (tri() ? '' : ',\\ q_{\\min} = ' + S.fmt(qmin(), 1)); }, { color: function () { return tri() ? K.red : K.orange; }, size: 0.9 });
    var te = S.tex([0.5, 4.3], function () { return 'e = \\dfrac{M}{N} = \\dfrac{' + S.fmt(mv.s.v, 0) + '}{300} = ' + S.fmt(ee(), 3) + '\\ \\mathrm{m}'; }, { anchor: 'left', color: K.purple, size: 0.95 });
    var tk = S.tex([0.5, 3.2], 'e_{gh} = \\dfrac{B}{6} = ' + S.fmt(kk, 3) + '\\ \\mathrm{m}', { anchor: 'left', color: K.yellow, size: 0.95 });
    var tc = S.tex([0.5, 2.1], function () { return tri() ? 'e > B/6:\\ \\text{tam giác}' : 'e \\le B/6:\\ \\text{hình thang}'; }, { anchor: 'left', color: function () { return tri() ? K.red : K.green; }, size: 0.95 });
    var f1 = S.tex([0.5, 1.0], 'q = \\dfrac{N}{BL}\\left(1 \\pm \\dfrac{6e}{B}\\right)', { anchor: 'left', color: K.orange, size: 0.95 });
    var f2 = S.tex([0.5, 1.0], 'q_{\\max} = \\dfrac{4N}{3L(B-2e)}', { anchor: 'left', color: K.red, size: 0.95 });
    var f2b = S.tex([0.5, -0.2], 'l_c = 3\\left(\\dfrac{B}{2}-e\\right)', { anchor: 'left', color: K.red, size: 0.9 });
    // mặt bằng
    var pc = [4.9, -1.7], pu = 2.0, ex = S.value(0), ey = S.value(0);
    var P = function (x, y) { return [pc[0] + x * pu, pc[1] + y * pu]; };
    var plan = S.polygon([P(-0.8, -0.6), P(0.8, -0.6), P(0.8, 0.6), P(-0.8, 0.6)], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var kern = S.polygon([P(-kk, 0), P(0, -Lf / 6), P(kk, 0), P(0, Lf / 6)], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2.5 });
    var load = S.point(function () { return P(ex.s.v, ey.s.v); }, { color: K.blue, r: 7 });
    var inside = function () { return Math.abs(ex.s.v) / Bf + Math.abs(ey.s.v) / Lf <= 1 / 6 + 1e-9; };
    var tpl = S.tex([pc[0], pc[1] - 1.4], function () { return '\\dfrac{e_x}{B}+\\dfrac{e_y}{L} = ' + S.fmt(Math.abs(ex.s.v) / Bf + Math.abs(ey.s.v) / Lf, 3) + (inside() ? '\\le' : '>') + '\\dfrac16'; }, { color: function () { return inside() ? K.green : K.red; }, size: 0.85 });
    var tkn = S.text([pc[0], pc[1] + 1.6], 'nhân móng (mặt bằng)', { color: K.yellow });

    S.step('Móng đơn $1{,}6 \\times 1{,}2$ m chịu $N = 300$ kN <b>đúng tâm</b>: áp lực đáy phân bố đều, $q = N/(BL)$.',
      [S.create(foot), S.create(col, { delay: 0.3 }), S.create(ground), S.create(aN, { delay: 0.8 }), S.write(tN, { delay: 1 }), S.create(pres, { delay: 1.4, dur: 0.1 }), S.set(u, { v: 1, dur: 1.2, delay: 1.5 })]);
    S.step('Thêm mô men $M = 45$ kN·m: hợp lực $N$ dời khỏi tâm một đoạn <b>độ lệch tâm</b> $e = M/N$.',
      [S.fadeIn(tMt), S.set(mv, { v: 45, dur: 2 }), S.write(te, { delay: 0.5 }), S.fadeIn(tq, { delay: 1 })], { wait: 0.8 });
    S.step('Phía có hợp lực bị ép nhiều hơn: áp lực dạng <b>hình thang</b>, $q = \\dfrac{N}{BL}(1 \\pm 6e/B)$.',
      [S.write(f1), S.create([base, kl, kr]), S.write([kt, ktl], { delay: 0.6 }), S.write(tk, { delay: 0.9 }), S.write(tc, { delay: 1.4 })]);
    S.step('Miễn là hợp lực còn trong <b>nhân móng</b> ($e \\le B/6$) thì $q_{\\min} \\ge 0$ — toàn đáy móng còn tiếp xúc với đất.',
      [S.indicate([kl, kr], { dur: 1.2 }), S.indicate(tc)]);
    S.step('Tăng $M$ lên 100 kN·m: $e = 0{,}333$ m vượt $B/6$. Mép móng phía kia <b>tách khỏi đất</b>, áp lực thành hình tam giác.',
      [S.set(mv, { v: 100, dur: 2.5 }), S.fadeIn([tgap], { delay: 2.2 })], { wait: 1 });
    S.step('Đất không chịu kéo nên chỉ phần dài $l_c = 3(B/2 - e)$ chịu lực, và áp suất lớn nhất tăng vọt: $q_{\\max} = \\dfrac{4N}{3L(B-2e)}$.',
      [S.fadeOut(f1), S.write(f2, { delay: 0.5 }), S.write(f2b, { delay: 1 })], { wait: 1 });
    S.step('Với tải lệch tâm hai phương: nhân móng chữ nhật là hình thoi, cần $\\dfrac{e_x}{B} + \\dfrac{e_y}{L} \\le \\dfrac16$. Điểm đặt $N$ còn trong thì đất còn chịu nén toàn đáy.',
      [S.fadeOut([tgap, f2, f2b, te, tk, tc], { dur: 0.4 }), S.create([plan, kern]), S.fadeIn([load, tkn, tpl], { delay: 0.6 }), S.set(ex, { v: 0.12, dur: 1.2, delay: 0.8 }), S.set(ey, { v: 0.08, dur: 1.2, delay: 0.8 }), S.set(ex, { v: 0.2, dur: 1.2, delay: 2.4 }), S.set(ey, { v: 0.14, dur: 1.2, delay: 2.4 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> $e = M/N$; nếu $e \\le B/6$ áp lực hình thang, nếu $e > B/6$ phần đáy bị tách và $q_{\\max}$ tăng mạnh — phải tăng kích thước móng.',
      [S.indicate(tpl, { dur: 1.2 }), S.indicate(tq, { delay: 0.5 })], { wait: 1.5 });
  }
});
