// Hoạt hình ch01 bài 3: xoay mặt cắt nghiêng của thanh chịu kéo một trục — σθ = (P/A)cos²θ, τθ = (P/2A)sin2θ.
GeoAnim.register('ch01_b3', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var th = S.value(0);                       // độ
    var c = [-3.4, 1.6], H = 0.95;
    function rad() { return th.get() * Math.PI / 180; }
    function nrm() { var t = rad(); return [Math.cos(t), Math.sin(t)]; }
    function clip() {                           // giữ phần chữ nhật phía n·(p − c) ≤ 0
      var R = [[-7.2, c[1] - H], [-0.6, c[1] - H], [-0.6, c[1] + H], [-7.2, c[1] + H]], n = nrm(), out = [];
      function d(p) { return n[0] * (p[0] - c[0]) + n[1] * (p[1] - c[1]); }
      for (var i = 0; i < 4; i++) {
        var p = R[i], q = R[(i + 1) % 4], dp = d(p), dq = d(q);
        if (dp <= 0) out.push(p);
        if (dp * dq < 0) { var s = dp / (dp - dq); out.push([p[0] + s * (q[0] - p[0]), p[1] + s * (q[1] - p[1])]); }
      }
      return out;
    }
    var bar = S.polygon(clip, { color: K.white, width: 2, fill: K.blue, fillOpacity: 0.25 });
    var P = S.arrow([-7.2, c[1]], [-8.6, c[1]], { color: K.red, width: 4 });
    var lP = S.tex([-6.6, c[1] + 1.4], 'P', { color: K.red, size: 1.1 });
    var sig = S.arrow(c, function () { var n = nrm(), k = 2.2 * Math.pow(Math.cos(rad()), 2); return [c[0] + k * n[0], c[1] + k * n[1]]; }, { color: K.red, width: 4 });
    var tau = S.arrow(c, function () { var t = rad(), k = 2.2 * 0.5 * Math.sin(2 * t) * 2; return [c[0] + k * Math.sin(t) * 0.5, c[1] - k * Math.cos(t) * 0.5]; }, { color: K.orange, width: 4 });
    var ls = S.tex(function () { var n = nrm(), k = 2.2 * Math.pow(Math.cos(rad()), 2) + 0.5; return [c[0] + k * n[0] + 0.2, c[1] + k * n[1] + 0.25]; }, '\\sigma_\\theta', { color: K.red });
    var lt = S.tex(function () { var t = rad(), k = 1.1 * Math.sin(2 * t) + 0.45 * (Math.sin(2 * t) >= 0 ? 1 : -1); return [c[0] + k * Math.sin(t) + 0.35, c[1] - k * Math.cos(t)]; }, '\\tau_\\theta', { color: K.orange });
    var lth = S.tex([-2.2, -0.2], function () { return '\\theta = ' + S.fmt(th.get(), 0) + '^\\circ'; }, { color: K.yellow });
    // đồ thị
    var gx0 = 0.6, gx1 = 7.2, gy = -2.2, k = 2.2;
    function X(d) { return gx0 + (gx1 - gx0) * d / 180; }
    var ax = S.segment([gx0, gy], [gx1 + 0.2, gy], { color: K.white, width: 2 }), ay = S.segment([gx0, gy - 1.4], [gx0, gy + 2.6], { color: K.white, width: 2 });
    var cs = S.graph(function (x) { var t = (x - gx0) / (gx1 - gx0) * Math.PI; return gy + k * Math.cos(t) * Math.cos(t); }, gx0, gx1, { color: K.red, width: 3 });
    var ct = S.graph(function (x) { var t = (x - gx0) / (gx1 - gx0) * Math.PI; return gy + k * 0.5 * Math.sin(2 * t); }, gx0, gx1, { color: K.orange, width: 3 });
    var ds = S.point(function () { return [X(th.get()), gy + k * Math.pow(Math.cos(rad()), 2)]; }, { color: K.red, r: 7 });
    var dt = S.point(function () { return [X(th.get()), gy + k * 0.5 * Math.sin(2 * rad())]; }, { color: K.orange, r: 7 });
    var t45 = S.tex([X(45), gy - 0.45], '45^\\circ', { color: K.grey, size: 0.8 }), t90 = S.tex([X(90), gy - 0.45], '90^\\circ', { color: K.grey, size: 0.8 }), t180 = S.tex([X(180), gy - 0.45], '180^\\circ', { color: K.grey, size: 0.8 });
    var l1 = S.tex([X(150), gy + 2.6], '\\dfrac{P}{A_t}\\cos^2\\theta', { color: K.red, size: 0.85 }), l2 = S.tex([X(150), gy - 1.25], '\\dfrac{P}{2A_t}\\sin 2\\theta', { color: K.orange, size: 0.85 });
    var e1 = S.tex([-3.6, -1.9], '\\sigma_{max} = \\dfrac{P}{A_t}\\;(\\theta = 0^\\circ)', { color: K.white, size: 0.9 });
    var e2 = S.tex([-3.6, -3.1], '\\tau_{max} = \\dfrac{P}{2A_t}\\;(\\theta = 45^\\circ)', { color: K.white, size: 0.9 });
    var e3 = S.tex([-3.6, -4.2], '\\sigma_{max} = 2\\,|\\tau_{max}|', { color: K.yellow, size: 1.05 });
    S.step('Thanh chịu kéo đúng tâm bởi lực $P$. Cắt thanh bằng một mặt phẳng có pháp tuyến $n$ nghiêng góc $\\theta$ so với trục, giữ phần bên trái.', [S.create(bar), S.create(P, { delay: 0.3 }), S.write(lP, { delay: 0.5 }), S.create([ax, ay], { delay: 0.6 }), S.write([t45, t90, t180], { delay: 0.9 })]);
    S.step('Với $\\theta = 0$ (mặt cắt ngang): chỉ có ứng suất pháp $\\sigma = P/A_t$, ứng suất tiếp bằng không.', [S.create([sig]), S.write([ls, lth]), S.fadeIn([ds, dt]), S.write(e1, { delay: 0.6 })]);
    S.step('Xoay dần mặt cắt: diện tích mặt nghiêng tăng ($A_t/\\cos\\theta$), lực $P$ tách thành thành phần pháp và thành phần tiếp. Tại $45^\\circ$ ứng suất tiếp lớn nhất.', [S.create([tau, cs, ct], { dur: 0.8 }), S.write(lt), S.set(th, { v: 45 }, { dur: 3, delay: 0.3 }), S.write([l1, l2], { delay: 1 }), S.write(e2, { delay: 2.6 })]);
    S.step('Đến $90^\\circ$ mặt cắt song song với trục: cả hai ứng suất bằng không. Qua $90^\\circ$ ứng suất tiếp đổi dấu (đổi chiều).', [S.set(th, { v: 120 }, { dur: 3.2 })]);
    S.step('Tới $180^\\circ$ ta trở về mặt cắt ngang. Kết quả quan trọng: ứng suất pháp lớn nhất gấp đôi ứng suất tiếp lớn nhất.', [S.set(th, { v: 180 }, { dur: 2 }), S.write(e3, { delay: 1 })], { wait: 1.5 });
  }
});
