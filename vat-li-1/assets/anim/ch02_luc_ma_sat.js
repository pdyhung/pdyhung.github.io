/* Hoạt hình ch02 bài 6: lực ma sát nghỉ / trượt, đồ thị f theo F */
GeoAnim.register('ch02_luc_ma_sat', {
  bbox: [-8, 6, 8, -5],
  build: function (S, K) {
    var m = 10, g = 9.8, mus = 0.5, muk = 0.3;
    var N = m * g, Fs = mus * N, fk = muk * N;
    var Fv = S.value(0), p = S.value(0), d = S.value(0);
    var fr = function () { return Fv.s.v < Fs - 1e-6 ? Fv.s.v : Fs * (1 - p.s.v) + fk * p.s.v; };
    var moving = function () { return p.s.v > 0.99; };
    var bx = function () { return -5 + d.s.v; };
    var yb = 3.2, k = 0.04;
    var floor = S.segment([-7.5, yb], [7.5, yb], { color: K.grey, width: 3 });
    var box = S.polygon(function () { var x = bx(); return [[x - 0.9, yb], [x + 0.9, yb], [x + 0.9, yb + 1.6], [x - 0.9, yb + 1.6]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var aF = S.arrow(function () { return [bx() + 0.9, yb + 0.8]; }, function () { return [bx() + 0.9 + Fv.s.v * k, yb + 0.8]; }, { color: K.red, width: 4, visible: function () { return Fv.s.v > 1; } });
    var af = S.arrow(function () { return [bx() - 0.9, yb + 0.3]; }, function () { return [bx() - 0.9 - fr() * k, yb + 0.3]; }, { color: K.orange, width: 4, visible: function () { return fr() > 1; } });
    var lF = S.tex(function () { return [bx() + 0.9 + Fv.s.v * k + 0.5, yb + 1.3]; }, '\\vec F', { color: K.red });
    var lf = S.tex(function () { return [bx() - 0.9 - fr() * k - 0.5, yb + 1.0]; }, function () { return moving() ? '\\vec f_k' : '\\vec f_s'; }, { color: K.orange });
    var eN = S.tex([-7.5, 5.4], 'N = mg = ' + S.fmt(N, 1) + '\\ \\text{N}', { color: K.green, size: 0.95, anchor: 'left' });
    var eV = S.tex([7.5, 5.4], function () { return 'F = ' + S.fmt(Fv.s.v, 1) + '\\ \\text{N},\\ f = ' + S.fmt(fr(), 1) + '\\ \\text{N}'; }, { color: K.white, size: 0.95, anchor: 'right' });
    // đồ thị f theo F
    var gx = function (F) { return -5.5 + F * 0.1; }, gy = function (f) { return -4.3 + f * 0.065; };
    var ax1 = S.arrow([-5.5, -4.3], [5.6, -4.3], { color: K.grey, width: 2 });
    var ax2 = S.arrow([-5.5, -4.3], [-5.5, -0.2], { color: K.grey, width: 2 });
    var axl = S.tex([5.9, -4.3], 'F', { color: K.red, size: 0.9 }), ayl = S.tex([-5.0, -0.2], 'f', { color: K.orange, size: 0.9 });
    var trace = S.polyline(function () {
      var F = Fv.s.v, f = fr(), a = Math.min(F, Fs), pts = [[gx(0), gy(0)], [gx(a), gy(a)]];
      if (F >= Fs - 1e-6) { pts.push([gx(Fs), gy(f)]); if (F > Fs + 1e-6) pts.push([gx(F), gy(f)]); }
      if (pts.length < 3) pts.push([gx(a) + 0.001, gy(a)]);
      return pts;
    }, { color: K.orange, width: 4 });
    var mk = S.point(function () { return [gx(Fv.s.v), gy(fr())]; }, { color: K.yellow, r: 6 });
    var hs = S.segment([gx(Fs), gy(Fs)], [gx(Fs), -4.3], { color: K.grey, dash: 5, width: 2 });
    var hk = S.segment([gx(0), gy(fk)], [gx(100), gy(fk)], { color: K.grey, dash: 5, width: 2 });
    var tS = S.tex([gx(Fs) - 0.2, gy(Fs) + 0.55], '\\mu_sN = ' + S.fmt(Fs, 1) + '\\ \\text{N}', { color: K.yellow, size: 0.85, anchor: 'right' });
    var tK = S.tex([gx(100) - 0.1, gy(fk) - 0.5], '\\mu_kN = ' + S.fmt(fk, 1) + '\\ \\text{N}', { color: K.yellow, size: 0.85, anchor: 'right' });
    var tA = S.tex([-1.2, 1.6], function () { return moving() && Fv.s.v > Fs + 1 ? 'a = \\dfrac{F - \\mu_kN}{m} = ' + S.fmt((Fv.s.v - fk) / m, 2) + '\\ \\text{m/s}^2' : ' '; }, { color: K.green, size: 0.95 });
    var fin1 = S.tex([-1.2, 1.6], 'f_s \\le \\mu_sN \\qquad f_k = \\mu_kN \\quad (\\mu_k < \\mu_s)', { color: K.yellow, size: 1.05 });

    S.step('Hộp $m = ' + m + '$ kg nằm trên sàn ngang: $N = mg = ' + S.fmt(N, 1) + '$ N. Hệ số ma sát nghỉ $\\mu_s = ' + S.fmt(mus, 1) + '$, ma sát trượt $\\mu_k = ' + S.fmt(muk, 1) + '$.',
      [S.create([floor, box]), S.write(eN, { delay: 0.8 })]);
    S.step('Kéo hộp bằng lực $F$ tăng dần. Hộp vẫn đứng yên: ma sát nghỉ $f_s$ tự tăng theo, luôn bằng $F$. Đồ thị là đường dốc $45^\\circ$.',
      [S.create([ax1, ax2]), S.write([axl, ayl], { delay: 0.4 }), S.create(trace, { delay: 0.5 }), S.fadeIn([aF, af, lF, lf, mk, eV], { delay: 0.6 }),
       S.set(Fv, { v: 30, dur: 3.5, delay: 0.8, ease: 'linear' })]);
    S.step('Ma sát nghỉ có giới hạn: $f_{s,max} = \\mu_sN = ' + S.fmt(Fs, 1) + '$ N. Kéo tới đúng mức này hộp vẫn còn đứng yên.',
      [S.set(Fv, { v: Fs, dur: 2, ease: 'linear' }), S.create(hs, { delay: 0.8 }), S.write(tS, { delay: 1.2 })]);
    S.step('Chỉ cần $F$ nhỉnh hơn một chút, hộp bắt đầu trượt: ma sát <b>tụt xuống</b> thành ma sát trượt $f_k = \\mu_kN = ' + S.fmt(fk, 1) + '$ N.',
      [S.set(p, { v: 1, dur: 1.2 }), S.create(hk, { delay: 0.6 }), S.write(tK, { delay: 1 }), S.indicate(mk, { delay: 1.2 })]);
    S.step('Tăng $F$ thêm nữa, $f_k$ không đổi nên hợp lực dư ra làm hộp tăng tốc.',
      [S.set(Fv, { v: 70, dur: 2.5, ease: 'linear' }), S.set(d, { v: 5, dur: 4, delay: 0.3, ease: 'smooth' }), S.write(tA, { delay: 1 })]);
    S.step('Vì $\\mu_s > \\mu_k$ nên đồ thị rơi xuống lúc bắt đầu trượt: tủ lúc đầu khó đẩy, đã chuyển động thì đẩy nhẹ hơn.',
      [S.indicate([trace, hk], { dur: 1.4 })]);
    S.step('<b>Tổng kết:</b> ma sát nghỉ bằng lực kéo nhưng không vượt $\\mu_sN$; ma sát trượt cố định $\\mu_kN$ và nhỏ hơn.',
      [S.fadeOut(tA, { dur: 0.4 }), S.write(fin1, { delay: 0.5 }), S.indicate(fin1, { delay: 1.5 })], { wait: 1 });
  }
});
