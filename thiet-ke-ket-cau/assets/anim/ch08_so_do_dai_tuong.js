/* Hoạt hình ch08 bài 1: dải tường 1 m, sơ đồ hầm (ngàm chân - khớp đỉnh) và hồ bơi (công xôn) */
GeoAnim.register('ch08_so_do_dai_tuong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var i;
    // ---- số liệu (kN, m) ----
    var gam = 18, h = 2.5, p = gam * h;                    // p = 45 kN/m
    var R = p * h / 10, V = 0.4 * p * h, W = p * h / 2;    // phản lực đỉnh, lực cắt chân, hợp lực
    var Mg = p * h * h / 15, Mc = p * h * h / 6;           // moment chân: hầm / công xôn
    var zm = Math.sqrt(2 * R / gam), Mn = R * zm - gam * zm * zm * zm / 6;   // moment nhịp lớn nhất
    var sy = 1.4, top = 1.3, base = top - h * sy, TH = h * sy;
    var sc = 0.07;                                        // đơn vị vẽ trên mỗi kN.m/m
    // ---- 1. tường dài và dải 1 m (hình chiếu xiên) ----
    var ox = 1.0, oy = 0.7;
    var wFront = S.polygon(rect(-6, base, 5, top), { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 2.5 });
    var wTop = S.polygon([[-6, top], [5, top], [5 + ox, top + oy], [-6 + ox, top + oy]], { color: K.grey, fill: K.grey, fillOpacity: 0.1, width: 2 });
    var wSide = S.polygon([[5, base], [5, top], [5 + ox, top + oy], [5 + ox, base + oy]], { color: K.grey, fill: K.grey, fillOpacity: 0.28, width: 2 });
    var sFront = S.polygon(rect(-0.7, base, 0.7, top), { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 3 });
    var sTop = S.polygon([[-0.7, top], [0.7, top], [0.7 + ox, top + oy], [-0.7 + ox, top + oy]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 2 });
    var bArr = S.arrow([-0.7, base - 0.35], [0.7, base - 0.35], { color: K.yellow, width: 2.5 });
    var bArr2 = S.arrow([0.7, base - 0.35], [-0.7, base - 0.35], { color: K.yellow, width: 2.5 });
    var bLab = S.tex([0, base - 0.85], 'b = 1\\ \\mathrm{m}', { color: K.yellow, size: 0.95 });
    var tLab = S.tex([-3.4, 3.3], 't = 200\\ \\mathrm{mm},\\ \\text{B20}', { color: K.text, size: 0.9 });
    var hArr = S.arrow([-6.5, base], [-6.5, top], { color: K.white, width: 2 });
    var hLab = S.tex([-7.1, (base + top) / 2], 'h = 2{,}5', { color: K.white, size: 0.85 });
    // ---- panel A: tường hầm ----
    var ax = -4.2, bx = 2.6;                                   // trục tường hai panel
    function panel(cx) {
      var o = {};
      o.wall = S.polygon(rect(cx - 0.15, base, cx + 0.15, top), { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
      o.foot = S.polygon(rect(cx - 0.9, base - 0.4, cx + 0.9, base), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
      o.tri = S.polygon([[cx + 0.15, top], [cx + 0.15, base], [cx + 2.15, base]], { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 });
      o.arrs = [];
      for (i = 1; i <= 5; i++) {
        var xi = i / 5, yy = top - xi * TH;
        o.arrs.push(S.arrow([cx + 0.15 + 2 * xi, yy], [cx + 0.2, yy], { color: K.orange, width: 2.5 }));
      }
      return o;
    }
    var A = panel(ax), B = panel(bx);
    var tA = S.text([ax, 4.2], 'Tường tầng hầm', { color: K.text, size: 0.9 });
    var tB = S.text([bx + 1, 4.2], 'Tường hồ bơi', { color: K.text, size: 0.9 });
    var pA = S.tex([ax + 1.5, 2.55], 'p = \\gamma h = 18\\times2{,}5 = ' + S.fmt(p, 0) + '\\ \\mathrm{kN/m}', { color: K.orange, size: 0.85 });
    var pB = S.tex([bx + 2.3, 2.55], 'p = ' + S.fmt(p, 0) + '\\ \\mathrm{kN/m}', { color: K.orange, size: 0.85 });
    // liên kết
    var slab = S.polygon(rect(ax - 1.8, top, ax + 0.15, top + 0.3), { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2.5 });
    var hinge = S.point([ax, top], { color: K.teal, r: 7 });
    var lSlab = S.text([ax - 0.9, top + 0.8], 'sàn nắp: khớp', { color: K.teal, size: 0.75 });
    var lFixA = S.text([ax - 2.1, base - 0.55], 'ngàm', { color: K.teal, size: 0.8 });
    var lFixB = S.text([bx - 2.1, base - 0.55], 'ngàm', { color: K.teal, size: 0.8 });
    var lFree = S.text([bx - 0.2, top + 0.6], 'đỉnh tự do', { color: K.teal, size: 0.8 });
    var fixA = S.polygon(rect(ax - 1.3, base - 0.75, ax + 1.3, base - 0.4), { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2.5 });
    var fixB = S.polygon(rect(bx - 1.3, base - 0.75, bx + 1.3, base - 0.4), { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2.5 });
    // dạng biến dạng (phóng đại)
    function fA(x) { return x * x * x / 60 - Math.pow(x, 5) / 120 - x / 120; }
    function fB(x) { return Math.pow(x, 5) / 120 - x / 24 + 1 / 30; }
    var fAmax = 0; for (i = 0; i <= 100; i++) fAmax = Math.max(fAmax, Math.abs(fA(i / 100)));
    var dA = S.value(0), dB = S.value(0);
    function curve(cx, f, k, d) {
      return function () { var a = []; for (var j = 0; j <= 30; j++) { var x = j / 30; a.push([cx + k * d.s.v * f(x), top - x * TH]); } return a; };
    }
    var defA = S.polyline(curve(ax, fA, 0.5 / fAmax, dA), { color: K.green, width: 3, dash: 8 });
    var defB = S.polyline(curve(bx, fB, -0.9 / fB(0), dB), { color: K.green, width: 3, dash: 8 });
    // kết quả hầm
    var rA = S.tex([ax - 2.1, top - 0.9], 'R = \\dfrac{ph}{10} = ' + S.fmt(R, 2), { color: K.green, size: 0.8 });
    var vA = S.tex([ax + 3.3, base + 0.4], 'V = 0{,}4ph = ' + S.fmt(V, 0), { color: K.blue, size: 0.8 });
    // biểu đồ moment
    var mt = S.value(0), mu = S.value(0);
    function Mhamz(x) { var z = x * h; return R * z - gam * z * z * z / 6; }   // >0: căng phía xa đất
    function Mcx(x) { var z = x * h; return -gam * z * z * z / 6; }
    function mpts(cx, f, k) {
      return function () { var a = [[cx, top]]; for (var j = 0; j <= 40; j++) { var x = j / 40; a.push([cx - f(x) * sc * k.s.v, top - x * TH]); } a.push([cx, base]); return a; };
    }
    var mA = S.polygon(mpts(ax, Mhamz, mt), { color: K.red, fill: K.red, fillOpacity: 0.22, width: 3 });
    var mB = S.polygon(mpts(bx, Mcx, mu), { color: K.red, fill: K.red, fillOpacity: 0.22, width: 3 });
    var mgA = S.tex([ax + 0.3, base - 1.5], 'M_g = ph^2/15 = ' + S.fmt(Mg, 2), { color: K.red, size: 0.85 });
    var mnA = S.tex([ax - 1.7, top - zm * sy + 0.9], 'M_n \\approx ' + S.fmt(Mn, 2), { color: K.red, size: 0.8 });
    var mgB = S.tex([bx + 0.6, base - 1.5], 'M = ph^2/6 = ' + S.fmt(Mc, 2), { color: K.red, size: 0.85 });
    var cmp = S.tex([(ax + bx) / 2, -4.35], S.fmt(Mc, 2) + ' / ' + S.fmt(Mg, 2) + ' = ' + S.fmt(Mc / Mg, 1) + '\\ \\text{lần}', { color: K.yellow, size: 1.05 });
    var unit = S.text([0, 3.6], 'moment tính theo kN·m trên mỗi mét bề rộng', { color: K.muted, size: 0.7 });

    S.step('Tường hầm dài, áp lực đất đều theo phương ngang. Ta chỉ cần cắt một <b>dải rộng 1 m</b>, dày 200 mm, rồi tính nó như một dầm đứng.',
      [S.create(wFront, { dur: 1.2 }), S.create(wTop, { delay: 0.5 }), S.create(wSide, { delay: 0.7 }), S.create(sFront, { delay: 1.4 }), S.create(sTop, { delay: 1.6 }),
        S.create([bArr, bArr2], { delay: 2 }), S.write(bLab, { delay: 2.2 }), S.write(tLab, { delay: 2.4 })]);
    S.step('Dải tường là thanh đứng cao $h = 2{,}5$ m. Đất đẩy vào tường một áp lực <b>tam giác</b>: bằng 0 ở đỉnh, lớn nhất ở chân $p = \\gamma h = 18\\times2{,}5 = 45$ kN/m.',
      [S.fadeOut([wFront, wTop, wSide, sFront, sTop, bArr, bArr2, bLab, tLab], { dur: 0.6 }), S.create([A.wall, A.foot], { delay: 0.7 }), S.write(tA, { delay: 0.9 }),
        S.create(hArr, { delay: 0.9 }), S.write(hLab, { delay: 1.1 }), S.create(A.tri, { delay: 1.4 }), S.lag(S.create(A.arrs), 0.12, 1.8), S.write(pA, { delay: 2.4 })]);
    S.step('Tầng hầm có <b>sàn nắp</b>: đỉnh tường bị ngăn chuyển vị ngang nhưng vẫn xoay được (<b>khớp</b>); chân tường <b>ngàm</b> vào dầm móng. Tường võng ra như nét đứt xanh.',
      [S.fadeOut(hArr), S.fadeOut(hLab), S.create([slab, fixA], { delay: 0.3 }), S.create(hinge, { delay: 0.5 }), S.write(lSlab, { delay: 0.6 }), S.write(lFixA, { delay: 0.8 }),
        S.create(defA, { delay: 1.2 }), S.set(dA, { v: 1 }, { delay: 1.2, dur: 1.4 })]);
    S.step('Giải sơ đồ này ra: phản lực ở đỉnh $R = \\dfrac{ph}{10} = ' + S.fmt(R, 2) + '$ kN/m và lực cắt chân $V = 0{,}4ph = ' + S.fmt(V, 0) + '$ kN/m. Tổng $R + V = \\dfrac{ph}{2} = ' + S.fmt(W, 2) + '$ chính là hợp lực của tải tam giác.',
      [S.write(rA), S.write(vA, { delay: 0.8 })]);
    S.step('Biểu đồ moment: <b>moment chân</b> $M_g = \\dfrac{ph^2}{15} = ' + S.fmt(Mg, 2) + '$ kN·m/m căng phía đất; moment nhịp chỉ $M_n \\approx ' + S.fmt(Mn, 2) + '$ ở khoảng $0{,}447h$ kể từ đỉnh, căng phía đối diện.',
      [S.fadeOut([A.tri, A.arrs, rA, vA, defA, pA], { dur: 0.6 }), S.create(mA, { delay: 0.5 }), S.set(mt, { v: 1 }, { delay: 0.6, dur: 1.8 }), S.write(mgA, { delay: 2 }), S.write(mnA, { delay: 2.4 }), S.write(unit, { delay: 0.8 })]);
    S.step('Hồ bơi không có sàn nắp: đỉnh <b>tự do</b>, tường là <b>công xôn</b>. Với cùng chiều cao và cùng áp lực $p = 45$ kN/m, tường oằn ra nhiều hơn hẳn.',
      [S.write(tB), S.create([B.wall, B.foot], { delay: 0.3 }), S.create(B.tri, { delay: 0.8 }), S.lag(S.create(B.arrs), 0.1, 1.1), S.write(pB, { delay: 1.6 }),
        S.create(fixB, { delay: 1.2 }), S.write(lFixB, { delay: 1.4 }), S.write(lFree, { delay: 1.6 }), S.create(defB, { delay: 2 }), S.set(dB, { v: 1 }, { delay: 2, dur: 1.4 })]);
    S.step('Moment công xôn lớn nhất ở chân: $M = \\dfrac{ph^2}{6} = ' + S.fmt(Mc, 2) + '$ kN·m/m, và chỗ nào cũng cùng một phía căng.',
      [S.fadeOut([B.tri, B.arrs, pB, defB], { dur: 0.6 }), S.create(mB, { delay: 0.5 }), S.set(mu, { v: 1 }, { delay: 0.6, dur: 1.8 }), S.write(mgB, { delay: 2 })]);
    S.step('So sánh: moment chân công xôn lớn gấp <b>' + S.fmt(Mc / Mg, 1).replace('{,}', ',') + ' lần</b> tường hầm có sàn nắp. Vì thế sàn nắp phải thi công xong trước khi lấp đất.',
      [S.write(cmp), S.indicate([mgA, mgB], { dur: 1.2, delay: 0.8 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> dải 1 m, dày 200. Hầm (ngàm chân, khớp đỉnh): $M_g = ph^2/15$. Hồ bơi (công xôn): $M = ph^2/6$. Moment lớn nhất luôn ở chân tường.',
      [S.indicate(cmp, { dur: 1.2 })], { wait: 1.5 });
  }
});
