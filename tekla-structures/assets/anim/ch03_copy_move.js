/* Hoạt hình ch03 b4: Copy/Move hai điểm, Copy linear, Mirror, Rotate, To another object */
GeoAnim.register('ch03_copy_move', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function f(x, d) { return (+x.toFixed(d)).toString().replace('.', '{,}'); }
    var Lsh = [[0, 0], [1, 0], [1, 0.4], [0.4, 0.4], [0.4, 1.2], [0, 1.2]];
    function at(ox, oy) { return Lsh.map(function (p) { return [ox + p[0], oy + p[1]]; }); }
    function mir(ox, oy, c) { return at(ox, oy).map(function (p) { return [2 * c - p[0], p[1]]; }); }
    function sh(pts, col, op) { return S.polygon(pts, { color: col, fill: col, fillOpacity: op || 0.4, width: 3 }); }
    var d = 3, n = 3, P0 = -6.5, Y0 = 1.3;
    var o = sh(at(P0, Y0), K.blue), lo = S.tex([P0 + 0.5, Y0 + 1.9], 'P_0', { color: K.blue, size: 0.85 });
    var pa = S.point([P0 + 0.5, Y0 + 0.2], { color: K.yellow, r: 5, label: 'A', labelDir: [-0.2, -0.45] });
    var pb = S.point([P0 + d + 0.5, Y0 + 0.2], { color: K.yellow, r: 5, label: 'B', labelDir: [0.1, -0.45] });
    var ab = S.arrow([P0 + 0.5, Y0 + 0.2], [P0 + d + 0.5, Y0 + 0.2], { color: K.yellow, width: 3 });
    var cp = [];
    for (var i = 1; i <= n; i++) cp.push(sh(at(P0 + i * d, Y0), K.green));
    var cl = [];
    for (i = 1; i <= n; i++) cl.push(S.tex([P0 + i * d + 0.5, Y0 + 1.9], 'P_' + i, { color: K.green, size: 0.85 }));
    var el = S.tex([-7, -0.3], 'P_i = P_0 + i\\,(d_X;d_Y;d_Z)', { size: 0.85, anchor: 'left' });
    var el2 = S.tex([-7, -1.5], 'd_X = ' + d * 1000 + ',\\ n = ' + n, { size: 0.85, anchor: 'left', color: K.yellow });
    var el3 = S.tex([-7, -2.7], 'x_{P_3} = ' + (P0 * 1000 + n * d * 1000), { size: 0.85, anchor: 'left', color: K.green });
    var top = [o, lo, pa, pb, ab].concat(cp, cl, [el, el2, el3]);
    // mirror
    var c = 0, mx = -3, my = -3;
    var axis = S.line([c, -4.6], [c, -0.6], { color: K.yellow, dash: 8, width: 2 });
    var la = S.tex([c + 0.1, -0.35], 'x = c = 0', { color: K.yellow, size: 0.8 });
    var m0 = sh(at(mx, my), K.blue), m1 = sh(mir(mx, my, c), K.purple);
    var mf = S.tex([-7, -1.0], "x' = 2c - x", { size: 0.95, anchor: 'left', color: K.purple });
    var mf2 = S.tex([-7, -4.3], "x = " + (mx * 1000) + " \\Rightarrow x' = " + (2 * c * 1000 - mx * 1000), { size: 0.85, anchor: 'left' });
    var mg = [axis, la, m0, m1, mf, mf2];
    // rotate
    var rp = [-3, -2.5], rs = at(-2, -3.5);
    var r0 = sh(rs, K.blue, 0.25), r1 = sh(rs, K.orange, 0.45);
    var pv = S.point(rp, { color: K.yellow, r: 6, label: 'O', labelDir: [-0.3, -0.45] });
    var v = [rs[1][0], rs[1][1]], th = Math.PI / 2;
    var vx = rp[0] + (v[0] - rp[0]) * Math.cos(th) - (v[1] - rp[1]) * Math.sin(th), vy = rp[1] + (v[0] - rp[0]) * Math.sin(th) + (v[1] - rp[1]) * Math.cos(th);
    var rf = S.tex([2.3, -1.6], '\\theta = 90^\\circ', { size: 0.9, anchor: 'left', color: K.orange });
    var rf2 = S.tex([2.3, -2.9], "(x';y') = (" + f(vx * 1000, 0) + ';' + f(vy * 1000, 0) + ')', { size: 0.85, anchor: 'left' });
    var rf3 = S.tex([2.3, -4.0], '\\text{từ } (x;y) = (' + f(v[0] * 1000, 0) + ';' + f(v[1] * 1000, 0) + ')', { size: 0.8, anchor: 'left', color: K.muted });
    var rg = [r0, r1, pv, rf, rf2, rf3];
    // another object
    function pair(ox, col) {
      return [S.polygon([[ox, -1], [ox + 0.5, -1], [ox + 0.5, 1], [ox, 1]], { color: K.white, fill: K.white, fillOpacity: 0.4 }),
        S.polygon([[ox + 0.5, -0.15], [ox + 3.5, -0.15], [ox + 3.5, 0.15], [ox + 0.5, 0.15]], { color: K.blue, fill: K.blue, fillOpacity: 0.4 })];
    }
    var pr1 = pair(-6.5), pr2 = pair(1.5);
    var pl1 = S.polygon([[-5.9, -0.7], [-5.3, -0.7], [-5.3, 0.7], [-5.9, 0.7]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 3 });
    var pl2 = S.polygon([[2.1, -0.7], [2.7, -0.7], [2.7, 0.7], [2.1, 0.7]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 3 });
    var t1 = S.text([-4.5, -1.7], 'cặp cấu kiện 1 (đã có liên kết)', { color: K.muted, size: 0.7 });
    var t2 = S.text([3.5, -1.7], 'cặp 2 (cùng phương, kích thước)', { color: K.muted, size: 0.7 });
    var ar = S.arrow([-1.5, 0], [1, 0], { color: K.yellow, width: 3 });
    var og = pr1.concat(pr2, [pl1, pl2, t1, t2, ar]);
    var s1 = S.tex([0, 3.2], "P_i = P_0 + i\\,\\vec d", { size: 1.1, color: K.green });
    var s2 = S.tex([0, 1.9], "x' = 2c - x", { size: 1.1, color: K.purple });
    var s3 = S.tex([0, 0.6], "(x';y') = R_\\theta\\,(P-O) + O", { size: 1.1, color: K.orange });

    S.step('Một cấu kiện (hình chữ L cho dễ thấy hướng) ở vị trí $P_0$. Muốn có thêm cấu kiện giống nó, ta không dựng lại mà <b>sao chép</b>.',
      [S.create(o, { dur: 1.2 }), S.write(lo, { delay: 0.8 })]);
    S.step('Copy theo <b>hai điểm</b>: chọn cấu kiện, nhấp điểm gốc $A$ rồi điểm đích $B$. Bản sao dời đúng véc-tơ $\\overrightarrow{AB}$.',
      [S.create([pa, pb], { delay: 0.2 }), S.create(ab, { delay: 0.7 }), S.fadeIn(cp[0], { delay: 1.4, shift: [-d, 0] }), S.write(cl[0], { delay: 2 })]);
    S.step('Copy <b>Linear</b>: nhập bước $(d_X; d_Y; d_Z)$ và số bản sao $n$. Bản thứ $i$ nằm tại $P_i = P_0 + i\\,(d_X; d_Y; d_Z)$.',
      [S.fadeOut([pa, pb, ab], { dur: 0.4 }), S.lag([S.fadeIn(cp[1], { shift: [-d, 0] }), S.fadeIn(cp[2], { shift: [-d, 0] })], 0.5), S.write(cl[1], { delay: 0.8 }), S.write(cl[2], { delay: 1.3 }), S.write(el, { delay: 1.5 })]);
    S.step('Với $d_X = ' + d * 1000 + '$ và $n = ' + n + '$: $P_3$ có hoành độ $' + (P0 * 1000) + ' + 3 \\cdot ' + d * 1000 + ' = ' + (P0 * 1000 + n * d * 1000) + '$ mm. (<b>Move linear</b> cũng nhập bước nhưng chỉ dời, không nhân bản.)',
      [S.write(el2), S.write(el3, { delay: 1 }), S.indicate(cp[2], { delay: 1.6 })]);
    S.step('<b>Mirror</b>: lấy đối xứng qua mặt phẳng $x = c$. Hoành độ mới $x\' = 2c - x$, độ cao $y$ giữ nguyên.',
      [S.fadeOut(top, { dur: 0.6 }), S.create(axis, { delay: 0.6 }), S.write(la, { delay: 0.8 }), S.create(m0, { delay: 1 }), S.write(mf, { delay: 1.6 })]);
    S.step('Qua trục $x = ' + c + '$ điểm $x = ' + mx * 1000 + '$ thành $x\' = ' + (2 * c * 1000 - mx * 1000) + '$: bản sao lật sang phía bên kia.',
      [S.transform(S.polygon(at(mx, my), { color: K.purple, fill: K.purple, fillOpacity: 0.4, width: 3 }), mir(mx, my, c), { dur: 0.1 }), S.fadeIn(m1, { dur: 1.2, shift: [-1, 0] }), S.write(mf2, { delay: 0.8 })]);
    S.step('<b>Rotate</b>: chọn trục xoay (hai điểm), nhập góc $\\theta = 90^\\circ$. Cấu kiện quay quanh $O$ — hình mờ là vị trí gốc.',
      [S.fadeOut(mg, { dur: 0.6 }), S.create(pv, { delay: 0.6 }), S.fadeIn(r0, { delay: 0.6 }), S.fadeIn(r1, { delay: 0.6 }), S.rotate(r1, 90, rp, { delay: 1.3, dur: 2 }), S.write(rf, { delay: 1.3 }), S.write(rf2, { delay: 2.5 }), S.write(rf3, { delay: 2.5 })]);
    S.step('<b>To another object</b>: sao chép cả liên kết (bản mã vàng) từ cặp cấu kiện này sang cặp khác cùng phương và cùng kích thước.',
      [S.fadeOut(rg, { dur: 0.6 }), S.create(pr1.concat(pr2), { delay: 0.6, dur: 1 }), S.fadeIn([t1, t2], { delay: 1.2 }), S.create(pl1, { delay: 1.4 }), S.create(ar, { delay: 2.2 }), S.fadeIn(pl2, { delay: 2.8 })]);
    S.step('Tóm tắt: Copy/Move dời theo véc-tơ; Linear lặp theo bước; Mirror lật qua trục; Rotate quay quanh điểm.',
      [S.fadeOut(og, { dur: 0.6 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.4 }), S.write(s3, { delay: 2.2 }), S.indicate([s1, s2, s3], { delay: 3.2 })], { wait: 1.2 });
  }
});
