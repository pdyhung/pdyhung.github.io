/* Hoạt hình ch01 bài 3: hai vật tiếp xúc truyền nhiệt tới cân bằng nhiệt; nhiệt tỏa = nhiệt thu */
GeoAnim.register('ch01_truyen_nhiet', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var m1 = 2, m2 = 3, t1 = 90, t2 = 20, c = 4.18;          // kg, °C, kJ/(kg·K) (cùng là nước)
    var teq = (m1 * t1 + m2 * t2) / (m1 + m2);
    var Q = m1 * c * (t1 - teq);
    var u = S.value(0);
    function T1() { return teq + (t1 - teq) * Math.exp(-u.s.v); }
    function T2() { return teq + (t2 - teq) * Math.exp(-u.s.v); }
    function mix(T) {                                       // màu theo nhiệt độ: xanh dương (20) -> đỏ (90)
      var f = Math.max(0, Math.min(1, (T - 20) / 70));
      var a = [90, 160, 255], b = [255, 90, 70], i, o = [];
      for (i = 0; i < 3; i++) o.push(Math.round(a[i] + (b[i] - a[i]) * f));
      return 'rgb(' + o.join(',') + ')';
    }
    var A = S.polygon([[-5, 0.4], [-0.15, 0.4], [-0.15, 3.4], [-5, 3.4]], { color: function () { return mix(T1()); }, width: 3, fill: function () { return mix(T1()); }, fillOpacity: 0.35 });
    var B = S.polygon([[0.15, 0.4], [5, 0.4], [5, 3.4], [0.15, 3.4]], { color: function () { return mix(T2()); }, width: 3, fill: function () { return mix(T2()); }, fillOpacity: 0.35 });
    var la = S.tex([-2.6, 2.4], function () { return 'm_1 = ' + m1 + '\\ \\text{kg}'; }, { color: K.white, size: 0.85 });
    var lb = S.tex([2.6, 2.4], function () { return 'm_2 = ' + m2 + '\\ \\text{kg}'; }, { color: K.white, size: 0.85 });
    var ta = S.tex([-2.6, 1.2], function () { return 't_1 = ' + S.fmt(T1(), 1) + '\\ ^\\circ\\text{C}'; }, { color: K.red, size: 1 });
    var tb = S.tex([2.6, 1.2], function () { return 't_2 = ' + S.fmt(T2(), 1) + '\\ ^\\circ\\text{C}'; }, { color: K.blue, size: 1 });
    var arrow = S.arrow([-1.2, 4.2], [1.2, 4.2], { color: K.yellow, width: 4 });
    var qlab = S.tex([0, 4.7], 'Q', { color: K.yellow, size: 0.9 });
    var GL = -6, GR = 6, GB = -4.5, GT = -0.6;
    function gx(x) { return GL + x * (GR - GL) / 4.5; }
    function gy(t) { return GB + (t - 10) / 90 * (GT - GB); }
    var ax = S.arrow([GL, GB], [GR + 0.4, GB], { color: K.grey, width: 2 });
    var ay = S.arrow([GL, GB], [GL, GT + 0.3], { color: K.grey, width: 2 });
    var lt = S.tex([GL + 0.5, GT + 0.3], 't\\ (^\\circ\\text{C})', { color: K.grey, size: 0.75 });
    var ltime = S.tex([GR + 0.2, GB - 0.4], '\\text{thời gian}', { color: K.grey, size: 0.7, anchor: 'right' });
    function curve(f) { return function () { var a = [], N = 40, i, x; for (i = 0; i <= N; i++) { x = u.s.v * i / N; a.push([gx(x), gy(f(x))]); } return a; }; }
    var c1 = S.path(curve(function (x) { return teq + (t1 - teq) * Math.exp(-x); }), { color: K.red, width: 3 });
    var c2 = S.path(curve(function (x) { return teq + (t2 - teq) * Math.exp(-x); }), { color: K.blue, width: 3 });
    var heq = S.segment([GL, gy(teq)], [GR, gy(teq)], { color: K.yellow, dash: 7, width: 2 });
    var teqL = S.tex([GR - 0.3, gy(teq) + 0.45], 't = ' + S.fmt(teq, 0) + '\\ ^\\circ\\text{C}', { color: K.yellow, size: 0.85, anchor: 'right' });
    var bal = S.tex([0, -1.0], 'Q_{tỏa} = Q_{thu}', { color: K.yellow, size: 1.1 });
    var form = S.tex([0, -2.2], 'm_1 c (t_1 - t) = m_2 c (t - t_2) \\Rightarrow t = \\dfrac{m_1t_1 + m_2t_2}{m_1 + m_2} = ' + S.fmt(teq, 0) + '\\ ^\\circ\\text{C}', { color: K.white, size: 0.8 });
    var qv = S.tex([0, -3.5], 'Q = m_1 c (t_1 - t) = ' + S.fmt(Q, 0) + '\\ \\text{kJ}', { color: K.yellow, size: 0.9 });

    S.step('Hai khối nước tiếp xúc nhau: khối $1$ ($2$ kg) ở $90$ °C, khối $2$ ($3$ kg) ở $20$ °C; màu đỏ nghĩa là nóng, xanh là lạnh.',
      [S.create([A, B], { dur: 1.2 }), S.write([la, lb, ta, tb], { delay: 0.8 })]);
    S.step('Nhiệt <b>tự truyền từ vật nóng sang vật lạnh</b>: các phân tử nhanh va chạm và truyền bớt động năng cho các phân tử chậm.',
      [S.create(arrow), S.write(qlab, { delay: 0.5 })]);
    S.step('Vẽ nhiệt độ của hai vật theo thời gian.',
      [S.create([ax, ay]), S.write([lt, ltime], { delay: 0.5 })]);
    S.step('Vật nóng nguội dần, vật lạnh ấm dần; hai đường cong tiến lại gần nhau…',
      [S.create([c1, c2], { dur: 0.1 }), S.set(u, { v: 4.5, dur: 8, ease: 'out' })]);
    S.step('…và dừng ở <b>cùng một nhiệt độ</b> $t = 48$ °C: hai vật đã <b>cân bằng nhiệt</b>, không còn truyền nhiệt nữa.',
      [S.fadeOut([arrow, qlab], { dur: 0.5 }), S.create(heq), S.write(teqL, { delay: 0.6 })]);
    S.step('Năng lượng được bảo toàn: nhiệt lượng vật nóng tỏa ra đúng bằng nhiệt lượng vật lạnh thu vào.',
      [S.fadeOut([ax, ay, lt, ltime, c1, c2, heq, teqL], { dur: 0.6 }), S.write(bal, { delay: 0.6 }), S.indicate([A, B], { delay: 1.4 })]);
    S.step('Từ đó tính được nhiệt độ cân bằng, rồi nhiệt lượng đã truyền.',
      [S.write(form), S.write(qv, { delay: 1.5 })]);
    S.step('<b>Tóm lại:</b> nhiệt truyền từ nóng sang lạnh cho tới khi cân bằng nhiệt; khi đó $Q_{tỏa} = Q_{thu}$.',
      [S.indicate(bal, { dur: 1.2 }), S.indicate(qv, { delay: 0.5 })], { wait: 1.5 });
  }
});
