/* ch08_mat_cat.js — Mặt phẳng cắt trượt qua ngôi nhà; Alt+P, Alt+O, Hide. */
GeoAnim.register('ch08_mat_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var x = S.value(6.2), on = S.value(1);
    function cx() { return on.s.v > 0.5 ? Math.min(x.s.v, 4.5) : 4.5; }
    var wall = S.polygon(function () { return [[-4.5, -3.4], [cx(), -3.4], [cx(), 0.6], [-4.5, 0.6]]; }, { color: K.white, fill: K.teal, fillOpacity: 0.4, width: 3 });
    var roof = S.polygon(function () {
      var c = cx(), a = [[-5, 0.6]];
      if (c > 0) { a.push([0, 3.4]); a.push([c, 3.4 - c * 2.8 / 5]); } else a.push([c, 0.6 + (c + 5) * 2.8 / 5]);
      a.push([c, 0.6]); return a;
    }, { color: K.white, fill: K.orange, fillOpacity: 0.45, width: 3 });
    function box(a, b, c, d) { return function () { var r = Math.max(a, Math.min(b, cx())); return [[a, c], [r, c], [r, d], [a, d]]; }; }
    var wins = S.polygon(box(-3.4, -2, -2, -0.6), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2, visible: function () { return cx() > -3.4; } });
    var door = S.polygon(box(-0.8, 0.6, -3.4, -0.8), { color: K.yellow, width: 3, visible: function () { return cx() > -0.8; } });
    var inner = S.polygon(function () { var c = cx(); return [[c - 0.25, -3.4], [c, -3.4], [c, 0.6], [c - 0.25, 0.6]]; }, { color: K.red, fill: K.red, fillOpacity: 0.8, width: 2, visible: function () { return on.s.v > 0.5 && x.s.v < 4.5; } });
    var pl = S.segment(function () { return [x.s.v, -4.2]; }, function () { return [x.s.v, 3.85]; }, { color: K.orange, width: 4, dash: 10 });
    var tag = S.tex(function () { return [x.s.v, 4.25]; }, '\\text{Section Plane}', { color: K.orange, size: 0.85 });
    var st = S.tex([-7.6, 4.3], function () { return on.s.v > 0.5 ? '\\text{Section Cuts: bật}' : '\\text{Section Cuts: tắt}'; }, { color: K.yellow, anchor: 'left', size: 0.9 });
    S.step('Một ngôi nhà đã dựng hoàn chỉnh, nhìn từ mặt bên.', [S.create(wall), S.create(roof, { delay: 0.3 }), S.fadeIn(wins, { delay: 0.8 }), S.fadeIn(door, { delay: 0.8 })]);
    S.step('Đặt <b>Section Plane</b> lên một mặt: mặt phẳng này coi như một tấm kính cắt mô hình.', [S.create(pl), S.write(tag, { delay: 0.5 }), S.write(st, { delay: 0.5 })]);
    S.step('Kéo nó bằng <b>Move</b>: phần bên kia bị ẩn, vết cắt chạy theo.', [S.set(x, { v: 2 }, { dur: 2.5 }), S.fadeIn(inner, { delay: 1.5 })]);
    S.step('Tắt hiển thị mặt phẳng (<b>Alt+P</b>): nét cam biến mất nhưng nhà vẫn bị cắt.', [S.fadeOut(pl), S.fadeOut(tag)]);
    S.step('Tắt hiệu lực cắt (<b>Alt+O</b>): ngôi nhà nguyên vẹn trở lại, dù mặt cắt vẫn nằm đó.', [S.set(on, { v: 0 }, { dur: 0.2 }), S.indicate(wall, { delay: 0.4 })]);
    S.step('Bật lại cắt và hiện mặt phẳng để trượt sang vị trí khác.', [S.set(on, { v: 1 }, { dur: 0.2 }), S.fadeIn(pl), S.fadeIn(tag), S.set(x, { v: -2.6 }, { dur: 2.5, delay: 0.4 })]);
  }
});
