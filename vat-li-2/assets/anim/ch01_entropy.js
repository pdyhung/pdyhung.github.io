/* Hoạt hình ch01 bài 6: nhiệt chỉ chảy một chiều (entropy), ý nghĩa thống kê, hiệu suất động cơ và giới hạn Carnot */
GeoAnim.register('ch01_entropy', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var TH = 400, TC = 300, Q = 1200;
    var dSH = -Q / TH, dSC = Q / TC, dS = dSH + dSC;
    function C(n, k) { var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
    /* --- Phần 1-3: hai vật --- */
    var hot = S.polygon([[-6.5, -0.5], [-2.5, -0.5], [-2.5, 2.5], [-6.5, 2.5]], { color: K.red, fill: K.red, fillOpacity: 0.3, width: 3 });
    var cold = S.polygon([[2.5, -0.5], [6.5, -0.5], [6.5, 2.5], [2.5, 2.5]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var lH = S.tex([-4.5, 1], 'T_H = ' + TH + '\\ \\text{K}', { color: K.red, size: 0.95 });
    var lC = S.tex([4.5, 1], 'T_C = ' + TC + '\\ \\text{K}', { color: K.blue, size: 0.95 });
    var flow = S.arrow([-2.2, 1], [2.2, 1], { color: K.orange, width: 5 });
    var lQ = S.tex([0, 1.8], 'Q = ' + Q + '\\ \\text{J}', { color: K.orange, size: 0.95 });
    var back = S.arrow([2.2, -1.6], [-2.2, -1.6], { color: K.red, width: 4, dash: 8 });
    var cross = S.polyline([[-0.5, -1.1], [0.5, -2.1]], { color: K.red, width: 5 });
    var cross2 = S.polyline([[0.5, -1.1], [-0.5, -2.1]], { color: K.red, width: 5 });
    var sH = S.tex([-4.5, -2.6], '\\Delta S_H = -\\dfrac{Q}{T_H} = ' + S.fmt(dSH, 2) + '\\ \\text{J/K}', { color: K.red, size: 0.85 });
    var sC = S.tex([4.5, -2.6], '\\Delta S_C = +\\dfrac{Q}{T_C} = +' + S.fmt(dSC, 2) + '\\ \\text{J/K}', { color: K.blue, size: 0.85 });
    var sT = S.tex([0, -4.45], '\\Delta S = ' + S.fmt(dS, 2) + '\\ \\text{J/K} > 0', { color: K.yellow, size: 1.1 });
    var sT2 = S.tex([0, -3.6], '\\text{Chiều ngược lại: } \\Delta S = ' + S.fmt(-dS, 2) + ' < 0 \\Rightarrow \\text{bị cấm}', { color: K.red, size: 0.9 });
    /* --- Phần 4: thống kê, 4 phân tử --- */
    var N = 4, bars = [], labs = [], k, ws = [];
    for (k = 0; k <= N; k++) {
      (function (k) {
        var x0 = -5 + k * 2.2, h = C(N, k) * 0.5, col = (k === 2) ? K.yellow : K.teal;
        bars.push(S.polygon([[x0 - 0.8, -3], [x0 + 0.8, -3], [x0 + 0.8, -3 + h], [x0 - 0.8, -3 + h]], { color: col, fill: col, fillOpacity: 0.4, width: 2 }));
        labs.push(S.tex([x0, -3.5], String(k) + '\\text{ trái}', { color: K.muted, size: 0.75 }));
        labs.push(S.tex([x0, -2.6 + h], String(C(N, k)), { color: col, size: 0.9 }));
      })(k);
    }
    var tot = S.tex([0, 4.3], '\\text{Tổng } 2^4 = ' + Math.pow(2, N) + ' \\text{ vi trạng thái}', { color: K.white, size: 0.9 });
    var pm = S.tex([0, 3.4], 'P(2\\text{ trái}) = \\dfrac{' + C(4, 2) + '}{16} = ' + S.fmt(C(4, 2) / 16, 3) + '\\qquad P(\\text{cả 4 trái}) = \\dfrac{1}{16}', { color: K.yellow, size: 0.85 });
    var big = S.tex([0, 2.5], '\\text{Với } N = 100: \\; P(\\text{cả } N \\text{ trái}) = 2^{-100} \\approx ' + S.fmt(Math.pow(2, -100) * 1e30, 2) + '\\cdot 10^{-30}', { color: K.orange, size: 0.8 });
    var sk = S.tex([0, 1.5], 'S = k_B \\ln \\Omega', { color: K.green, size: 1.1 });
    /* --- Phần 5-6: động cơ --- */
    var QH = 100, e = 0.4, W = QH * e, QCc = QH - W, eC = 1 - TC / 500;
    var rH = S.polygon([[-3, 3.4], [3, 3.4], [3, 4.6], [-3, 4.6]], { color: K.red, fill: K.red, fillOpacity: 0.3, width: 3 });
    var rC = S.polygon([[-3, -4.6], [3, -4.6], [3, -3.4], [-3, -3.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var rHl = S.tex([0, 4], 'T_H', { color: K.red, size: 1 });
    var rCl = S.tex([0, -4], 'T_C', { color: K.blue, size: 1 });
    var eng = S.circle([0, 0], 1.2, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var engl = S.tex([0, 0], '\\text{Động cơ}', { size: 0.75 });
    var aH = S.arrow([0, 3.3], [0, 1.3], { color: K.orange, width: 6 });
    var aC = S.arrow([0, -1.3], [0, -3.3], { color: K.blue, width: 3 });
    var aW = S.arrow([1.3, 0], [4.5, 0], { color: K.green, width: 5 });
    var tH = S.tex([-1.8, 2.3], 'Q_H = ' + QH + '\\ \\text{J}', { color: K.orange, size: 0.85 });
    var tC = S.tex([-1.8, -2.3], 'Q_C', { color: K.blue, size: 0.85 });
    var tW = S.tex([2.9, 0.6], 'W', { color: K.green, size: 1 });
    var eq1 = S.tex([5.4, 2.6], 'Q_H = W + Q_C', { color: K.white, size: 0.85 });
    var eq2 = S.tex([5.4, 1.6], 'e = \\dfrac{W}{Q_H} = 1 - \\dfrac{Q_C}{Q_H} < 1', { color: K.yellow, size: 0.85 });
    var eq3 = S.tex([-5.4, 2.6], '\\text{Carnot: } e \\le 1 - \\dfrac{T_C}{T_H}', { color: K.yellow, size: 0.9 });
    var eq4 = S.tex([-5.4, 0.6], 'T_H = 500\\ \\text{K},\\ T_C = 300\\ \\text{K}', { color: K.white, size: 0.75 });
    var eq5 = S.tex([-5.4, -0.8], 'e_C = 1 - \\dfrac{300}{500} = ' + S.fmt(eC, 2), { color: K.green, size: 0.9 });
    var q60 = S.tex([-1.8, -2.3], 'Q_C \\ge ' + S.fmt(QH * (1 - eC), 0) + '\\ \\text{J}', { color: K.blue, size: 0.85 });

    S.step('Cốc cà phê nóng luôn nguội đi bên cạnh cốc nước lạnh, chưa ai thấy chiều ngược lại. Nhiệt tự truyền từ vật &lt;b&gt;nóng&lt;/b&gt; sang vật &lt;b&gt;lạnh&lt;/b&gt;.'.replace(/&lt;/g,'<').replace(/&gt;/g,'>'),
      [S.create(hot), S.create(cold), S.write(lH, { delay: 0.6 }), S.write(lC, { delay: 0.9 }), S.create(flow, { delay: 1.4 }), S.write(lQ, { delay: 1.8 })]);
    S.step('Entropy đo mức độ "phân tán" của năng lượng: khi nhận nhiệt $Q$ ở nhiệt độ $T$, $\\Delta S = Q/T$. Vật nóng mất $Q$: giảm; vật lạnh nhận $Q$: tăng.',
      [S.write(sH), S.write(sC, { delay: 1 })]);
    S.step('Cùng một $Q$, vật lạnh tăng nhiều hơn vật nóng giảm, nên tổng $\\Delta S = ' + S.fmt(dS, 2) + '$ J/K $> 0$. Chiều ngược lại cho $\\Delta S < 0$ nên không xảy ra.',
      [S.write(sT), S.create(back, { delay: 0.8 }), S.create(cross, { delay: 1.4 }), S.create(cross2, { delay: 1.6 }), S.write(sT2, { delay: 1.8 })]);
    S.step('Định luật II: entropy của hệ cô lập không bao giờ giảm, $\\Delta S \\ge 0$ (dấu "=" cho quá trình thuận nghịch).',
      [S.indicate(sT, { dur: 1.2 })], { wait: 1 });
    S.step('Vì sao? Vì xác suất. Với 4 phân tử trong hộp, số cách xếp $k$ phân tử vào nửa trái là $1, 4, 6, 4, 1$ — trạng thái đều nhất có nhiều cách nhất.',
      [S.fadeOut([hot, cold, lH, lC, flow, lQ, sH, sC, sT, back, cross, cross2, sT2], { dur: 0.6 }), S.write(tot, { delay: 0.8 }), S.lag(bars.map(function (b) { return S.create(b); }), 0.25, 1), S.lag(labs.map(function (b) { return S.fadeIn(b); }), 0.12, 1)]);
    S.step('Xác suất tỉ lệ với số vi trạng thái: $P = 6/16$ cho 2 trái, chỉ $1/16$ cho "tất cả bên trái". Với $N$ cỡ $10^{23}$, trạng thái dồn hết một phía gần như không bao giờ xảy ra.',
      [S.write(pm), S.write(big, { delay: 1.5 }), S.write(sk, { delay: 3 })]);
    S.step('Động cơ nhiệt nhận $Q_H$ từ nguồn nóng, sinh công $W$, thải $Q_C$ ra nguồn lạnh: $Q_H = W + Q_C$, hiệu suất $e = W/Q_H$. Theo Kelvin, $Q_C \\ne 0$ nên $e < 1$.',
      [S.fadeOut([tot, pm, big, sk].concat(bars, labs), { dur: 0.6 }), S.create(rH, { delay: 0.7 }), S.create(rC, { delay: 0.7 }), S.write(rHl, { delay: 1 }), S.write(rCl, { delay: 1 }), S.create(eng, { delay: 1.2 }), S.write(engl, { delay: 1.4 }), S.create(aH, { delay: 1.8 }), S.create(aC, { delay: 2.4 }), S.create(aW, { delay: 2.8 }), S.write(tH, { delay: 2 }), S.write(tC, { delay: 2.6 }), S.write(tW, { delay: 3 }), S.write(eq1, { delay: 3.2 }), S.write(eq2, { delay: 3.8 })]);
    S.step('Mọi động cơ giữa $T_H = 500$ K và $T_C = 300$ K đều có $e \\le e_C = 1 - T_C/T_H = ' + S.fmt(eC, 2) + '$. Với $Q_H = 100$ J, ít nhất ' + S.fmt(QH * (1 - eC), 0) + ' J phải thải ra nguồn lạnh.',
      [S.write(eq3), S.write(eq4, { delay: 0.8 }), S.write(eq5, { delay: 1.6 }), S.fadeOut(tC, { dur: 0.4 }), S.fadeIn(q60, { delay: 0.6 }), S.set(aW, { width: 3, dur: 1, delay: 1 })]);
    S.step('&lt;b&gt;Tóm lại:&lt;/b&gt; $\\Delta S_{cô\\ lập} \\ge 0$; nhiệt chỉ tự chảy từ nóng sang lạnh; $e \\le 1 - T_C/T_H < 1$.'.replace(/&lt;/g,'<').replace(/&gt;/g,'>'),
      [S.indicate(eq3, { dur: 1.2 }), S.indicate(eq5, { delay: 0.6 })], { wait: 1.5 });
  }
});
