/* Hoạt hình ch03 bài 5: tổng góc trong (n-2)*180, tổng góc ngoài 360, đa giác đều */
GeoAnim.register('ch03_goc_trong_da_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lg(list, gap, base) { var l = S.lag(list, gap); l.forEach(function (a) { a.delay = (a.delay || 0) + base; }); return l; }
    var n = 5, D2R = Math.PI / 180, C0 = [-4.3, 0.1], R = 2.8;
    var irr = [[-4.3, 3.0], [-1.5, 1.0], [-2.4, -2.5], [-6.2, -2.3], [-7.0, 0.6]];
    var irr2 = [[-3.6, 3.0], [-1.3, -0.2], [-3.0, -2.7], [-6.4, -1.8], [-6.9, 1.5]];
    var reg = []; for (var k = 0; k < n; k++) reg.push([C0[0] + R * Math.cos((90 - 72 * k) * D2R), C0[1] + R * Math.sin((90 - 72 * k) * D2R)]);
    var vx = [], vy = [];
    for (k = 0; k < n; k++) { vx.push(S.value(irr[k][0])); vy.push(S.value(irr[k][1])); }
    function go(sh, o) { var r = []; for (var j = 0; j < n; j++) { r.push(S.set(vx[j], { v: sh[j][0] }, o)); r.push(S.set(vy[j], { v: sh[j][1] }, o)); } return r; }
    var nm = ['A', 'B', 'C', 'D', 'E'], dirs = [[0, 0.45], [0.5, 0.2], [0.4, -0.45], [-0.4, -0.45], [-0.5, 0.2]], P = [];
    for (k = 0; k < n; k++) (function (j) { P.push(S.point(function () { return [vx[j].s.v, vy[j].s.v]; }, { color: K.white, label: nm[j], labelDir: dirs[j] })); })(k);
    var pent = S.polygon(P, { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3.5 });
    var cols = [K.blue, K.green, K.orange];
    var tris = [[0, 1, 2], [0, 2, 3], [0, 3, 4]].map(function (t, i) { return S.polygon([P[t[0]], P[t[1]], P[t[2]]], { color: cols[i], fill: cols[i], fillOpacity: 0.3, width: 2 }); });
    var dg = [S.segment(P[0], P[2], { color: K.white, width: 2.5 }), S.segment(P[0], P[3], { color: K.white, width: 2.5 })];
    var ang = P.map(function (p, j) { return S.angle(P[(j + n - 1) % n], p, P[(j + 1) % n], { r: 0.5, color: K.purple, fill: K.purple, fillOpacity: 0.35 }); });
    function m(j) { return ang[j].measure(); }
    var X = -0.4;
    var f1 = S.tex([X, 3.6], 'n = 5 \\;\\Rightarrow\\; n - 2 = ' + (n - 2) + ' \\text{ tam giác}', { color: K.green, anchor: 'left', size: 1.05 });
    var f2 = S.tex([X, 2.4], (n - 2) + ' \\cdot 180^\\circ = ' + (n - 2) * 180 + '^\\circ', { color: K.yellow, anchor: 'left', size: 1.3 });
    var d1 = S.tex([X, 1.1], function () { return 'A=' + S.fmt(m(0), 0) + '^\\circ,\\; B=' + S.fmt(m(1), 0) + '^\\circ,\\; C=' + S.fmt(m(2), 0) + '^\\circ'; }, { color: K.purple, anchor: 'left', size: 0.95 });
    var d2 = S.tex([X, 0.2], function () { return 'D=' + S.fmt(m(3), 0) + '^\\circ,\\; E=' + S.fmt(m(4), 0) + '^\\circ'; }, { color: K.purple, anchor: 'left', size: 0.95 });
    var d3 = S.tex([X, -1.0], function () { return 'A+B+C+D+E = ' + S.fmt(m(0) + m(1) + m(2) + m(3) + m(4), 0) + '^\\circ'; }, { color: K.yellow, anchor: 'left', size: 1.1 });
    var rows = [3, 4, 5, 6, 8].map(function (q, j) { return S.tex([X, 3.6 - 0.85 * j], 'n = ' + q + ':\\;\\; ' + (q - 2) + ' \\cdot 180^\\circ = ' + (q - 2) * 180 + '^\\circ', { color: q === 5 ? K.yellow : K.white, anchor: 'left', size: 0.95 }); });
    var gen = S.tex([X + 3.3, -1.0], '(n-2) \\cdot 180^\\circ', { color: K.yellow, size: 1.3 });
    var inn = (n - 2) * 180 / n, out = 180 - inn;
    var g1 = S.tex([X, 3.6], '\\text{góc trong} = \\dfrac{540^\\circ}{5} = ' + inn + '^\\circ', { color: K.purple, anchor: 'left', size: 1.05 });
    var g2 = S.tex([X, 2.3], '\\text{góc ngoài} = 180^\\circ - ' + inn + '^\\circ = ' + out + '^\\circ', { color: K.orange, anchor: 'left', size: 1.05 });
    var exts = [], rays = [];
    for (k = 0; k < n; k++) {
      var v = reg[k], pr = reg[(k + n - 1) % n], nx = reg[(k + 1) % n];
      var tp = Math.atan2(v[1] - pr[1], v[0] - pr[0]) / D2R, tn = Math.atan2(nx[1] - v[1], nx[0] - v[0]) / D2R;
      var th = tp; while (th > tn) th -= 360; /* tn = tp - out (quay cùng chiều kim đồng hồ) */
      rays.push(S.segment(v, [v[0] + 1.1 * Math.cos(tp * D2R), v[1] + 1.1 * Math.sin(tp * D2R)], { color: K.grey, width: 2, dash: 6 }));
      exts.push(S.arc(v, 0.7, tn, tn + out, { color: K.orange, width: 4 }));
    }
    var O = [3.6, -2.0], wr = 1.7, wedges = [];
    for (k = 0; k < n; k++) wedges.push(S.polygon([O].concat(S.circlePts(O, wr, 90 * D2R - k * out * D2R, 90 * D2R - (k + 1) * out * D2R, 12)), { color: K.white, fill: K.orange, fillOpacity: 0.45, width: 2 }));
    var g3 = S.tex([X, 1.0], '5 \\cdot ' + out + '^\\circ = ' + n * out + '^\\circ', { color: K.orange, anchor: 'left', size: 1.3 });
    var h1 = S.tex([X, 3.6], '\\text{góc trong} = \\dfrac{(n-2) \\cdot 180^\\circ}{n}', { color: K.purple, anchor: 'left', size: 1.05 });
    var h2 = S.tex([X, 2.2], '\\text{góc ngoài} = \\dfrac{360^\\circ}{n}', { color: K.orange, anchor: 'left', size: 1.05 });

    S.step('Cho ngũ giác $ABCDE$ lồi bất kì. Tổng năm góc trong của nó là bao nhiêu?',
      [S.create(pent, { dur: 1.6 }), S.lag(P.map(function (p) { return S.create(p); }), 0.2)], { wait: 0.5 });
    S.step('Nối $A$ với $C$ và $D$: ngũ giác được chia thành $n - 2 = 3$ <b>tam giác</b>, mỗi tam giác có tổng góc $180^\\circ$.',
      [S.create(dg, { dur: 1.2 }), S.fadeIn(tris, { delay: 0.8, dur: 0.8 }), S.write(f1, { delay: 1.2 })], { wait: 0.5 });
    S.step('Các góc của ba tam giác ghép lại đúng bằng năm góc của ngũ giác. Vậy tổng góc trong là $3 \\cdot 180^\\circ = 540^\\circ$.',
      [S.create(ang, { dur: 1.2 }), S.write(f2, { delay: 1 }), S.indicate(f2, { delay: 2.2 })], { wait: 0.5 });
    S.step('Kéo các đỉnh thay đổi hình dạng: từng góc đổi, nhưng tổng vẫn luôn bằng $540^\\circ$.',
      [S.fadeOut([f1, f2, dg[0], dg[1]].concat(tris), { dur: 0.5 }), S.write([d1, d2, d3], { delay: 0.5 })].concat(go(irr2, { dur: 2.2, delay: 0.8, ease: 'inOut' })).concat(go(irr, { dur: 2.2, delay: 3.2, ease: 'inOut' })), { wait: 0.5 });
    S.step('Với đa giác $n$ cạnh: chia được $n - 2$ tam giác, nên tổng góc trong là $(n-2) \\cdot 180^\\circ$. Ví dụ ở bảng.',
      [S.fadeOut([d1, d2, d3], { dur: 0.5 }), lg(rows.map(function (r) { return S.write(r); }), 0.4, 0.6), S.write(gen, { delay: 3 }), S.indicate(gen, { delay: 4 })], { wait: 0.5 });
    S.step('Bây giờ lấy <b>ngũ giác đều</b>: năm góc bằng nhau, mỗi góc $540^\\circ : 5 = 108^\\circ$. <b>Góc ngoài</b> kề bù với góc trong: $180^\\circ - 108^\\circ = 72^\\circ$.',
      [S.fadeOut(rows.concat([gen]), { dur: 0.5 })].concat(go(reg, { dur: 1.8, delay: 0.5, ease: 'inOut' })).concat([S.create(rays, { delay: 2.4 }), S.create(exts, { delay: 2.8 }), S.write(g1, { delay: 2.6 }), S.write(g2, { delay: 3.4 })]), { wait: 0.8 });
    S.step('Gom năm góc ngoài về chung một đỉnh: chúng lấp đầy một vòng quanh điểm, tổng bằng $360^\\circ$ (dù đa giác có bao nhiêu cạnh).',
      [S.lag(wedges.map(function (w) { return S.create(w, { dur: 0.7 }); }), 0.6), S.write(g3, { delay: 3 }), S.indicate(g3, { delay: 4 })], { wait: 1 });
    S.step('<b>Tổng kết</b> với đa giác đều $n$ cạnh: góc trong bằng $\\dfrac{(n-2)\\cdot 180^\\circ}{n}$, góc ngoài bằng $\\dfrac{360^\\circ}{n}$.',
      [S.fadeOut([g1, g2, g3], { dur: 0.5 }), S.write(h1, { delay: 0.6 }), S.write(h2, { delay: 1.4 }), S.indicate([h1, h2], { delay: 2.4 })], { wait: 1.5 });
  }
});
