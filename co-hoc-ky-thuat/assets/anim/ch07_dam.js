
/* Hoạt hình ch07 bài 1: dầm 6 m, tải 12 kN chạy dọc dầm, phản lực chia lại; gối B lùi vào tạo đầu thừa. */
GeoAnim.register('ch07_dam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = 12, x = S.value(2), b = S.value(6), X = function (m) { return -6 + 2 * m; };
    var By = function () { return P * x.s.v / b.s.v; }, Ay = function () { return P - By(); }, k = 0.1;
    var dam = S.polygon([[-6, 0.18], [6, 0.18], [6, -0.18], [-6, -0.18]], { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var goi = function (fx) { return S.polygon(function () { var c = fx(); return [[c, -0.18], [c - 0.5, -1], [c + 0.5, -1]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.2 }); };
    var gA = goi(function () { return X(0); }), gB = goi(function () { return X(b.s.v); });
    var dat = S.segment(function () { return [X(b.s.v) - 0.65, -1.18]; }, function () { return [X(b.s.v) + 0.65, -1.18]; }, { color: K.muted, width: 3 }), datA = S.segment([-6.65, -1.05], [-5.35, -1.05], { color: K.muted, width: 3 });
    var nA = S.tex([-6.6, 0.45], 'A', { color: K.white }), nB = S.tex(function () { return [X(b.s.v) + 0.55, 0.5]; }, 'B', { color: K.white });
    var tl = S.arrow(function () { return [X(x.s.v), 2.3]; }, function () { return [X(x.s.v), 0.2]; }, { color: K.blue, width: 6 });
    var ntl = S.tex(function () { return [X(x.s.v), 2.75]; }, '12\\text{ kN}', { color: K.blue });
    var kc = S.tex(function () { return [(X(0) + X(x.s.v)) / 2, 1.25]; }, function () { return 'x = ' + S.fmt(x.s.v, 1) + '\\text{ m}'; }, { color: K.muted, size: 0.8, visible: function () { return x.s.v > 1.2; } });
    var mui = function (fx, val) {
      var a = S.arrow(function () { var v = val(); return [fx(), v >= 0 ? -1.3 - k * v : -1.3]; }, function () { var v = val(); return [fx(), v >= 0 ? -1.3 : -1.3 + k * v]; }, { color: function () { return val() < -0.005 ? K.red : K.orange; }, width: 6, visible: function () { return Math.abs(val()) > 0.3; } });
      return a;
    };
    var fA = mui(function () { return X(0); }, Ay), fB = mui(function () { return X(b.s.v); }, By);
    var tA = S.tex(function () { return [X(0) + 0.1, -3.55]; }, function () { return 'A_y = ' + S.fmt(Ay(), 1); }, { color: function () { return Ay() < -0.005 ? K.red : K.orange; } });
    var tB = S.tex(function () { return [X(b.s.v), -3.55]; }, function () { return 'B_y = ' + S.fmt(By(), 1); }, { color: K.orange });
    var ct = S.tex([0, 4.3], '\\sum M_A = 0:\\quad B_y \\cdot b = 12 \\cdot x', { color: K.yellow });
    var tong = S.tex([0, -4.5], function () { return 'A_y + B_y = ' + S.fmt(Ay() + By(), 1) + '\\text{ kN}'; }, { color: K.green });
    var vong = S.circle([X(0), -0.18], 0.45, { color: K.yellow, width: 3 });
    S.step('Dầm $6$ m đặt trên gối cố định $A$ và gối di động $B$, chịu tải $12$ kN.', [S.create(dam), S.create([gA, gB, dat, datA], { delay: 0.4 }), S.write([nA, nB], { delay: 0.8 }), S.create(tl, { delay: 1 }), S.write(ntl, { delay: 1.3 }), S.write(kc, { delay: 1.5 })]);
    S.step('Bỏ gối, thay bằng phản lực. Gối đẩy dầm lên: $A_y$ và $B_y$.', [S.create(fA), S.create(fB, { delay: 0.3 }), S.write([tA, tB], { delay: 0.8 })]);
    S.step('Lấy mômen tại $A$: phản lực ở $A$ có cánh tay đòn bằng $0$, chỉ còn $B_y$ là ẩn.', [S.create(vong), S.write(ct, { delay: 0.8 })]);
    S.step('Tổng lực đứng cho $A_y = 12 - B_y$. Hai phản lực luôn cộng lại bằng tải.', [S.fadeOut(vong), S.write(tong, { delay: 0.4 })]);
    S.step('Đưa tải sát về $B$: gối $B$ gánh gần hết.', [S.set(x, { v: 5.5 }, { dur: 3 })]);
    S.step('Đưa tải về giữa nhịp: hai gối chia đôi, mỗi bên $6$ kN.', [S.set(x, { v: 3 }, { dur: 2 })]);
    S.step('Bây giờ dời gối $B$ vào $x = 4$ m rồi đẩy tải ra đầu dầm.', [S.set(b, { v: 4 }, { dur: 1.6 }), S.set(x, { v: 6 }, { delay: 1.7, dur: 2 })]);
    S.step('$A_y$ <b>âm</b>: tải ở đầu thừa muốn bập bênh dầm quanh $B$, nên gối $A$ phải <b>kéo xuống</b> để giữ.', [S.indicate(tA), S.indicate(fA, { delay: 0.4 })], { wait: 1.5 });
  }
});
