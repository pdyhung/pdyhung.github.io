// Hoạt hình ch01 bài 3: cân bằng phân tố dầm dx → dV/dx = -q, dM/dx = V.
GeoAnim.register('ch01_b3', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var x1 = -2.2, x2 = 2.2, yt = 1.0, yb = -1.0;
    var dam = S.polygon([[-7, 0.6], [7, 0.6], [7, -0.6], [-7, -0.6]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.15 });
    var c1 = S.segment([-0.5, 1.1], [-0.5, -1.1], { color: K.yellow, width: 2, dash: 6 }), c2 = S.segment([0.5, 1.1], [0.5, -1.1], { color: K.yellow, width: 2, dash: 6 });
    var tdx = S.tex([0, -1.6], 'dx', { color: K.yellow, size: 1.1 });
    var pt = S.polygon([[x1, yt], [x2, yt], [x2, yb], [x1, yb]], { color: K.white, width: 2.5, fill: K.blue, fillOpacity: 0.3 });
    var qa = [], i;
    for (i = 0; i <= 6; i++) { var x = x1 + (x2 - x1) * i / 6; qa.push(S.arrow([x, yt + 1.4], [x, yt + 0.05], { color: K.blue, width: 3 })); }
    var tq = S.tex([0, yt + 2.1], 'q\\,dx', { color: K.blue, size: 1.2 });
    var VL = S.arrow([x1 - 0.5, yb - 0.6], [x1 - 0.5, yt + 0.4], { color: K.red, width: 4 });
    var VR = S.arrow([x2 + 0.5, yt + 0.4], [x2 + 0.5, yb - 0.6], { color: K.red, width: 4 });
    var tVL = S.tex([x1 - 1.5, 0.2], 'V', { color: K.red, size: 1.2 }), tVR = S.tex([x2 + 2.1, 0.2], 'V + dV', { color: K.red, size: 1.2 });
    var ML = S.path(function () { var P = [], k; for (k = 0; k <= 20; k++) { var a = Math.PI * (0.6 + 0.8 * k / 20); P.push([x1 - 0.2 + 1.3 * Math.cos(a), 1.3 * Math.sin(a)]); } return P; }, { color: K.purple, width: 4 });
    var MLa = S.arrow([x1 - 0.9, -1.0], [x1 - 0.55, -1.25], { color: K.purple, width: 4 });
    var MR = S.path(function () { var P = [], k; for (k = 0; k <= 20; k++) { var a = Math.PI * (-0.4 + 0.8 * k / 20); P.push([x2 + 0.2 + 1.3 * Math.cos(a), 1.3 * Math.sin(a)]); } return P; }, { color: K.purple, width: 4 });
    var MRa = S.arrow([x2 + 0.9, -1.0], [x2 + 0.55, -1.25], { color: K.purple, width: 4 });
    var tML = S.tex([x1 - 2.0, -1.9], 'M', { color: K.purple, size: 1.2 }), tMR = S.tex([x2 + 2.2, -1.9], 'M + dM', { color: K.purple, size: 1.2 });
    var e1 = S.tex([0, -3.0], '\\sum F_y = 0:\\ V - q\\,dx - (V + dV) = 0 \\;\\Rightarrow\\; \\dfrac{dV}{dx} = -q', { color: K.white, size: 1.05 });
    var e2 = S.tex([0, -4.0], '\\sum M = 0:\\ dM - V\\,dx + \\tfrac12 q\\,dx^2 = 0 \\;\\Rightarrow\\; \\dfrac{dM}{dx} = V', { color: K.white, size: 1.05 });
    S.step('Một dầm chịu tải phân bố. Ta cắt ra một lát cực mỏng, dày $dx$.', [S.create(dam), S.create([c1, c2], { delay: 0.6 }), S.write(tdx, { delay: 0.9 })]);
    S.step('Phóng to lát cắt thành một phân tố. Tải trên nó là $q\\,dx$, hướng xuống.', [S.fadeOut([dam, c1, c2, tdx]), S.create(pt, { delay: 0.4 }), S.create(qa, { delay: 0.8 }), S.write(tq, { delay: 1.2 })]);
    S.step('Mặt trái có lực cắt $V$, mặt phải có $V + dV$: cả hai vẽ theo chiều dương (làm phân tố quay thuận chiều kim đồng hồ).', [S.create([VL, VR]), S.write([tVL, tVR], { delay: 0.6 })]);
    S.step('Tương tự, mômen $M$ ở mặt trái và $M + dM$ ở mặt phải, theo chiều dương (“mặt cười”).', [S.create([ML, MR, MLa, MRa]), S.write([tML, tMR], { delay: 0.6 })]);
    S.step('Cân bằng lực đứng cho liên hệ thứ nhất: <b>độ dốc biểu đồ $V$ bằng âm tải</b>.', [S.write(e1), S.indicate(qa, { delay: 0.8 })]);
    S.step('Cân bằng mômen quanh mặt phải; số hạng $q\\,dx^2/2$ là vô cùng bé bậc hai nên bỏ đi. Ta được <b>độ dốc biểu đồ $M$ bằng $V$</b>.', [S.write(e2), S.indicate([tVL, tVR], { delay: 0.8 })], { wait: 1.5 });
  }
});
