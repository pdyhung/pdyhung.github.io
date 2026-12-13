/* Hoạt hình ch03 bài 5: mô hình hóa — bể 60 lít xả 4 lít/phút: y = 60 - 4t */
GeoAnim.register('ch03_mo_hinh_tuyen_tinh', {
  bbox: [-3, 8.5, 20, -2.5], axes: true,
  build: function (S, K) {
    var a = -4, b = 60;                       // lít/phút, lít
    var Y = function (t) { return (a * t + b) / 10; };   // trục tung tính bằng chục lít
    var T0 = -b / a;
    if (T0 !== 15 || (20 - b) / a !== 10) throw new Error('ch03_mo_hinh_tuyen_tinh');
    var ticks = [2, 4, 6].map(function (y) { return S.tex([-0.9, y], String(y * 10), { color: K.muted, size: 0.75 }); })
      .concat([5, 10, 15].map(function (x) { return S.tex([x, -0.7], String(x), { color: K.muted, size: 0.75 }); }))
      .concat([S.tex([1.2, 7.8], '\\text{lít}', { color: K.muted, size: 0.75 }), S.tex([13.3, -1.6], '\\text{phút}', { color: K.muted, size: 0.75 })]);
    var tank = S.polyline([[16.2, 6.6], [16.2, 0], [19.4, 0], [19.4, 6.6]], { color: K.white, width: 3 });
    var tl = S.tex([17.8, 7.4], '\\text{bể } 60\\text{ lít}', { size: 0.85 });
    var t = S.value(0), tr = S.value(0);
    var water = S.polygon(function () { var h = Math.max(0, Y(t.s.v)); return [[16.2, 0], [19.4, 0], [19.4, h], [16.2, h]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 0 });
    var trace = S.path(function () {
      var pts = [], n = 30, e = Math.max(tr.s.v, 0.01);
      for (var i = 0; i <= n; i++) pts.push([e * i / n, Y(e * i / n)]);
      return pts;
    }, { color: K.blue, width: 3 });
    var P = S.point(function () { return [t.s.v, Y(t.s.v)]; }, { color: K.yellow, r: 7 });
    var info = S.tex([9.5, 7.5], function () {
      var v = t.s.v; return 't = ' + Math.round(v * 10) / 10 + ':\\quad 60 - 4\\cdot ' + Math.round(v * 10) / 10 + ' = ' + String(Math.round((b + a * v) * 10) / 10).replace('.', '{,}') + '\\text{ lít}';
    }, { color: K.blue, size: 0.95 });
    var model = S.tex([9.5, 6.3], 'y = -4t + 60', { color: K.yellow, size: 1.3 });
    var B0 = S.point([0, 6], { color: K.purple, r: 6, label: 'b = 60', labelDir: [0.4, 0.5] });
    var run = S.segment([5, Y(5)], [10, Y(5)], { color: K.orange, width: 3 });
    var fall = S.segment([10, Y(5)], [10, Y(10)], { color: K.pink, width: 3 });
    var rl = S.tex([7.5, Y(5) + 0.5], '5\\text{ phút}', { color: K.orange, size: 0.8 });
    var fl = S.tex([11.9, 3], '-20\\text{ lít}', { color: K.pink, size: 0.8 });
    var al = S.tex([9.5, 5.2], 'a = \\dfrac{-20}{5} = -4\\ \\text{(lít/phút)}', { color: K.pink, size: 0.9 });
    var X0 = S.point([T0, 0], { color: K.teal, r: 7, label: '(15;0)', labelDir: [-0.3, 0.9] });
    var xl = S.tex([9.5, 3.9], '60 - 4t = 0 \\Rightarrow t = -\\dfrac{b}{a} = ' + T0, { color: K.teal, size: 0.9 });
    var gh = S.segment([0, 2], [10, 2], { color: K.yellow, dash: 6, width: 2 });
    var gv = S.segment([10, 2], [10, 0], { color: K.yellow, dash: 6, width: 2 });
    var gl = S.tex([9.5, 2.6], '60 - 4t = 20 \\Rightarrow t = 10', { color: K.yellow, size: 0.9, anchor: 'left' });
    var gp = S.point([10, 2], { color: K.yellow, r: 7 });

    S.step('Bể nước nhà em chứa $60$ lít. Mở vòi xả, cứ mỗi phút chảy ra $4$ lít. Ta muốn biết lượng nước theo thời gian.',
      [S.fadeIn(ticks), S.create(tank, { dur: 1 }), S.fadeIn([water, tl], { delay: 0.6 })]);
    S.step('Sau $t$ phút, nước còn $60 - 4t$ lít. Cho $t$ chạy từ $0$ tới $5$: mực nước hạ, điểm vàng $(t;y)$ vẽ ra đồ thị.',
      [S.fadeIn([trace, P, info]), S.set(t, { v: 5, dur: 3, delay: 0.3, ease: 'inOut' }), S.set(tr, { v: 5, dur: 3, delay: 0.3, ease: 'inOut' })]);
    S.step('Cho $t$ chạy tiếp tới $15$ phút: bể cạn hẳn. Các điểm cùng nằm trên <b>một đường thẳng</b> đi xuống.',
      [S.set(t, { v: 15, dur: 4, ease: 'inOut' }), S.set(tr, { v: 15, dur: 4, ease: 'inOut' })]);
    S.step('Mô hình: $y = at + b$ với <b>giá trị ban đầu</b> $b = 60$ (điểm tím) và <b>tốc độ thay đổi</b> $a = -4$ lít/phút (âm vì nước giảm).',
      [S.write(model), S.fadeIn(B0, { delay: 0.8 }), S.create(run, { delay: 1.5 }), S.create(fall, { delay: 2 }), S.fadeIn([rl, fl], { delay: 2.4 }), S.write(al, { delay: 2.6 })]);
    S.step('Đường thẳng cắt trục hoành tại $t = -\\dfrac{b}{a} = 15$: đó là lúc bể <b>cạn</b>.',
      [S.fadeOut([run, fall, rl, fl, al, info], { dur: 0.5 }), S.fadeIn(X0, { delay: 0.5 }), S.write(xl, { delay: 0.8 })]);
    S.step('Bao giờ còn $20$ lít? Giải $60 - 4t = 20$ được $t = 10$ phút. Trên đồ thị, đi ngang từ mức $20$ tới đường thẳng rồi xuống trục.',
      [S.set(t, { v: 10, dur: 2, ease: 'inOut' }), S.create(gh, { delay: 0.6 }), S.create(gv, { delay: 1.6 }), S.fadeIn(gp, { delay: 1.6 }), S.write(gl, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> đại lượng thay đổi đều theo thời gian thì mô hình là $y = at + b$; $b$ là giá trị ban đầu, $a$ là tốc độ thay đổi.',
      [S.indicate(model, { dur: 1.2 }), S.indicate(trace, { delay: 0.3 })], { wait: 1.5 });
  }
});
