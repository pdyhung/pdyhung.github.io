/* Đáy hố trồi: cùng một E cho gia tải và dỡ tải làm trồi quá lớn (số của Đồ án 1, lớp 4: E = 35000, Δσ = 135,5, b = 16 m, T = 18 m) */
GeoAnim.register('ch05_dau_tro_day', {
  bbox: [-9.5, 4, 9.5, -8.6],
  build: function (S, K) {
    var strip = function (q, b, z) { var a = Math.atan(b / z); return q / Math.PI * (2 * a + Math.sin(2 * a)); };
    function heave(dq, b, T, Eo) { var s = 0, N = 300; for (var i = 0; i < N; i++) s += strip(dq, b, T * (i + 0.5) / N) / Eo * T / N; return s; }
    var E = 35000, nu = 0.3, Eo = E * (1 - nu) / ((1 + nu) * (1 - 2 * nu)), h1 = heave(135.5, 16, 18, Eo) * 1000, h2 = heave(135.5, 16, 18, 3 * Eo) * 1000;
    var d = S.value(0), a = S.value(0), a2 = S.value(0), bell = function (x) { return Math.pow(Math.cos(Math.PI * x / 8), 2); };
    function curve(v) { var p = []; for (var i = 0; i <= 40; i++) { var x = -4 + 8 * i / 40; p.push([x, -d.s.v + v * bell(x)]); } return p; }
    var gr = S.segment([-9, 0], [-4, 0], { color: K.grey, width: 3 }), gr2 = S.segment([4, 0], [9, 0], { color: K.grey, width: 3 });
    var soil = S.polygon(function () { return [[-9, 0], [-4, 0]].concat(curve(a.s.v), [[4, 0], [9, 0], [9, -8], [-9, -8]]); }, { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 1 });
        var fl = S.polyline(function () { return curve(a.s.v); }, { color: K.orange, width: 4 }), fl2 = S.polyline(function () { return curve(a2.s.v); }, { color: K.green, width: 4, dash: 8 });
    var wl = S.segment([-4, 0], [-4, -6], { color: K.blue, width: 6 }), wr = S.segment([4, 0], [4, -6], { color: K.blue, width: 6 });
    var ar = [-2.4, 0, 2.4].map(function (x) { return S.arrow([x, -4.7], [x, -3.5], { color: K.green, width: 3 }); });
    var t1 = S.text([0, 1.5], 'hố đào dài, đáy −13 m', { color: K.muted }), t2 = S.text([0, -5.2], 'ứng suất giảm: đất nở ra', { color: K.green });
    var m1 = S.tex([0, -6.9], '\\text{MC, }E = 35\\,000:\\ \\approx ' + S.fmt(h1, 0) + '\\ \\mathrm{mm}', { color: K.orange, size: 0.95 }), m2 = S.tex([0, -7.8], '\\text{dỡ tải, }E_{ur} = 3E:\\ \\approx ' + S.fmt(h2, 0) + '\\ \\mathrm{mm}', { color: K.green, size: 0.95 });
    var tx = S.text([7.3, -4.4], 'hình phóng đại', { color: K.muted });
    S.step('Một hố đào dài trong lớp cát, tường vây ở hai bên. Ta xét đất dưới đáy hố.', [S.create(soil), S.create([gr, gr2], { delay: 0.4 }), S.create([wl, wr], { delay: 0.6 }), S.fadeIn(t1, { delay: 0.9 })]);
    S.step('Đào đi một lớp đất dày 13 m: trọng lượng đè lên đáy hố giảm. Ứng suất hữu hiệu tại đáy giảm khoảng ' + S.fmt(135.5, 1) + ' kN/m² (số của Đồ án 1).', [S.set(d, { v: 3 }, { dur: 1.8 }), S.fadeIn(t2, { delay: 1.4 }), S.create(ar, { delay: 1.4 })]);
    S.step('Đất dưới đáy được <b>dỡ tải</b>, nên nở ra và nhô lên: đáy hố trồi.', [S.show(fl), S.fadeIn(tx), S.set(a, { v: 2.2 }, { dur: 2.2 })]);
    S.step('Mohr–Coulomb dùng cùng một $E$ cho gia tải lẫn dỡ tải. Với $E = 35\\,000$ kN/m² ta được đáy trồi khoảng ' + S.fmt(h1, 0) + ' mm.', [S.write(m1)]);
    S.step('Thực tế đất dỡ tải cứng hơn nhiều, $E_{ur}$ khoảng $3E_{50}$. Cùng bài toán, dỡ tải đúng độ cứng chỉ trồi khoảng ' + S.fmt(h2, 0) + ' mm.', [S.show(fl2), S.set(a2, { v: 2.2 * h2 / h1 }, { dur: 2 }), S.write(m2, { delay: 1 })]);
    S.step('Trồi quá lớn làm kéo tường, đổi lực chống, và lún mặt đất ngoài tường sai theo. Cần $E$ riêng cho vùng dỡ tải, hoặc chuyển sang Hardening Soil.', [S.indicate(fl), S.indicate(m1, { delay: 0.6 })], { wait: 1.2 });
  }
});
