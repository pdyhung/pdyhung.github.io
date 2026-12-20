/* Hoạt hình ch06 bài 1: dựng một điểm (Mn, Pn) của biểu đồ tương tác ACI 318-19 từ vị trí trục trung hoà c:
   biến dạng → ứng suất → hợp lực → Pn, Mn → φ. Tiết diện 400 × 600, mỗi phía 3Φ25 (a = 65 mm), f'c = 28 MPa, fy = 420 MPa, c = 300 mm.
   Số liệu kiểm bằng cot-lib.js: Pn = 2392,6 kN, Mn = 701,2 kN·m, εt = 0,00235, φ = 0,671. */
GeoAnim.register('ch06_diem_pm', {
  bbox: [-8.6, 5.4, 8.6, -5.6],
  build: function (S, K) {
    var k = 0.007, xc = -6.6, top = 2.7, bot = top - 600 * k, xl = xc - 200 * k, xr = xc + 200 * k;
    var yNA = top - 300 * k, yT = top - 65 * k, yB = top - 535 * k, ya = top - 255 * k;
    // tiết diện
    var sec = S.polygon([[xl, bot], [xr, bot], [xr, top], [xl, top]], { color: K.white, width: 2.5 });
    var bars = [];
    [-135, 0, 135].forEach(function (x) { bars.push(S.point([xc + x * k, yT], { color: K.blue, r: 6 })); bars.push(S.point([xc + x * k, yB], { color: K.blue, r: 6 })); });
    var tSec = S.text([xc, bot - 0.45], '400 × 600 ; 3Φ25 mỗi phía', { color: K.grey, size: 0.62 });
    var tMat = S.text([xc, bot - 0.95], "f'c = 28 MPa ; fy = 420 MPa", { color: K.grey, size: 0.62 });
    var na = S.segment([xl - 0.3, yNA], [xr + 0.3, yNA], { color: K.purple, width: 2, dash: 6 });
    var tc = S.tex([xl + 0.45, (top + yNA) / 2], 'c = 300', { color: K.purple, size: 0.62, anchor: 'left' });
    var dimc = S.arrow([xl + 0.25, top], [xl + 0.25, yNA], { color: K.purple, width: 1.5 });
    // biến dạng
    var xe = -3.6, se = 0.8 / 0.003;
    var eAx = S.segment([xe, top], [xe, bot], { color: K.grey, width: 1.5 });
    var eTri = S.polygon([[xe, top], [xe + 0.003 * se, top], [xe - 0.003 * se, bot], [xe, bot]], { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.18 });
    var tEcu = S.tex([xe + 0.003 * se, top + 0.35], '\\varepsilon_{cu} = 0{,}003', { color: K.yellow, size: 0.62 });
    var es = 0.00235 * se;
    var lT = S.segment([xe, yT], [xe + es, yT], { color: K.blue, width: 2 }), lB = S.segment([xe, yB], [xe - es, yB], { color: K.red, width: 2 });
    var tEs1 = S.tex([xe + es + 0.12, yT], '0{,}00235', { color: K.blue, size: 0.5, anchor: 'left' });
    var tEs2 = S.tex([xe + 0.15, yB], '\\varepsilon_t = 0{,}00235', { color: K.red, size: 0.5, anchor: 'left' });
    // ứng suất và lực
    var xs = -0.6, wb = 0.8;
    var sAx = S.segment([xs, top], [xs, bot], { color: K.grey, width: 1.5 });
    var blk = S.polygon([[xs, top], [xs + wb, top], [xs + wb, ya], [xs, ya]], { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.3 });
    var tBlk = S.tex([xs + wb / 2, top + 0.35], "0{,}85f'_c", { color: K.blue, size: 0.58 });
    var tA = S.tex([xs + 0.6, bot - 0.45], 'a = \\beta_1 c = 255', { color: K.blue, size: 0.58 });
    var fT = S.arrow([xs + 0.95, yT], [xs, yT], { color: K.teal, width: 3 }), fB = S.arrow([xs, yB], [xs + 1.0, yB], { color: K.red, width: 3 });
    var tFs = S.tex([xs + 1.1, yB + 0.32], 'f_s = f_y = 420', { color: K.red, size: 0.5, anchor: 'left' });
    var yCc = top - 127.5 * k;
    var fCc = S.arrow([xs + 1.6, yCc], [xs + 0.05, yCc], { color: K.blue, width: 4 });
    var tCc = S.tex([xs + 1.7, yCc], 'C_c = 2427{,}6', { color: K.blue, size: 0.56, anchor: 'left' });
    var tCs = S.tex([xs + 1.05, yT + 0.3], 'C_s = 583{,}5', { color: K.teal, size: 0.56, anchor: 'left' });
    var tTs = S.tex([xs + 1.1, yB - 0.35], 'T = 618{,}5', { color: K.red, size: 0.56, anchor: 'left' });
    // kết quả Pn, Mn
    var tPn = S.tex([-3.0, -3.3], 'P_n = C_c + C_s - T = 2392{,}6\\ \\text{kN}', { color: K.white, size: 0.66 });
    var tMn = S.tex([-3.0, -4.05], 'M_n = 701{,}2\\ \\text{kN}\\cdot\\text{m}', { color: K.white, size: 0.66 });
    var tPhi = S.tex([-3.0, -4.85], '\\phi = 0{,}65 + 0{,}25\\,\\dfrac{0{,}00235 - 0{,}0021}{0{,}003} = 0{,}671', { color: K.orange, size: 0.6 });
    // biểu đồ P–M
    var X = function (M) { return 3.6 + M * 0.0064; }, Y = function (N) { return -4.4 + (N + 1300) * 0.00125; };
    var nom = [[0, -1237], [38, -1106], [58, -1038], [83, -945], [197, -472], [297, -58], [368, 244], [435, 540], [493, 815], [545, 1081], [591, 1343], [632, 1607], [662, 1855], [684, 2100], [700, 2357], [694, 2689], [663, 3104], [629, 3510], [589, 3910], [541, 4308], [485, 4705], [418, 5102], [340, 5501], [340, 5503], [0, 5503]];
    var des = [[0, -1113], [34, -996], [52, -934], [75, -850], [178, -425], [267, -52], [331, 219], [391, 486], [444, 734], [491, 973], [532, 1209], [555, 1411], [528, 1480], [500, 1537], [474, 1597], [451, 1748], [431, 2017], [409, 2281], [383, 2542], [352, 2800], [315, 3058], [272, 3316], [221, 3576], [221, 3577], [0, 3577]];
    var axM = S.arrow([X(0), Y(0)], [X(760), Y(0)], { color: K.grey, width: 1.5 }), axN = S.arrow([X(0), Y(-1300)], [X(0), Y(5900)], { color: K.grey, width: 1.5 });
    var tAxM = S.tex([X(750), Y(0) - 0.35], 'M', { color: K.grey, size: 0.65 }), tAxN = S.tex([X(0) - 0.35, Y(5900)], 'P', { color: K.grey, size: 0.65 });
    var cN = S.polyline(nom.map(function (p) { return [X(p[0]), Y(p[1])]; }), { color: K.yellow, width: 2, dash: 6 });
    var cD = S.polyline(des.map(function (p) { return [X(p[0]), Y(p[1])]; }), { color: K.orange, width: 3 });
    var pN = S.point([X(701.2), Y(2392.6)], { color: K.yellow, r: 7 }), pD = S.point([X(470.4), Y(1605.0)], { color: K.orange, r: 7 });
    var lN = S.tex([X(701.2) - 0.9, Y(2392.6) + 0.35], '(M_n;\\ P_n)', { color: K.yellow, size: 0.58 });
    var lD = S.tex([X(470.4) - 1.1, Y(1605.0) - 0.05], '(\\phi M_n;\\ \\phi P_n)', { color: K.orange, size: 0.58 });
    var ray = S.segment([X(0), Y(0)], [X(701.2), Y(2392.6)], { color: K.grey, width: 1.2, dash: 4 });
    var tNom = S.text([X(560), Y(5000)], 'danh nghĩa', { color: K.yellow, size: 0.58 }), tDes = S.text([X(380), Y(3900)], 'thiết kế', { color: K.orange, size: 0.58 });

    S.step('Tiết diện cột 400 × 600 mm, mỗi phía đặt 3Φ25, bê tông f\'c = 28 MPa, thép fy = 420 MPa. Mỗi điểm của biểu đồ tương tác ứng với một vị trí trục trung hoà. Ta chọn c = 300 mm, đo từ thớ nén biên.',
      [S.create(sec), S.lag(bars.map(function (b) { return S.fadeIn(b, { dur: 0.3 }); }), 0.08, 0.5), S.write([tSec, tMat], { delay: 0.8 }), S.create(na, { delay: 1.6 }), S.create(dimc, { delay: 1.8 }), S.write(tc, { delay: 2 })]);
    S.step('Giả thiết tiết diện phẳng: biến dạng phân bố tuyến tính, bằng 0,003 ở thớ nén biên và bằng không tại trục trung hoà. Thép trên nén 0,00235, thép dưới kéo 0,00235.',
      [S.create(eAx), S.create(eTri, { delay: 0.3, dur: 1.4 }), S.write(tEcu, { delay: 1 }), S.create([lT, lB], { delay: 1.6 }), S.write([tEs1, tEs2], { delay: 2 })]);
    S.step('Cả hai lớp thép đều vượt biến dạng chảy εty = 420/200 000 = 0,0021, nên ứng suất bằng fy = 420 MPa. Bê tông vùng nén thay bằng khối ứng suất Whitney 0,85f\'c trên chiều cao a = β1·c = 0,85 × 300 = 255 mm.',
      [S.create(sAx), S.create(blk, { delay: 0.3 }), S.write([tBlk, tA], { delay: 0.8 }), S.create([fT, fB], { delay: 1.6 }), S.write(tFs, { delay: 2 })]);
    S.step('Nhân ứng suất với diện tích được các hợp lực: bê tông Cc = 0,85 × 28 × 255 × 400 = 2427,6 kN; thép nén Cs = 583,5 kN sau khi trừ phần bê tông bị thép chiếm chỗ; thép kéo T = 618,5 kN.',
      [S.create(fCc), S.write(tCc, { delay: 0.4 }), S.write(tCs, { delay: 0.9 }), S.write(tTs, { delay: 1.3 })]);
    S.step('Cân bằng lực dọc cho Pn = 2427,6 + 583,5 − 618,5 = 2392,6 kN. Lấy mômen các lực quanh trọng tâm tiết diện cho Mn = 701,2 kN·m. Đó là một điểm của biểu đồ tương tác danh nghĩa.',
      [S.write(tPn), S.write(tMn, { delay: 0.8 }), S.create([axM, axN], { delay: 1.2 }), S.write([tAxM, tAxN], { delay: 1.5 }), S.create(ray, { delay: 1.8 }), S.fadeIn(pN, { delay: 2.2 }), S.write(lN, { delay: 2.4 })]);
    S.step('Biến dạng kéo của lớp thép ngoài cùng εt = 0,00235 nằm giữa εty và εty + 0,003, tức vùng chuyển tiếp. Nội suy được φ = 0,671. Nhân φ vào cả Pn và Mn được điểm thiết kế (470,4 ; 1605,0).',
      [S.write(tPhi), S.indicate(tEs2, { delay: 0.4 }), S.fadeIn(pD, { delay: 1.4 }), S.write(lD, { delay: 1.6 })]);
    S.step('Lặp lại cho mọi giá trị c, từ rất nhỏ (gần kéo đúng tâm) đến rất lớn (gần nén đúng tâm), ta được trọn đường danh nghĩa và đường thiết kế. Đỉnh đường thiết kế bị cắt ngang ở φPn,max = 0,65 × 0,80Po.',
      [S.create(cN, { dur: 2.4 }), S.create(cD, { delay: 0.6, dur: 2.4 }), S.write([tNom, tDes], { delay: 2.6 })], { wait: 1 });
  }
});
