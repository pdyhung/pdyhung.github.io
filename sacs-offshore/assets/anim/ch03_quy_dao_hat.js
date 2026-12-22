/* Hoạt hình ch03 bài 2: sóng Airy truyền đi, hạt nước chạy trên quỹ đạo kín, quỹ đạo nhỏ dần theo độ sâu.
   Toạ độ cảnh: một chiều dài sóng L = 10 đơn vị, độ sâu d = 3 (d/L = 0,3: nước trung gian), biên độ phóng đại A = 0,6.
   Dịch chuyển hạt: ξ = −A·ch/sh·sin(kx − ωt), ζ = A·sh/sh·cos(kx − ωt) (ch = cosh k(z+d), sh = sinh k(z+d), chia sinh kd). */
GeoAnim.register('ch03_quy_dao_hat', {
  bbox: [-8.2, 3.2, 8.2, -4.6],
  build: function (S, K) {
    var Lw = 10, k = 2 * Math.PI / Lw, d = 3, A = 0.6, skd = Math.sinh(k * d), p = S.value(0);
    function eta(x) { return A * Math.cos(k * x - p.s.v); }
    function hA(z) { return A * Math.cosh(k * (z + d)) / skd; }
    function vA(z) { return A * Math.sinh(k * (z + d)) / skd; }
    function pos(x0, z0) { var ph = k * x0 - p.s.v; return [x0 - hA(z0) * Math.sin(ph), z0 + vA(z0) * Math.cos(ph)]; }
    var sea = S.polygon(function () {
      var pts = []; for (var i = 0; i <= 120; i++) { var x = -7.5 + 15 * i / 120; pts.push([x, eta(x)]); }
      return pts.concat([[7.5, -d], [-7.5, -d]]);
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3 });
    var swl = S.segment([-7.5, 0], [7.5, 0], { color: K.grey, width: 1.5, dash: 6 });
    var bed = S.segment([-7.5, -d], [7.5, -d], { color: K.grey, width: 4 });
    var dir = S.arrow([-2, 2.2], [2, 2.2], { color: K.yellow, width: 3 });
    var tDir = S.text([0, 2.75], 'sóng truyền, vận tốc $c = L/T$', { color: K.yellow, size: 0.8 });
    var tL = S.text([-5, -3.6], 'đáy biển, $d/L = 0{,}3$', { color: K.grey, size: 0.75 });
    var xs = [-5, 0, 5], zs = [0, -0.9, -1.8, -2.7], dots = [], orbs = [], arrs = [];
    xs.forEach(function (x0) {
      zs.forEach(function (z0) {
        orbs.push(S.polygon(function () {
          var pts = []; for (var i = 0; i <= 48; i++) { var t = 2 * Math.PI * i / 48; pts.push([x0 + hA(z0) * Math.cos(t), z0 + vA(z0) * Math.sin(t)]); }
          return pts;
        }, { color: K.teal, width: 1.5, dash: 4 }));
        dots.push(S.point(function () { return pos(x0, z0); }, { color: K.orange, r: 6 }));
        arrs.push(S.arrow(function () { return pos(x0, z0); }, function () {
          var q = pos(x0, z0), ph = k * x0 - p.s.v, s = 1.6;
          return [q[0] + s * hA(z0) * Math.cos(ph), q[1] + s * vA(z0) * Math.sin(ph)];
        }, { color: K.red, width: 2.5 }));
      });
    });
    var fU = S.tex([0, -4.15], 'u = \\dfrac{H}{2}\\,\\omega\\,\\dfrac{\\cosh k(z+d)}{\\sinh kd}\\cos(kx - \\omega t)', { color: K.white, size: 0.85 });
    S.step('Mặt nước dao động hình sin quanh mực nước tĩnh. Khoảng cách giữa hai đỉnh là chiều dài sóng $L$; chênh lệch đỉnh và bụng là chiều cao sóng $H$.',
      [S.create(bed), S.create(swl, { delay: 0.3 }), S.create(sea, { delay: 0.6 })], { wait: 0.5 });
    S.step('Sóng truyền sang phải. Hình dạng chạy đi với vận tốc $c = L/T$, nhưng khối nước không bị cuốn theo.',
      [S.create(dir), S.write(tDir, { delay: 0.3 }), S.set(p, { v: 4 * Math.PI }, { dur: 6, ease: 'linear', delay: 0.6 })]);
    S.step('Theo dõi từng hạt nước: mỗi hạt chạy trên một quỹ đạo kín. Dưới đỉnh sóng hạt chạy cùng chiều sóng, dưới bụng sóng chạy ngược lại.',
      [S.create(orbs), S.fadeIn(dots, { delay: 0.5 }), S.fadeIn(arrs, { delay: 0.8 }), S.set(p, { v: 8 * Math.PI }, { dur: 8, ease: 'linear', delay: 1.2 })]);
    S.step('Càng xuống sâu, quỹ đạo càng nhỏ và càng dẹt. Sát đáy hạt chỉ còn chạy qua lại theo phương ngang, vì đáy không cho nước đi xuyên qua.',
      [S.indicate(orbs.slice(0, 4)), S.write(tL, { delay: 0.4 }), S.set(p, { v: 12 * Math.PI }, { dur: 8, ease: 'linear', delay: 0.8 })]);
    S.step('Vận tốc ngang giảm theo độ sâu đúng như hàm cosh. Ở nước sâu quỹ đạo là đường tròn, bán kính giảm theo $e^{kz}$; ở nước nông quỹ đạo dẹt, vận tốc ngang gần đều theo độ sâu.',
      [S.write(fU), S.set(p, { v: 16 * Math.PI }, { dur: 8, ease: 'linear', delay: 0.5 })], { wait: 1 });
  }
});
