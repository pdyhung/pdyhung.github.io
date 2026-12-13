/* Hoạt hình ch08 bài 4: dàn trang — kích thước view trên giấy = kích thước thật / mẫu số tỷ lệ */
GeoAnim.register('ch08_khung_ten_dan_trang', {
  bbox: [-7.5, 5, 10, -5],
  build: function (S, K) {
    function T(p, s, o) { return S.tex(p, '\\text{' + s + '}', o); }
    var u = 0.025, ox = -7, oy = -3.7;               // 1 mm giấy = 0,025 đơn vị
    function P(x, y) { return [ox + x * u, oy + y * u]; }
    function R(x0, y0, x1, y1) { return [P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)]; }
    // vùng đặt view: lề trái 20, các lề khác 5, khung tên cao 40
    var W = 420, H = 297, uw = W - 20 - 5, uh = H - 2 * 5 - 40;
    var sheet = S.polygon(R(0, 0, W, H), { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var frame = S.polygon(R(20, 5, W - 5, H - 5), { color: K.white, width: 2 });
    var tb = S.polygon(R(20, 5, W - 5, 45), { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 2.5 });
    var tbT = T(P(220, 25), 'Khung tên (Title Block)', { color: K.blue, size: 0.75 });
    var area = S.polygon(R(20, 45, W - 5, H - 5), { color: K.yellow, width: 2, dash: 8 });
    var sT = T(P(210, 322), 'Sheet A3: 420 × 297 mm', { color: K.white, size: 0.8 });
    var aT = S.tex(P(215, 200), '\\text{vùng đặt view } ' + uw + '\\times ' + uh + '\\ \\text{mm}', { color: K.yellow, size: 0.75 });
    var rx = 6.0;
    var f1 = S.tex([rx, 3.4], '395 = 420 - 20 - 5', { size: 0.7, anchor: 'left', color: K.yellow });
    var f2 = S.tex([rx, 2.6], '247 = 297 - 10 - 40', { size: 0.7, anchor: 'left', color: K.yellow });
    // mặt bằng 11,4 x 7,5 m với tỷ lệ động
    var sv = S.value(25), bw = 11400, bh = 7500;
    function ok() { return bw / sv.s.v + 10 <= uw && bh / sv.s.v + 10 <= uh; }
    var plan = S.polygon(function () { var w = bw / sv.s.v, h = bh / sv.s.v; return R(25, 285 - h, 25 + w, 285); },
      { color: function () { return ok() ? K.green : K.red; }, fill: function () { return ok() ? K.green : K.red; }, fillOpacity: 0.22, width: 3 });
    var ptxt = S.tex([rx, 4.2], function () { return '1:' + Math.round(sv.s.v); }, { size: 1, anchor: 'left', color: K.white });
    var dim = S.tex([rx, 1.6], function () {
      var w = bw / sv.s.v, h = bh / sv.s.v;
      return '\\dfrac{11400}{' + Math.round(sv.s.v) + '}=' + (Math.round(w * 10) / 10 + '').replace('.', '{,}') + '\\ \\text{mm}';
    }, { size: 0.8, anchor: 'left', color: K.white });
    var dim2 = S.tex([rx, 0.5], function () {
      var h = bh / sv.s.v; return '\\dfrac{7500}{' + Math.round(sv.s.v) + '}=' + (Math.round(h * 10) / 10 + '').replace('.', '{,}') + '\\ \\text{mm}';
    }, { size: 0.8, anchor: 'left', color: K.white });
    var verdict = S.tex([rx, -0.7], function () { return ok() ? '\\text{vừa}' : '\\text{quá khổ}'; }, { size: 0.9, anchor: 'left', color: function () { return ok() ? K.green : K.red; } });
    // view thứ hai: mặt cắt
    var sec = S.polygon(R(165, 285 - 75, 165 + 100, 285), { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var secT = T(P(215, 262 - 20), 'mặt cắt', { color: K.orange, size: 0.75 });
    var secT2 = T(P(75, 295 - 110), 'mặt bằng', { color: K.green, size: 0.75 });
    // quy tắc chọn tỷ lệ
    var std = [20, 25, 50, 75, 100, 200], Smin = 0;
    for (var i = 0; i < std.length; i++) if (18000 / std[i] + 10 <= uw && 9000 / std[i] + 10 <= uh) { Smin = std[i]; break; }
    var r1 = S.tex([rx, 3.4], '\\text{Nhà } 18\\times 9\\ \\text{m}', { size: 0.8, anchor: 'left', color: K.white });
    var r2 = S.tex([rx, 2.4], '\\dfrac{18000}{S}+10\\le 395', { size: 0.8, anchor: 'left', color: K.white });
    var r3 = S.tex([rx, 1.2], 'S\\ge 46{,}8', { size: 0.85, anchor: 'left', color: K.yellow });
    var r4 = S.tex([rx, 0.1], '\\Rightarrow\\ 1:' + Smin, { size: 1, anchor: 'left', color: K.yellow });

    S.step('Một <b>sheet</b> A3 là tờ giấy 420 × 297 mm, có khung bản vẽ: lề trái 20 mm (để đóng tập), các cạnh khác 5 mm.',
      [S.create(sheet, { dur: 1.2 }), S.write(sT, { delay: 0.6 }), S.create(frame, { delay: 1 })]);
    S.step('Góc dưới là <b>khung tên</b> cao 40 mm. Phần còn lại, nét đứt vàng, là vùng đặt view.',
      [S.create([tb, tbT]), S.create(area, { delay: 0.8 }), S.write(aT, { delay: 1.3 })]);
    S.step('Vùng đặt view rộng 420 − 20 − 5 = 395 mm và cao 297 − 10 − 40 = 247 mm.',
      [S.write(f1), S.write(f2, { delay: 0.8 })]);
    S.step('Mặt bằng thật 11,4 × 7,5 m, thử đặt ở tỷ lệ <b>1:25</b>: chiếm 456 × 300 mm, vượt khỏi vùng nên hình đỏ.',
      [S.fadeOut(aT, { dur: 0.3 }), S.create(plan, { dur: 1.2 }), S.write([ptxt, dim, dim2, verdict], { delay: 0.8 })], { wait: 1.2 });
    S.step('Đổi sang <b>1:50</b>: chỉ còn 228 × 150 mm. Kích thước trên giấy = kích thước thật chia mẫu số tỷ lệ.',
      [S.set(sv, { v: 50 }, { dur: 2, ease: 'inOut' })], { wait: 1.2 });
    S.step('Ở <b>1:100</b> mặt bằng chỉ 114 × 75 mm, còn chỗ đặt thêm một view mặt cắt.',
      [S.set(sv, { v: 100 }, { dur: 2, ease: 'inOut' }), S.create([sec, secT], { delay: 2.2 }), S.write(secT2, { delay: 2.4 })]);
    S.step('Nhà dài 18 m thì sao? Cần $18000/S + 10 \\le 395$, nên $S \\ge 46{,}8$: tỷ lệ chuẩn nhỏ nhất thỏa mãn là <b>1:' + Smin + '</b>.',
      [S.fadeOut([ptxt, dim, dim2, verdict, f1, f2, plan, sec, secT, secT2], { dur: 0.5 }), S.write([r1, r2], { delay: 0.6 }), S.write(r3, { delay: 1.6 }), S.write(r4, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> vùng đặt view = khổ giấy − lề − khung tên; kích thước trên giấy = kích thước thật / S; tỷ lệ đặt ở view, không kéo giãn viewport.',
      [S.indicate(r4, { dur: 1.2 }), S.indicate(area, { delay: 0.2 })], { wait: 1.5 });
  }
});
