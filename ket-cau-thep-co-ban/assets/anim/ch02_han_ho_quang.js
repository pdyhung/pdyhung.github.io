/* Hoạt hình ch02 bài 1: hàn hồ quang tay — que hàn chạy dọc rãnh hàn, để lại đường hàn và lớp xỉ; sau đó các khuyết tật thường gặp
   và cách dò khuyết tật bên trong bằng siêu âm (sóng phản xạ từ rỗ khí hiện thành đỉnh trên màn hình). */
GeoAnim.register('ch02_han_ho_quang', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var x0 = -7, x1 = 4, yT = 0.6, yB = -1.4;
    var u = S.value(x0), pr = S.value(-6.5);
    var plate = S.polygon([[x0 - 0.6, yB], [x1 + 0.6, yB], [x1 + 0.6, yT], [x0 - 0.6, yT]], { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 2 });
    var lPlate = S.text([x1 + 1.9, -0.4], 'kim loại cơ bản', { color: K.grey, size: 0.6 });
    var bead = S.path(function () { var x = u.s.v; return [[x0, yT], [x0, yT + 0.7], [Math.max(x0, x - 0.2), yT + 0.7], [Math.max(x0, x - 0.2), yT]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 1.5, closed: true });
    var slag = S.path(function () { var x = u.s.v; return [[x0, yT + 0.7], [x0, yT + 0.9], [Math.max(x0, x - 0.9), yT + 0.9], [Math.max(x0, x - 0.9), yT + 0.7]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 1, closed: true });
    var pool = S.circle(function () { return [u.s.v, yT + 0.45]; }, 0.4, { color: K.yellow, fill: K.yellow, fillOpacity: 0.7, width: 1 });
    var rod = S.segment(function () { return [u.s.v + 0.2, yT + 1.0]; }, function () { return [u.s.v + 1.6, yT + 4.0]; }, { color: K.white, width: 7 });
    var core = S.segment(function () { return [u.s.v + 0.2, yT + 1.0]; }, function () { return [u.s.v + 1.6, yT + 4.0]; }, { color: K.grey, width: 2.5 });
    var arc = S.path(function () { var x = u.s.v; return [[x + 0.2, yT + 1.0], [x - 0.05, yT + 0.85], [x + 0.25, yT + 0.75], [x, yT + 0.6]]; }, { color: K.yellow, width: 3 });
    var lRod = S.text(function () { return [u.s.v + 2.7, yT + 3.3]; }, 'que hàn bọc thuốc', { color: K.white, size: 0.6 });
    var lArc = S.text(function () { return [u.s.v - 0.4, yT + 1.4]; }, 'hồ quang', { color: K.yellow, size: 0.6 });
    var lSlag = S.text([-5.2, yT + 1.4], 'xỉ', { color: K.purple, size: 0.65 });
    var lBead = S.text([-3.0, yT + 1.4], 'kim loại đường hàn', { color: K.orange, size: 0.6 });
    var sl2 = S.polygon([[x0, yT + 0.7], [x1, yT + 0.7], [x1, yT + 0.9], [x0, yT + 0.9]], { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 1 });
    /* khuyết tật trong đường hàn */
    var pore = S.circle([-1.0, yT + 0.35], 0.17, { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var crack = S.polyline([[-4.6, yT + 0.7], [-4.45, yT + 0.5], [-4.65, yT + 0.3], [-4.5, yT + 0.08]], { color: K.red, width: 2.5 });
    var incl = S.polygon([[1.6, yT + 0.35], [2.3, yT + 0.45], [2.1, yT + 0.25], [1.5, yT + 0.2]], { color: K.red, fill: K.purple, fillOpacity: 0.8, width: 1.5 });
    var under = S.polyline([[2.9, yT + 0.7], [3.1, yT + 0.45], [3.4, yT + 0.7]], { color: K.red, width: 2.5 });
    var lPore = S.text([-1.0, -0.4], 'rỗ khí', { color: K.red, size: 0.6 });
    var lCrack = S.text([-4.6, -0.4], 'nứt', { color: K.red, size: 0.6 });
    var lIncl = S.text([1.9, -0.4], 'ngậm xỉ', { color: K.red, size: 0.6 });
    var lUnder = S.text([3.4, yT + 1.35], 'cháy cạnh', { color: K.red, size: 0.6 });
    /* đầu dò siêu âm và màn hình */
    var probe = S.polygon(function () { var x = pr.s.v; return [[x - 0.4, yB], [x + 0.4, yB], [x + 0.4, yB - 0.5], [x - 0.4, yB - 0.5]]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.6, width: 2 });
    var beam = S.path(function () { var x = pr.s.v; return [[x, yB], [x + 2.35, yB + 2.35]]; }, { color: K.teal, width: 2, dash: 5 });
    var hit = function () { var x = pr.s.v + 2.35; return Math.exp(-Math.pow((x + 1.0) / 0.3, 2)); };
    var scrn = S.polygon([[3.8, -4.3], [8.2, -4.3], [8.2, -2.2], [3.8, -2.2]], { color: K.grey, width: 1.5 });
    var trace = S.path(function () { var pts = [], h = hit(); for (var i = 0; i <= 60; i++) { var t = i / 60, y = -4.1 + 1.6 * Math.exp(-Math.pow((t - 0.08) / 0.02, 2)) + 1.5 * h * Math.exp(-Math.pow((t - 0.55) / 0.025, 2)); pts.push([4.0 + 4.0 * t, y]); } return pts; }, { color: K.green, width: 2 });
    var lScr = S.text([6.0, -1.85], 'màn hình máy siêu âm', { color: K.grey, size: 0.6 });
    var lEcho = S.text([6.8, -2.75], 'tín hiệu phản xạ', { color: K.green, size: 0.55 });
    S.step('Hàn hồ quang tay: hồ quang điện cháy giữa đầu que hàn và bản thép, nhiệt độ hàng nghìn độ làm nóng chảy đầu que và mép kim loại cơ bản, tạo thành vũng hàn.',
      [S.create(plate), S.write(lPlate, { delay: 0.3 }), S.create([rod, core], { delay: 0.5 }), S.create(arc, { delay: 0.9 }), S.fadeIn(pool, { delay: 1 }), S.write([lRod, lArc], { delay: 1.1 })]);
    S.step('Thợ hàn đưa que hàn dọc theo rãnh. Kim loại lỏng nguội đi phía sau thành <b>kim loại đường hàn</b>; thuốc bọc cháy tạo khí che chắn và lớp <b>xỉ</b> nổi lên phủ trên mặt.',
      [S.create([bead, slag]), S.tween(function (t) { u.s.v = x0 + (x1 - x0) * t; }, { dur: 5, ease: 'linear' }), S.write([lSlag, lBead], { delay: 2.5 })], { wait: 0.5 });
    S.step('Hàn xong, gõ sạch xỉ. Nếu hàn sai chế độ hoặc mép bẩn, đường hàn có thể có khuyết tật: nứt, rỗ khí, ngậm xỉ, cháy cạnh. Nứt là nguy hiểm nhất vì gây tập trung ứng suất và phá hoại giòn.',
      [S.fadeOut([rod, core, arc, pool, lRod, lArc, slag, lSlag]), S.create([crack, under], { delay: 0.6 }), S.fadeIn([pore, incl], { delay: 0.8 }), S.write([lPore, lCrack, lIncl, lUnder], { delay: 1 })]);
    S.step('Khuyết tật bên trong không nhìn thấy bằng mắt. Phương pháp vật lý như <b>siêu âm</b>: đầu dò phát sóng xiên vào mối hàn; gặp rỗ khí, sóng phản xạ về và hiện thành một đỉnh trên màn hình.',
      [S.create([probe, beam]), S.create([scrn, trace], { delay: 0.4 }), S.write([lScr, lEcho], { delay: 0.6 }), S.tween(function (t) { pr.s.v = -6.5 + 5.5 * t; }, { dur: 5, delay: 1, ease: 'linear' })], { wait: 0.5 });
    S.step('Đường hàn đối đầu chịu kéo được kiểm tra bằng phương pháp vật lý thì lấy cường độ $f_{wt} = f$; nếu chỉ kiểm tra thông thường, lấy $f_{wt} = 0{,}85 f$.',
      [S.indicate(pore), S.set(pr, { v: -3.35 }, { dur: 1.5, delay: 0.5 })], { wait: 1 });
  }
});
