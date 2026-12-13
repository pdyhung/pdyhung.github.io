/* Hoạt hình ch07 b1: sức kháng uốn mặt cắt chữ nhật — biến dạng, khối ứng suất, cân bằng C = T */
GeoAnim.register('ch07_chiu_uon', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 300, h = 600, ds = 60, As = 1500, fc = 30, fy = 400, d = h - ds;
    var b1 = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * (fc - 28) / 7);
    var cEq = As * fy / (0.85 * fc * b) / b1, aEq = b1 * cEq;
    var etEq = 0.003 * (d - cEq) / cEq, Mn = As * fy * (d - aEq / 2) / 1e6, phiMn = 0.9 * Mn;
    var Mcr = 0.63 * Math.sqrt(fc) * b * h * h / 6 / 1e6, Mmin = 1.2 * Mcr;
    var k = 0.01, top = 4, x0 = -2.4, sL = -7.4, sR = sL + b * k;
    function Y(mm) { return top - k * mm; }
    var cv = S.value(150);
    function aOf() { return b1 * cv.s.v; }
    function Cf() { return 0.85 * fc * b * aOf() / 1000; }
    var Tf = As * fy / 1000, fs = 0.0028;

    var sec = S.polygon([[sL, Y(0)], [sR, Y(0)], [sR, Y(h)], [sL, Y(h)]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var bars = [], i;
    for (i = 0; i < 3; i++) bars.push(S.point([sL + 0.5 + i * (b * k - 1) / 2, Y(d)], { color: K.orange, r: 7 }));
    var lb = S.tex([(sL + sR) / 2, Y(0) + 0.45], 'b = ' + b, { color: K.white, size: 0.8 });
    var lh = S.tex([sR + 0.1, Y(h) + 0.45], 'h = ' + h, { color: K.white, size: 0.8, anchor: 'left' });
    var lAs = S.tex([(sL + sR) / 2, Y(h) - 0.5], 'A_s', { color: K.orange, size: 0.9 });

    var axis = S.segment([x0, Y(0)], [x0, Y(h)], { color: K.grey, width: 2 });
    var strain = S.polygon(function () {
      var c = cv.s.v, w = 0.6 * (d - c) / c;
      return [[x0, Y(0)], [x0 - 0.6, Y(0)], [x0 + w, Y(d)], [x0, Y(d)]];
    }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2.5 });
    var na = S.segment(function () { return [sL - 0.3, Y(cv.s.v)]; }, function () { return [x0 + 0.1, Y(cv.s.v)]; }, { color: K.yellow, width: 2, dash: 8 });
    var lc = S.tex(function () { return [x0 + 0.45, (Y(0) + Y(cv.s.v)) / 2]; }, 'c', { color: K.yellow, size: 0.9 });
    var lecu = S.tex([x0 - 0.35, Y(0) + 0.45], '\\varepsilon_{cu}=0{,}003', { color: K.purple, size: 0.75 });
    var let_ = S.tex(function () { var c = cv.s.v; return [x0 + 0.6 * (d - c) / c + 0.2, Y(d) - 0.5]; },
      function () { var c = cv.s.v; return '\\varepsilon_t=' + S.fmt(0.003 * (d - c) / c, 4); }, { color: K.purple, size: 0.75 });

    var bx0 = 1.9, bx1 = 3.5;
    var block = S.polygon(function () { return [[bx0, Y(0)], [bx1, Y(0)], [bx1, Y(aOf())], [bx0, Y(aOf())]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var lfc = S.tex([(bx0 + bx1) / 2, Y(0) + 0.45], "0{,}85f'_c", { color: K.blue, size: 0.75 });
    var la = S.tex(function () { return [bx0 - 0.15, Y(aOf() / 2)]; }, 'a', { color: K.blue, size: 0.85, anchor: 'right' });
    var arC = S.arrow(function () { return [bx1 + 0.2 + Cf() * 0.0035, Y(aOf() / 2)]; }, function () { return [bx1 + 0.2, Y(aOf() / 2)]; }, { color: K.blue, width: 4 });
    var arT = S.arrow([bx1 + 0.2, Y(d)], [bx1 + 0.2 + Tf * 0.0035, Y(d)], { color: K.orange, width: 4 });
    var lC = S.tex(function () { return [bx1 + 0.35 + Cf() * 0.0035 + 0.2, Y(aOf() / 2)]; }, 'C', { color: K.blue, size: 0.9 });
    var lT = S.tex([bx1 + 0.55 + Tf * 0.0035, Y(d)], 'T = A_s f_y', { color: K.orange, size: 0.85, anchor: 'left' });
    var dimz = S.segment(function () { return [bx0 - 0.5, Y(aOf() / 2)]; }, [bx0 - 0.5, Y(d)], { color: K.green, width: 3 });
    var lz = S.tex(function () { return [bx0 - 0.65, (Y(aOf() / 2) + Y(d)) / 2]; }, 'd - a/2', { color: K.green, size: 0.8, anchor: 'right' });

    var e1 = S.tex([0, -3.2], 'a = \\dfrac{A_s f_y}{0{,}85 f\'_c\\, b} = ' + S.fmt(aEq, 1) + '\\ \\mathrm{mm}', { size: 1.0 });
    var e2 = S.tex([0, -3.2], 'M_n = A_s f_y\\Big(d - \\dfrac a2\\Big) = ' + S.fmt(Mn, 1) + '\\ \\mathrm{kN\\cdot m}', { size: 1.0, color: K.yellow });
    var e3 = S.tex([0, -4.2], '\\varepsilon_t = ' + S.fmt(etEq, 4) + ' \\ge 0{,}005 \\Rightarrow \\varphi = 0{,}9,\\ \\ \\varphi M_n = ' + S.fmt(phiMn, 1), { size: 0.95, color: K.green });
    var e4 = S.tex([0, -4.2], '\\varphi M_n = ' + S.fmt(phiMn, 1) + ' \\ge \\min(1{,}2M_{cr};\\,1{,}33M_u),\\ \\ 1{,}2M_{cr} = ' + S.fmt(Mmin, 1), { size: 0.9, color: K.green });
    var sum = S.tex([0, -4.2], 'M_r = \\varphi M_n \\ge M_u', { size: 1.4, color: K.yellow });

    S.step('Một dầm chịu uốn: mặt cắt chữ nhật $b \\times h$, thép chịu kéo $A_s$ nằm gần đáy, cách mép nén $d = h - d_s$.',
      [S.create(sec, { dur: 1.2 }), S.lag(bars.map(function (p) { return S.create(p); }), 0.2, 0.8), S.write(lb), S.write(lh, { delay: 0.2 }), S.write(lAs, { delay: 0.6 })]);
    S.step('Giả thiết <b>mặt cắt phẳng giữ phẳng</b>: biến dạng thay đổi tuyến tính, bê tông mép nén đạt $\\varepsilon_{cu} = 0{,}003$, trục trung hòa cách mép nén $c$.',
      [S.create(axis), S.create(strain, { delay: 0.4, dur: 1.2 }), S.create(na, { delay: 0.6 }), S.write(lc, { delay: 1 }), S.write(lecu, { delay: 1 }), S.write(let_, { delay: 1.2 })]);
    S.step('Bỏ bê tông chịu kéo; vùng nén thay bằng <b>khối chữ nhật</b> ứng suất $0{,}85f\'_c$ cao $a = \\beta_1 c$. Hợp lực nén $C$ và lực kéo $T = A_s f_y$ tạo thành một ngẫu lực.',
      [S.create(block), S.write(lfc, { delay: 0.5 }), S.write(la, { delay: 0.6 }), S.create(arC, { delay: 0.9 }), S.create(arT, { delay: 1.1 }), S.write(lC, { delay: 1.3 }), S.write(lT, { delay: 1.4 })]);
    S.step('Hai lực phải cân bằng $C = T$. Với $c$ đang chọn thử thì $C$ lớn hơn $T$: trục trung hòa chưa đúng, ta hạ $c$ xuống cho đến khi hai mũi tên bằng nhau.',
      [S.set(cv, { v: cEq }, { dur: 3, ease: 'inOut' }), S.write(e1, { delay: 2.4 })], { wait: 1 });
    S.step('Cánh tay đòn giữa $C$ và $T$ là $d - a/2$, nên <b>$M_n = A_s f_y (d - a/2)$</b>.',
      [S.create(dimz), S.write(lz, { delay: 0.4 }), S.fadeOut(e1, { delay: 1 }), S.write(e2, { delay: 1.4 })]);
    S.step('Kiểm tra biến dạng thép kéo: $\\varepsilon_t \\ge 0{,}005$ nên mặt cắt <b>khống chế kéo</b> (dẻo, báo hiệu trước khi phá hoại), hệ số $\\varphi = 0{,}9$.',
      [S.indicate(let_, { dur: 1.2 }), S.write(e3, { delay: 0.8 })]);
    S.step('Cuối cùng là cốt thép tối thiểu: $\\varphi M_n$ phải vượt $\\min(1{,}2 M_{cr};\\,1{,}33 M_u)$ để dầm không giòn ngay khi bê tông nứt.',
      [S.fadeOut(e3), S.write(e4, { delay: 0.6 })]);
    S.step('<b>Tổng kết:</b> cân bằng $C = T$ cho $a$, nhân cánh tay đòn cho $M_n$, nhân $\\varphi$ cho sức kháng; yêu cầu $M_r = \\varphi M_n \\ge M_u$.',
      [S.fadeOut([e2, e4]), S.write(sum, { delay: 0.5 }), S.indicate(sum, { delay: 1.4 })], { wait: 1.5 });
  }
});
