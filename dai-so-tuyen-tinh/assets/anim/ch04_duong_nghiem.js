/* Hoạt hình ch04 bài 3: tập nghiệm của x + z = 1, y − z = 3 là đường thẳng p + t·v trong R³ (hình chiếu xiên). */
GeoAnim.register('ch04_duong_nghiem', {
  bbox: [-7, 6, 9, -4],
  build: function (S, K) {
    var O = [-3, -0.8];
    function pr(x, y, z) { return [O[0] + 1.2 * y - 0.7 * x, O[1] + 1.2 * z - 0.55 * x]; }
    var p = [1, 3, 0], v = [-1, 1, 1];
    function at(t) { return [p[0] + t * v[0], p[1] + t * v[1], p[2] + t * v[2]]; }
    function prv(a) { return pr(a[0], a[1], a[2]); }
    var axes = [S.arrow(O, pr(4.6, 0, 0), { color: K.grey, width: 2 }), S.arrow(O, pr(0, 4.6, 0), { color: K.grey, width: 2 }), S.arrow(O, pr(0, 0, 4.4), { color: K.grey, width: 2 }),
      S.tex(pr(5.1, 0, 0), 'x', { color: K.grey }), S.tex(pr(0, 5, 0), 'y', { color: K.grey }), S.tex(pr(0, 0, 4.8), 'z', { color: K.grey })];
    var t = S.value(0);
    var vp = S.arrow(O, prv(p), { color: K.blue, width: 4 });
    var lp = S.tex([prv(p)[0] + 0.3, prv(p)[1] - 0.45], '\\vec p', { color: K.blue });
    var vv = S.arrow(prv(p), prv(at(1)), { color: K.orange, width: 5 });
    var lv = S.tex([prv(at(1))[0] + 0.45, prv(at(1))[1] - 0.15], '\\vec v', { color: K.orange });
    var line = S.segment(prv(at(-1.3)), prv(at(1.3)), { color: K.green, width: 3 });
    var X = S.point(function () { return prv(at(t.s.v)); }, { color: K.yellow, r: 7 });
    var vx = S.arrow(O, function () { return prv(at(t.s.v)); }, { color: K.purple, width: 3 });
    var sys = S.tex([2.6, 5], '\\begin{cases} x + z = 1 \\\\ y - z = 3 \\end{cases}', { anchor: 'left', size: 1.15 });
    var form = S.tex([2.6, 3], '\\vec x = \\begin{bmatrix}1\\\\3\\\\0\\end{bmatrix} + t\\begin{bmatrix}-1\\\\1\\\\1\\end{bmatrix}', { anchor: 'left', size: 1.15, color: K.yellow });
    var live = S.tex([2.9, 1.25], function () { var q = at(t.s.v); return 't = ' + S.fmt(t.s.v, 1) + ':\\; (' + S.fmt(q[0], 1) + ';\\,' + S.fmt(q[1], 1) + ';\\,' + S.fmt(q[2], 1) + ')'; }, { anchor: 'left', color: K.purple, size: 1.05 });
    var chk = S.tex([2.9, -2], function () { var q = at(t.s.v); return 'x + z = ' + S.fmt(q[0] + q[2], 1) + ',\\quad y - z = ' + S.fmt(q[1] - q[2], 1); }, { anchor: 'left', color: K.green, size: 1.05 });

    S.step('Hai phương trình, ba ẩn. Cột của $z$ không có trụ, nên $z$ là <b>biến tự do</b>.', [S.create(axes), S.write(sys)]);
    S.step('Cho $z = 0$ ta được một <b>nghiệm riêng</b> $\\vec p = (1;\\,3;\\,0)$.', [S.create(vp), S.write(lp, { delay: 0.6 })]);
    S.step('Đặt $z = t$ thì $x = 1 - t$, $y = 3 + t$. Phần đi theo $t$ cho vectơ $\\vec v = (-1;\\,1;\\,1)$.', [S.create(vv), S.write(lv, { delay: 0.6 }), S.write(form, { delay: 0.8 })]);
    S.step('Cho $t$ thay đổi: nghiệm chạy dọc theo một đường thẳng, và luôn thỏa cả hai phương trình.',
      [S.fadeOut(vp), S.fadeOut(lp), S.create(line, { dur: 1.5 }), S.show(X), S.create(vx, { delay: 0.5 }), S.write(live, { delay: 0.5 }), S.write(chk, { delay: 0.8 }),
        S.set(t, { v: 1.2 }, { delay: 1.8, dur: 2.5 }), S.set(t, { v: -1.2 }, { delay: 4.8, dur: 3.5 })], { wait: 0.8 });
    S.step('Tập nghiệm là đường thẳng qua ngọn $\\vec p$, có vectơ chỉ phương $\\vec v$. Đường này không đi qua gốc tọa độ.',
      [S.set(t, { v: 0 }, { dur: 1.2 }), S.indicate(form, { delay: 1.3 }), S.indicate(line, { delay: 1.3 })], { wait: 1.2 });
  }
});
