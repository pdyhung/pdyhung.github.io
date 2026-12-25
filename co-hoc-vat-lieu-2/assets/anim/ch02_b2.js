/* Hoạt hình ch02 bài 2: xoay đường hàn, điểm chạy trên vòng tròn Mohr. */
GeoAnim.register('ch02_b2', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D2 = Math.PI / 180, b = S.value(0.01);
    var sd = 37.5, sv = 75, C0 = (sd + sv) / 2, R0 = (sv - sd) / 2;
    var cx = -3.8, cy = 1.3, R = 1.6;
    var vien = S.path(XO.shape.capsule([cx, cy], 3.4, R)[0], { color: K.white, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var han = S.segment(function () { var a = b.s.v * D2, h = Math.min(R / Math.max(Math.sin(a), 1e-6), 2.6); return [cx - h * Math.cos(a), cy - h * Math.sin(a)]; },
      function () { var a = b.s.v * D2, h = Math.min(R / Math.max(Math.sin(a), 1e-6), 2.6); return [cx + h * Math.cos(a), cy + h * Math.sin(a)]; }, { color: K.red, width: 6 });
    var goc = S.tex([cx, -1.0], function () { return '\\beta = ' + S.fmt(b.s.v, 0) + '^\\circ'; }, { color: K.red, size: 1.3 });
    var k = 0.09, x0 = 0.6, X = function (v) { return x0 + k * v; };
    var truc = S.arrow([x0 - 0.2, 0.5], [7.9, 0.5], { color: K.grey, width: 2 });
    var trucT = S.arrow([x0, 2.9], [x0, -2.0], { color: K.grey, width: 2 });
    var tx = S.tex([7.7, 0.05], '\\sigma', { color: K.grey }), ty = S.tex([x0 - 0.35, -2.0], '\\tau', { color: K.grey });
    var tron = S.circle([X(C0), 0.5], k * R0, { color: K.purple, width: 3 });
    var p1 = S.point([X(sd), 0.5], { color: K.blue }), p2 = S.point([X(sv), 0.5], { color: K.green });
    var t1 = S.tex([X(sd) - 0.2, 1.05], '\\sigma_d', { color: K.blue }), t2 = S.tex([X(sv) + 0.2, 1.05], '\\sigma_v', { color: K.green });
    var P = function () { var sn = sd * (1 + Math.pow(Math.cos(b.s.v * D2), 2)), tau = -sd * Math.sin(b.s.v * D2) * Math.cos(b.s.v * D2); return [X(sn), 0.5 - k * tau]; };
    var ban = S.segment([X(C0), 0.5], P, { color: K.red, width: 3 });
    var N = S.point(P, { color: K.red, r: 7 });
    var so = S.tex([0, -3.4], function () { var q = sd * (1 + Math.pow(Math.cos(b.s.v * D2), 2)), t = sd * Math.abs(Math.sin(b.s.v * D2) * Math.cos(b.s.v * D2)); return '\\sigma_n = ' + S.fmt(q, 1) + ',\\quad |\\tau_{nt}| = ' + S.fmt(t, 1) + '\\ \\text{MPa}'; }, { color: K.yellow, size: 1.25 });
    var ct = S.tex([0, -4.4], '\\sigma_n = \\sigma_d\\,(1+\\cos^2\\beta),\\quad |\\tau_{nt}| = \\tfrac12\\sigma_d\\sin 2\\beta', { color: K.white, size: 1.1 });
    var dau = S.tex([0, 4.2], '\\sigma_d = 37{,}5,\\quad \\sigma_v = 75\\ \\text{MPa}', { color: K.white, size: 1.2 });
    S.step('Bình có $p = 1{,}5$ MPa, $D = 600$ mm, $t = 6$ mm. Vỏ bình bị kéo dọc $\\sigma_d$ và kéo vòng $\\sigma_v$.', [S.create(vien), S.write(dau, { delay: 0.6 })]);
    S.step('Đường hàn (đỏ) hợp với trục bình góc $\\beta$. Ban đầu nó nằm dọc bình.', [S.create(han), S.write(goc, { delay: 0.5 })]);
    S.step('Trên mặt phẳng $(\\sigma;\\ \\tau)$, hai phương chính cho vòng tròn Mohr đi qua $\\sigma_d$ và $\\sigma_v$.', [S.create(truc), S.create(trucT), S.write(tx), S.write(ty), S.create(tron, { delay: 0.6 }), S.create([p1, p2], { delay: 0.8 }), S.write(t1, { delay: 1 }), S.write(t2, { delay: 1 })]);
    S.step('Hàn dọc trục: điểm của mặt hàn trùng $\\sigma_v$, ứng suất kéo lớn nhất, không có ứng suất tiếp.', [S.create(ban), S.create(N, { delay: 0.3 }), S.write(so, { delay: 0.6 })]);
    S.step('Xoay đường hàn tới $45^\\circ$: điểm chạy trên vòng tròn, $\\tau$ đạt cực đại.', [S.set(b, { v: 45 }, { dur: 3 })], { wait: 1 });
    S.step('Tiếp tới $90^\\circ$ (hàn vòng): chỉ còn $\\sigma_n = \\sigma_d$, bằng một nửa lúc đầu.', [S.set(b, { v: 90 }, { dur: 3 })], { wait: 1 });
    S.step('Ống cuốn xoắn thường chọn góc ở giữa, ví dụ $\\beta = 60^\\circ$.', [S.set(b, { v: 60 }, { dur: 2 }), S.write(ct, { delay: 1 }), S.indicate(N, { delay: 2 })], { wait: 1.5 });
  }
});
