/* Ứng suất ban đầu Đồ án 1: σv, u, σ'v theo độ sâu, rồi σ'h = K0·σ'v */
GeoAnim.register('ch12_ung_suat', {
  bbox: [-6.5, 2.4, 10.6, -8.6],
  build: function (S, K) {
    var D = window.DA1W, zm = 14, s = 0.55, kx = 0.036, z = S.value(0.01), cols = [K.yellow, K.orange, K.green, K.teal, K.purple], top = 0, i;
    var sv = function (d) { return PK.stress(D.layers, D.gwl, d, 0); };
    var lay = D.layers.slice(0, 3).map(function (l, k) { var t = top, b = Math.min(zm, top + l.h); top += l.h; return S.polygon([[-6, -t * s], [-2.2, -t * s], [-2.2, -b * s], [-6, -b * s]], { color: cols[k], fill: cols[k], fillOpacity: 0.2, width: 1 }); });
    var nm = [S.text([-6.2, -0.75 * s], '1', { color: K.yellow, size: 0.9, anchor: 'left' }), S.text([-6.2, -3.9 * s], '2 sét dẻo mềm', { color: K.orange, size: 1.0, anchor: 'left' }), S.text([-6.2, -12.3 * s], '3 cát mịn', { color: K.green, size: 1.0, anchor: 'left' })];
    var wl = S.segment([-6.3, -D.gwl * s], [-1.8, -D.gwl * s], { color: K.blue, dash: 8, width: 3 });
    var ax = S.arrow([0, 0], [9.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, -zm * s - 0.3], { color: K.grey, width: 2 });
    var cut = S.segment(function () { return [-6.3, -z.s.v * s]; }, function () { return [9, -z.s.v * s]; }, { color: K.white, dash: 6, width: 1.5 });
    function cur(f, c) { return S.polyline(function () { var a = [], j; for (j = 0; j <= 40; j++) { var d = z.s.v * j / 40; a.push([f(d) * kx, -d * s]); } return a; }, { color: c, width: 4 }); }
    var cs = cur(function (d) { return sv(d).sv; }, K.red), cu = cur(function (d) { return sv(d).u; }, K.blue), ce = cur(function (d) { return sv(d).sve; }, K.green);
    var ts = S.tex([7.8, 1.3], '\\sigma_v', { color: K.red, size: 1.2 }), tu = S.tex([2.4, 1.3], 'u', { color: K.blue, size: 1.2 }), te = S.tex([5.0, 1.3], "\\sigma'_v", { color: K.green, size: 1.2 });
    var p = sv(10), k0 = 1 - Math.sin(D.layers[2].phi * Math.PI / 180);
    var e1 = S.tex([4.2, -8.0], "\\sigma'_v = " + S.fmt(p.sv, 0) + ' - ' + S.fmt(p.u, 0) + ' = ' + S.fmt(p.sve, 0) + '\\ \\text{kN/m}^2', { color: K.yellow, size: 0.95 });
    var e2 = S.tex([4.2, -9.0], "\\sigma'_h = K_0\\sigma'_v = " + S.fmt(k0, 2) + '\\cdot' + S.fmt(p.sve, 0) + ' = ' + S.fmt(k0 * p.sve, 1), { color: K.pink, size: 0.95 });
    var hb = S.arrow([0, -10 * s], [k0 * p.sve * kx, -10 * s], { color: K.pink, width: 4 });
    S.step('Ba lớp trên của Đồ án 1. Mực nước ngầm ở −' + D.gwl + ' m, trong lớp sét dẻo mềm.', [S.fadeIn(lay), S.fadeIn(nm, { delay: 0.4 }), S.create(wl, { delay: 0.6 })]);
    S.step('Cho mặt cắt đi xuống và cộng trọng lượng đất: ứng suất tổng $\\sigma_v$ (đỏ). Trên mực nước dùng $\\gamma_{unsat}$.', [S.create([ax, ay]), S.fadeIn(cut), S.show(cs), S.write(ts), S.set(z, { v: 3 }, { dur: 1.8, delay: 0.5 })]);
    S.step('Dưới mực nước đường đỏ dốc hơn vì dùng $\\gamma_{sat}$. Qua lớp cát, độ dốc đổi lần nữa.', [S.set(z, { v: 10 }, { dur: 2.4 })]);
    S.step('Nước chịu áp lực $u = 10\\,(z - 3)$ (xanh dương), chỉ có dưới mực nước.', [S.create(cu), S.write(tu, { delay: 0.4 })]);
    S.step('Phần còn lại do hạt đất chịu: $\\sigma\'_v = \\sigma_v - u$ (xanh lá).', [S.create(ce), S.write(te, { delay: 0.4 })]);
    S.step('Tại độ sâu 10 m: ứng suất hữu hiệu thẳng đứng bằng ' + S.fmt(p.sve, 0) + ' kN/m².', [S.write(e1), S.indicate(e1, { delay: 0.8 })]);
    S.step('Ứng suất ngang ban đầu lấy $K_0 = 1 - \\sin\\varphi\'$ nhân với $\\sigma\'_v$. Đây là các con số bạn so với Output của PLAXIS.', [S.create(hb), S.write(e2, { delay: 0.5 })], { wait: 1 });
  }
});
