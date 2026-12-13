/* Hoạt hình ch03 bài 3: điện trở R = ρL/A và định luật Ohm — đồ thị I–U */
GeoAnim.register('ch03_dinh_luat_ohm', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Uv = 12;
    var Lt = S.value(2), At = S.value(0.5), rho = S.value(110);      // m, mm², 10^-8 Ω·m (nicrom)
    function R() { return rho.s.v * 1e-8 * Lt.s.v / (At.s.v * 1e-6); }
    function sci(x, d) { var k = Math.floor(Math.log10(x)), m = x / Math.pow(10, k); return S.fmt(m, d) + '\\cdot 10^{' + k + '}'; }
    function hh() { return 0.65 * Math.sqrt(At.s.v / 0.5); }
    var wire = S.polygon(function () { var x1 = -7.5 + 1.6 * Lt.s.v, h = hh(); return [[-7.5, 0.6 - h], [x1, 0.6 - h], [x1, 0.6 + h], [-7.5, 0.6 + h]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 });
    var brk = S.segment([-7.5, -0.9], function () { return [-7.5 + 1.6 * Lt.s.v, -0.9]; }, { color: K.yellow, width: 2.5 });
    var Ll = S.tex(function () { return [-7.5 + 0.8 * Lt.s.v, -1.5]; }, function () { return 'L = ' + S.fmt(Lt.s.v, 1) + '\\ \\text{m}'; }, { color: K.yellow, size: 0.9 });
    var Al = S.tex([-7.5 + 0.0, 2.5], function () { return 'A = ' + S.fmt(At.s.v, 2) + '\\ \\text{mm}^2'; }, { color: K.blue, size: 0.9, anchor: 'left' });
    var vl = S.arrow([-7.8, 0.6], [-7.5, 0.6], { color: K.orange, width: 3 });
    var def = S.tex([-3.6, 3.95], 'R = \\dfrac{U}{I},\\qquad 1\\ \\Omega = 1\\ \\text{V/A}', { color: K.white, size: 1.1 });
    var form = S.tex([-3.6, 3.95], 'R = \\rho\\,\\dfrac{L}{A}', { color: K.yellow, size: 1.3 });
    var vals = S.tex([-3.6, -3.0], function () { return '\\rho = ' + sci(rho.s.v * 1e-8, 2) + '\\ \\Omega\\text{m}'; }, { color: K.pink, size: 0.9 });
    var res = S.tex([-3.6, -4.0], function () { var r = R(); return 'R = ' + (r < 0.1 ? S.fmt(r, 3) : S.fmt(r, 2)) + '\\ \\Omega,\\quad I = \\dfrac{12}{R} = ' + S.fmt(Uv / r, 2) + '\\ \\text{A}'; }, { color: K.yellow, size: 1.0 });
    var gx = function (U) { return 2.6 + 0.4 * U; }, gy = function (I) { return -3 + I; };
    var ax1 = S.arrow([2.6, -3], [7.9, -3], { color: K.grey, width: 2 }), ax2 = S.arrow([2.6, -3], [2.6, 3.6], { color: K.grey, width: 2 });
    var aU = S.tex([5.2, -3.6], 'U\\ (\\text{V})', { color: K.green, size: 0.9 }), aI = S.tex([2.0, 3.9], 'I\\ (\\text{A})', { color: K.orange, size: 0.9 });
    var ut = S.value(0);
    var line = S.segment([gx(0), gy(0)], function () { var r = R(), Um = Math.min(12, 5.8 * r); return [gx(Um), gy(Um / r)]; }, { color: K.purple, width: 3.5 });
    var pt = S.point(function () { return [gx(ut.s.v), gy(ut.s.v / R())]; }, { color: K.yellow, r: 7 });
    var drop = S.segment(function () { return [gx(ut.s.v), gy(ut.s.v / R())]; }, function () { return [gx(ut.s.v), -3]; }, { color: K.green, dash: 5, width: 2 });
    var Ut = S.tex([5.2, 3.0], function () { return 'U = ' + S.fmt(ut.s.v, 1) + '\\ \\text{V}\\ \\Rightarrow\\ I = ' + S.fmt(ut.s.v / R(), 2) + '\\ \\text{A}'; }, { color: K.white, size: 0.85 });
    var R0 = 1.10e-6 * 2 / 0.5e-6;
    var curve = S.path(S.circlePts ? (function () { var p = [], i; for (i = 0; i <= 60; i++) { var U = 12 * i / 60; p.push([gx(U), gy(U / (R0 * (1 + 0.1 * U)))]); } return p; })() : [], { color: K.orange, width: 3.5 });
    var leg1 = S.text([2.9, 2.0], 'dây nicrom: <b>ohmic</b>, $R$ không đổi', { color: K.purple, size: 0.8, anchor: 'left' });
    var leg2 = S.text([2.9, 1.3], 'bóng đèn: $R$ tăng khi nóng', { color: K.orange, size: 0.8, anchor: 'left' });
    var sum = S.tex([-3.6, 3.95], 'I = \\dfrac{U}{R},\\qquad R = \\rho\\,\\dfrac{L}{A}', { color: K.yellow, size: 1.2 });
    var ratio = 110 / 1.68;
    S.step('Một dây dẫn đặt vào hiệu điện thế $U$ thì có dòng $I$ chạy qua. <b>Điện trở</b> đo mức cản trở dòng: $R = U/I$, đơn vị ôm.',
      [S.create(wire, { dur: 1.2 }), S.create(brk, { delay: 0.8 }), S.fadeIn([Ll, Al], { delay: 1 }), S.write(def, { delay: 0.6 }), S.fadeIn([vals, res], { delay: 1.5 })]);
    S.step('Dây <b>dài gấp đôi</b>: electron phải đi quãng đường dài gấp đôi, điện trở gấp đôi. $R$ tỉ lệ thuận với $L$.',
      [S.set(Lt, { v: 4 }, { dur: 2.5 })], { wait: 1 });
    S.step('Dây <b>to gấp đôi tiết diện</b> (đưa $L$ về $2$ m): nhiều lối đi hơn, điện trở giảm một nửa. $R$ tỉ lệ nghịch với $A$.',
      [S.set(Lt, { v: 2 }, { dur: 1.2 }), S.set(At, { v: 1.0 }, { dur: 2.5, delay: 1.6 })], { wait: 1 });
    S.step('Gộp lại: $R = \\rho \\dfrac{L}{A}$, với $\\rho$ là <b>điện trở suất</b> của vật liệu (nicrom $1{,}10\\cdot10^{-6}\\ \\Omega\\text{m}$). Trả $A$ về $0{,}50$ mm².',
      [S.fadeOut(def, { dur: 0.4 }), S.write(form, { delay: 0.5 }), S.set(At, { v: 0.5 }, { dur: 1.5, delay: 0.5 })], { wait: 1 });
    S.step('Đổi sang <b>đồng</b> ($\\rho = 1{,}68\\cdot10^{-8}\\ \\Omega\\text{m}$): điện trở giảm khoảng ' + Math.round(ratio) + ' lần, dòng tăng vọt.',
      [S.set(rho, { v: 1.68 }, { dur: 3 })], { wait: 1 });
    S.step('Quay lại dây nicrom và tăng $U$ từ $0$ đến $12$ V: điểm $(U; I)$ chạy trên <b>đường thẳng qua gốc</b>, hệ số góc $1/R$. Đó là định luật Ohm.',
      [S.set(rho, { v: 110 }, { dur: 1 }), S.create([ax1, ax2], { delay: 0.6 }), S.fadeIn([aU, aI], { delay: 1 }), S.create(line, { delay: 1.2 }), S.create([pt, drop], { delay: 1.6 }), S.fadeIn(Ut, { delay: 1.8 }), S.set(ut, { v: 12 }, { dur: 4, delay: 2, ease: 'inOut' })]);
    S.step('Không phải vật nào cũng vậy: <b>bóng đèn dây tóc</b> nóng lên khi $U$ tăng, $R$ tăng nên đồ thị cong dần (không ohmic).',
      [S.fadeIn([leg1, leg2]), S.create(curve, { dur: 2, delay: 0.3 })], { wait: 1 });
    S.step('Tổng kết: $R = \\rho L/A$ phụ thuộc hình dạng và vật liệu; với vật dẫn ohmic, $I = U/R$ với $R$ không đổi.',
      [S.fadeOut(form, { dur: 0.4 }), S.write(sum, { delay: 0.5 }), S.indicate(sum, { delay: 1.6, dur: 1.2 }), S.indicate(line, { delay: 1.6 })], { wait: 1.5 });
  }
});
