/* Đặc trưng cơ lý của đất: sức chống cắt Mohr–Coulomb và quan hệ giữa các pha (hệ số rỗng e) */
GeoAnim.register('ch11_co_ly_dat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    var rad = Math.PI / 180;
    // --- số liệu: lớp 1 (cát pha) ---
    var c = 2.1, phi = 31.51, sg = 100, tf = c + sg * Math.tan(phi * rad);
    var W = 0.209, gam = 1.904, Dl = 2.64;
    var e = Dl * (1 + W) / gam - 1, n = e / (1 + e), G = W * Dl / e, gsat = (Dl + e) / (1 + e) * 10, gk = gam / (1 + W) * 10;
    // --- 1) khối đất bị cắt ---
    var o = S.value(0), tv = S.value(0);
    var gl = S.segment([-6, -1.6], [6, -1.6], { color: K.muted, width: 2 });
    var blk = S.polygon(function () { return rect(-1 + o.s.v, 1.2 + o.s.v, -1.6, 0.4); }, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2.5 });
    var aN = S.arrow(function () { return [0.1 + o.s.v, 3.0]; }, function () { return [0.1 + o.s.v, 0.5]; }, { color: K.blue, width: 3.5 });
    var tN = S.tex(function () { return [0.1 + o.s.v, 3.5]; }, '\\sigma = ' + sg + '\\ \\mathrm{kPa}', { color: K.blue, size: 0.9 });
    var aT = S.arrow(function () { return [-5 + o.s.v, -0.6]; }, function () { return [-1.1 + o.s.v, -0.6]; }, { color: K.red, width: 3.5 });
    var tT = S.tex(function () { return [-3.3 + o.s.v, 0.15]; }, function () { return '\\tau = ' + S.fmt(tf * tv.s.v, 1) + '\\ \\mathrm{kPa}'; }, { color: K.red, size: 0.9 });
    var tSl = S.text([0, -2.6], 'mặt cắt: đất chỉ trượt khi $\\tau$ đạt sức chống cắt', { color: K.text, size: 0.75 });
    // --- 2) đồ thị Mohr–Coulomb ---
    var ox = -6, oy = -3.4, kk = 0.04;
    function P(s, t) { return [ox + s * kk, oy + t * kk]; }
    var axX = S.arrow(P(0, 0), P(320, 0), { color: K.white, width: 2 }), axY = S.arrow(P(0, 0), P(0, 205), { color: K.white, width: 2 });
    var lX = S.tex(P(320, 0).map(function (v, i) { return i ? v - 0.45 : v - 0.1; }), '\\sigma\\ (\\mathrm{kPa})', { color: K.white, size: 0.8, anchor: 'right' });
    var lY = S.tex([ox + 0.2, P(0, 205)[1] + 0.1], '\\tau', { color: K.white, size: 0.9, anchor: 'left' });
    var line1 = S.polyline([P(0, c), P(300, c + 300 * Math.tan(phi * rad))], { color: K.blue, width: 3.5 });
    var lt1 = S.tex([P(300, 0)[0] - 0.1, P(300, c + 300 * Math.tan(phi * rad))[1] + 0.5], '\\tau_f = c + \\sigma\\tan\\varphi', { color: K.blue, size: 0.95, anchor: 'right' });
    var pc = S.point(P(0, c), { color: K.green, r: 5 });
    var tc = S.tex([ox + 0.2, oy + c * kk + 0.55], 'c = ' + S.fmt(c, 1), { color: K.green, size: 0.8, anchor: 'left' });
    var ang = S.angle(P(160, c + 160 * Math.tan(phi * rad)), P(0, c), P(160, c), { r: 2.2, color: K.purple, label: '\\varphi' });
    var dash = S.segment(P(0, c), P(160, c), { color: K.muted, width: 1.5, dash: 6 });
    var sp = S.point(P(sg, tf), { color: K.yellow, r: 6 });
    var sdv = S.segment(P(sg, 0), P(sg, tf), { color: K.yellow, width: 2, dash: 6 });
    var stx = S.tex([P(sg, tf)[0] + 0.25, P(sg, tf)[1] - 0.55], '\\tau_f(' + sg + ') = ' + S.fmt(tf, 1), { color: K.yellow, size: 0.85, anchor: 'left' });
    // --- 3) đất rời và đất dính ---
    var cC = 40, pC = 12;
    var line2 = S.polyline([P(0, 0), P(300, 300 * Math.tan(32 * rad))], { color: K.teal, width: 3 });
    var lt2 = S.text([P(300, 300 * Math.tan(32 * rad))[0] - 0.1, P(300, 300 * Math.tan(32 * rad))[1] - 1.9], 'cát: $c \\approx 0$', { color: K.teal, size: 0.75, anchor: 'right' });
    var line3 = S.polyline([P(0, cC), P(300, cC + 300 * Math.tan(pC * rad))], { color: K.orange, width: 3 });
    var lt3 = S.text([P(300, cC + 300 * Math.tan(pC * rad))[0] - 0.1, P(300, cC + 300 * Math.tan(pC * rad))[1] + 0.45], 'sét: $c$ lớn', { color: K.orange, size: 0.75, anchor: 'right' });
    // --- 4) các pha của đất ---
    var ev = S.value(1.0);
    var bx0 = -5.6, bx1 = -3.2, by0 = -3.6, hs = 2.4; // 1 đơn vị thể tích hạt = 2,4
    function hv() { return ev.s.v * hs; }
    var solid = S.polygon(rect(bx0, bx1, by0, by0 + hs), { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2.5 });
    var water = S.polygon(function () { return rect(bx0, bx1, by0 + hs, by0 + hs + G * hv()); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2.5 });
    var air = S.polygon(function () { return rect(bx0, bx1, by0 + hs + G * hv(), by0 + hs + hv()); }, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2, dash: 7 });
    var tS = S.tex([bx1 + 0.3, by0 + hs / 2], 'V_s = 1', { color: K.orange, size: 0.85, anchor: 'left' });
    var tVv = S.tex(function () { return [bx1 + 0.3, by0 + hs + hv() / 2]; }, function () { return 'V_v = e = ' + S.fmt(ev.s.v, 3); }, { color: K.yellow, size: 0.85, anchor: 'left' });
    var tW = S.text(function () { return [bx0 - 0.15, by0 + hs + G * hv() / 2]; }, 'nước', { color: K.blue, size: 0.7, anchor: 'right' });
    var tA = S.text(function () { return [bx0 - 0.15, by0 + hs + G * hv() + (1 - G) * hv() / 2]; }, 'khí', { color: K.text, size: 0.7, anchor: 'right' });
    var tHat = S.text([bx0 - 0.15, by0 + hs / 2], 'hạt', { color: K.orange, size: 0.7, anchor: 'right' });
    // thang e
    var sx0 = 0.2, sx1 = 7.4, sy = 2.9;
    function ex(v) { return sx0 + (v - 0.4) / (1.2 - 0.4) * (sx1 - sx0); }
    var z1 = S.polygon(rect(ex(0.4), ex(0.7), sy - 0.25, sy + 0.25), { color: K.green, fill: K.green, fillOpacity: 0.4, width: 1.5 });
    var z2 = S.polygon(rect(ex(0.7), ex(0.8), sy - 0.25, sy + 0.25), { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 1.5 });
    var z3 = S.polygon(rect(ex(0.8), ex(1.2), sy - 0.25, sy + 0.25), { color: K.red, fill: K.red, fillOpacity: 0.4, width: 1.5 });
    var zt = [S.text([(ex(0.4) + ex(0.7)) / 2, sy + 0.7], 'tốt', { color: K.green, size: 0.7 }), S.text([(ex(0.7) + ex(0.8)) / 2 + 0.25, sy + 0.7], 'trung bình', { color: K.yellow, size: 0.7 }), S.text([(ex(0.8) + ex(1.2)) / 2 + 0.3, sy + 0.7], 'yếu', { color: K.red, size: 0.7 })];
    var zn = [0.4, 0.7, 0.8, 1.0, 1.2].map(function (v) { return S.tex([ex(v), sy - 0.7], S.fmt(v, 1), { color: K.muted, size: 0.6 }); });
    var mk = S.polygon(function () { var x = ex(ev.s.v); return [[x, sy + 0.3], [x - 0.2, sy + 0.8 + 0.5], [x + 0.2, sy + 0.8 + 0.5]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.9, width: 0 });
    var ztit = S.tex([3.8, 4.5], 'e = V_v / V_s', { color: K.yellow, size: 1 });
    // công thức
    var fe = S.tex([3.9, 1.2], 'e = \\dfrac{\\Delta(1+W)}{\\gamma} - 1 = ' + S.fmt(e, 3), { color: K.yellow, size: 0.85 });
    var fn = S.tex([3.9, -0.1], 'n = \\dfrac{e}{1+e} = ' + S.fmt(n, 3), { color: K.white, size: 0.85 });
    var fG = S.tex([3.9, -1.3], 'G = \\dfrac{W\\Delta}{e} = ' + S.fmt(G, 3), { color: K.blue, size: 0.85 });
    var fg = S.tex([3.9, -2.7], '\\gamma_{sat} = \\dfrac{\\Delta + e}{1+e} = ' + S.fmt(gsat, 1) + '\\ \\mathrm{kN/m^3}', { color: K.teal, size: 0.85 });
    var fk = S.tex([3.9, -4.1], '\\gamma_k = \\dfrac{\\gamma}{1+W} = ' + S.fmt(gk, 1) + '\\ \\mathrm{kN/m^3}', { color: K.orange, size: 0.85 });
    var eText = S.tex([3.9, -3.7], 'e = ' + S.fmt(e, 3) + ' \\le 0{,}7\\ \\Rightarrow\\ \\text{đất tốt}', { color: K.green, size: 0.9 });

    S.step('Cắt một khối đất: nén xuống bằng $\\sigma = ' + sg + '$ kPa rồi đẩy ngang với lực cắt $\\tau$ tăng dần. Đất chống lại đến một giới hạn rồi <b>trượt</b>.',
      [S.create(gl), S.create(blk, { delay: 0.2 }), S.create(aN, { delay: 0.5 }), S.write(tN, { delay: 0.7 }), S.create(aT, { delay: 1 }), S.write(tT, { delay: 1.2 }), S.set(tv, { v: 1 }, { dur: 2.2, delay: 1.3 }),
        S.set(o, { v: 2.2 }, { dur: 1.5, delay: 3.6 }), S.write(tSl, { delay: 3.7 })], { wait: 1 });
    S.step('Vẽ sức chống cắt $\\tau_f$ theo $\\sigma$: là <b>đường thẳng</b> — tiêu chuẩn Mohr–Coulomb $\\tau_f = c + \\sigma\\tan\\varphi$. Cắt trục đứng tại lực dính $c$, nghiêng góc $\\varphi$.',
      [S.fadeOut([gl, blk, aN, tN, aT, tT, tSl], { dur: 0.6 }), S.create([axX, axY], { delay: 0.7 }), S.write(lX, { delay: 1 }), S.write(lY, { delay: 1 }), S.create(line1, { delay: 1.3, dur: 1.6 }), S.write(lt1, { delay: 2.5 }),
        S.create(pc, { delay: 2.2 }), S.write(tc, { delay: 2.4 }), S.create(dash, { delay: 2.8 }), S.create(ang, { delay: 3 })], { wait: 1 });
    S.step('Với $c = ' + S.fmt(c, 1) + '$ kPa, $\\varphi = ' + S.fmt(phi, 2) + '^\\circ$ (lớp cát pha), tại $\\sigma = ' + sg + '$ kPa: $\\tau_f = ' + S.fmt(c, 1) + ' + ' + sg + '\\tan' + S.fmt(phi, 2) + '^\\circ = ' + S.fmt(tf, 1) + '$ kPa.',
      [S.create(sdv), S.create(sp, { delay: 0.5 }), S.write(stx, { delay: 0.7 })], { wait: 1 });
    S.step('<b>Cát</b> (đất rời): $c \\approx 0$, đường đi qua gốc, sức chống cắt chủ yếu do ma sát. <b>Sét</b> (đất dính): $c$ lớn, sức chống cắt còn nhờ lực dính.',
      [S.create(line2), S.write(lt2, { delay: 0.8 }), S.create(line3, { delay: 1.2 }), S.write(lt3, { delay: 2 })], { wait: 1 });
    S.step('Sang <b>các pha</b>: đất gồm hạt rắn (cam), nước (xanh dương) và khí trong lỗ rỗng. Lấy thể tích hạt $V_s = 1$, thể tích lỗ rỗng chính là <b>hệ số rỗng</b> $e$.',
      [S.fadeOut([axX, axY, lX, lY, line1, lt1, pc, tc, ang, dash, sdv, sp, stx, line2, lt2, line3, lt3], { dur: 0.7 }), S.create(solid, { delay: 0.8 }), S.write(tS, { delay: 1 }), S.fadeIn(tHat, { delay: 1 }),
        S.create(water, { delay: 1.3 }), S.create(air, { delay: 1.6 }), S.fadeIn([tW, tA], { delay: 1.8 }), S.write(tVv, { delay: 2 })], { wait: 1 });
    S.step('Đất càng <b>chặt</b>, hạt càng xích lại, $e$ càng nhỏ. Quy ước: $e \\le 0{,}7$ đất tốt, $0{,}7 - 0{,}8$ trung bình, $> 0{,}8$ yếu.',
      [S.create([z1, z2, z3], { delay: 0.2 }), S.fadeIn(zt, { delay: 0.5 }), S.fadeIn(zn, { delay: 0.5 }), S.write(ztit, { delay: 0.5 }), S.create(mk, { delay: 0.8 }), S.set(ev, { v: e }, { dur: 2.6, delay: 1 }), S.write(eText, { delay: 3.2 })], { wait: 1 });
    S.step('Từ số liệu hố khoan ($\\gamma = ' + S.fmt(gam, 3) + '$ g/cm³, $\\Delta = ' + S.fmt(Dl, 2) + '$, $W = ' + S.fmt(W * 100, 1) + '\\%$) tính được $e = ' + S.fmt(e, 3) + '$, độ rỗng $n$, độ bão hòa $G$, dung trọng bão hòa $\\gamma_{sat}$.',
      [S.fadeOut([z1, z2, z3, zt, zn, mk, ztit, eText].concat([]), { dur: 0.5 }), S.write(fe, { delay: 0.6 }), S.write(fn, { delay: 1.4 }), S.write(fG, { delay: 2.1 }), S.write(fg, { delay: 2.8 })], { wait: 1 });
    S.step('Tóm lại: <b>sức chống cắt</b> $\\tau_f = c + \\sigma\\tan\\varphi$ và <b>hệ số rỗng</b> $e$ cho biết đất yếu hay tốt, là hai chỉ tiêu đầu tiên đọc ở hồ sơ địa chất.',
      [S.indicate(fe, { dur: 1.2 }), S.indicate(fg, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
