/* Hoạt hình ch14 bài 1: sức chịu tải cọc theo độ sâu mũi — Qa = γ0/(γn·γk)·Rc,u, chọn mũi 22 m, Qa = 420 kN */
GeoAnim.register('ch14_suc_chiu_tai_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var DS = 0.27, Y0 = 4.0;
    function Y(d) { return Y0 - DS * d; }
    var fac = 1.15 / 1.2 / 1.75;                       // γ0/(γn·γk), móng 2–5 cọc
    // Rc,u (kN) theo độ sâu mũi: min(Meyerhof, Nhật Bản) tại các độ sâu đã thử
    var pts = [[0, 0], [15, 0], [16, 9], [20, 260], [22, 770], [30, 950]];
    function Rcu(d) {
      for (var i = 1; i < pts.length; i++) if (d <= pts[i][0]) {
        var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]);
      }
      return pts[pts.length - 1][1];
    }
    var tip = S.value(10);
    function Qa() { return fac * Rcu(tip.s.v); }
    // ---- mặt cắt đất ----
    var X0 = -7.4, X1 = -0.6, px = -3.4;
    var layers = [[0, 1.5, K.grey, 'san lấp'], [1.5, 14.7, K.muted, 'bùn sét, N ≈ 0'], [14.7, 20.7, K.orange, 'sét dẻo cứng'], [20.7, 30, K.teal, 'cát mịn chặt vừa']];
    var lay = layers.map(function (l) { return S.polygon(rect(X0, Y(l[1]), X1, Y(l[0])), { color: l[2], fill: l[2], fillOpacity: 0.22, width: 1.5 }); });
    var layT = [S.text([X0 + 0.1, Y(0.75) + 0.0], 'san lấp', { color: K.grey, size: 0.65, anchor: 'left' }),
      S.text([X0 + 0.1, Y(8)], 'bùn sét, N ≈ 0', { color: K.text, size: 0.75, anchor: 'left' }),
      S.text([X0 + 0.1, Y(17.7)], 'sét dẻo cứng', { color: K.orange, size: 0.75, anchor: 'left' }),
      S.text([X0 + 0.1, Y(25)], 'cát chặt vừa', { color: K.teal, size: 0.75, anchor: 'left' })];
    var gl = S.segment([X0 - 0.2, Y(0)], [X1 + 0.2, Y(0)], { color: K.white, width: 2 });
    // ---- cọc ----
    var pile = S.polygon(function () { return rect(px - 0.17, Y(tip.s.v), px + 0.17, Y(0) + 0.5); }, { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 });
    var tipLab = S.tex(function () { return [px + 1.15, Y(tip.s.v) + 0.05]; }, function () { return '\\text{mũi } ' + S.fmt(tip.s.v, 0) + '\\ \\text{m}'; }, { color: K.blue, size: 0.85 });
    var fr = [], k;
    for (k = 0; k < 3; k++) (function (k) {
      fr.push(S.arrow(function () { return [px - 0.5, Y(tip.s.v - 2.2 - k * 2.6)]; }, function () { return [px - 0.5, Y(tip.s.v - 2.2 - k * 2.6) + 0.5]; },
        { color: K.green, width: 3, visible: function () { return tip.s.v - 2.2 - k * 2.6 > 15; } }));
    })(k);
    var endA = S.arrow(function () { return [px, Y(tip.s.v) - 0.75]; }, function () { return [px, Y(tip.s.v) - 0.1]; },
      { color: K.red, width: 3.5, visible: function () { return tip.s.v > 15; } });
    var lFr = S.text([px + 0.45, Y(18.5)], 'ma sát bên', { color: K.green, size: 0.7, anchor: 'left' });
    var lEnd = S.text(function () { return [px + 0.45, Y(tip.s.v) - 0.55]; }, 'chống mũi', { color: K.red, size: 0.7, anchor: 'left' });
    // ---- bảng đọc Qa ----
    var bx = 1.8, sc = 5 / 600;
    var title = S.text([4.6, 4.6], 'Qa của một cọc (móng 2–5 cọc)', { color: K.text, size: 0.85 });
    var frame = S.polygon(rect(bx, 2.4, bx + 600 * sc, 3.3), { color: K.grey, width: 1.5, fillOpacity: 0 });
    var bar = S.polygon(function () { var w = Math.max(Qa() * sc, 0.001); return rect(bx, 2.4, bx + w, 3.3); },
      { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 2 });
    var mark = S.segment([bx + 420 * sc, 2.2], [bx + 420 * sc, 3.5], { color: K.white, width: 2, dash: 6 });
    var markT = S.tex([bx + 420 * sc, 3.85], '420', { color: K.white, size: 0.8 });
    var scaleT = [S.tex([bx, 1.95], '0', { color: K.muted, size: 0.7 }), S.tex([bx + 600 * sc, 1.95], '600\\ \\text{kN}', { color: K.muted, size: 0.7 })];
    var qaT = S.tex([4.6, 1.2], function () { return 'Q_a \\approx ' + S.fmt(Qa(), 0) + '\\ \\text{kN}'; }, { color: K.yellow, size: 1.2 });
    var f1 = S.tex([4.6, -0.2], 'R_{c,u}=q_bA_b+u\\sum f_i\\,l_i', { color: K.white, size: 1 });
    var f1n = S.text([4.6, -1.0], 'Rc,u lấy trị nhỏ của Meyerhof và Nhật Bản', { color: K.muted, size: 0.7 });
    var f2 = S.tex([4.6, -1.9], 'Q_a=\\dfrac{\\gamma_0}{\\gamma_n\\gamma_k}R_{c,u}', { color: K.yellow, size: 1.05 });
    var f3 = S.tex(function () { return [4.6, -3.2]; }, function () { return '=' + S.fmt(fac, 3) + '\\cdot ' + S.fmt(Rcu(tip.s.v), 0); }, { color: K.yellow, size: 0.95 });
    var fac_t = S.text([4.6, -4.2], 'γ0 = 1,15; γn = 1,2; γk = 1,75', { color: K.muted, size: 0.7 });
    var good = S.segment([X0 - 0.2, Y(20.7)], [X1 + 0.2, Y(20.7)], { color: K.teal, width: 2, dash: 7 });

    S.step('Một cọc chịu được bao nhiêu kN? Hồ sơ địa chất: bùn sét dày tới 14,7 m (SPT gần như bằng 0), rồi sét, rồi cát.',
      [S.create(gl), S.lag(lay.map(function (l) { return S.fadeIn(l); }), 0.3), S.lag(layT.map(function (t) { return S.create(t); }), 0.3, 1.2)]);
    S.step('Thử ép một cọc, mũi dừng ở độ sâu <b>10 m</b>. Mũi còn nằm trong bùn: đất không giữ được cọc, $Q_a = 0$.',
      [S.create(pile, { dur: 1.5 }), S.create(tipLab, { delay: 1 }), S.create(title, { delay: 1 }), S.create(frame, { delay: 1 }), S.create(bar, { delay: 1 }), S.write(qaT, { delay: 1.3 }), S.create([mark, markT, scaleT], { delay: 1.3 })]);
    S.step('Đất đỡ cọc bằng hai thành phần: <b>ma sát bên</b> dọc thân (xanh lá) và <b>chống mũi</b> (đỏ). $R_{c,u}=q_bA_b+u\\sum f_il_i$.',
      [S.set(tip, { v: 17 }, { dur: 2.2 }), S.create(fr, { delay: 2 }), S.create(endA, { delay: 2.2 }), S.write(f1, { delay: 2.4 }), S.fadeIn([lFr], { delay: 2.4 })], { wait: 1 });
    S.step('Mũi xuống <b>20 m</b>, sát ranh lớp sét/cát: sức chịu tải mới chỉ khoảng 140 kN. Chưa đủ.',
      [S.set(tip, { v: 20 }, { dur: 2 }), S.create(good, { delay: 0.5 }), S.create(f1n, { delay: 1 })], { wait: 1 });
    S.step('Cho mũi vượt hẳn vào lớp cát, độ sâu <b>22 m</b>: $R_{c,u}=770$ kN (trị nhỏ) và $Q_a$ tăng vọt.',
      [S.set(tip, { v: 22 }, { dur: 2.2 }), S.fadeIn(lEnd, { delay: 2 })], { wait: 1 });
    S.step('Đổi sang sức chịu tải tính toán: $Q_a=\\dfrac{\\gamma_0}{\\gamma_n\\gamma_k}R_{c,u}=0{,}548\\cdot770\\approx 420$ kN. Đây là trị thiết kế.',
      [S.write(f2), S.write(f3, { delay: 0.8 }), S.create(fac_t, { delay: 1 }), S.indicate(qaT, { delay: 1.8 })], { wait: 1 });
    S.step('Mũi xuống sâu hơn, 30 m: $Q_a\\approx 520$ kN. Muốn tăng nữa thì phải so với sức chịu tải vật liệu $P_{VL}$ của cọc.',
      [S.set(tip, { v: 30 }, { dur: 2.5 }), S.set(tip, { v: 22 }, { dur: 1.5, delay: 3.3 })], { wait: 0.5 });
    S.step('<b>Kết luận:</b> mũi cọc đặt vào lớp tốt, vượt qua lớp yếu, ở <b>22 m</b> thì $Q_a=420$ kN cho mỗi cọc.',
      [S.indicate(qaT, { dur: 1.2 }), S.indicate(pile, { delay: 0.3, dur: 1.2 }), S.indicate(bar, { delay: 0.3, dur: 1.2 })], { wait: 1.5 });
  }
});
