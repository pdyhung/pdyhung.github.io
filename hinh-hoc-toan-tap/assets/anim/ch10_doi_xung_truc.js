/* Hoạt hình ch10 bài 4: phép đối xứng trục (lật hình qua trục d) */
GeoAnim.register('ch10_doi_xung_truc', {
  bbox: [-8, 5.5, 8, -4.5],
  grid: true,
  build: function (S, K) {
    var P0 = [[2, 0.5], [4.5, 0.5], [3.5, 2.5]];
    var phi = S.value(90), f = S.value(0);
    function dir() { var a = phi.s.v * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
    // lật quanh trục qua O góc a: f = 0 hình gốc, f = 1 hình ảnh (ở giữa là hình bị "ép" lại khi lật)
    function refl(p, a, t) {
      var n = [-Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)], sd = p[0] * n[0] + p[1] * n[1], k = sd * (1 - Math.cos(Math.PI * t));
      return [p[0] - k * n[0], p[1] - k * n[1]];
    }
    function cur(p) { return refl(p, phi.s.v, f.s.v); }
    function cross(t) { return (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1]); }
    function cen(t) { return [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3]; }
    var imgFull = function (a) { return P0.map(function (p) { return refl(p, a, 1); }); };
    var oriO = cross(P0) > 0, oriI = cross(imgFull(45)) > 0;   // true = ngược chiều kim đồng hồ

    var tri = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var A = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [-0.1, -0.55] });
    var B = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.3, -0.45] });
    var C = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [0.1, 0.45] });
    var dl = S.line([0, 0], function () { return dir(); }, { color: K.teal, width: 3 });
    var dt = S.tex(function () { var d = dir(); return [d[0] * 4.8 - 0.5, d[1] * 4.8 + 0.2]; }, 'd', { color: K.teal, size: 1.2 });
    // M, M' và trung điểm H (khi d là trục Oy)
    var Mq = S.point([-3.5, 2.5], { color: K.orange, label: "C'", labelDir: [-0.5, 0.2] });
    var H = S.point([0, 2.5], { color: K.white, r: 4, label: 'H', labelDir: [0.4, -0.45] });
    var MM = S.segment(C, Mq, { color: K.yellow, width: 2.5, dash: 7 });
    var rt = S.angle([0, 3.5], H, C, { right: true, r: 0.45, color: K.yellow, width: 2 });
    var tk1 = S.ticks(C, H, 1, { color: K.yellow }), tk2 = S.ticks(H, Mq, 1, { color: K.yellow });
    var img = S.polygon(function () { return P0.map(cur); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Ap = S.point(function () { return cur(P0[0]); }, { color: K.orange, label: "A'", labelDir: [-0.6, -0.3] });
    var Bp = S.point(function () { return cur(P0[1]); }, { color: K.orange, label: "B'", labelDir: [-0.6, 0.2] });
    var Cp = S.point(function () { return cur(P0[2]); }, { color: K.orange, label: "C'", labelDir: [-0.5, 0.3] });
    var ruleY = S.tex([-4.2, -3.2], '(x;\\,y)\\to(-x;\\,y)', { color: K.white, size: 1.2 });
    var exY = S.tex([3.4, -3.2], 'A(2;\\,0{,}5)\\to A\'(-2;\\,0{,}5)', { color: K.orange, size: 1.05 });
    var ruleX = S.tex([-4.2, -3.2], '(x;\\,y)\\to(y;\\,x)', { color: K.white, size: 1.2 });
    var exX = S.tex([3.4, -3.2], 'A(2;\\,0{,}5)\\to A\'(0{,}5;\\,2)', { color: K.orange, size: 1.05 });
    var ccw = S.tex(function () { return cen(P0); }, oriO ? '\\circlearrowleft' : '\\circlearrowright', { color: K.blue, size: 1.8 });
    var ccw2 = S.tex(function () { return cen(P0.map(cur)); }, oriI ? '\\circlearrowleft' : '\\circlearrowright', { color: K.orange, size: 1.8 });
    var ori = S.text([0, -3.9], 'Thứ tự $A \\to B \\to C$ ngược chiều kim đồng hồ, còn $A\' \\to B\' \\to C\'$ thì cùng chiều', { color: K.yellow, size: 0.85 });
    var back = S.tex([0, -3.4], '\\text{Đ}_d(\\text{Đ}_d(M)) = M', { color: K.yellow, size: 1.3 });
    var fin = S.tex([0, -3.4], 'd \\text{ là đường trung trực của } MM\'', { color: K.yellow, size: 1.2 });

    S.step('Cho tam giác $ABC$ và đường thẳng $d$ (<b>trục đối xứng</b>). Hãy tưởng tượng $d$ là nếp gấp của tờ giấy.',
      [S.create(dl), S.write(dt, { delay: 0.6 }), S.create(tri, { delay: 0.5, dur: 1.2 }), S.lag([S.create(A), S.create(B), S.create(C)], 0.25)]);
    S.step('Điểm $C\'$ đối xứng với $C$ qua $d$ khi $d$ là <b>đường trung trực</b> của $CC\'$: $CC\' \\perp d$ tại trung điểm $H$, $CH = HC\'$.',
      [S.create([Mq, H]), S.create(MM, { delay: 0.5 }), S.create(rt, { delay: 1 }), S.create([tk1, tk2], { delay: 1.2 })], { wait: 0.5 });
    S.step('Gập tờ giấy theo $d$: cả tam giác lật sang bên kia trục. Mỗi điểm đi qua trục, và cách trục bằng khoảng cách ban đầu.',
      [S.fadeOut([Mq, H, MM, rt, tk1, tk2], { dur: 0.5 }), S.fadeIn([img, Ap, Bp, Cp], { delay: 0.5 }), S.set(f, { v: 1 }, { dur: 3, delay: 0.8 })]);
    S.step('Với trục $Oy$: giữ tung độ, đổi dấu hoành độ. $A(2;0{,}5)$ cho ảnh $A\'(-2;0{,}5)$.',
      [S.write(ruleY), S.write(exY, { delay: 0.9 })]);
    S.step('Xoay trục $d$ thành đường thẳng $y = x$: ảnh thay đổi theo. Quy tắc mới: hoán đổi hai tọa độ, $(x;y) \\to (y;x)$.',
      [S.fadeOut([ruleY, exY], { dur: 0.5 }), S.set(phi, { v: 45 }, { dur: 2.5, delay: 0.4 }), S.write(ruleX, { delay: 3 }), S.write(exX, { delay: 3.4 })], { wait: 0.5 });
    S.step('Phép đối xứng trục là phép dời hình nhưng <b>đảo chiều</b>: tam giác và ảnh có cùng cạnh, cùng góc, nhưng quay vòng ngược nhau như tay trái và tay phải.',
      [S.fadeOut([ruleX, exX], { dur: 0.5 }), S.write([ccw, ccw2], { delay: 0.5 }), S.write(ori, { delay: 0.8 })], { wait: 1 });
    S.step('Lật hai lần qua cùng một trục thì mọi điểm trở về chỗ cũ.',
      [S.fadeOut([ori, ccw, ccw2], { dur: 0.5 }), S.set(f, { v: 0 }, { dur: 2.5, delay: 0.5 }), S.write(back, { delay: 3 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> $M\'$ là ảnh của $M$ qua đối xứng trục $d$ khi $d$ là trung trực của $MM\'$; các điểm nằm trên $d$ đứng yên.',
      [S.fadeOut(back, { dur: 0.5 }), S.set(f, { v: 1 }, { dur: 2, delay: 0.5 }), S.write(fin, { delay: 2.6 }), S.indicate(dl, { dur: 1.2, delay: 2.8 })], { wait: 1 });
  }
});
