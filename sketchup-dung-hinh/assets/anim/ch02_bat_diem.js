/* ch02_bat_diem.js — Bốn kiểu bắt điểm và khóa trục khi di chuyển. */
GeoAnim.register('ch02_bat_diem', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function P(x, y, z) { return [x + y * 0.55 - 4.5, z + y * 0.4 - 2.6]; }
    function poly(pts, col, op) { return S.polygon(pts, { color: K.white, fill: col, fillOpacity: op, width: 2 }); }
    var box = [poly([P(4, 0, 0), P(4, 3, 0), P(4, 3, 2.6), P(4, 0, 2.6)], K.grey, 0.3), poly([P(0, 0, 0), P(4, 0, 0), P(4, 0, 2.6), P(0, 0, 2.6)], K.grey, 0.45), poly([P(0, 0, 2.6), P(4, 0, 2.6), P(4, 3, 2.6), P(0, 3, 2.6)], K.grey, 0.65)];
    function mark(p, col, text, dx, dy) {
      return [S.point(p, { color: col, r: 9 }), S.text([p[0] + dx, p[1] + dy], text, { color: col, size: 0.95 })];
    }
    var ep = mark(P(0, 0, 2.6), K.green, 'Endpoint', -1.3, 0.35);
    var mp = mark(P(2, 0, 0), K.teal, 'Midpoint', 0, -0.55);
    var oe = mark(P(4, 1.8, 2.6), K.red, 'On Edge', 0.1, 0.95);
    var of = mark(P(2.6, 0, 1.3), K.blue, 'On Face', -0.2, -0.55);
    var o = [3, -3.2];
    var axX = S.arrow(o, [7.7, -3.2], { color: K.red }), axY = S.arrow(o, [5.4, -1.45], { color: K.green }), axZ = S.arrow(o, [3, 1.8], { color: K.blue });
    var target = S.point([6.8, 1.2], { color: K.orange, r: 8 });
    var tt = S.text([6.8, 1.75], 'điểm rê tới', { color: K.orange, size: 0.85 });
    var mv = S.value(0);
    var free = S.segment(o, function () { return [o[0] + (6.8 - o[0]) * mv.s.v, o[1] + (1.2 - o[1]) * mv.s.v]; }, { color: K.white, width: 4 });
    var lock = S.segment(o, [6.8, -3.2], { color: K.red, width: 8 });
    var guide = S.segment([6.8, 1.2], [6.8, -3.2], { color: K.orange, dash: 8, width: 2 });
    var lt = S.text([5.2, -3.9], 'khóa trục đỏ', { color: K.red, size: 0.9 });
    S.step('Trỏ gần <b>đầu mút</b> cạnh: chấm xanh lá, chữ Endpoint. Đây là kiểu bắt chính xác và dễ nhất.', [S.fadeIn(box), S.create(ep, { delay: 0.6 })]);
    S.step('<b>Midpoint</b> là trung điểm cạnh (xanh lơ), <b>On Edge</b> là một điểm trên cạnh (đỏ).', [S.create(mp), S.create(oe, { delay: 0.7 })]);
    S.step('<b>On Face</b>: điểm nằm trên mặt (xanh dương). Luôn đọc chữ hiện ra rồi mới bấm.', [S.create(of), S.indicate(ep[0], { delay: 0.8 })]);
    S.step('Di chuyển mà không khóa gì: đường cơ sở đi chéo tự do, khó kiểm soát vị trí.', [S.create([axX, axY, axZ]), S.create(target, { delay: 0.5 }), S.fadeIn(tt, { delay: 0.7 }), S.fadeIn(free, { delay: 0.9 }), S.set(mv, { v: 1 }, { dur: 1.4, delay: 1 })]);
    S.step('Đi theo trục đỏ, giữ <b>Shift</b> (hoặc bấm <b>→</b>): đường bị khóa. Rê tới điểm bất kỳ chỉ lấy đúng tọa độ theo trục đỏ.', [S.fadeOut(free), S.create(lock, { delay: 0.3 }), S.create(guide, { delay: 1 }), S.fadeIn(lt, { delay: 1.2 })]);
    S.step('Phím mũi tên: → trục đỏ, ← trục xanh lá, ↑ trục xanh dương.', [S.indicate(axX), S.indicate(axY, { delay: 0.5 }), S.indicate(axZ, { delay: 1 })]);
  }
});
