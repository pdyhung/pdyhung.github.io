/* σv tăng theo độ sâu; nước gánh một phần; phần còn lại là σ'v */
GeoAnim.register('ch01_ung_suat_cot', {
  bbox: [-6, 2.4, 10.4, -7.8],
  build: function (S, K) {
    var k = 0.037, z = S.value(0.01), f = function (d) { return d <= 2 ? 17 * d : 34 + 19 * (d - 2); }, u = function (d) { return Math.max(0, (d - 2) * 10); }, s = 0.65;
    var soil = S.polygon([[-5, 0], [-2, 0], [-2, -6.5], [-5, -6.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.2 }), wet = S.polygon([[-5, -2 * s], [-2, -2 * s], [-2, -6.5], [-5, -6.5]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.25 });
    var wl = S.segment([-5.5, -2 * s], [-1.5, -2 * s], { color: K.blue, dash: 8 }), ax = S.arrow([0, 0], [9.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, -7.3], { color: K.grey, width: 2 });
    var cut = S.segment(function () { return [-5.2, -z.s.v * s]; }, function () { return [9, -z.s.v * s]; }, { color: K.white, dash: 6, width: 1.5 });
    function cur(g, c) { return S.polyline(function () { var a = []; for (var i = 0; i <= 40; i++) { var d = z.s.v * i / 40; a.push([g(d) * k, -d * s]); } return a; }, { color: c, width: 4 }); }
    var cs = cur(f, K.red), cu = cur(u, K.blue), ce = cur(function (d) { return f(d) - u(d); }, K.green);
    var ts = S.tex([7.6, 1.3], '\\sigma_v', { color: K.red, size: 1.2 }), tu = S.tex([2.2, 1.3], 'u', { color: K.blue, size: 1.2 }), te = S.tex([4.9, 1.3], "\\sigma'_v", { color: K.green, size: 1.2 });
    var eq = S.tex([5, -7.2], "\\sigma'_v = \\sigma_v - u = 186 - 80 = 106\\ \\mathrm{kN/m^2}", { color: K.yellow, size: 1.05 });
    S.step('Một cột đất sâu 10 m. Mực nước ngầm ở độ sâu 2 m.', [S.create(soil), S.fadeIn(wet, { delay: 0.6 }), S.create(wl, { delay: 0.8 })]);
    S.step('Tại mỗi độ sâu, đất phía trên đè xuống. Ta cho mặt cắt đi dần xuống và cộng trọng lượng.', [S.create([ax, ay]), S.fadeIn(cut), S.show(cs), S.write(ts), S.set(z, { v: 5 }, { dur: 2.2, delay: 0.5 })]);
    S.step('Trên mực nước dùng $\\gamma_{unsat} = 17$, dưới mực nước dùng $\\gamma_{sat} = 19$: đường đỏ <b>gãy nhẹ</b> ở mực nước.', [S.set(z, { v: 10 }, { dur: 2.2 })]);
    S.step('Nước trong lỗ rỗng cũng chịu một phần: áp lực $u$ tăng 10 kN/m² sau mỗi mét dưới mực nước.', [S.create(cu), S.write(tu, { delay: 0.4 })]);
    S.step('Phần còn lại do <b>hạt đất</b> truyền cho nhau: ứng suất hữu hiệu.', [S.create(ce), S.write(te, { delay: 0.4 })]);
    S.step('Ở độ sâu 10 m: tổng 186, nước 80, hữu hiệu 106 kN/m².', [S.write(eq)]);
    S.step('Sức chống cắt và độ cứng của đất phụ thuộc <b>ứng suất hữu hiệu</b>. Đó là con số đầu tiên cần kiểm tra trong PLAXIS.', [S.indicate(ce), S.indicate(eq, { delay: 0.6 })], { wait: 1 });
  }
});
