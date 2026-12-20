/* Gravity loading: tăng ΣMweight từ 0 tới 1, đất lún dưới trọng lượng bản thân, K0 sinh ra là ν/(1−ν); rồi Reset displacements to zero */
GeoAnim.register('ch09_gravity', {
  bbox: [-8.5, 3.6, 8.5, -6.2],
  build: function (S, K) {
    var m = S.value(0), keep = S.value(1), bw = S.value(0);
    function gy(x) { return x < -1 ? 1.6 : (x > 4.5 ? 0 : 1.6 - 1.6 * (x + 1) / 5.5); }
    function top() { var a = [], i; for (i = 0; i <= 40; i++) { var x = -8 + 16 * i / 40; a.push([x, gy(x) - 0.45 * m.s.v * keep.s.v * (1 - (gy(x) - 0) / 3.2)]); } return a; }
    var soil = S.polygon(function () { var t = top(); return t.concat([[8, -5], [-8, -5]]); }, { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 0 });
    var gl = S.polyline(top, { color: K.orange, width: 4 });
        var sl = S.tex([5.0, 0.6], '\\beta', { color: K.yellow, size: 1.1 });
    var tr = S.arrow([1.1, 0.95], [2.5, 0.55], { color: K.red, width: 4 }), ttau = S.tex([2.6, 1.5], '\\tau \\neq 0', { color: K.red, size: 1.0 });
    var t0 = S.tex([-5.2, -2.2], 'K_0 \\text{ procedure: } \\tau = 0', { color: K.red, size: 0.95 });
    var mw = S.tex([4.6, 3.0], function () { return '\\Sigma M_{weight} = ' + S.fmt(m.s.v, 2); }, { color: K.yellow, size: 1.05 });
    var kn = S.tex([4.2, -2.2], "K_0 = \\dfrac{\\nu}{1-\\nu} = " + S.fmt(0.3 / 0.7, 2) + '\\quad(\\nu = 0{,}3)', { color: K.green, size: 0.95 });
    var dsp = S.arrow([-3, 1.55], [-3, 1.0], { color: K.blue, width: 3 }), tdsp = S.text([-2.6, 1.15], 'chuyển vị không có thật', { color: K.blue, size: 0.8, anchor: 'left' });
    var rs = S.tex([0, -3.6], '\\text{chuyển vị} = 0\\ \\text{(Reset displacements to zero)}', { color: K.teal, size: 0.95 });
    var bd = S.polygon(function () { var d = 0.225 * m.s.v * keep.s.v; return [[-7.6, 1.6 - d], [-5.8, 1.6 - d], [-5.8, 3.1 - d], [-7.6, 3.1 - d]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.35, width: 3 }), tb = S.text([-6.7, 3.4], 'nhà lân cận', { color: K.purple, size: 0.8 });
    var pit = S.polygon([[-4.8, 1.6], [-2.2, 1.6], [-2.2, -0.6], [-4.8, -0.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.6, width: 3 });
    var tp = S.text([-3.5, 0.5], 'đào hố', { color: K.white, size: 0.9 });
    var res = S.text([4.2, -4.2], 'chuyển vị chỉ do đào', { color: K.yellow, size: 0.95 });
    S.step('Mặt đất dốc, có nhà lân cận. Cần tìm ứng suất ban đầu trước khi đào.', [S.create(soil), S.create(gl, { delay: 0.3 }), S.write(sl, { delay: 0.6 }), S.fadeIn([bd, tb], { delay: 0.9 })]);
    S.step('K0 procedure giả thiết mặt phẳng nằm ngang không có ứng suất cắt. Ở mặt dốc điều đó không thể cân bằng.', [S.create(tr), S.write(ttau), S.write(t0, { delay: 0.5 })]);
    S.step('Gravity loading: bật trọng lượng đất từng chút, $\\Sigma M_{weight}$ từ 0 tới 1, và để đất tự cân bằng.', [S.fadeOut([tr, ttau, t0]), S.write(mw), S.set(m, { v: 1 }, { dur: 3, delay: 0.5 })]);
    S.step('Đất bị nén dưới trọng lượng của chính nó nên mặt đất lún. Chuyển vị này là giả, vì đất đã nằm đó hàng nghìn năm.', [S.create(dsp), S.fadeIn(tdsp, { delay: 0.4 })]);
    S.step('Ứng suất ngang sinh ra do đất bị ngăn nở hông: $K_0 = \\nu/(1-\\nu)$, chỉ phụ thuộc hệ số Poisson.', [S.fadeOut([dsp, tdsp]), S.write(kn)]);
    S.step('Phase tiếp theo chọn <b>Reset displacements to zero</b>: ứng suất giữ nguyên, chuyển vị về 0.', [S.set(keep, { v: 0 }, { dur: 1.8 }), S.write(rs, { delay: 0.4 })]);
    S.step('Từ đây mới đào hố. Chuyển vị đọc được chỉ là do đào, và ứng suất của nhà lân cận đã nằm sẵn trong nền.', [S.fadeIn(pit), S.fadeIn(tp, { delay: 0.3 }), S.write(res, { delay: 0.6 })], { wait: 1.2 });
  }
});
