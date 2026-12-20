/* Hoạt hình ch04 bài 1: cột hai đầu khớp mất ổn định khi N đạt N_cr; cột thực có độ cong ban đầu; chiều dài tính toán theo liên kết */
GeoAnim.register('ch04_euler', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var x0 = -6, yb = -3.4, H = 6.4, a = S.value(0), nv = S.value(0);
    function col(f, amp, xc) { var p = []; for (var i = 0; i <= 40; i++) { var s = i / 40; p.push([xc + amp() * f(s), yb + H * s]); } return p; }
    var sine = function (s) { return Math.sin(Math.PI * s); };
    var c1 = S.path(function () { return col(sine, function () { return a.s.v; }, x0); }, { color: K.blue, width: 6 });
    var pinB = S.polygon([[x0, yb], [x0 - 0.35, yb - 0.5], [x0 + 0.35, yb - 0.5]], { color: K.white, width: 2 });
    var gB = S.segment([x0 - 0.6, yb - 0.5], [x0 + 0.6, yb - 0.5], { color: K.grey, width: 3 });
    var pinT = S.circle([x0, yb + H], 0.16, { color: K.white, width: 2 });
    var gT = S.segment([x0 + 0.35, yb + H + 0.4], [x0 + 0.35, yb + H - 0.4], { color: K.grey, width: 3 });
    var Na = S.arrow([x0, yb + H + 1.15], [x0, yb + H + 0.2], { color: K.red, width: 4 });
    var lN = S.tex([x0 + 0.55, yb + H + 0.85], 'N', { color: K.red });
    /* đồ thị N theo độ võng δ */
    var ox = -2.2, oy = -3.4, gx = function (d) { return ox + d * 5.2; }, gy = function (n) { return oy + n * 5.0; };
    var ax1 = S.arrow([ox, oy], [ox + 6, oy], { color: K.grey, width: 2 });
    var ax2 = S.arrow([ox, oy], [ox, oy + 6.2], { color: K.grey, width: 2 });
    var lx = S.tex([ox + 6.1, oy - 0.4], '\\delta', { color: K.grey, size: 0.9 });
    var ly = S.tex([ox - 0.45, oy + 6.1], 'N', { color: K.grey, size: 0.9 });
    var lcr = S.segment([ox, gy(1)], [ox + 5.8, gy(1)], { color: K.yellow, width: 1.5, dash: 6 });
    var tcr = S.tex([ox + 5.4, gy(1) + 0.4], 'N_{cr}', { color: K.yellow, size: 0.9 });
    var dot = S.dot(function () { return [gx(nv.s.v < 1 ? 0 : a.s.v / 0.9 * 0.8), gy(Math.min(nv.s.v, 1))]; }, { color: K.blue, r: 0.13 });
    var bif = S.polyline([[gx(0), gy(0)], [gx(0), gy(1)], [gx(0.8), gy(1)]], { color: K.blue, width: 3 });
    var real = S.path(function () { var p = []; for (var i = 0; i <= 60; i++) { var d = 0.03 + i / 60 * 0.75, n = d / (d + 0.12) * 0.86; n -= Math.max(0, d - 0.42) * 0.55; p.push([gx(d), gy(Math.max(0, n * (d < 0.031 ? 0 : 1)))]); } p.unshift([gx(0.03), gy(0)]); return p; }, { color: K.orange, width: 3, dash: 7 });
    var treal = S.text([ox + 3.4, gy(0.62)], 'cột thực (có độ cong ban đầu)', { color: K.orange, size: 0.72 });
    var fcr = S.tex([5.2, 2.6], 'N_{cr} = \\dfrac{\\pi^2 E I}{(\\mu l)^2}', { color: K.yellow, size: 1.1 });
    /* ba sơ đồ khác */
    var xs = [1.0, 3.6, 6.3], shp = [function (s) { return 1 - Math.cos(Math.PI * s / 2); },
      function (s) { var q = 4.4934; return (Math.sin(q * s) - q * Math.cos(q * s) - q * s + q) / 6.283; },
      function (s) { return (1 - Math.cos(2 * Math.PI * s)) / 2; }];
    var mus = ['\\mu = 2', '\\mu = 0{,}7', '\\mu = 0{,}5'], cols = [], labs = [], bases = [], tops = [];
    var amp2 = function () { return 0.7; };
    for (var k = 0; k < 3; k++) {
      (function (k) {
        cols.push(S.path(col(shp[k], amp2, xs[k]), { color: K.teal, width: 5 }));
        bases.push(S.segment([xs[k] - 0.6, yb], [xs[k] + 0.6, yb], { color: K.grey, width: 5 }));
        labs.push(S.tex([xs[k] + 0.3, yb - 0.6], mus[k], { color: K.teal, size: 0.85 }));
        var tx = xs[k] + 0.7 * shp[k](1);
        if (k === 1) tops.push(S.circle([tx, yb + H], 0.16, { color: K.white, width: 2 }));
        if (k === 2) tops.push(S.segment([tx - 0.6, yb + H], [tx + 0.6, yb + H], { color: K.grey, width: 5 }));
      })(k);
    }
    var t2 = S.text([3.6, 4.1], 'chân ngàm – đầu tự do · ngàm – khớp · ngàm – ngàm', { color: K.white, size: 0.7 });
    S.step('Cột thẳng, hai đầu khớp, chịu lực nén đúng tâm $N$. Khi $N$ còn nhỏ, cột vẫn thẳng: điểm trên đồ thị đi thẳng lên theo trục $N$.',
      [S.create([c1, pinB, gB, pinT, gT]), S.create([Na], { delay: 0.4 }), S.write(lN, { delay: 0.6 }), S.create([ax1, ax2], { delay: 0.6 }), S.write([lx, ly], { delay: 1 }),
       S.create(lcr, { delay: 1.2 }), S.write(tcr, { delay: 1.4 }), S.create(dot, { delay: 1.4 }), S.set(nv, { v: 0.97 }, { dur: 2, delay: 1.6 })]);
    S.step('Khi $N$ đạt lực tới hạn $N_{cr}$, ngoài dạng thẳng còn có dạng cân bằng cong theo nửa sóng sin. Cột võng sang bên mà lực không tăng thêm: cột đã mất ổn định.',
      [S.set(nv, { v: 1 }, { dur: 0.4 }), S.set(a, { v: 0.9 }, { dur: 2, delay: 0.4 }), S.create(bif, { delay: 0.4, dur: 2 }), S.write(fcr, { delay: 1.6 })]);
    S.step('Cột thật luôn có độ cong ban đầu và ứng suất dư: nó võng ngay từ đầu và đạt lực lớn nhất thấp hơn $N_{cr}$. Tiêu chuẩn kể điều này qua hệ số uốn dọc $\\varphi$ nhỏ hơn 1.',
      [S.create(real, { dur: 2 }), S.write(treal, { delay: 1.2 })]);
    S.step('Liên kết hai đầu đổi dạng đường cong. Chiều dài tính toán $l_0 = \\mu l$ là chiều dài một nửa sóng sin tương đương: ngàm – tự do $\\mu = 2$, ngàm – khớp $0{,}7$, ngàm – ngàm $0{,}5$.',
      [S.fadeOut([ax1, ax2, lx, ly, lcr, tcr, dot, bif, real, treal, fcr], { dur: 0.6 }), S.create(cols, { delay: 0.6, dur: 1.4 }), S.create(bases.concat(tops), { delay: 0.6 }),
       S.write(labs, { delay: 1.6 }), S.write(t2, { delay: 2 })], { wait: 1.2 });
  }
});
