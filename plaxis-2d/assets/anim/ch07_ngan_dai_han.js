/* Áp lực chủ động tổng lên tường trong bùn sét: ngắn hạn (Undrained, σv − 2su) và dài hạn (Drained, p′a + u). Số liệu: lớp bùn sét của đồ án 3. Đơn vị vẽ: 10 kN/m² ngang, 1 m đứng */
GeoAnim.register('ch07_ngan_dai_han', {
  bbox: [-2.4, 1.4, 12.4, -9],
  build: function (S, K) {
    var q = 10, su = 18, c = 7, phi = 18, D = Math.PI / 180, Ka = Math.pow(Math.tan((45 - phi / 2) * D), 2), u10 = 0.1, zmax = 7;
    function sv(z) { return z <= 1 ? q + 17.5 * z : q + 17.5 + 15.5 * (z - 1); }
    function uw(z) { return Math.max(0, z - 1) * 10; }
    function pun(z) { return Math.max(0, sv(z) - 2 * su); }
    function pdr(z) { return Math.max(0, Ka * (sv(z) - uw(z)) - 2 * c * Math.sqrt(Ka)) + uw(z); }
    function curve(f, t) { return S.polyline(function () { var a = [], n = 40, i, z; for (i = 0; i <= n; i++) { z = zmax * t.s.v * i / n; a.push([f(z) * u10, -z]); } return a; }, { color: f === pun ? K.blue : K.orange, width: 4 }); }
    var a = S.value(0.001), b = S.value(0.001), g = S.value(0.001);
    var ax = S.arrow([0, 0], [11.2, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, -8], { color: K.grey, width: 2 });
    var wall = S.polygon([[-0.5, 0.3], [0, 0.3], [0, -7.6], [-0.5, -7.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.5 });
    var tz = S.text([-1.7, -0.8], 'z (m)', { color: K.muted }), zt = [2, 4, 6].map(function (z) { return S.text([-1.2, -z], String(z), { color: K.muted }); }), tp = S.tex([10.6, -0.7], '\\text{kN/m}^2\\ (\\times 10)', { color: K.muted, size: 0.8 });
    var cU = curve(pun, a), cD = curve(pdr, b);
    var fill = S.polygon(function () { var A = [], B = [], n = 40, i, z; for (i = 0; i <= n; i++) { z = zmax * g.s.v * i / n; A.push([pun(z) * u10, -z]); B.push([pdr(z) * u10, -z]); } return A.concat(B.reverse()); }, { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.28 });
    var tU = S.tex([10.3, -7.0], "\\sigma_v - 2s_u", { color: K.blue, size: 0.95 }), tD = S.tex([8.4, -2.0], "p'_a + u", { color: K.orange, size: 0.95 });
    var z3 = 4, rs = S.tex([6.2, -8.5], "z = 4\\ \\mathrm{m}:\\ " + S.fmt(pun(z3), 1) + "\\ \\text{(ngắn hạn)}\\ \\lt\\ " + S.fmt(pdr(z3), 1) + "\\ \\text{(dài hạn)}", { color: K.yellow, size: 0.85 });
    var mk = S.segment([0, -z3], [8.6, -z3], { color: K.white, dash: 6, width: 1.5 });
    var tN = S.text([3.4, 0.9], 'Lúc vừa đào: u âm', { color: K.blue }), tL = S.text([8.6, 0.9], 'Về sau: u hồi dần', { color: K.orange });
    S.step('Hố đào trong bùn sét, tường ở mép trái. Ta hỏi: tường chịu áp lực chủ động tổng lớn nhất ở thời điểm nào, ngay sau khi đào hay nhiều tháng sau?', [S.create([ax, ay]), S.fadeIn([wall, tz, tp].concat(zt), { delay: 0.4 })]);
    S.step('<b>Ngắn hạn, Undrained</b>: sét chưa kịp thoát nước, $\\varphi = 0$, sức chống cắt là $s_u$. Áp lực chủ động tổng: $\\sigma_v - 2s_u$ (không âm).', [S.show(cU), S.set(a, { v: 1 }, { dur: 2.4 }), S.write(tU, { delay: 1.6 })]);
    S.step('<b>Dài hạn, Drained</b>: nước tiêu tán xong, đất dùng $c\'$, $\\varphi\'$. Áp lực tổng gồm phần hữu hiệu $p\'_a$ và áp lực nước thủy tĩnh $u$.', [S.show(cD), S.set(b, { v: 1 }, { dur: 2.4 }), S.write(tD, { delay: 1.6 })]);
    S.step('Vùng tô vàng là chênh lệch: ở phía nông áp lực dài hạn <b>lớn hơn</b>. Lý do: ở nông $\\sigma\'$ còn nhỏ nên sức chống cắt hữu hiệu thấp, trong khi $s_u$ là hằng số.', [S.show(fill), S.set(g, { v: 1 }, { dur: 1.2 })]);
    S.step('Tại $z = 4$ m: áp lực ngắn hạn thấp hơn dài hạn. Sâu hơn, hai đường gần nhau rồi cắt nhau; trong khoảng đó ngắn hạn có thể nhỉnh hơn một chút.', [S.show(mk), S.write(rs)]);
    S.step('Vì sao dài hạn xấu đi? Đào là dỡ tải, nước lỗ rỗng sinh áp lực <b>âm</b> giữ đất cứng tạm thời. Theo thời gian áp lực âm tiêu tán, $\\sigma\'$ giảm, sét mềm đi và phình.', [S.fadeIn([tN, tL]), S.indicate(cD)]);
    S.step('Phía bị động trước tường phải kiểm riêng, vì kết luận phụ thuộc ứng suất hữu hiệu ở đó. Với hố tạm vài tuần thường kiểm ngắn hạn; hố tồn tại lâu phải kiểm cả dài hạn và lấy trường hợp <b>bất lợi hơn</b>.', [S.indicate([cU, cD], { delay: 0.2 })], { wait: 1.2 });
  }
});
