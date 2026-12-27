// Hoạt hình ch03 bài 4: dựng vòng Mohr cho ví dụ bài giảng σx = −140, σy = 100, τxy = −50 MPa; tìm σ1, σ2, τmax, θp và ứng suất trên mặt AA.
GeoAnim.register('ch03_b4', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var k = 0.024, ox = 1.6;
    function M(s, t) { return [ox + s * k, -t * k]; }     // trục τ dương hướng xuống
    var sx = -140, sy = 100, tx = -50, c = (sx + sy) / 2, R = Math.hypot((sx - sy) / 2, tx);
    // phân tố
    var ex = -5.6, ey = 2.6, a = 0.65;
    var el = S.polygon([[ex - a, ey - a], [ex + a, ey - a], [ex + a, ey + a], [ex - a, ey + a]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.25 });
    var arr = [
      S.arrow([ex - a - 0.8, ey], [ex - a - 0.05, ey], { color: K.blue, width: 3.5 }), S.arrow([ex + a + 0.8, ey], [ex + a + 0.05, ey], { color: K.blue, width: 3.5 }),
      S.arrow([ex, ey + a + 0.05], [ex, ey + a + 0.8], { color: K.red, width: 3.5 }), S.arrow([ex, ey - a - 0.05], [ex, ey - a - 0.8], { color: K.red, width: 3.5 }),
      S.arrow([ex + a + 0.2, ey + 0.45], [ex + a + 0.2, ey - 0.45], { color: K.orange, width: 3 }), S.arrow([ex - a - 0.2, ey - 0.45], [ex - a - 0.2, ey + 0.45], { color: K.orange, width: 3 }),
      S.arrow([ex + 0.45, ey + a + 0.2], [ex - 0.45, ey + a + 0.2], { color: K.orange, width: 3 }), S.arrow([ex - 0.45, ey - a - 0.2], [ex + 0.45, ey - a - 0.2], { color: K.orange, width: 3 })
    ];
    // τxy = −50: mặt +x hướng −y, mặt +y hướng −x
    var lab = [S.tex([ex + 0.2, 0.85], '\\sigma_x = -140,\\ \\sigma_y = 100', { color: K.white, size: 0.72 }), S.tex([ex + 0.2, 0.25], '\\tau_{xy} = -50\\ \\text{MPa}', { color: K.white, size: 0.72 })];
    // trục Mohr
    var axs = S.arrow(M(-175, 0), M(150, 0), { color: K.white, width: 2 }), axt = S.segment(M(0, -160), M(0, 160), { color: K.white, width: 2 });
    var ls = S.tex(M(150, 18), '\\sigma', { color: K.white }), lt = S.tex([ox + 0.55, 4.35], '\\tau\\ (+\\downarrow)', { color: K.white, size: 0.8 });
    var px = S.point(M(sx, tx), { color: K.blue, r: 8 }), py = S.point(M(sy, -tx), { color: K.blue, r: 8 });
    var lpx = S.tex([M(sx, tx)[0] - 0.7, M(sx, tx)[1] + 0.55], 'x\\,(-140;\\,-50)', { color: K.blue, size: 0.8 });
    var lpy = S.tex([M(sy, -tx)[0] + 0.3, M(sy, -tx)[1] - 0.55], 'y\\,(100;\\,50)', { color: K.blue, size: 0.8 });
    var dia = S.segment(M(sx, tx), M(sy, -tx), { color: K.blue, width: 2.5, dash: 6 });
    var pc = S.point(M(c, 0), { color: K.white, r: 6 }), lc = S.tex([M(c, 0)[0] + 0.1, -0.5], 'C(-20;\\,0)', { color: K.white, size: 0.78 });
    var circ = S.circle(M(c, 0), R * k, { color: K.purple, width: 3 });
    var lR = S.tex([4.7, 3.7], 'R = \\sqrt{120^2 + 50^2} = 130', { color: K.purple, size: 0.85 });
    var p1 = S.point(M(c + R, 0), { color: K.red, r: 8 }), p2 = S.point(M(c - R, 0), { color: K.red, r: 8 });
    var l1 = S.tex([M(c + R, 0)[0] + 0.85, 0.45], '\\sigma_1 = 110', { color: K.red, size: 0.85 }), l2 = S.tex([M(c - R, 0)[0] - 0.95, -0.45], '\\sigma_2 = -150', { color: K.red, size: 0.85 });
    var ptm = S.point(M(c, -R), { color: K.orange, r: 7 }), ltm = S.tex([M(c, -R)[0] - 2.0, M(c, -R)[1] + 0.4], '\\tau_{max} = R = 130', { color: K.orange, size: 0.85 });
    var a2 = S.arc(M(c, 0), 1.3, 157.4, 180, { color: K.yellow, width: 3 }), la2 = S.tex([M(c, 0)[0] - 1.9, 0.75], '2\\theta_p = 22{,}6^\\circ', { color: K.yellow, size: 0.8 });
    var pA = S.point(M(c + R * Math.cos(51.1 * Math.PI / 180), -R * Math.sin(51.1 * Math.PI / 180)), { color: K.green, r: 8 });
    var rA = S.segment(M(c, 0), M(c + R * Math.cos(51.1 * Math.PI / 180), -R * Math.sin(51.1 * Math.PI / 180)), { color: K.green, width: 2.5 });
    var aA = S.arc(M(c, 0), 1.0, -22.6, 51.1, { color: K.green, width: 3 });
    var lA = S.tex([M(61.6, -101)[0] + 1.25, M(61.6, -101)[1] + 0.35], 'A\\,(61{,}6;\\,-101)', { color: K.green, size: 0.8 });
    var lA2 = S.tex([-5.2, -3.9], '2\\theta_A = 73{,}7^\\circ\\ \\text{từ điểm } y', { color: K.green, size: 0.72 });
    var r1 = [S.tex([-5.2, -2.2], '\\theta_p = 11{,}3^\\circ:', { color: K.yellow, size: 0.72 }), S.tex([-5.2, -2.8], '\\text{mặt } x \\to \\sigma_2,\\ \\text{mặt } y \\to \\sigma_1', { color: K.yellow, size: 0.72 })];
    S.step('Phân tố chịu ứng suất phẳng: $\\sigma_x = -140$ MPa (nén), $\\sigma_y = 100$ MPa (kéo), $\\tau_{xy} = -50$ MPa.', [S.create(el), S.lag(arr.map(function (q) { return S.create(q, { dur: 0.4 }); }), 0.08, 0.3), S.write(lab, { delay: 0.8 })]);
    S.step('Vẽ hệ trục $\\sigma$ (ngang) và $\\tau$ (đứng, dương hướng xuống). Mặt $x$ cho điểm $x(\\sigma_x;\\ \\tau_{xy})$; mặt $y$ cho điểm $y(\\sigma_y;\\ -\\tau_{xy})$.', [S.create([axs, axt]), S.write([ls, lt], { delay: 0.3 }), S.fadeIn(px, { delay: 0.6 }), S.write(lpx, { delay: 0.8 }), S.fadeIn(py, { delay: 1.4 }), S.write(lpy, { delay: 1.6 })]);
    S.step('Nối hai điểm: đường kính của vòng Mohr cắt trục $\\sigma$ tại tâm $C$, hoành độ $\\sigma_{tb} = (\\sigma_x + \\sigma_y)/2 = -20$ MPa.', [S.create(dia), S.fadeIn(pc, { delay: 0.6 }), S.write(lc, { delay: 0.8 })]);
    S.step('Vẽ đường tròn tâm $C$ đi qua hai điểm. Bán kính $R = \\sqrt{((\\sigma_x - \\sigma_y)/2)^2 + \\tau_{xy}^2} = 130$ MPa.', [S.create(circ, { dur: 1.6 }), S.write(lR, { delay: 1 })]);
    S.step('Hai giao điểm với trục $\\sigma$ là <b>ứng suất chính</b> (ở đó $\\tau = 0$): $\\sigma_1 = -20 + 130 = 110$, $\\sigma_2 = -20 - 130 = -150$ MPa. Đỉnh vòng tròn là $\\tau_{max} = R$.', [S.fadeIn([p1, p2]), S.write([l1, l2], { delay: 0.3 }), S.fadeIn(ptm, { delay: 1 }), S.write(ltm, { delay: 1.2 })]);
    S.step('Góc trên vòng Mohr gấp đôi góc trên phân tố: từ điểm $x$ quay $2\\theta_p = 22{,}6^\\circ$ ngược chiều kim đồng hồ tới $\\sigma_2$, nên phân tố quay $\\theta_p = 11{,}3^\\circ$.', [S.create(a2), S.write(la2, { delay: 0.5 }), S.write(r1, { delay: 1 })]);
    S.step('Mặt AA nghiêng $36{,}9^\\circ$ so với mặt ngang: từ điểm $y$ quay $2\\theta_A = 73{,}7^\\circ$. Đọc được $\\sigma_A = 61{,}6$ MPa và $|\\tau_A| = 101$ MPa.', [S.create([aA, rA]), S.fadeIn(pA, { delay: 0.8 }), S.write([lA, lA2], { delay: 1 })], { wait: 1.5 });
  }
});
