/* Hoạt hình ch06 bài 1: trình tự load-out kiểu kéo trượt (skidding): kết cấu 1000 t trượt từ bãi sang sà lan,
   mỗi bước kéo làm sà lan lún thêm, nước dằn được bơm ra để đưa mặt boong về ngang bãi. Số liệu minh họa (khớp Ví dụ 2). */
GeoAnim.register('ch06_skidding', {
  bbox: [-48, 22, 108, -16],
  build: function (S, K) {
    var p = S.value(0), b = S.value(0), Ls = 40, H = 14;
    var quay = S.polygon([[-48, 0], [0, 0], [0, -14], [-48, -14]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var lq = S.text([-24, -7], 'bãi (quay)', { color: K.grey, size: 0.8 });
    var water = S.segment([0, -4], [108, -4], { color: K.blue, width: 2, dash: 6 });
    var barge = S.polygon(function () { var y = b.s.v; return [[1, y], [100, y], [97, y - 9], [4, y - 9]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var lb = S.text(function () { return [60, b.s.v - 5]; }, 'sà lan', { color: K.blue, size: 0.8 });
    var skidQ = S.segment([-46, 0.25], [0, 0.25], { color: K.yellow, width: 4 });
    var skidB = S.segment(function () { return [1, b.s.v + 0.25]; }, function () { return [92, b.s.v + 0.25]; }, { color: K.yellow, width: 4 });
    var link = S.segment([-1.5, 0.25], function () { return [2.5, b.s.v + 0.25]; }, { color: K.orange, width: 6 });
    var lLink = S.text([0, 4], 'cầu nối', { color: K.orange, size: 0.7 });
    function yAt(x) { return x <= 1 ? 0 : b.s.v; }
    var str = S.polygon(function () {
      var xa = -45 + p.s.v, xb = xa + Ls, ya = yAt(xa), yb = yAt(xb);
      return [[xa, ya + 0.8], [xb, yb + 0.8], [xb - 4, yb + H], [xa + 4, ya + H]];
    }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 });
    var shoes = [0, 10, 20, 30, 40].map(function (q) {
      return S.polygon(function () { var x = -45 + p.s.v + q, y = yAt(x); return [[x - 1.2, y + 0.3], [x + 1.2, y + 0.3], [x + 1.2, y + 0.8], [x - 1.2, y + 0.8]]; }, { color: K.white, fill: K.white, fillOpacity: 0.6, width: 1.5 });
    });
    var ls = S.text(function () { return [-25 + p.s.v, yAt(-25 + p.s.v) + 7]; }, 'kết cấu 1000 t', { color: K.orange, size: 0.8 });
    var jack = S.polygon(function () { var y = b.s.v; return [[93, y], [99, y], [99, y + 3], [93, y + 3]]; }, { color: K.green, fill: K.green, fillOpacity: 0.4, width: 2 });
    var cable = S.segment(function () { return [-5 + p.s.v, yAt(-5 + p.s.v) + 2]; }, function () { return [93, b.s.v + 2]; }, { color: K.green, width: 2 });
    var lJack = S.text(function () { return [96, b.s.v + 5]; }, 'kích kéo cáp', { color: K.green, size: 0.7 });
    var pull = S.tex([50, 19], 'F_{\\text{kéo}} \\approx \\mu W = 0{,}15 \\cdot 9810 \\approx 1470\\ \\text{kN}', { color: K.green, size: 0.8 });
    var sink = S.tex([55, -12.5], '\\Delta d = \\dfrac{\\Delta W}{\\rho L B} = \\dfrac{250}{3075} \\approx 81\\ \\text{mm}', { color: K.red, size: 0.75 });
    var pump = [30, 70].map(function (x) { return S.arrow(function () { return [x, b.s.v - 6.5]; }, function () { return [x, b.s.v - 10.5]; }, { color: K.purple, width: 3 }); });
    var lPump = S.text([85, -13], 'bơm nước dằn ra', { color: K.purple, size: 0.75 });
    var lTide = S.text([30, -15], 'theo dõi mực triều suốt quá trình', { color: K.blue, size: 0.7 });
    var sf = [[25, 31.5], [75, 68.5]].map(function (q) { return S.segment([q[0], 0.3], [q[1], 6], { color: K.red, width: 3 }); });
    var lsf = S.text([84, 8], 'sea-fastening', { color: K.red, size: 0.75 });

    S.step('Kết cấu một nghìn tấn nằm trên các guốc trượt, đặt trên đường trượt của bãi. Sà lan neo sát mép bãi, nước dằn được chỉnh để mặt boong ngang mặt bãi.',
      [S.create(quay), S.write(lq), S.create(water, { delay: 0.3 }), S.create(barge, { delay: 0.5 }), S.write(lb, { delay: 0.8 }),
       S.create(skidQ, { delay: 1 }), S.create(skidB, { delay: 1.2 }), S.create(str, { delay: 1.5 }), S.create(shoes, { delay: 1.8 }), S.write(ls, { delay: 2 })], { wait: 0.4 });
    S.step('Lắp cầu nối giữa đường trượt trên bãi và đường trượt trên sà lan, rồi nối cáp từ kết cấu tới kích kéo cáp đặt ở đầu kia sà lan.',
      [S.create(link), S.write(lLink, { delay: 0.4 }), S.create(jack, { delay: 0.8 }), S.create(cable, { delay: 1.2 }), S.write(lJack, { delay: 1.4 })], { wait: 0.3 });
    S.step('Kích kéo kết cấu trượt từng bước. Lực kéo xấp xỉ hệ số ma sát nhân với trọng lượng, cỡ 1470 kilô Niutơn với hệ số ma sát minh họa 0,15 lúc khởi động.',
      [S.fadeOut(lLink), S.write(pull), S.set(p, { v: 15 }, { dur: 2.5, delay: 0.5 })], { wait: 0.3 });
    S.step('Khoảng một phần tư tải đã sang sà lan. Sà lan lún thêm chừng 80 milimét, mặt boong thấp hơn bãi, các guốc trên sà lan bị hụt.',
      [S.set(b, { v: -1.2 }, { dur: 1.5 }), S.write(sink, { delay: 0.8 })], { wait: 0.4 });
    S.step('Bơm nước dằn ra để đưa sà lan nổi lên, mặt boong trở lại ngang bãi rồi mới kéo tiếp. Đồng thời phải tính cả mực triều đang lên hay xuống.',
      [S.create(pump), S.write(lPump, { delay: 0.3 }), S.set(b, { v: 0 }, { dur: 1.8, delay: 0.6 }), S.write(lTide, { delay: 1.2 })], { wait: 0.4 });
    S.step('Lặp lại chu trình kéo, đo mức boong, bơm nước dằn cho tới khi toàn bộ kết cấu nằm trên sà lan.',
      [S.fadeOut(sink), S.set(p, { v: 45 }, { dur: 2 }), S.set(b, { v: -1 }, { dur: 1, delay: 0.5 }), S.set(b, { v: 0 }, { dur: 1.2, delay: 1.8 }), S.set(p, { v: 75 }, { dur: 2.5, delay: 3.1 })], { wait: 0.4 });
    S.step('Tháo cầu nối và cáp kéo, rồi hàn hệ sea-fastening giữ kết cấu trên boong trước khi sà lan rời bãi.',
      [S.fadeOut([link, cable, pull, lPump, lTide]), S.fadeOut(pump), S.create(sf, { delay: 0.6 }), S.write(lsf, { delay: 1 })], { wait: 1.2 });
  }
});
