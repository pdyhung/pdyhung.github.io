/* Hoạt hình ch03 bài 4: biến đổi tứ giác ABCD: thường - hình thang - bình hành - chữ nhật - vuông - thoi - diều */
GeoAnim.register('ch03_phan_loai_tu_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var SH = {
      gen: [[-6.6, -2.0], [-2.0, -2.8], [-1.4, 1.0], [-5.0, 2.6]],
      trap: [[-6.4, -2.2], [-2.0, -2.2], [-2.8, 1.6], [-5.2, 1.6]],
      para: [[-6.4, -2.2], [-2.4, -2.2], [-1.4, 1.6], [-5.4, 1.6]],
      rect: [[-6.4, -2.0], [-2.0, -2.0], [-2.0, 1.6], [-6.4, 1.6]],
      sq: [[-6.0, -2.0], [-2.2, -2.0], [-2.2, 1.8], [-6.0, 1.8]],
      rho: [[-6.6, -2.0], [-2.6, -2.0], [-1.4, -2.0 + Math.sqrt(16 - 1.44)], [-5.4, -2.0 + Math.sqrt(16 - 1.44)]]
    };
    (function () { /* diều đối xứng qua AC */
      var A = [-6.4, -2.2], Cc = [-1.6, 1.8], dx = Cc[0] - A[0], dy = Cc[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), u = [dx / L, dy / L], n = [-u[1], u[0]];
      var P = [A[0] + 3.5 * u[0], A[1] + 3.5 * u[1]];
      SH.kite = [A, [P[0] - 1.9 * n[0], P[1] - 1.9 * n[1]], Cc, [P[0] + 1.9 * n[0], P[1] + 1.9 * n[1]]];
    })();
    var vx = [], vy = [], i;
    for (i = 0; i < 4; i++) { vx.push(S.value(SH.gen[i][0])); vy.push(S.value(SH.gen[i][1])); }
    function go(name, o) { var r = []; for (var j = 0; j < 4; j++) { r.push(S.set(vx[j], { v: SH[name][j][0] }, o)); r.push(S.set(vy[j], { v: SH[name][j][1] }, o)); } return r; }
    function pos(j) { return [vx[j].s.v, vy[j].s.v]; }
    var dirs = [[-0.45, -0.4], [0.45, -0.4], [0.45, 0.4], [-0.45, 0.4]], nm = ['A', 'B', 'C', 'D'], P = [];
    for (i = 0; i < 4; i++) (function (j) { P.push(S.point(function () { return pos(j); }, { color: K.white, label: nm[j], labelDir: dirs[j] })); })(i);
    var quad = S.polygon(P, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3.5 });
    var ov = [S.segment(P[0], P[1], { color: K.yellow, width: 6 }), S.segment(P[2], P[3], { color: K.yellow, width: 6 }),
              S.segment(P[1], P[2], { color: K.green, width: 6 }), S.segment(P[3], P[0], { color: K.green, width: 6 })];
    var ang = [S.angle(P[3], P[0], P[1], { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.3 }), S.angle(P[0], P[1], P[2], { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.3 }),
               S.angle(P[1], P[2], P[3], { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.3 }), S.angle(P[2], P[3], P[0], { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.3 })];
    var rt = [0, 1, 2, 3].map(function (j) { return S.angle(P[(j + 3) % 4], P[j], P[(j + 1) % 4], { r: 0.4, color: K.orange, right: true }); });
    var tk = [0, 1, 2, 3].map(function (j) { return S.ticks(P[j], P[(j + 1) % 4], 1, { color: K.orange }); });
    var kt = [S.ticks(P[0], P[1], 1, { color: K.orange }), S.ticks(P[3], P[0], 1, { color: K.orange }), S.ticks(P[1], P[2], 2, { color: K.red }), S.ticks(P[2], P[3], 2, { color: K.red })];
    function len(a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); }
    function par(a, b, c, d) { var u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]]; return Math.abs(u[0] * v[1] - u[1] * v[0]) / (len(a, b) * len(c, d)) < 0.01; }
    function eq(x, y) { return Math.abs(x - y) < 0.03; }
    function name() {
      var a = pos(0), b = pos(1), c = pos(2), d = pos(3), p1 = par(a, b, c, d), p2 = par(b, c, d, a);
      var ab = len(a, b), bc = len(b, c), cd = len(c, d), da = len(d, a), right = Math.abs(ang[1].measure() - 90) < 0.3;
      if (p1 && p2) { if (right && eq(ab, bc)) return 'hình vuông'; if (right) return 'hình chữ nhật'; if (eq(ab, bc)) return 'hình thoi'; return 'hình bình hành'; }
      if (p1 || p2) { var l1 = p1 ? bc : ab, l2 = p1 ? da : cd; return eq(l1, l2) ? 'hình thang cân' : 'hình thang'; }
      if ((eq(ab, da) && eq(bc, cd)) || (eq(ab, bc) && eq(cd, da))) return 'hình diều';
      return 'tứ giác thường';
    }
    var X = -0.4;
    var L1 = S.tex([X, 3.4], function () { return '\\textbf{' + name() + '}'; }, { color: K.yellow, anchor: 'left', size: 1.5 });
    var L2 = S.tex([X, 2.2], function () { return 'A=' + S.fmt(ang[0].measure(), 0) + '^\\circ,\\; B=' + S.fmt(ang[1].measure(), 0) + '^\\circ,\\; C=' + S.fmt(ang[2].measure(), 0) + '^\\circ,\\; D=' + S.fmt(ang[3].measure(), 0) + '^\\circ'; }, { color: K.purple, anchor: 'left', size: 0.9 });
    var L3 = S.tex([X, 1.2], function () { return 'A+B+C+D = ' + S.fmt(ang[0].measure() + ang[1].measure() + ang[2].measure() + ang[3].measure(), 0) + '^\\circ'; }, { color: K.white, anchor: 'left', size: 0.95 });
    var R = S.tex([X, -0.6], 'AB \\parallel CD', { color: K.yellow, anchor: 'left', size: 1.05 });
    var fin = [S.tex([X + 3.3, -0.2], '\\text{Vuông} \\Rightarrow \\text{chữ nhật}, \\text{thoi} \\Rightarrow \\text{bình hành}', { color: K.white, size: 0.9 }),
               S.tex([X + 3.3, -1.2], '\\Rightarrow \\text{hình thang} \\Rightarrow \\text{tứ giác}', { color: K.white, size: 0.9 })];

    S.step('Một <b>tứ giác</b> $ABCD$ bất kì: bốn đỉnh, bốn cạnh, không có cặp cạnh nào song song. Bốn góc cộng lại luôn bằng $360^\\circ$.',
      [S.create(quad), S.lag(P.map(function (p) { return S.create(p); }), 0.2), S.create(ang, { delay: 1.2 }), S.write(L1, { delay: 1 }), S.write(L2, { delay: 1.6 }), S.write(L3, { delay: 2.2 })], { wait: 0.5 });
    S.step('Kéo $C$, $D$ sao cho $CD \\parallel AB$ (hai cạnh vàng): ta được <b>hình thang</b>, có một cặp cạnh đối song song.',
      go('trap', { dur: 1.8, ease: 'inOut' }).concat([S.create([ov[0], ov[1]], { delay: 1.8 }), S.write(R, { delay: 2 })]), { wait: 0.5 });
    S.step('Cho thêm $BC \\parallel AD$ (hai cạnh xanh lá): hai cặp cạnh đối song song, ta có <b>hình bình hành</b>. Góc đối bằng nhau.',
      go('para', { dur: 1.8, ease: 'inOut' }).concat([S.create([ov[2], ov[3]], { delay: 1.8 }), S.retex(R, 'AB \\parallel CD,\\; BC \\parallel AD')]), { wait: 0.5 });
    S.step('Nắn cho một góc thành góc vuông: cả bốn góc đều vuông. Đó là <b>hình chữ nhật</b>.',
      go('rect', { dur: 1.8, ease: 'inOut' }).concat([S.create(rt, { delay: 1.8 }), S.retex(R, '\\text{hình bình hành có một góc vuông}')]), { wait: 0.5 });
    S.step('Cho thêm bốn cạnh bằng nhau (gạch cam): vừa là chữ nhật, vừa là thoi, đó là <b>hình vuông</b>.',
      go('sq', { dur: 1.2, ease: 'inOut' }).concat([S.create(tk, { delay: 1.2 }), S.retex(R, '\\text{vừa là chữ nhật vừa là thoi}')]), { wait: 0.5 });
    S.step('Bỏ góc vuông, giữ bốn cạnh bằng nhau và đẩy nghiêng: <b>hình thoi</b>. Các góc không còn vuông nhưng tổng vẫn $360^\\circ$.',
      [S.fadeOut(rt, { dur: 0.4 })].concat(go('rho', { dur: 1.8, ease: 'inOut', delay: 0.4 })).concat([S.retex(R, '\\text{bình hành có 2 cạnh kề bằng nhau}')]), { wait: 0.8 });
    S.step('Cho hai cặp cạnh <b>kề</b> bằng nhau, không song song: <b>hình diều</b>. Thoi cũng là một hình diều đặc biệt.',
      [S.fadeOut(tk.concat(ov), { dur: 0.5 })].concat(go('kite', { dur: 1.8, ease: 'inOut', delay: 0.5 })).concat([S.create(kt, { delay: 2.4 }), S.retex(R, 'AB = AD,\\; CB = CD')]), { wait: 0.8 });
    S.step('<b>Tổng kết:</b> mỗi loại là trường hợp đặc biệt của loại đứng sau mũi tên. Mọi tứ giác có tổng góc $360^\\circ$.',
      [S.fadeOut([R, kt[0], kt[1], kt[2], kt[3]], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(L3, { delay: 1.4 })].concat([]), { wait: 1.5 });
  }
});
