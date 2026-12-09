/* Hoạt hình ch03 bài 3: phân loại tam giác theo cạnh và theo góc (kéo đỉnh A, tên tự đổi) */
GeoAnim.register('ch03_phan_loai_tam_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var tx = S.value(-5.8), ty = S.value(1.8);
    var Bp = [-6.6, -2.5], Cp = [-2.6, -2.5];
    var A = S.point(function () { return [tx.s.v, ty.s.v]; }, { color: K.white, label: 'A', labelDir: [0, 0.45] });
    var B = S.point(Bp, { color: K.white, label: 'B', labelDir: [-0.4, -0.4] });
    var C = S.point(Cp, { color: K.white, label: 'C', labelDir: [0.4, -0.4] });
    function len(p, q) { return Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[1] - q[1], 2)); }
    function ap() { return [tx.s.v, ty.s.v]; }
    function la() { return len(Bp, Cp); } function lb() { return len(Cp, ap()); } function lc() { return len(ap(), Bp); }
    var tri = S.polygon([A, B, C], { color: K.grey, fill: K.white, fillOpacity: 0.06, width: 1 });
    var sa = S.segment(B, C, { color: K.blue, width: 4 }), sb = S.segment(C, A, { color: K.green, width: 4 }), sc = S.segment(A, B, { color: K.orange, width: 4 });
    function lab(p, q, o, t, col) {
      return S.tex(function () { var P = p.s ? p.s.pos : p, Q = q.s ? q.s.pos : q; var m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], cx = (tx.s.v + Bp[0] + Cp[0]) / 3, cy = (ty.s.v + Bp[1] + Cp[1]) / 3, dx = m[0] - cx, dy = m[1] - cy, L = Math.sqrt(dx * dx + dy * dy); return [m[0] + o * dx / L, m[1] + o * dy / L]; }, t, { color: col });
    }
    var la_ = lab(Bp, Cp, 0.45, 'a', K.blue), lb_ = lab(Cp, A, 0.5, 'b', K.green), lc_ = lab(A, Bp, 0.5, 'c', K.orange);
    var angA = S.angle(B, A, C, { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var angB = S.angle(C, B, A, { r: 0.6, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var angC = S.angle(A, C, B, { r: 0.6, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var tkb = S.ticks(C, A, 1, { color: K.yellow }), tkc = S.ticks(A, B, 1, { color: K.yellow });
    var tka = S.ticks(B, C, 1, { color: K.yellow });
    var X = -0.4, e = 0.02;
    function eq(u, v) { return Math.abs(u - v) < e; }
    function sideName() {
      var a = la(), b = lb(), c = lc();
      if (eq(a, b) && eq(b, c)) return 'tam giác đều';
      if (eq(a, b) || eq(b, c) || eq(a, c)) return 'tam giác cân';
      return 'tam giác thường';
    }
    function angName() {
      var m = Math.max(angA.measure(), angB.measure(), angC.measure());
      if (Math.abs(m - 90) < 0.3) return 'tam giác vuông';
      return m > 90 ? 'tam giác tù' : 'tam giác nhọn';
    }
    var L1 = S.tex([X, 3.6], function () { return 'a = ' + S.fmt(la(), 2) + ',\\; b = ' + S.fmt(lb(), 2) + ',\\; c = ' + S.fmt(lc(), 2); }, { color: K.white, anchor: 'left', size: 0.95 });
    var L2 = S.tex([X, 2.5], function () { return 'A = ' + S.fmt(angA.measure(), 1) + '^\\circ,\\; B = ' + S.fmt(angB.measure(), 1) + '^\\circ,\\; C = ' + S.fmt(angC.measure(), 1) + '^\\circ'; }, { color: K.purple, anchor: 'left', size: 0.95 });
    var L3 = S.tex([X, 1.0], function () { return '\\text{Theo cạnh: } \\textbf{' + sideName() + '}'; }, { color: K.yellow, anchor: 'left', size: 1.1 });
    var L4 = S.tex([X, -0.2], function () { return '\\text{Theo góc: } \\textbf{' + angName() + '}'; }, { color: K.pink, anchor: 'left', size: 1.1 });
    var L5 = S.tex([X, -1.6], function () { return 'A + B + C = ' + S.fmt(angA.measure() + angB.measure() + angC.measure(), 0) + '^\\circ'; }, { color: K.white, anchor: 'left', size: 1.0 });
    var R1 = S.tex([X + 3.5, 3.0], '\\text{Theo cạnh: thường} \\mid \\text{cân} \\mid \\text{đều}', { color: K.yellow, size: 0.95 });
    var R2 = S.tex([X + 3.5, 1.9], '\\text{Theo góc: nhọn} \\mid \\text{vuông} \\mid \\text{tù}', { color: K.pink, size: 0.95 });
    var R3 = S.tex([X + 3.5, 0.5], '\\text{Tổng ba góc } 180^\\circ \\Rightarrow \\text{nhiều nhất một góc vuông hoặc tù}', { color: K.white, size: 0.8 });
    function mv(x, y, o) { return [S.set(tx, { v: x }, o), S.set(ty, { v: y }, o)]; }

    S.step('Cho tam giác $ABC$ với ba cạnh $a$, $b$, $c$. Đo thử: ba cạnh <b>khác nhau</b>, đây là tam giác <b>thường</b>.',
      [S.create([tri, B, C, A]), S.create(sa, { delay: 0.4 }), S.create(sb, { delay: 0.7 }), S.create(sc, { delay: 1 }), S.write([la_, lb_, lc_], { delay: 1.3 }), S.write(L1, { delay: 1.6 }), S.write(L3, { delay: 2.2 })], { wait: 0.5 });
    S.step('Đo thêm ba góc: $A$ + $B$ + $C$ luôn bằng $180^\\circ$. Nhiều nhất chỉ có một góc không nhọn.',
      [S.create([angA, angB, angC]), S.write(L2, { delay: 0.6 }), S.write(L5, { delay: 1.2 }), S.write(L4, { delay: 1.8 })], { wait: 0.5 });
    S.step('Kéo $A$ lên giữa đường trung trực của $BC$: $AB = AC$ (gạch vàng). Tam giác <b>cân</b>, hai góc ở đáy $B$, $C$ bằng nhau.',
      mv(-4.6, 2.2, { dur: 2, ease: 'inOut' }).concat([S.create([tkb, tkc], { delay: 2.1 }), S.indicate([angB, angC], { delay: 2.4 })]), { wait: 0.5 });
    S.step('Hạ $A$ xuống cho ba cạnh bằng nhau: tam giác <b>đều</b>, ba góc cùng bằng $60^\\circ$.',
      mv(-4.6, -2.5 + 2 * Math.sqrt(3), { dur: 1.8, ease: 'inOut' }).concat([S.create(tka, { delay: 1.8 }), S.indicate([angA, angB, angC], { delay: 2.1 })]), { wait: 0.5 });
    S.step('Hạ tiếp: khi $A$ nằm trên đường tròn đường kính $BC$ thì $\\widehat{A} = 90^\\circ$. Tam giác <b>vuông</b>, lại còn cân: hai góc nhọn đều $45^\\circ$.',
      [S.fadeOut(tka, { dur: 0.4 })].concat(mv(-4.6, -0.5, { dur: 1.8, ease: 'inOut', delay: 0.4 })).concat([S.indicate(angA, { delay: 2.3 })]), { wait: 0.8 });
    S.step('Hạ nữa, $A$ vào trong đường tròn: góc $A$ lớn hơn $90^\\circ$. Tam giác <b>tù</b>.',
      mv(-4.6, -1.5, { dur: 1.6, ease: 'inOut' }).concat([S.indicate(angA, { delay: 1.8 })]), { wait: 0.8 });
    S.step('Cho $A$ chạy lên cao: tên theo cạnh và tên theo góc cứ thay đổi, vì đây là <b>hai cách phân loại độc lập</b>.',
      [S.fadeOut([tkb, tkc], { dur: 0.3 })].concat(mv(-4.6, 3.8, { dur: 4, ease: 'linear', delay: 0.3 })).concat(mv(-6.4, 0.2, { dur: 2.5, delay: 4.5 })), { wait: 0.5 });
    S.step('<b>Tổng kết:</b> theo cạnh có thường, cân, đều; theo góc có nhọn, vuông, tù. Tổng ba góc là $180^\\circ$.',
      [S.fadeOut([L1, L2, L3, L4, L5], { dur: 0.5 }), S.write(R1, { delay: 0.6 }), S.write(R2, { delay: 1.4 }), S.write(R3, { delay: 2.2 }), S.indicate([R1, R2], { delay: 3 })], { wait: 1.5 });
  }
});
