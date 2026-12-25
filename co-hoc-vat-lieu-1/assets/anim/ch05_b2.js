/* Hoạt hình ch05 bài 2: dựng vòng tròn Mohr từng bước, rồi các trạng thái đặc biệt. */
GeoAnim.register('ch05_b2', {
  bbox: [-9, 5.6, 9, -5.8],
  build: function (S, K) {
    var sx = S.value(70), sy = S.value(-10), txy = S.value(30);
    var st = function () { return { x: sx.s.v, y: sy.s.v, xy: txy.s.v }; };
    var k = 0.066, O = [0.6, -0.4];
    var X = function (a) { return O[0] + k * a; }, Y = function (t) { return O[1] - k * t; };
    var PX = function () { return [X(sx.s.v), Y(txy.s.v)]; }, PY = function () { return [X(sy.s.v), Y(-txy.s.v)]; };
    var Cp = function () { return [X((sx.s.v + sy.s.v) / 2), O[1]]; };
    var R = function () { return VL.chinh(st()).R; };
    var vePT = function () { return VL.shape.phanTo([-6, 0.6], 1.15, 0, st(), { L: 0.95 }); };
    var box = S.polygon([[-7.15, -0.55], [-4.85, -0.55], [-4.85, 1.75], [-7.15, 1.75]], { color: K.white, fill: K.grey, fillOpacity: 0.15 });
    var mt = [];
    [['sig', 12, K.blue], ['tau', 12, K.orange]].forEach(function (q) {
      for (var i = 0; i < q[1]; i++) (function (i) { mt.push(S.path(function () { return vePT()[q[0]][i] || [[-6, 0.6], [-6, 0.6]]; }, { color: q[2], width: 4 })); })(i);
    });
    var so = [
      S.tex([-6, 3.4], function () { return '\\sigma_y=' + S.fmt(sy.s.v, 0); }, { color: K.blue }),
      S.tex([-6, -2.4], function () { return '\\sigma_x=' + S.fmt(sx.s.v, 0); }, { color: K.blue }),
      S.tex([-6, -3.3], function () { return '\\tau_{xy}=' + S.fmt(txy.s.v, 0); }, { color: K.orange })
    ];
    var truc = [S.arrow([-3.4, O[1]], [8, O[1]], { color: K.grey, width: 2 }), S.arrow([O[0], 4], [O[0], -4.7], { color: K.grey, width: 2 }),
      S.tex([8.3, O[1]], '\\sigma', { color: K.grey }), S.tex([O[0] + 0.4, -4.6], '\\tau', { color: K.grey })];
    var h1 = S.segment([O[0], O[1]], [X(70), O[1]], { color: K.blue, width: 5 }), h2 = S.segment([X(70), O[1]], [X(70), Y(30)], { color: K.orange, width: 5 });
    var pX = S.point(PX, { color: K.orange, r: 8 }), pY = S.point(PY, { color: K.orange, r: 8 });
    var tX = S.tex(function () { var p = PX(); return [p[0] + 1.25, p[1] - 0.35]; }, function () { return 'X(' + S.fmt(sx.s.v, 0) + ';\\,' + S.fmt(txy.s.v, 0) + ')'; }, { color: K.orange, size: 0.9 });
    var tY = S.tex(function () { var p = PY(); return [p[0] - 1.1, p[1] + 0.45]; }, function () { return 'Y(' + S.fmt(sy.s.v, 0) + ';\\,' + S.fmt(-txy.s.v, 0) + ')'; }, { color: K.orange, size: 0.9 });
    var noi = S.segment(PX, PY, { color: K.orange, width: 3 });
    var pC = S.point(Cp, { color: K.white, r: 7 });
    var tC = S.tex(function () { var c = Cp(); return [c[0] + 0.1, c[1] + 0.45]; }, 'C', { color: K.white });
    var vong = S.circle(Cp, function () { return k * R() + 0.001; }, { color: K.blue, width: 4, fill: K.blue, fillOpacity: 0.08 });
    var c1 = S.segment(Cp, function () { return [X(sx.s.v), O[1]]; }, { color: K.teal, width: 5 });
    var c2 = S.segment(function () { return [X(sx.s.v), O[1]]; }, PX, { color: K.orange, width: 5 });
    var ct = S.tex([4.6, 4.7], 'R=\\sqrt{40^2+30^2}=50', { color: K.purple, size: 1.1 });
    var tc = S.tex([-1.3, 4.7], '\\sigma_{tb}=\\tfrac{70+(-10)}{2}=30', { color: K.white });
    var cr = S.tex([4.6, -5.2], function () { var p = VL.chinh(st()); return 'C(' + S.fmt(p.C, 0) + ';0),\\;R=' + S.fmt(p.R, 0); }, { color: K.yellow, size: 1.15 });
    S.step('Cho phân tố: $\\sigma_x=70$, $\\sigma_y=-10$, $\\tau_{xy}=30$ MPa.', [S.create([box].concat(mt)), S.write(so, { delay: 0.8 })]);
    S.step('Vẽ hai trục: $\\sigma$ sang phải, $\\tau$ dương hướng <b>xuống</b>.', [S.create(truc)]);
    S.step('Điểm X đại diện mặt $x$: sang phải $70$, xuống $30$.', [S.create(h1), S.create(h2, { delay: 1 }), S.create(pX, { delay: 1.9 }), S.write(tX, { delay: 2.1 })]);
    S.step('Điểm Y đại diện mặt $y$: hoành độ $-10$, tung độ $-30$ (ngược dấu).', [S.fadeOut([h1, h2]), S.create(pY, { delay: 0.4 }), S.write(tY, { delay: 0.6 })]);
    S.step('Nối X với Y. Đoạn này cắt trục $\\sigma$ tại tâm C.', [S.create(noi), S.create(pC, { delay: 1 }), S.write([tC, tc], { delay: 1.2 })]);
    S.step('Tam giác vuông tại chân đường dóng từ X cho bán kính $R=CX$.', [S.create(c1), S.create(c2, { delay: 0.7 }), S.write(ct, { delay: 1.4 })]);
    S.step('Đặt compa tại C, quay qua X. Vòng tròn đi qua cả Y.', [S.create(vong, { dur: 2 })], { wait: 1 });
    S.step('<b>Kéo đơn</b>: vòng tròn đi qua gốc tọa độ.', [S.fadeOut([c1, c2, ct, tc]), S.set(sx, { v: 80 }, { dur: 2 }), S.set(sy, { v: 0 }, { dur: 2 }), S.set(txy, { v: 0 }, { dur: 2 }), S.write(cr, { delay: 1 })], { wait: 1.2 });
    S.step('<b>Trượt thuần túy</b>: tâm trùng gốc, $R=\\tau$.', [S.set(sx, { v: 0 }, { dur: 2 }), S.set(txy, { v: 50 }, { dur: 2 })], { wait: 1.2 });
    S.step('<b>Kéo đều hai phương</b>: vòng tròn co lại thành một điểm, mọi mặt giống nhau.', [S.set(sx, { v: 60 }, { dur: 2.5 }), S.set(sy, { v: 60 }, { dur: 2.5 }), S.set(txy, { v: 0 }, { dur: 2.5 })], { wait: 1.5 });
  }
});
