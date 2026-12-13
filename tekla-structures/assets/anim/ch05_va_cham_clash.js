/* Hoạt hình ch05 b4: Clash check — sườn tăng cứng gần/xa của hai dầm vào hai mặt bụng cột */
GeoAnim.register('ch05_va_cham_clash', {
  bbox: [-8, 5.6, 8, -5.6],
  build: function (S, K) {
    var ts = 8, sc = 0.032;                                  /* 1 mm = 0,032 đơn vị */
    var zL = 100 * sc;                                       /* cao độ sườn trên/dưới = ±125 mm */
    var dz = S.value(0), fa = S.value(1), fb = S.value(1);   /* dz (mm); fa, fb: có sườn phía xa của dầm A, B */
    function clashN() {
      var n = 0, near = Math.abs(dz.s.v) < ts;
      if (near) { if (fa.s.v > 0.5) n += 2; if (fb.s.v > 0.5) n += 2; }  /* mặt phải: A-xa & B-gần; mặt trái: A-gần & B-xa */
      return n;
    }
    function bar(x0, x1, zc) { var h = ts * sc / 2; return [[x0, zc - h], [x1, zc - h], [x1, zc + h], [x0, zc + h]]; }
    var web = S.polygon([[-0.2, -3.6], [0.2, -3.6], [0.2, 3.6], [-0.2, 3.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2 });
    var webT = S.text([0, 4.2], 'bụng cột', { color: K.muted, size: 0.8 });
    var bmA = S.polygon([[-7.6, -4.4], [-3.4, -4.4], [-3.4, 4.4], [-7.6, 4.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 2 });
    var bmB = S.polygon([[3.4, -4.4], [7.6, -4.4], [7.6, 4.4], [3.4, 4.4]], { color: K.green, fill: K.green, fillOpacity: 0.12, width: 2 });
    var tA = S.tex([-5.5, 0], '\\text{Dầm A}', { color: K.blue, size: 0.95 });
    var tB = S.tex([5.5, 0], '\\text{Dầm B}', { color: K.green, size: 0.95 });
    /* sườn gần: A trên mặt trái, B trên mặt phải; sườn xa: A trên mặt phải, B trên mặt trái */
    function mk(x0, x1, zc, color, vis, dy) {
      return S.polygon(function () { var d = dy ? dz.s.v * sc : 0; return bar(x0, x1, zc + d); }, { color: color, fill: color, fillOpacity: 0.7, width: 2, visible: vis });
    }
    var yes = function () { return true; };
    var nearA = [mk(-2.6, -0.2, zL, K.blue, yes), mk(-2.6, -0.2, -zL, K.blue, yes)];
    var nearB = [mk(0.2, 2.6, zL, K.green, yes, true), mk(0.2, 2.6, -zL, K.green, yes, true)];
    var farA = [mk(0.2, 2.6, zL, K.blue, function () { return fa.s.v > 0.5; }), mk(0.2, 2.6, -zL, K.blue, function () { return fa.s.v > 0.5; })];
    var farB = [mk(-2.6, -0.2, zL, K.green, function () { return fb.s.v > 0.5; }, true), mk(-2.6, -0.2, -zL, K.green, function () { return fb.s.v > 0.5; }, true)];
    function ovl(x0, x1, zc, side) {                         /* phần chồng nhau (đỏ) */
      return S.polygon(function () {
        var o = ts - Math.abs(dz.s.v), c = zc + dz.s.v / 2 * sc, h = Math.max(o, 0) * sc / 2;
        return [[x0, c - h], [x1, c - h], [x1, c + h], [x0, c + h]];
      }, { color: K.red, fill: K.red, fillOpacity: 0.95, width: 3, visible: function () {
        if (Math.abs(dz.s.v) >= ts) return false;
        return side === 'L' ? fb.s.v > 0.5 : fa.s.v > 0.5; } });
    }
    var rd = [ovl(-2.6, -0.2, zL, 'L'), ovl(-2.6, -0.2, -zL, 'L'), ovl(0.2, 2.6, zL, 'R'), ovl(0.2, 2.6, -zL, 'R')];
    var lbl1 = S.text([-1.4, 1.0], 'gần A', { color: K.blue, size: 0.75 });
    var lbl2 = S.text([1.4, 1.0], 'gần B', { color: K.green, size: 0.75 });
    var cnt = S.tex([0, -5.0], function () { var n = clashN(); return '\\text{Clash} = ' + n; }, { color: function () { return clashN() > 0 ? K.red : K.green; }, size: 1.05 });
    var cond = S.tex([0, -4.15], '|z_A - z_B| < t_s = ' + ts + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });
    var dzT = S.tex([5.5, -2.6], function () { return '\\Delta z = ' + Math.round(dz.s.v) + '\\ \\text{mm}'; }, { color: K.orange, size: 0.9 });
    var fixT = S.text([-5.5, -2.6], 'far side = None', { color: K.yellow, size: 0.85 });

    S.step('Hai dầm A và B đi vào <b>hai mặt đối diện</b> của cùng một bụng cột. Mỗi liên kết sinh sườn tăng cứng ở mức cánh dầm.',
      [S.create(web), S.write(webT), S.create(bmA, { delay: 0.4 }), S.create(bmB, { delay: 0.4 }), S.write(tA, { delay: 0.8 }), S.write(tB, { delay: 0.8 })]);
    S.step('Sườn <b>phía gần</b> (near side): dầm A sườn bên trái, dầm B sườn bên phải. Chưa có gì đè nhau.',
      [S.lag(nearA.concat(nearB).map(function (p) { return S.create(p); }), 0.25), S.write([lbl1, lbl2][0], { delay: 1 }), S.write(lbl2, { delay: 1.2 })]);
    S.step('Mỗi liên kết còn sinh sườn <b>phía xa</b> (far side), nằm ở mặt bên kia của bụng: chính là chỗ sườn gần của dầm đối diện.',
      [S.lag(farA.concat(farB).map(function (p) { return S.create(p); }), 0.25), S.write(cnt, { delay: 1.2 })]);
    S.step('Hai sườn cùng mặt, cùng cao độ chiếm chung một chỗ: <b>4 va chạm</b>. Chạy Clash check sẽ liệt kê đúng 4 dòng.',
      [S.create(rd[0]), S.create(rd[1], { delay: 0.2 }), S.create(rd[2], { delay: 0.4 }), S.create(rd[3], { delay: 0.6 })].concat([S.indicate(cnt, { delay: 1 })]));
    S.step('Nếu dầm B lệch cao độ $\\Delta z \\ge t_s$ thì hai sườn tách rời, và va chạm biến mất.',
      [S.write(cond), S.write(dzT, { delay: 0.5 }), S.set(dz, { v: 12, delay: 1, dur: 2 })]);
    S.step('Nhưng thường hai dầm cùng cao độ. Cách sửa gốc: mở liên kết của B, đặt sườn <b>far side = None</b>. Còn 2 va chạm.',
      [S.set(dz, { v: 0, dur: 0.8 }), S.write(fixT, { delay: 1 }), S.set(fb, { v: 0, delay: 1.2, dur: 0.1 })]);
    S.step('Làm tương tự với liên kết của A: <b>hết va chạm</b>. Hover lại, mặt liên kết sạch, không còn vân.',
      [S.set(fa, { v: 0, delay: 0.3, dur: 0.1 }), S.indicate(cnt, { delay: 0.6 })]);
    S.step('<b>Tóm lại:</b> Clash là chồng lấn thật, bắt buộc sửa; Warning cần xem có hợp lý không. Chạy lại Clash check cho tới khi bằng 0.',
      [S.indicate(cnt, { dur: 1.2 })], { wait: 1.5 });
  }
});
