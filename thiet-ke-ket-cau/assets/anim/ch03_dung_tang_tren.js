/* Hoạt hình ch03 bài 5: dựng tầng trên bằng Replicate, sàn thụt 1,5 m, sàn vệ sinh, lõi thang máy */
GeoAnim.register('ch03_dung_tang_tren', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var zs = [0, 1, 3.5, 6.3, 9.2];
    function E(z) { return -4.2 + z * 0.7; }
    var xa = -6.4, xb = -3.0;
    function rc(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    function story(a, b, col) {
      var o = [];
      [xa, xb].forEach(function (x) { o.push(S.polygon(rc(x - 0.1, x + 0.1, E(zs[a]), E(zs[b])), { color: col, fill: col, fillOpacity: 0.6, width: 2 })); });
      o.push(S.polygon(rc(xa - 0.4, xb + 0.4, E(zs[b]) - 0.12, E(zs[b])), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 }));
      o.push(S.polygon(rc(xa, xb, E(zs[b]) - 0.3, E(zs[b]) - 0.12), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2 }));
      return o;
    }
    var f1 = story(1, 2, K.white), f2 = story(2, 3, K.teal), f3 = story(3, 4, K.teal);
    var base = S.segment([xa - 0.8, E(0)], [xb + 0.8, E(0)], { color: K.red, width: 3.5 });
    var hamF = S.polygon(rc(xa - 0.2, xa, E(0), E(1)), { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var lab = [S.tex([xb + 1.0, (E(2) + E(3)) / 2], '\\text{T1}', { color: K.white, size: 0.85, anchor: 'left' }),
      S.tex([xb + 1.0, (E(3) + E(4)) / 2], '\\text{T2}', { color: K.teal, size: 0.85, anchor: 'left' }),
      S.tex([xb + 1.0, E(4) + 0.5], '\\text{T3}', { color: K.teal, size: 0.85, anchor: 'left' })];
    var title = S.text([-4.6, 4.3], 'Dựng tầng 1, rồi copy lên', { color: K.yellow, size: 0.9 });
    var cr = S.tex([-4.7, E(4) + 1.2], '\\text{Ctrl+R}\\ \\triangleright\\ \\text{Story}', { color: K.yellow, size: 0.85 });
    var del = S.tex([-4.7, E(4) + 0.75], '\\text{bỏ tích } Delete\\ Original', { color: K.red, size: 0.62 });
    // mặt bằng
    function P(x, y) { return [2.4 + x * 0.4, -3.2 + y * 0.4]; }
    var ramp = S.value(0);
    var slab = S.polygon(function () { var s = ramp.s.v; return [P(0, s), P(12, s), P(12, 14), P(0, 14)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var rampZone = S.polygon(function () { var s = ramp.s.v; return [P(0, 0), P(12, 0), P(12, s), P(0, s)]; }, { color: K.red, fill: K.red, fillOpacity: 0.15, width: 2, dash: 6 });
    var rampT = S.tex([P(6, 0)[0], P(6, 0)[1] - 0.45], '\\text{thụt } 1{,}5\\ \\text{m (ram dốc)}', { color: K.red, size: 0.75 });
    var wc = S.polygon([P(0.5, 10), P(4.5, 10), P(4.5, 13.5), P(0.5, 13.5)], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3.5 });
    var wcT = S.tex(P(2.5, 11.75), '\\text{WC}', { color: K.orange, size: 0.8 });
    var wcN = S.tex([P(6, 0)[0], 3.35], '\\text{sàn WC: ô riêng, có dầm bao}', { color: K.orange, size: 0.72 });
    var wcN2 = S.tex([P(6, 0)[0], 3.85], '\\text{hoạt tải 2 kN/m}^2\\text{, hoàn thiện khác}', { color: K.orange, size: 0.72 });
    var core = [], cs = [[7.5, 6], [9.5, 6], [9.5, 8], [7.5, 8]], i;
    core.push(S.polygon(cs.map(function (c) { return P(c[0], c[1]); }), { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 }));
    core.push(S.segment(P(7.5, 6), P(9.5, 8), { color: K.purple, width: 2 }));
    core.push(S.segment(P(7.5, 8), P(9.5, 6), { color: K.purple, width: 2 }));
    var cc = cs.map(function (c) { var p = P(c[0], c[1]); return S.polygon(rc(p[0] - 0.08, p[0] + 0.08, p[1] - 0.08, p[1] + 0.08), { color: K.white, fill: K.white, fillOpacity: 0.8, width: 1.5 }); });
    var coreT = S.tex([P(8.5, 4.6)[0], P(8.5, 4.6)[1]], '\\text{thang máy: 4 cột + 4 dầm}', { color: K.purple, size: 0.7 });
    var land = S.segment(P(0.5, 6.5), P(5, 6.5), { color: K.green, width: 4 });
    var landT = S.tex([P(2.8, 6.5)[0], P(2.8, 6.5)[1] + 0.35], '\\text{dầm chiếu nghỉ 20×30}', { color: K.green, size: 0.65 });
    var rule = S.tex([0, 4.35], '\\text{dựng sơ bộ}\\ \\to\\ \\text{chạy kết quả}\\ \\to\\ \\text{chỉnh nhanh}', { color: K.yellow, size: 0.9 });

    S.step('Dựng chuẩn <b>một tầng</b> trước: cột, dầm đồng nhất 200×400 và sàn. Đây là tầng 1 trên khung hầm đã có.',
      [S.write(title), S.create(base), S.create(hamF, { delay: 0.3 }), S.lag(S.create(f1, { dur: 0.7 }), 0.25, 0.5), S.write(lab[0], { delay: 1.6 })]);
    S.step('Muốn có tầng 2, tầng 3 ta không vẽ lại: dùng <b>Replicate ▸ Story</b> sao chép cột, dầm, sàn lên các tầng; nhớ <b>bỏ tích</b> Delete Original Objects.',
      [S.write([cr, del]), S.lag(S.fadeIn(f2, { shift: [0, -1.5], dur: 0.9 }), 0.1, 0.6), S.write(lab[1], { delay: 1.5 }), S.lag(S.fadeIn(f3, { shift: [0, -1.5], dur: 0.9 }), 0.1, 2.2), S.write(lab[2], { delay: 3.1 })], { wait: 1 });
    S.step('Rồi chỉnh theo kiến trúc từng tầng. Trên mặt bằng tầng 1, sàn phải <b>thụt vào 1,5 m</b> ở mép ram dốc xuống hầm để khỏi đụng đầu xe.',
      [S.fadeOut([cr, del, title], { dur: 0.4 }), S.fadeIn(slab), S.fadeIn(rampZone, { delay: 0.2 }), S.tween(function (t) { ramp.s.v = 1.5 * t; }, { dur: 2, delay: 0.8 }), S.write(rampT, { delay: 2.4 })]);
    S.step('Sàn <b>vệ sinh</b>: hoạt tải vẫn 2 kN/m² nhưng tĩnh tải hoàn thiện khác nên phải vẽ ô sàn riêng, xung quanh có dầm bao.',
      [S.fadeOut(rampT, { dur: 0.3 }), S.create(wc), S.write(wcT, { delay: 0.6 }), S.write([wcN, wcN2], { delay: 1 })]);
    S.step('Thang máy: bốn cột và bốn dầm để gác thang vào hố khoảng 2 m × 2 m.',
      [S.fadeOut([wcN, wcN2], { dur: 0.3 }), S.create(core, { delay: 0.3 }), S.fadeIn(cc, { delay: 1 }), S.write(coreT, { delay: 1.2 })]);
    S.step('Cầu thang <b>không dựng</b> trong mô hình, chỉ vẽ dầm đỡ chiếu nghỉ 20×30; thang tính riêng bằng sơ đồ khác.',
      [S.create(land), S.write(landT, { delay: 0.6 })]);
    S.step('<b>Tổng kết:</b> copy tầng, chỉnh ram dốc, WC, thang máy; luôn theo nguyên tắc dựng sơ bộ, chạy kết quả, rồi chỉnh nhanh.',
      [S.fadeOut([coreT, landT], { dur: 0.3 }), S.write(rule, { delay: 0.3 }), S.indicate(rule, { delay: 1.5 })], { wait: 1.5 });
  }
});
