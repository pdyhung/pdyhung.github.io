/* Hoạt hình ch03 bài 1: khởi tạo mô hình, khai báo vật liệu bê tông (γ, E, G, Rb) */
GeoAnim.register('ch03_khoi_tao_vat_lieu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var gam = 2500 * 9.81 / 1000;                 // kN/m3
    var E20 = 27500, E30 = 32500, nu = 0.2, Rb20 = 11.5, Rb30 = 17;
    var G30 = E30 / (2 * (1 + nu));
    function rect(cx, cy, w, h) { return [[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h], [cx - w, cy + h]]; }
    // 1. ba việc đầu tiên
    var names = ['1. Mục đích mô hình', '2. File mẫu, đơn vị', '3. Khai báo vật liệu'], cols = [K.blue, K.green, K.yellow];
    var boxes = [], labs = [], arrs = [], i;
    for (i = 0; i < 3; i++) {
      boxes.push(S.polygon(rect(-5 + i * 5, 1, 2, 0.9), { color: cols[i], fill: cols[i], fillOpacity: 0.16, width: 2.5 }));
      labs.push(S.text([-5 + i * 5, 1], names[i], { color: K.text, size: 0.85 }));
    }
    for (i = 0; i < 2; i++) arrs.push(S.arrow([-2.9 + i * 5, 1], [-2.1 + i * 5, 1], { color: K.muted, width: 2.5 }));
    var title = S.text([0, 3.6], 'Trước khi vẽ cột đầu tiên', { color: K.yellow, size: 1 });
    // 2. khối bê tông 1 m3
    var ox = -5.2, oy = -1.2, s = 2.4, dx = 0.9, dy = 0.7;
    var front = S.polygon([[ox, oy], [ox + s, oy], [ox + s, oy + s], [ox, oy + s]], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var top = S.polygon([[ox, oy + s], [ox + s, oy + s], [ox + s + dx, oy + s + dy], [ox + dx, oy + s + dy]], { color: K.blue, fill: K.blue, fillOpacity: 0.32, width: 3 });
    var side = S.polygon([[ox + s, oy], [ox + s + dx, oy + dy], [ox + s + dx, oy + s + dy], [ox + s, oy + s]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var cube = [front, top, side];
    var cLab = S.tex([ox + s / 2, oy + s / 2], '1\\,\\text{m}^3', { color: K.white, size: 1 });
    var wArr = S.arrow([ox + s / 2 + 0.4, oy - 0.1], [ox + s / 2 + 0.4, oy - 1.3], { color: K.red, width: 3.5 });
    var wTxt = S.tex([ox + s / 2 + 0.7, oy - 0.75], '\\gamma', { color: K.red, size: 1, anchor: 'left' });
    var wEq = S.tex([-4.4, -3.6], '\\gamma = 2500\\cdot 9{,}81/1000 = ' + S.fmt(gam, 3) + '\\ \\text{kN/m}^3', { color: K.red, size: 0.9 });
    // 3. đồ thị σ - ε (E là độ dốc)
    function gx(e) { return 0.2 + e * 1.1; }     // e: 1e-4
    function gy(sg) { return -3.7 + sg * 0.3; }
    var ax = S.arrow([gx(0), gy(0)], [gx(4.6), gy(0)], { color: K.muted, width: 2 });
    var ay = S.arrow([gx(0), gy(0)], [gx(0), gy(18)], { color: K.muted, width: 2 });
    var tx = S.tex([gx(4.5), gy(0) - 0.4], '\\varepsilon', { color: K.muted, size: 0.9 });
    var ty = S.tex([gx(0) - 0.4, gy(17.8)], '\\sigma', { color: K.muted, size: 0.9 });
    var l20 = S.polyline([[gx(0), gy(0)], [gx(4), gy(E20 * 4e-4)]], { color: K.teal, width: 3.5 });
    var l30 = S.polyline([[gx(0), gy(0)], [gx(4), gy(E30 * 4e-4)]], { color: K.green, width: 3.5 });
    var t20 = S.tex([gx(4) + 0.2, gy(E20 * 4e-4) - 0.2], 'E_{B20} = 27500', { color: K.teal, size: 0.7, anchor: 'left' });
    var t30 = S.tex([gx(4) + 0.2, gy(E30 * 4e-4) + 0.25], 'E_{B30} = 32500', { color: K.green, size: 0.7, anchor: 'left' });
    var mpa = S.text([3.4, 2.4], 'Độ dốc = E (MPa)', { color: K.green, size: 0.8 });
    // 4. G
    var gEq = S.tex([-4.4, -3.6], 'G = \\dfrac{E}{2(1+\\nu)} = \\dfrac{32500}{2(1+0{,}2)} = ' + S.fmt(G30, 2) + '\\ \\text{MPa}', { color: K.yellow, size: 0.85 });
    // 5. Rb
    var by = -2.2, bs = 0.2;
    var bar20 = S.polygon([[-6.6, by], [-5.2, by], [-5.2, by + Rb20 * bs], [-6.6, by + Rb20 * bs]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2.5 });
    var bar30 = S.polygon([[-4.4, by], [-3, by], [-3, by + Rb30 * bs], [-4.4, by + Rb30 * bs]], { color: K.green, fill: K.green, fillOpacity: 0.4, width: 2.5 });
    var r20 = S.tex([-5.9, by + Rb20 * bs + 0.4], 'R_b = 11{,}5', { color: K.teal, size: 0.8 });
    var r30 = S.tex([-3.7, by + Rb30 * bs + 0.4], 'R_b = 17', { color: K.green, size: 0.8 });
    var n20 = S.text([-5.9, by - 0.4], 'B20', { color: K.teal, size: 0.85 });
    var n30 = S.text([-3.7, by - 0.4], 'B30', { color: K.green, size: 0.85 });
    var sum = S.tex([0, 4.3], '\\text{B30: } E=32500,\\ \\nu=0{,}2,\\ \\gamma=' + S.fmt(gam, 3), { color: K.yellow, size: 0.8 });

    S.step('Trước khi vẽ cột đầu tiên, ta cần làm đúng <b>ba việc</b>: xác định mục đích mô hình, mở file mẫu và đặt đơn vị, rồi khai báo vật liệu.',
      [S.write(title), S.lag(S.fadeIn(boxes.concat(labs), { shift: [0, -0.3] }), 0.2), S.create(arrs, { delay: 0.8 })]);
    S.step('Bắt đầu với vật liệu: lấy một khối bê tông <b>1 m³</b>. Nó nặng bao nhiêu? Với khối lượng riêng 2500 kg/m³, ta nhân với $g = 9{,}81$.',
      [S.fadeOut(boxes.concat(labs, arrs, [title]), { dur: 0.5 }), S.lag(S.create(cube, { delay: 0.5 }), 0.3), S.write(cLab, { delay: 1.3 }), S.create(wArr, { delay: 1.6 }), S.write(wTxt, { delay: 1.8 })]);
    S.step('Trọng lượng riêng $\\gamma = 24{,}525$ kN/m³: đây là số khai báo vào ETABS, đơn vị kN, m.',
      [S.write(wEq), S.indicate(wEq, { delay: 1.2 })]);
    S.step('Bê tông càng mạnh càng <b>cứng</b>: trên đồ thị $\\sigma$–$\\varepsilon$, độ dốc là mô đun đàn hồi $E$. B30 dốc hơn B20.',
      [S.fadeOut(wEq, { dur: 0.4 }), S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.create(l20, { delay: 0.8, dur: 1.2 }), S.create(l30, { delay: 1.6, dur: 1.2 }), S.write([t20, t30], { delay: 2.4 }), S.fadeIn(mpa, { delay: 2.6 })]);
    S.step('ETABS tự suy ra mô đun cắt từ $E$ và hệ số Poisson $\\nu = 0{,}2$: ta nên kiểm tra lại bằng tay.',
      [S.fadeOut(cube.concat([cLab, wArr, wTxt]), { dur: 0.5 }), S.write(gEq, { delay: 0.6 }), S.indicate(gEq, { delay: 2 })]);
    S.step('Cường độ chịu nén tính toán $R_b$ của B30 (17 MPa) lớn hơn B20 (11,5 MPa) gần một nửa; ta tra $R_b$, $R_{bt}$, $E_b$ theo cấp độ bền.',
      [S.fadeOut(gEq, { dur: 0.4 }), S.fadeIn([bar20, bar30], { shift: [0, -0.4], delay: 0.5 }), S.write([r20, r30, n20, n30], { delay: 1.2 })]);
    S.step('<b>Tổng kết:</b> vật liệu B30 khai báo với $E = 32500$ MPa, $\\nu = 0{,}2$, $\\gamma = 24{,}525$ kN/m³; $G$ và $R_b$ luôn kiểm tra lại bằng tay.',
      [S.write(sum), S.indicate(sum, { delay: 1.2 })], { wait: 1.5 });
  }
});
