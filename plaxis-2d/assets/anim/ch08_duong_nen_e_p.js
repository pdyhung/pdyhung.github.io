/* Đường nén e–p của sét mềm lớp 2 Đồ án 1; Eoed theo khoảng 100–200 kN/m²; E theo TCVN 4200 = Eoed·(1+e0)/(1+e1)·β·mk */
GeoAnim.register('ch08_duong_nen_e_p', {
  bbox: [-2.6, 7.6, 10.2, -2.8],
  build: function (S, K) {
    var vn = function (x, d) { return x.toFixed(d).replace(".", ","); };
    var p = [25, 50, 100, 200, 400, 800], e = [1.585, 1.553, 1.51, 1.429, 1.325, 1.2], e0 = 1.615, beta = 0.62, mk = 3;
    var X = function (v) { return v / 100; }, Y = function (v) { return (v - 1.15) * 14; };
    var a = (e[2] - e[3]) / (p[3] - p[2]), Eo = (1 + e[2]) / a, E = (1 + e0) / a * beta * mk;
    var ax = S.arrow([0, 0], [9.2, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 7.0], { color: K.grey, width: 2 });
    var tx = S.text([9.6, -1.3], '$p$ (kN/m²)', { color: K.muted, anchor: 'right' }), ty = S.text([0.3, 7.1], '$e$', { color: K.muted, anchor: 'left' });
    var tk = [1, 2, 4, 8].map(function (v) { return S.text([v, -0.5], String(v * 100), { color: K.muted }); });
    var te = [1.2, 1.4, 1.6].map(function (v) { return S.text([-0.35, Y(v)], vn(v, 1), { color: K.muted, anchor: 'right' }); });
    var pts = p.map(function (v, i) { return S.point([X(v), Y(e[i])], { color: K.blue, r: 5 }); });
    var curve = S.polyline(p.map(function (v, i) { return [X(v), Y(e[i])]; }), { color: K.blue, width: 4 });
    var sec = S.segment([X(100), Y(e[2])], [X(200), Y(e[3])], { color: K.red, width: 6 });
    var dp = S.segment([X(100), Y(e[2])], [X(200), Y(e[2])], { color: K.grey, dash: 6, width: 1.5 }), de = S.segment([X(200), Y(e[2])], [X(200), Y(e[3])], { color: K.grey, dash: 6, width: 1.5 });
    var tdp = S.tex([1.5, Y(e[2]) + 0.4], '\\Delta p', { color: K.yellow, size: 0.9 }), tde = S.tex([2.55, (Y(e[2]) + Y(e[3])) / 2], '\\Delta e', { color: K.yellow, size: 0.9 });
    var f1 = S.tex([6.4, 6.9], 'a = \\dfrac{\\Delta e}{\\Delta p} = ' + S.fmt(a * 1e4, 2) + '\\cdot10^{-4}\\ \\mathrm{m^2/kN}', { color: K.yellow, size: 0.9 });
    var f2 = S.tex([6.4, 5.7], 'E_{oed} = \\dfrac{1+e_1}{a} = ' + S.fmt(Eo, 0) + '\\ \\mathrm{kN/m^2}', { color: K.red, size: 0.9 });
    var eo = [0, 1, 2, 3, 4].map(function (i) { return (1 + e[i]) * (p[i + 1] - p[i]) / (e[i] - e[i + 1]); });
    var f3 = S.text([3.0, -1.35], 'Eoed (MPa): ' + eo.map(function (v) { return vn(v / 1000, 1); }).join('; '), { color: K.green });
    var f4 = S.tex([6.4, 3.3], 'E = \\dfrac{1+e_0}{a}\\,\\beta\\,m_k = ' + S.fmt(E, 0) + '\\ \\mathrm{kN/m^2}', { color: K.orange, size: 0.9 });
    var f5 = S.text([2.0, -2.1], '$\\beta = ' + S.fmt(beta, 2) + '$ (sét pha), $m_k = ' + mk + '$: khác $E_{oed}$', { color: K.orange });
    S.step('Thí nghiệm nén một trục (oedometer) cho cặp $(p, e)$: mỗi cấp tải ta đo hệ số rỗng của mẫu sét mềm sau khi lún ổn định.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.fadeIn(tk, { delay: 0.5 }), S.fadeIn(te, { delay: 0.5 })]);
    S.step('Vẽ các điểm đo và nối lại: đường nén $e$–$p$. Đường dốc ở áp lực nhỏ rồi thoải dần, vì đất càng bị nén càng cứng.', [S.create(pts, { dur: 1.5 }), S.create(curve, { delay: 0.6, dur: 1.5 })]);
    S.step('Lấy khoảng 100–200 kN/m² (gần ứng suất ngoài hiện trường). Dây cung nối hai điểm cho $\\Delta e$ ứng với $\\Delta p$.', [S.create(sec), S.create([dp, de], { delay: 0.5 }), S.write([tdp, tde], { delay: 0.8 })]);
    S.step('Hệ số nén $a$ là độ dốc dây cung (lấy dương).', [S.write(f1)]);
    S.step('Biến dạng nén $\\varepsilon = \\Delta e/(1+e_1)$, nên $E_{oed} = \\Delta p/\\varepsilon = (1+e_1)/a$. Đây là mô đun <b>nén một trục</b>, không nhân thêm hệ số nào.', [S.write(f2)]);
    S.step('Ở khoảng áp lực khác, $E_{oed}$ khác nhau nhiều: không có một giá trị duy nhất cho một lớp đất.', [S.fadeIn(f3), S.indicate(sec, { delay: 0.5 })]);
    S.step('Công thức tiêu chuẩn tính mô đun biến dạng nhân thêm $\\beta$ và $m_k$ nên cho giá trị khác $E_{oed}$. Đừng nhập lẫn hai loại vào PLAXIS.', [S.write(f4), S.fadeIn(f5, { delay: 0.8 })], { wait: 1.2 });
  }
});
