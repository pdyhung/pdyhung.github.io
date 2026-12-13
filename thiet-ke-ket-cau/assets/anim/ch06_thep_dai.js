/* Hoạt hình ch06 bài 4: thép đai chịu cắt — vết nứt xiên, [Q] = Qb + Qsw nhỏ nhất theo C, so với Qmax = 105 kN (đai 2 nhánh phi8, a200 rồi a150) */
GeoAnim.register('ch06_thep_dai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 200, h = 400, h0 = 370, Rbt = 0.9, Rsw = 170, Asw = 2 * Math.PI * 64 / 4, Vmax = 105, Vmid = 63, u = 0.0065, i, x;
    function Q(C, s) {
      var Qb = 1.5 * Rbt * b * h0 * h0 / C / 1000, lo = 0.5 * Rbt * b * h0 / 1000, hi = 2.5 * Rbt * b * h0 / 1000;
      Qb = Math.min(Math.max(Qb, lo), hi);
      var Qs = 0.75 * Rsw * Asw / s * C / 1000;
      return [Qb, Qs, Qb + Qs];
    }
    function Cmin(s) { var m = 1e9, cm = h0; for (var c = h0; c <= 2 * h0 + 0.1; c += h0 / 20) { var v = Q(c, s)[2]; if (v < m) { m = v; cm = c; } } return cm; }
    function Qmin(s) { var m = 1e9; for (var c = h0; c <= 2 * h0 + 0.1; c += h0 / 20) m = Math.min(m, Q(c, s)[2]); return m; }
    var q200 = Qmin(200), q150 = Qmin(150), q200mid = q200;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // dầm nhìn bên (đoạn gần gối trái)
    var xL = -7.5, xR = 7.5, yb = 1.6, yt = yb + h * u, x0 = -6.9;
    var beam = S.polygon(rect(xL, yb, xR, yt), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var sup = S.polygon([[xL, yb], [xL - 0.3, yb - 0.5], [xL + 0.3, yb - 0.5]], { color: K.muted, width: 2 });
    var react = S.arrow([xL, yb - 1.5], [xL, yb - 0.55], { color: K.orange, width: 3 });
    var lV = S.tex([xL + 2.2, yb - 1.1], 'Q_{max} = ' + Vmax + '\\ \\mathrm{kN}', { color: K.orange, size: 0.85 });
    var title = S.text([0, yt + 0.4], 'Đoạn dầm gần gối, nhìn bên', { color: K.muted, size: 0.75 });
    var cv = S.value(h0), sv = S.value(200);
    var crack = S.polyline(function () {
      var cx = cv.s.v * u, ey = yt - 0.15;
      return [[x0, yb], [x0 + cx * 0.3, yb + (ey - yb) * 0.25], [x0 + cx * 0.55, yb + (ey - yb) * 0.6], [x0 + cx, ey]];
    }, { color: K.red, width: 4 });
    var lcr = S.tex(function () { return [x0 + cv.s.v * u + 0.6, yt - 0.35]; }, 'C', { color: K.red, size: 0.9 });
    var dC = S.segment(function () { return [x0, yt + 0.12]; }, function () { return [x0 + cv.s.v * u, yt + 0.12]; }, { color: K.red, width: 2 });
    function stirrups(s) {
      var arr = [];
      for (var xx = -7.2; xx < -0.4; xx += s * u) {
        (function (xp) {
          arr.push(S.segment([xp, yb + 0.2], [xp, yt - 0.2], {
            color: function () { return (xp > x0 && xp < x0 + cv.s.v * u) ? K.yellow : K.purple; }, width: 3
          }));
        })(xx);
      }
      return arr;
    }
    var st200 = stirrups(200), st150 = stirrups(150);
    var lSt = S.text([2.7, yb + 1.3], 'đai $\\phi8$, 2 nhánh', { color: K.purple, size: 0.8 });
    var lSs = S.tex(function () { return [2.7, yb + 0.55]; }, function () { return 's = ' + Math.round(sv.s.v) + '\\ \\mathrm{mm}'; }, { color: K.purple, size: 0.85 });
    // công thức
    var rx = 0.6;
    var r1 = S.tex([rx, 0.8], 'Q_b = \\dfrac{1{,}5\\,R_{bt}\\,b\\,h_0^2}{C}', { color: K.blue, size: 0.8, anchor: 'left' });
    var r2 = S.tex([rx, -0.35], 'Q_{sw} = 0{,}75\\,q_{sw}\\,C,\\ q_{sw} = \\dfrac{R_{sw}A_{sw}}{s}', { color: K.purple, size: 0.8, anchor: 'left' });
    var r3 = S.tex([rx, -1.35], '[Q] = Q_b + Q_{sw}', { color: K.green, size: 0.85, anchor: 'left' });
    var ro = S.tex([rx, -2.4], function () {
      var q = Q(cv.s.v, sv.s.v);
      return 'C=' + Math.round(cv.s.v) + ':\\ Q_b=' + S.fmt(q[0], 1) + ',\\ Q_{sw}=' + S.fmt(q[1], 1) + ',\\ [Q]=' + S.fmt(q[2], 1);
    }, { color: K.yellow, size: 0.66, anchor: 'left' });
    // đồ thị [Q](C)
    var ox = -6.6, oy = -4.2, gW = 6.2, gH = 3.3, sy = gH / 150;
    function gx(C) { return ox + (C - h0) / h0 * gW; }
    var ax1 = S.segment([ox, oy], [ox + gW + 0.2, oy], { color: K.white, width: 1.5 });
    var ax2 = S.segment([ox, oy], [ox, oy + gH + 0.2], { color: K.white, width: 1.5 });
    var tk = [S.tex([gx(h0), oy - 0.35], 'h_0', { size: 0.75 }), S.tex([gx(2 * h0), oy - 0.35], '2h_0', { size: 0.75 }), S.text([ox - 0.1, oy + gH + 0.55], '$[Q]$ (kN)', { color: K.muted, size: 0.7 }), S.text([ox + gW + 0.7, oy], '$C$ (mm)', { color: K.muted, size: 0.7 })];
    function curve(s) { var a = []; for (var c = h0; c <= 2 * h0 + 0.1; c += h0 / 30) a.push([gx(c), oy + Q(c, s)[2] * sy]); return a; }
    var cur200 = S.polyline(curve(200), { color: K.muted, width: 2.5, dash: 7 });
    var curN = S.polyline(function () { return curve(sv.s.v); }, { color: function () { return Qmin(sv.s.v) >= Vmax ? K.green : K.red; }, width: 4 });
    var lim = S.segment([ox, oy + Vmax * sy], [ox + gW + 0.2, oy + Vmax * sy], { color: K.orange, width: 2, dash: 8 });
    var limL = S.tex([ox - 0.45, oy + Vmax * sy], '' + Vmax, { color: K.orange, size: 0.75 });
    var mk = S.point(function () { return [gx(cv.s.v), oy + Q(cv.s.v, sv.s.v)[2] * sy]; }, { color: K.yellow, r: 7 });
    var verd1 = S.tex([rx, -3.35], '[Q]_{min} = ' + S.fmt(q200, 1) + ' < ' + Vmax + '\\ \\times', { color: K.red, size: 0.9, anchor: 'left' });
    var verd2 = S.tex([rx, -3.35], '[Q]_{min} = ' + S.fmt(q150, 1) + ' \\ge ' + Vmax + '\\ \\checkmark', { color: K.green, size: 0.9, anchor: 'left' });
    var cT1 = S.tex([rx, 0.3], '\\text{Gần gối: } s \\le \\min(h/2;\\,150) = 150', { color: K.purple, size: 0.8, anchor: 'left' });
    var cT2 = S.tex([rx, -1.1], '\\text{Giữa nhịp: } s \\le \\min(3h/4;\\,500) = 300', { color: K.purple, size: 0.8, anchor: 'left' });

    S.step('Gần gối, lực cắt $Q_{max} \\approx ' + Vmax + '$ kN rất lớn. Dầm không chỉ gãy vì uốn: nó còn nứt <b>xiên</b> từ gối đi lên.',
      [S.create(beam), S.create(sup, { delay: 0.2 }), S.create(react, { delay: 0.4 }), S.write(lV, { delay: 0.6 }), S.write(title, { delay: 0.3 }), S.create(crack, { delay: 1.2, dur: 1.5 }), S.write(lcr, { delay: 2.2 })]);
    S.step('Thép <b>đai</b> như những chiếc khóa: mỗi đai cắt qua vết nứt sẽ kéo hai mép lại (đai đổi màu vàng khi nằm trong vết nứt).',
      [S.lag(st200.map(function (s) { return S.create(s, { dur: 0.4 }); }), 0.12), S.write(lSt, { delay: 1.2 }), S.write(lSs, { delay: 1.4 }), S.create(dC, { delay: 1 })]);
    S.step('Khả năng chịu cắt trên vết nứt gồm hai phần: bê tông $Q_b$ và đai $Q_{sw}$. Vết nứt càng dài ($C$ từ $h_0$ đến $2h_0$) thì $Q_b$ giảm, $Q_{sw}$ tăng.',
      [S.write(r1), S.write(r2, { delay: 0.8 }), S.write(r3, { delay: 1.8 })], { wait: 0.8 });
    S.step('Cho $C$ chạy từ $h_0 = ' + h0 + '$ đến $2h_0 = ' + (2 * h0) + '$ mm với đai $\\phi8a200$. Ta vẽ $[Q]$ theo $C$ và lấy giá trị <b>nhỏ nhất</b>.',
      [S.write([ax1, ax2], { dur: 0.6 }), S.write(tk, { delay: 0.5 }), S.create(lim, { delay: 0.8 }), S.write(limL, { delay: 1 }), S.fadeIn(mk, { delay: 1.2 }), S.create(curN, { delay: 1.2, dur: 2 }), S.write(ro, { delay: 1.2 }),
        S.set(cv, { v: 2 * h0 }, { dur: 3, delay: 1.2 })], { wait: 0.8 });
    S.step('Với $a200$ ở gần gối: $[Q]_{min} = ' + S.fmt(q200, 1) + '$ kN, <b>nhỏ hơn</b> $' + Vmax + '$ kN. Đai quá thưa, không đạt.',
      [S.write(verd1), S.indicate(mk), S.indicate(curN, { delay: 0.4 })], { wait: 1 });
    S.step('Dày đai lại: $\\phi8a150$. Đường cong nhích lên, $[Q]_{min} = ' + S.fmt(q150, 1) + '$ kN $\\ge ' + Vmax + '$ kN: <b>đạt</b>.',
      [S.fadeIn(cur200, { dur: 0.1 }), S.fadeOut(verd1, { dur: 0.4 }), S.fadeOut(st200, { dur: 0.6 }), S.fadeIn(st150.map(function (s) { return s; }), { delay: 0.7 }), S.set(sv, { v: 150 }, { dur: 1.5, delay: 0.7 }),
        S.set(cv, { v: h0 }, { dur: 1.2, delay: 0.7 }), S.set(cv, { v: Cmin(150) }, { dur: 1.5, delay: 2 }), S.write(verd2, { delay: 3 })], { wait: 1 });
    S.step('Cấu tạo: gần gối (đoạn $L/4$ mỗi đầu) $s \\le \\min(h/2;\\,150) = 150$ mm. Giữa nhịp $s \\le \\min(3h/4;\\,500) = 300$ mm; vì $Q_{giữa} \\approx ' + Vmid + ' < ' + S.fmt(q200mid, 0) + '$ kN, đai $a200$ là đủ.',
      [S.fadeOut([r1, r2, r3, ro, verd2, lSt, lSs], { dur: 0.6 }), S.write(cT1, { delay: 0.8 }), S.write(cT2, { delay: 1.6 })], { wait: 1 });
    S.step('Tóm lại: kiểm tra $[Q]_{min} \\ge Q_{max}$; chưa đạt thì giảm bước đai, tăng đường kính hoặc số nhánh, cuối cùng mới tăng tiết diện. Đai <b>dày ở hai đầu, thưa ở giữa</b>.',
      [S.indicate([cT1, cT2], { dur: 1 }), S.indicate(st150, { delay: 0.5 })], { wait: 1.2 });
  }
});
