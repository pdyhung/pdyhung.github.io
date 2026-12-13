/* Hoạt hình ch02 bài 4: định luật II Newton, a = F/m, ba xe chạy đua */
GeoAnim.register('ch02_dinh_luat_2_newton', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var T = 2.2, t = S.value(0), x0 = -7, sc = 0.9;
    var lanes = [{ y: 3, F: 4, m: 2 }, { y: 0, F: 8, m: 2 }, { y: -3, F: 4, m: 4 }];
    lanes.forEach(function (L) {
      L.a = L.F / L.m;
      L.x = function () { return x0 + 0.5 * L.a * t.s.v * t.s.v * sc; };
      L.rail = S.segment([-8, L.y - 0.5], [8, L.y - 0.5], { color: K.grey, width: 2 });
      var w = 0.5 + 0.18 * L.m;
      L.car = S.polygon(function () { var x = L.x(); return [[x - w, L.y - 0.4], [x + w, L.y - 0.4], [x + w, L.y + 0.4], [x - w, L.y + 0.4]]; },
        { color: K.white, fill: K.white, fillOpacity: 0.18, width: 3 });
      L.fa = S.arrow(function () { return [L.x() + w, L.y]; }, function () { return [L.x() + w + L.F * 0.3, L.y]; }, { color: K.red, width: 4 });
      L.va = S.arrow(function () { return [L.x(), L.y + 0.7]; }, function () { return [L.x() + L.a * t.s.v * 0.35, L.y + 0.7]; }, { color: K.blue, width: 3 });
      L.aa = S.arrow(function () { return [L.x(), L.y - 0.15]; }, function () { return [L.x() + L.a * 0.5, L.y - 0.15]; }, { color: K.green, width: 3 });
      L.lab = S.tex([-7.6, L.y + 1.5], 'F = ' + L.F + '\\ \\text{N},\\ m = ' + L.m + '\\ \\text{kg} \\Rightarrow a = ' + S.fmt(L.a, 0) + '\\ \\text{m/s}^2',
        { color: K.white, size: 0.85, anchor: 'left' });
    });
    var run = function (extra) { return [S.set(t, { v: 0, dur: 0.6 }), S.set(t, { v: T, dur: 3, delay: 0.8, ease: 'linear' })].concat(extra || []); };
    var f1 = S.tex([3.5, 3.9], '\\vec a = \\dfrac{\\vec F_{hl}}{m}', { color: K.yellow, size: 1.5 });
    var f2 = S.tex([3.5, 2.5], '\\sum \\vec F = m\\vec a', { color: K.yellow, size: 1.3 });
    // ví dụ có lực cản
    var Fk = 10, Fc = 6, Fhl = Fk - Fc, a4 = Fhl / 2, w4 = 0.86, y4 = 0;
    var x4 = function () { return x0 + 1.5 + 0.5 * a4 * t.s.v * t.s.v * sc; };
    var car4 = S.polygon(function () { var x = x4(); return [[x - w4, y4 - 0.4], [x + w4, y4 - 0.4], [x + w4, y4 + 0.4], [x - w4, y4 + 0.4]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.18, width: 3 });
    var aK = S.arrow(function () { return [x4() + w4, y4 + 0.1]; }, function () { return [x4() + w4 + Fk * 0.2, y4 + 0.1]; }, { color: K.red, width: 4 });
    var aC = S.arrow(function () { return [x4(), y4 - 0.7]; }, function () { return [x4() - Fc * 0.2, y4 - 0.7]; }, { color: K.orange, width: 4 });
    var tK = S.tex(function () { return [x4() + w4 + Fk * 0.2 + 0.7, y4 + 0.1]; }, 'F_{kéo}', { color: K.red, size: 0.85 });
    var tC = S.tex(function () { return [x4() - Fc * 0.2 - 0.7, y4 - 0.7]; }, 'F_{cản}', { color: K.orange, size: 0.85 });
    var calc = S.tex([-7.6, 1.9], '\\sum F = ' + Fk + ' - ' + Fc + ' = ' + Fhl + '\\ \\text{N}\\ \\Rightarrow\\ a = \\dfrac{' + Fhl + '}{2} = ' + S.fmt(a4, 0) + '\\ \\text{m/s}^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var key = S.text([3.4, -4.4], 'đỏ: lực  •  xanh dương: vận tốc  •  xanh lá: gia tốc', { color: K.muted, size: 0.75 });
    var gone = lanes.reduce(function (acc, L) { return acc.concat([L.car, L.fa, L.va, L.aa, L.lab]); }, []).concat([lanes[0].rail, lanes[2].rail, key]);

    S.step('Xe thứ nhất khối lượng $2$ kg bị đẩy bằng lực $4$ N. Xe tăng tốc: mũi tên vận tốc (xanh dương) dài dần.',
      [S.create(lanes[0].rail), S.create(lanes[0].car, { delay: 0.3 }), S.create([lanes[0].fa, lanes[0].aa], { delay: 0.8 }),
       S.write(lanes[0].lab, { delay: 1 }), S.fadeIn(lanes[0].va, { delay: 1.2 }), S.set(t, { v: T, dur: 3.5, delay: 1.5, ease: 'linear' })]);
    S.step('Gấp đôi lực lên $8$ N, cùng khối lượng: gia tốc gấp đôi, xe thứ hai về đích sớm hơn.',
      run([S.create(lanes[1].rail), S.create(lanes[1].car), S.create([lanes[1].fa, lanes[1].aa], { delay: 0.4 }), S.write(lanes[1].lab, { delay: 0.5 }),
        S.fadeIn(lanes[1].va, { delay: 0.6 })]));
    S.step('Giữ lực $4$ N nhưng gấp đôi khối lượng lên $4$ kg: gia tốc giảm một nửa. Vật nặng khó tăng tốc hơn.',
      run([S.create(lanes[2].rail), S.create(lanes[2].car), S.create([lanes[2].fa, lanes[2].aa], { delay: 0.4 }), S.write(lanes[2].lab, { delay: 0.5 }),
        S.fadeIn(lanes[2].va, { delay: 0.6 })]));
    S.step('Gia tốc <b>tỉ lệ thuận</b> với hợp lực, <b>tỉ lệ nghịch</b> với khối lượng, và cùng hướng với hợp lực.',
      [S.write(f1), S.fadeIn(key, { delay: 0.8 }), S.indicate([lanes[0].aa, lanes[1].aa, lanes[2].aa], { delay: 1 })]);
    S.step('Khi có nhiều lực, chỉ <b>hợp lực</b> mới gây gia tốc: kéo $10$ N, cản $6$ N thì hợp lực $4$ N, $a = 4/2 = 2$ m/s², giống xe thứ nhất.',
      [S.fadeOut(gone, { dur: 0.6 }), S.set(t, { v: 0, dur: 0.1 }), S.create(car4, { delay: 0.8 }), S.create([aK, aC], { delay: 1 }), S.write([tK, tC], { delay: 1.2 }), S.write(calc, { delay: 1.4 }),
       S.set(t, { v: T, dur: 3, delay: 2, ease: 'linear' })]);
    S.step('<b>Định luật II Newton:</b> $\\sum \\vec F = m\\vec a$. Biết lực và khối lượng là biết ngay gia tốc.',
      [S.write(f2), S.indicate([f1, f2], { delay: 1 })], { wait: 1 });
  }
});
