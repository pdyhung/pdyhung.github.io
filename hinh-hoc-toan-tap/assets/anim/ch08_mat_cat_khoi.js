/* Hoạt hình ch08 bài 5: mặt cắt của hình lập phương (tam giác -> lục giác đều) và của hình chóp (đồng dạng với đáy, tỉ số k) */
GeoAnim.register('ch08_mat_cat_khoi', {
  bbox: [-0.5, 7.6, 14.5, -1.2],
  build: function (S, K) {
    var s = 3.8, ox = 1.2, oy = 0.9, kx = 0.45, ky = 0.32;
    function P(p) { return [ox + p[0] * s + kx * p[1] * s, oy + p[2] * s + ky * p[1] * s]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    var V8 = [], E = [], i, j;
    for (i = 0; i < 8; i++) V8.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var df = Math.abs(V8[i][0] - V8[j][0]) + Math.abs(V8[i][1] - V8[j][1]) + Math.abs(V8[i][2] - V8[j][2]); if (df === 1) E.push([V8[i], V8[j]]); }
    // mặt cắt của hình lập phương [0,1]^3 bởi mặt phẳng n·p = d (tọa độ 3D, đã sắp theo vòng quanh)
    function section(n, d) {
      var pts = [];
      function add(p) { for (var k = 0; k < pts.length; k++) if (Math.hypot(pts[k][0] - p[0], pts[k][1] - p[1], pts[k][2] - p[2]) < 1e-6) return; pts.push(p); }
      E.forEach(function (e) {
        var fp = dot(n, e[0]) - d, fq = dot(n, e[1]) - d;
        if (Math.abs(fp) < 1e-9) add(e[0].slice());
        else if (Math.abs(fq) < 1e-9) add(e[1].slice());
        else if (fp * fq < 0) { var t = fp / (fp - fq); add([e[0][0] + t * (e[1][0] - e[0][0]), e[0][1] + t * (e[1][1] - e[0][1]), e[0][2] + t * (e[1][2] - e[0][2])]); }
      });
      if (pts.length < 3) return [];
      var c = [0, 0, 0]; pts.forEach(function (p) { c[0] += p[0] / pts.length; c[1] += p[1] / pts.length; c[2] += p[2] / pts.length; });
      var u = cross(n, Math.abs(n[0]) < 0.9 * Math.hypot(n[0], n[1], n[2]) ? [1, 0, 0] : [0, 1, 0]), w = cross(n, u);
      pts.sort(function (p, q) {
        return Math.atan2(dot([p[0] - c[0], p[1] - c[1], p[2] - c[2]], w), dot([p[0] - c[0], p[1] - c[1], p[2] - c[2]], u)) -
               Math.atan2(dot([q[0] - c[0], q[1] - c[1], q[2] - c[2]], w), dot([q[0] - c[0], q[1] - c[1], q[2] - c[2]], u));
      });
      return pts;
    }
    var tv = S.value(0), dv = S.value(0.5), fv = S.value(0.4);
    function cubeSec() { return section([tv.s.v, tv.s.v, 1], dv.s.v); }

    // hình lập phương
    var cFront = S.polygon([P([0, 0, 0]), P([1, 0, 0]), P([1, 0, 1]), P([0, 0, 1])], { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.1 });
    var cRight = S.polygon([P([1, 0, 0]), P([1, 1, 0]), P([1, 1, 1]), P([1, 0, 1])], { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.06 });
    var cTop = S.polygon([P([0, 0, 1]), P([1, 0, 1]), P([1, 1, 1]), P([0, 1, 1])], { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.14 });
    var cHid = S.polyline([P([0, 0, 0]), P([0, 1, 0]), P([1, 1, 0])], { color: K.grey, width: 2, dash: 7 });
    var cHid2 = S.segment(P([0, 1, 0]), P([0, 1, 1]), { color: K.grey, width: 2, dash: 7 });
    var cube = [cFront, cRight, cTop, cHid, cHid2];
    var secC = S.polygon(function () { return cubeSec().map(P); }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 3 });
    var names = { 3: 'tam giác', 4: 'tứ giác', 5: 'ngũ giác', 6: 'lục giác' };
    var tx = 10.6;
    var title = S.text([tx, 6.6], 'Mặt cắt của hình lập phương:', { color: K.muted, size: 0.95 });
    var nameC = S.text([tx, 5.6], function () {
      var m = cubeSec().length;
      if (tv.s.v < 0.01 && m === 4) return 'hình vuông';
      if (m === 6 && tv.s.v > 0.99 && Math.abs(dv.s.v - 1.5) < 0.02) return 'lục giác đều';
      return names[m] || '';
    }, { color: K.yellow, size: 1.3 });
    var cntC = S.tex([tx, 4.4], function () { return '\\text{số cạnh} = ' + cubeSec().length; }, { color: K.white, size: 1.05 });
    var tab = S.text([tx, 2.6], 'Cắt $3$, $4$, $5$ hoặc $6$ mặt của khối thì được tam giác, tứ giác, ngũ giác hoặc lục giác.', { color: K.text, size: 0.8 });

    // hình chóp tứ giác đều: đáy cạnh 4, cao 4
    var a = 4, h = 4;
    var apex = [0.5, 0.5, 1];
    var pBase = S.polygon([P([0, 0, 0]), P([1, 0, 0]), P([1, 1, 0]), P([0, 1, 0])], { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.16 });
    var pEdges = [S.segment(P([0, 0, 0]), P(apex), { color: K.white, width: 2.5 }), S.segment(P([1, 0, 0]), P(apex), { color: K.white, width: 2.5 }),
      S.segment(P([1, 1, 0]), P(apex), { color: K.white, width: 2.5 }), S.segment(P([0, 1, 0]), P(apex), { color: K.grey, width: 2, dash: 7 })];
    var pSec = S.polygon(function () {
      var f = fv.s.v, k = 1 - f;
      return [[0.5 - k / 2, 0.5 - k / 2, f], [0.5 + k / 2, 0.5 - k / 2, f], [0.5 + k / 2, 0.5 + k / 2, f], [0.5 - k / 2, 0.5 + k / 2, f]].map(P);
    }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.5, width: 3 });
    var pTitle = S.text([tx, 6.6], 'Cắt hình chóp song song với đáy:', { color: K.muted, size: 0.95 });
    var pk = S.tex([tx, 5.4], function () { var x = (1 - fv.s.v) * h; return 'k = \\dfrac{x}{h} = \\dfrac{' + S.fmt(x, 1) + '}{4} = ' + S.fmt(x / h, 2); }, { color: K.yellow, size: 1.1 });
    var pS = S.tex([tx, 3.6], function () { var k = 1 - fv.s.v; return 'S_{\\text{cắt}} = k^2 \\cdot 16 = ' + S.fmt(k * k * a * a, 2); }, { color: K.yellow, size: 1.1 });
    var pSimilar = S.text([tx, 2.2], 'Mặt cắt đồng dạng với đáy, tỉ số $k$.', { color: K.text, size: 0.9 });
    var lx = S.tex(function () { return P([1.08, 0.5, (1 - fv.s.v) * 0.5 + fv.s.v]); }, 'x', { color: K.orange, size: 1 });
    var pBaseLab = S.tex(P([0.5, -0.12, 0]).map(function (v2, ii) { return ii === 1 ? v2 - 0.2 : v2; }), 'S = 16', { color: K.blue, size: 0.9 });

    S.step('Cắt một khối bằng một mặt phẳng: phần chung của mặt phẳng và khối là một hình phẳng, gọi là <b>mặt cắt</b> (thiết diện). Xét hình lập phương.',
      [S.create([cFront, cRight, cTop], { dur: 1.2 }), S.create([cHid, cHid2], { delay: 0.8 }), S.write(title, { delay: 1.2 })]);
    S.step('Mặt phẳng cắt <b>song song với một mặt</b> thì mặt cắt luôn là hình vuông bằng mặt đó, dù đặt ở độ cao nào.',
      [S.create(secC, { dur: 0.8 }), S.write(nameC, { delay: 0.5 }), S.write(cntC, { delay: 0.8 }),
        S.set(dv, { v: 0.85 }, { dur: 1.6, delay: 1 }), S.set(dv, { v: 0.2 }, { dur: 2, delay: 2.7 }), S.set(dv, { v: 0.5 }, { dur: 1.2, delay: 4.8 })], { wait: 0.4 });
    S.step('Bây giờ <b>nghiêng</b> mặt phẳng cắt. Mặt cắt đổi thành hình bình hành, rồi ngũ giác, rồi lục giác…',
      [S.set(tv, { v: 1 }, { dur: 3.4 }), S.set(dv, { v: 1.5 }, { dur: 3.4 })], { wait: 0.4 });
    S.step('Khi mặt phẳng cắt đúng $6$ mặt và đi qua tâm, ta được <b>lục giác đều</b>!',
      [S.indicate(secC, { dur: 1.2 }), S.indicate(nameC, { delay: 0.3, dur: 1.2 })]);
    S.step('Trượt mặt phẳng dọc theo đường chéo: gần đỉnh cho <b>tam giác</b>, ở giữa cho <b>lục giác</b>, rồi lại tam giác.',
      [S.set(dv, { v: 0.3 }, { dur: 2 }), S.set(dv, { v: 1.5 }, { dur: 2.6, delay: 2.2 }), S.set(dv, { v: 2.7 }, { dur: 2.6, delay: 4.9 }), S.set(dv, { v: 1.5 }, { dur: 1.6, delay: 7.7 }), S.write(tab, { delay: 1 })], { wait: 0.4 });
    S.step('Chuyển sang <b>hình chóp</b> tứ giác đều, đáy cạnh $4$ và cao $h = 4$. Mặt phẳng song song với đáy, cách đỉnh một đoạn $x$.',
      [S.fadeOut(cube.concat([secC, title, nameC, cntC, tab]), { dur: 0.6 }), S.create([pBase].concat(pEdges), { delay: 0.7, dur: 1.2 }), S.create(pSec, { delay: 1.8 }), S.write(lx, { delay: 2 }), S.write(pTitle, { delay: 1.2 })]);
    S.step('Mặt cắt là hình vuông <b>đồng dạng với đáy</b>, tỉ số $k = \\frac{x}{h}$. Kéo mặt phẳng lên xuống, $k$ thay đổi mà hình vẫn đồng dạng với đáy.',
      [S.write(pk, { delay: 0.2 }), S.set(fv, { v: 0.75 }, { dur: 2, delay: 0.8 }), S.set(fv, { v: 0.1 }, { dur: 2.4, delay: 3 }), S.set(fv, { v: 0.5 }, { dur: 1.4, delay: 5.5 })], { wait: 0.4 });
    S.step('Diện tích mặt cắt gấp đáy $k^2$ lần. Với $x = 2$: $k = 0{,}5$ và diện tích $= 0{,}25 \\cdot 16 = 4$.',
      [S.write(pS), S.write(pSimilar, { delay: 0.8 }), S.indicate(pS, { delay: 1.4, dur: 1.2 })], { wait: 1.5 });
  }
});
