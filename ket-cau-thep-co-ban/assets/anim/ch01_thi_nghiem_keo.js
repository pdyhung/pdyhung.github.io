/* Hoạt hình ch01 bài 3: thí nghiệm kéo mẫu thép CCT38 — mẫu dãn dài, thắt cổ, đứt; đường σ–ε vẽ dần (trục ngang không theo tỉ lệ).
   f_y = 240 MPa, f_u = 380 MPa; các biến dạng mốc (2,2 %, 15 %, 26 %) là giá trị minh họa. */
GeoAnim.register('ch01_thi_nghiem_keo', {
  bbox: [-8.8, 4.6, 8.8, -4.6],
  build: function (S, K) {
    var E = 2.1e5, fy = 240, fu = 380, eh = 0.022, eu = 0.15, er = 0.26;
    var x0 = -4.4, y0 = -3.4, ky = 6.6 / 420;
    var EB = [0, 0.002, 0.025, 0.26], XB = [0, 2, 4.5, 12.2];
    function X(e) { for (var i = 1; i < EB.length; i++) if (e <= EB[i] || i === EB.length - 1) return x0 + XB[i - 1] + (e - EB[i - 1]) / (EB[i] - EB[i - 1]) * (XB[i] - XB[i - 1]); }
    function sig(e) {
      if (e <= fy / E) return E * e;
      if (e <= eh) return fy;
      if (e <= eu) { var u = (eu - e) / (eu - eh); return fy + (fu - fy) * (1 - u * u); }
      return fu - 0.15 * fu * Math.pow((e - eu) / (er - eu), 2);
    }
    function seg(a, b, n) { var p = []; for (var i = 0; i <= n; i++) { var e = a + (b - a) * i / n; p.push([X(e), y0 + sig(e) * ky]); } return p; }
    /* mẫu thử đứng: đầu kẹp trên cố định; Lg: chiều dài phần làm việc; nk: độ thắt ở giữa (0…0,25) */
    var cx = -7.2, N = 40;
    function side(Lg, nk, sgn) {
      var p = [], yT = 3.9, y1 = yT - 1.0, y2 = y1 - 0.35, y3 = y2 - Lg, y4 = y3 - 0.35, y5 = y4 - 1.0, ym = (y2 + y3) / 2;
      for (var i = 0; i <= N; i++) {
        var y = yT + (y5 - yT) * i / N, w;
        if (y >= y1) w = 0.6; else if (y >= y2) w = 0.6 - 0.3 * (y1 - y) / 0.35;
        else if (y >= y3) w = 0.3 - nk * Math.exp(-Math.pow((y - ym) / 0.25, 2));
        else if (y >= y4) w = 0.3 + 0.3 * (y3 - y) / 0.35; else w = 0.6;
        p.push([cx + sgn * w, y]);
      }
      return p;
    }
    function spec(Lg, nk) { return side(Lg, nk, -1).concat(side(Lg, nk, 1).reverse()); }
    function half(Lg, top) {   // nửa mẫu sau khi đứt
      var a = spec(Lg, 0.26), ym = 3.9 - 1.35 - Lg / 2, gap = 0.12;
      return a.map(function (p) { return [p[0], top ? Math.max(p[1], ym + gap / 2) : Math.min(p[1], ym - gap / 2)]; });
    }
    var sp = S.polygon(spec(2.6, 0), { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.25 });
    var grip1 = S.polygon([[cx - 0.9, 4.3], [cx + 0.9, 4.3], [cx + 0.9, 3.6], [cx - 0.9, 3.6]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.4 });
    var tP = S.text([cx, 4.5], 'mẫu thử CCT38', { color: K.grey, size: 0.7 });
    var ax = S.arrow([x0, y0], [x0 + 12.9, y0], { color: K.grey, width: 2 }), ay = S.arrow([x0, y0], [x0, y0 + 7.4], { color: K.grey, width: 2 });
    var lx = S.tex([x0 + 12.7, y0 - 0.45], '\\varepsilon', { color: K.grey }), ly = S.tex([x0 - 0.45, y0 + 7.3], '\\sigma', { color: K.grey });
    var note = S.text([x0 + 9.2, y0 + 7.25], 'trục ngang không theo tỉ lệ', { color: K.grey, size: 0.65 });
    var pull = S.arrow([cx, -1.45], [cx, -2.25], { color: K.red, width: 3 }), tPull = S.tex([cx + 0.55, -1.85], 'P', { color: K.red, size: 0.9 });
    var c1 = S.polyline(seg(0, fy / E, 4), { color: K.blue, width: 4 });
    var c2 = S.polyline(seg(fy / E, eh, 12), { color: K.green, width: 4 });
    var c3 = S.polyline(seg(eh, eu, 60), { color: K.yellow, width: 4 });
    var c4 = S.polyline(seg(eu, er, 30), { color: K.orange, width: 4 });
    var yl = S.segment([x0, y0 + fy * ky], [X(eh), y0 + fy * ky], { color: K.green, width: 1.5, dash: 6 });
    var ul = S.segment([x0, y0 + fu * ky], [X(eu), y0 + fu * ky], { color: K.yellow, width: 1.5, dash: 6 });
    var tY = S.tex([x0 - 0.55, y0 + fy * ky], 'f_y', { color: K.green, size: 0.85 }), tU = S.tex([x0 - 0.55, y0 + fu * ky], 'f_u', { color: K.yellow, size: 0.85 });
    var hk = S.text([x0 + 3.6, y0 + 1.0], '$\\sigma = E\\varepsilon$, $E = 2{,}1\\cdot 10^5$ MPa', { color: K.blue, size: 0.75 });
    var t2 = S.text([X(0.011), y0 + fy * ky - 0.45], 'thềm chảy', { color: K.green, size: 0.7 });
    var t3 = S.text([X(0.09), y0 + 330 * ky - 0.7], 'củng cố', { color: K.yellow, size: 0.7 });
    var t4 = S.text([X(0.22), y0 + 365 * ky + 0.5], 'thắt cổ', { color: K.orange, size: 0.7 });
    var br = S.point([X(er), y0 + sig(er) * ky], { color: K.red }), tb = S.text([X(er) - 0.1, y0 + sig(er) * ky - 0.55], 'đứt', { color: K.red, size: 0.7 });
    var eA = 0.08, unl = S.segment([X(eA), y0 + sig(eA) * ky], [X(eA - sig(eA) / E), y0], { color: K.teal, width: 2.5, dash: 5 });
    var tUn = S.text([X(eA) - 0.2, y0 + 0.5], 'dỡ tải: song song đoạn đàn hồi, còn ε dư', { color: K.teal, size: 0.65 });
    var h1 = S.polygon(half(4.6, true), { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.25 });
    var h2 = S.polygon(half(4.6, false), { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.25 });
    S.step('Mẫu thép CCT38 được kẹp vào máy kéo. Máy tăng lực $P$ thật chậm; ta ghi ứng suất $\\sigma = P/A_0$ và biến dạng $\\varepsilon = \\Delta l/l_0$ của đoạn đo.',
      [S.create([grip1, sp]), S.write(tP, { delay: 0.4 }), S.create([ax, ay], { delay: 0.6 }), S.write([lx, ly, note], { delay: 1.1 })], { wait: 0.3 });
    S.step('Giai đoạn <b>đàn hồi</b>: ứng suất tỉ lệ với biến dạng theo định luật Hooke. Đường rất dốc vì $E$ lớn; mẫu gần như chưa dài thêm. Bỏ lực, mẫu trở về như cũ.',
      [S.create([pull, tPull]), S.create(c1, { dur: 1.5, delay: 0.3 }), S.transform(sp, spec(2.62, 0), { dur: 1.5, delay: 0.3 }), S.shift([pull, tPull], [0, -0.02], { dur: 1.5, delay: 0.3 }), S.write(hk, { delay: 1.4 })]);
    S.step('Tới <b>giới hạn chảy</b> $f_y = 240$ MPa, thép dãn tiếp mà lực gần như không tăng: <b>thềm chảy</b>, biến dạng tới khoảng 2 %, gấp hơn chục lần cuối giai đoạn đàn hồi.',
      [S.fadeOut(hk), S.create(c2, { dur: 2 }), S.transform(sp, spec(2.85, 0), { dur: 2 }), S.shift([pull, tPull], [0, -0.23], { dur: 2 }), S.create(yl, { delay: 0.6 }), S.write([tY, t2], { delay: 1.2 })]);
    S.step('Sau thềm chảy là giai đoạn <b>củng cố</b>: muốn dãn thêm phải tăng lực, tới đỉnh là <b>giới hạn bền</b> $f_u = 380$ MPa. Mẫu dài ra thấy rõ.',
      [S.create(c3, { dur: 2.5 }), S.transform(sp, spec(4.0, 0.03), { dur: 2.5 }), S.shift([pull, tPull], [0, -1.15], { dur: 2.5 }), S.write(t3, { delay: 1.2 }), S.create(ul, { delay: 2.1 }), S.write(tU, { delay: 2.5 })]);
    S.step('Nếu dỡ tải giữa chừng, đường dỡ tải song song với đoạn đàn hồi: phần đàn hồi mất đi, phần dẻo ở lại thành <b>biến dạng dư</b>.',
      [S.create(unl, { dur: 1.4 }), S.write(tUn, { delay: 0.8 })], { wait: 0.5 });
    S.step('Mẫu bắt đầu <b>thắt cổ</b> ở một chỗ, diện tích ở đó giảm nhanh nên lực đo được giảm, rồi mẫu <b>đứt</b> ở độ dãn dài khoảng một phần tư. Thép dẻo báo trước rất lâu trước khi phá hoại.',
      [S.fadeOut([unl, tUn]), S.create(c4, { dur: 2 }), S.transform(sp, spec(4.6, 0.24), { dur: 2 }), S.shift([pull, tPull], [0, -0.6], { dur: 2 }), S.write(t4, { delay: 0.8 }), S.create(br, { delay: 2 }), S.write(tb, { delay: 2.2 }),
       S.fadeOut(sp, { delay: 2.1, dur: 0.2 }), S.fadeIn([h1, h2], { delay: 2.1, dur: 0.2 }), S.shift(h2, [0, -0.3], { delay: 2.3, dur: 0.6 }), S.shift([pull, tPull], [0, -0.3], { delay: 2.3, dur: 0.6 })], { wait: 1 });
  }
});
