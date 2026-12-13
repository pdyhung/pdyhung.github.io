/* Hoạt hình ch07 bài 1: cột trong ETABS — mặt tương tác N–M và hệ số PMM = OA/OB */
GeoAnim.register('ch07_cot_etabs_pmm', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    // ---- số liệu: cột 250x500, B20 + CB300-T, 10Φ16, l0 = 2800 mm
    var b = 250, h = 500, a = 35, l0 = 2800, Rb = 11.5, Eb = 27500, Rs = 260, Rsc = 260, Es = 200000;
    var Atot = 10 * Math.PI * 16 * 16 / 4, Af = 3 * Math.PI * 16 * 16 / 4, h0 = h - a;
    var N = 1105.28, M3 = 18.88, M2 = 12.24;
    var e1 = M3 * 1000 / N, ea = Math.max(l0 / 600, h / 30, 10), e0 = Math.max(e1, ea);
    var Mmin3 = N * ea / 1000, Mmin2 = N * Math.max(l0 / 600, b / 30, 10) / 1000;
    var Ib = b * Math.pow(h, 3) / 12, Is = 2 * Atot * Math.pow(h / 2 - a, 2);
    var de = Math.min(Math.max(0.15, e0 / h), 1.5), kb = 0.15 / (1.8 * (0.3 + de));
    var D = kb * Eb * Ib + 0.7 * Es * Is, Ncr = Math.PI * Math.PI * D / (l0 * l0) / 1000;
    var eta = 1 / (1 - N / Ncr), Mtt = N * eta * e0 / 1000;
    // ---- đường cong tương tác (một phương, As = As')
    var xiR = 0.8 / (1 + (Rs / Es) / 0.0035), curve = [], i, x, ss, Nn, Mm;
    for (i = 0; i <= 70; i++) {
      x = h * i / 70; ss = x / h0 <= xiR ? Rs : Math.max(-Rsc, Math.min(Rs, Rs * (1 - x / h0) / (1 - xiR)));
      Nn = (Rb * b * x + Rsc * Af - ss * Af) / 1000;
      Mm = (Rb * b * x * (h / 2 - x / 2) + Rsc * Af * (h / 2 - a) + ss * Af * (h / 2 - a)) / 1e6;
      curve.push([Mm, Nn]);
    }
    var Mmax = 0, Nmax = 0;
    curve.forEach(function (p) { Mmax = Math.max(Mmax, p[0]); Nmax = Math.max(Nmax, p[1]); });
    var O = [1.0, -3.9], sx = 6.2 / Mmax, sy = 7.7 / Nmax;
    function P(m, n) { return [O[0] + m * sx, O[1] + n * sy]; }
    function ray(m, n) { // giao tia O->(m,n) với đường cong; trả về hệ số s sao cho B = s*A
      var best = null, j, p, q, dx, dy, ex, ey, det, t, u;
      for (j = 0; j < curve.length - 1; j++) {
        p = curve[j]; q = curve[j + 1]; ex = q[0] - p[0]; ey = q[1] - p[1];
        det = m * (-ey) + ex * n; if (Math.abs(det) < 1e-12) continue;
        t = (p[0] * (-ey) + ex * p[1]) / det; u = (m * p[1] - n * p[0]) / det;
        if (t > 0 && u >= 0 && u <= 1 && (best === null || t < best)) best = t;
      }
      return best;
    }
    var k = S.value(1), u = S.value(0);
    function Apt() { return [k.s.v * Mtt, N]; }
    function Bs() { var A_ = Apt(); return ray(A_[0], A_[1]); }
    function pmm() { return 1 / Bs(); }
    // ---- mặt cắt cột (bên trái)
    var sc = 0.0075, C = [-4.9, 0.4], W = b * sc, H = h * sc;
    var sec = S.polygon([[C[0] - W / 2, C[1] - H / 2], [C[0] + W / 2, C[1] - H / 2], [C[0] + W / 2, C[1] + H / 2], [C[0] - W / 2, C[1] + H / 2]],
      { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var bars = [], bp = [], dx = (b / 2 - a) * sc, dy = (h / 2 - a) * sc;
    [[-1, -1], [0, -1], [1, -1], [-1, 1], [0, 1], [1, 1], [-1, -1 / 3], [1, -1 / 3], [-1, 1 / 3], [1, 1 / 3]].forEach(function (q) {
      bars.push(S.point([C[0] + q[0] * dx, C[1] + q[1] * dy], { color: K.orange, r: 5 }));
    });
    var lb = S.tex([C[0], C[1] - H / 2 - 0.4], 'b = 250', { color: K.green, size: 0.8 });
    var lh = S.tex([C[0] + W / 2 + 0.75, C[1]], 'h = 500', { color: K.blue, size: 0.8 });
    var ttl = S.tex([C[0], C[1] + H / 2 + 0.45], '\\text{C25X50},\\ 10\\Phi 16', { color: K.white, size: 0.8 });
    var tN = S.tex([-4.9, -3.15], 'N = ' + S.fmt(N, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.9 });
    var tM = S.tex([-4.9, -3.85], 'M_3 = ' + S.fmt(M3, 2) + ',\\ M_2 = ' + S.fmt(M2, 2), { color: K.teal, size: 0.8 });
    var tE = S.tex([-4.9, -3.15], 'e_a = \\max\\!\\left(\\tfrac{l}{600},\\tfrac{h}{30},10\\right) = ' + S.fmt(ea, 2) + '\\ \\text{mm}', { color: K.green, size: 0.8 });
    var tMin = S.tex([-4.9, -3.85], 'M_{3,\\min} = N e_a = ' + S.fmt(Mmin3, 2) + ' < ' + S.fmt(M3, 2), { color: K.green, size: 0.8 });
    // ---- biểu đồ tương tác (bên phải)
    var axN = S.arrow(O, [O[0], O[1] + 8.1], { color: K.muted, width: 2 });
    var axM = S.arrow(O, [O[0] + 6.6, O[1]], { color: K.muted, width: 2 });
    var lN = S.tex([O[0] - 0.55, O[1] + 7.9], 'N', { color: K.yellow, size: 0.9 });
    var lM = S.tex([O[0] + 6.5, O[1] - 0.45], 'M', { color: K.teal, size: 0.9 });
    var cv = S.path(function () {
      var n = Math.max(2, Math.round(u.s.v * curve.length)), out = [], j;
      for (j = 0; j < n && j < curve.length; j++) out.push(P(curve[j][0], curve[j][1]));
      return out;
    }, { color: K.blue, width: 3.5 });
    var fillTxt = S.text([O[0] + 1.6, O[1] + 2.0], 'vùng an toàn', { color: K.blue, size: 0.75 });
    var pA = S.point(function () { var q = Apt(); return P(q[0], q[1]); }, { color: function () { return pmm() < 1 ? K.yellow : K.red; }, r: 6, label: 'A', labelDir: [0.45, 0.2] });
    var pB = S.point(function () { var q = Apt(), s = Bs(); return P(q[0] * s, q[1] * s); }, { color: K.green, r: 6, label: 'B', labelDir: [0.4, 0.3] });
    var oa = S.segment(O, function () { var q = Apt(); return P(q[0], q[1]); }, { color: K.yellow, width: 3.5 });
    var ob = S.segment(function () { var q = Apt(); return P(q[0], q[1]); }, function () { var q = Apt(), s = Bs(); return P(q[0] * s, q[1] * s); }, { color: K.green, width: 3, dash: 7 });
    var tPMM = S.tex([-4.3, 4.5], function () { return '\\text{PMM} = \\dfrac{OA}{OB} = ' + S.fmt(pmm(), 3); }, { color: function () { return pmm() < 1 ? K.yellow : K.red; }, size: 1.0, anchor: 'left' });
    var tOK = S.text([-4.3, 3.6], function () { return pmm() < 1 ? 'PMM < 1: đạt' : 'PMM > 1: không đạt'; }, { color: function () { return pmm() < 1 ? K.green : K.red; }, size: 0.85, anchor: 'left' });
    var tA = S.tex([2.4, -2.75], 'A = (\\eta N e_0,\\ N),\\ \\eta = ' + S.fmt(eta, 3), { color: K.white, size: 0.75, anchor: 'left' });
    // ---- ETABS vs thép tối thiểu
    var Asmin = 0.01 * b * h, wE = 337 / Asmin * 3.4;
    var bE = S.polygon([[-6.4, -2.0], [-6.4 + wE, -2.0], [-6.4 + wE, -2.6], [-6.4, -2.6]], { color: K.red, fill: K.red, fillOpacity: 0.5 });
    var bM = S.polygon([[-6.4, -3.1], [-3.0, -3.1], [-3.0, -3.7], [-6.4, -3.7]], { color: K.green, fill: K.green, fillOpacity: 0.5 });
    var tbE = S.tex([-2.6, -2.3], 'A_s^{ETABS} = 337\\ \\text{mm}^2\\ (0{,}27\\%)', { color: K.red, size: 0.75, anchor: 'left' });
    var tbM = S.tex([-2.6, -3.4], '1{,}0\\%\\,bh = ' + S.fmt(Asmin, 0) + '\\ \\text{mm}^2', { color: K.green, size: 0.75, anchor: 'left' });
    var tEx = S.text([-6.4, -4.6], 'ETABS chỉ tham khảo, chốt theo Excel', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Cột <b>C25X50</b> của nhà phố, tầng 2: tiết diện $250 \\times 500$, 10 thanh $\\Phi 16$. Ta cần biết nó có đủ khả năng chịu lực không.',
      [S.create(sec, { dur: 1.2 }), S.lag(S.fadeIn(bars, { scale: 0.3 }), 0.1, 0.8), S.write(ttl, { delay: 0.6 }), S.write(lb, { delay: 1.2 }), S.write(lh, { delay: 1.4 })]);
    S.step('ETABS cho nội lực nguy hiểm nhất: <b>nén lớn</b> $N = 1105$ kN, moment chỉ vài chục kN·m ($M_3$ theo cạnh 500, $M_2$ theo cạnh 250).',
      [S.write(tN), S.write(tM, { delay: 0.8 })]);
    S.step('Nhưng moment không được nhỏ hơn mức tối thiểu $N e_a$: $e_a = \\max(l/600,\\ h/30,\\ 10)$. Ở đây $M_3 = 18{,}88$ vẫn lớn hơn $M_{3,\\min}$, nên dùng $M_3$.',
      [S.fadeOut([tN, tM], { dur: 0.4 }), S.write(tE, { delay: 0.5 }), S.write(tMin, { delay: 1.3 })]);
    S.step('Khả năng chịu lực của cột là một <b>đường cong tương tác</b> trên mặt phẳng $(M, N)$: điểm nội lực nằm bên trong thì cột an toàn.',
      [S.fadeOut([tE, tMin], { dur: 0.4 }), S.create(axN), S.create(axM, { delay: 0.2 }), S.write(lN, { delay: 0.5 }), S.write(lM, { delay: 0.6 }),
        S.tween(function (t) { u.s.v = t; }, { dur: 2.4, delay: 0.8, ease: 'inOut' }), S.fadeIn(fillTxt, { delay: 3 })]);
    S.step('Điểm nội lực $A = (\\eta N e_0,\\ N)$, với $\\eta = ' + S.fmt(eta, 3) + '$ là hệ số uốn dọc. $A$ nằm sát trục $N$ — đúng trạng thái nén lớn, moment nhỏ.',
      [S.create(pA), S.write(tA, { delay: 0.6 })]);
    S.step('Vẽ tia $OA$ cắt đường cong tại $B$. ETABS gọi tỉ số $\\mathrm{PMM} = OA/OB$. Ở đây $A$ còn rất xa đường cong nên PMM nhỏ.',
      [S.create(oa), S.create(pB, { delay: 0.6 }), S.create(ob, { delay: 0.9 }), S.write(tPMM, { delay: 1.2 }), S.fadeIn(tOK, { delay: 1.8 })], { wait: 1 });
    S.step('Thử tăng moment tác dụng: $A$ trượt ngang về phía đường cong, PMM tăng dần. Khi $A$ chạm $B$ thì PMM $= 1$; vượt qua là cột <b>không đạt</b>.',
      [S.tween(function (t) { k.s.v = 1 + t * (1.15 / pmm0() * 1 - 1 + 0); }, { dur: 3.5, ease: 'inOut' })], { wait: 1 });
    function pmm0() { return 1 / ray(Mtt, N); }
    S.step('Lưu ý: ETABS không xét thép tối thiểu — nó trả $A_s = 337$ mm$^2$ (0,27 %) trong khi cấu tạo cần cỡ $1{,}0\\%\\, bh$. Vì vậy ETABS chỉ để tham khảo, kết quả cuối lấy theo bảng tính Excel TCVN 5574:2018.',
      [S.fadeOut([pA, pB, oa, ob, tPMM, tOK, tA, fillTxt, cv, axN, axM, lN, lM], { dur: 0.5 }),
        S.fadeIn([bE, bM, tbE, tbM, tEx], { delay: 0.6 })]);
    S.step('<b>Tóm lại:</b> chạy mọi tổ hợp ULS, lấy $N$, $M_2$, $M_3$ và $A_s$; cột an toàn khi $\\mathrm{PMM} = OA/OB < 1$; kết quả cuối kiểm lại bằng Excel.',
      [S.indicate([tEx, tbM], { dur: 1.2 })], { wait: 1.5 });
  }
});
