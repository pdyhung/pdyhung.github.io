/* Hoạt hình ch01 bài 2: hành trình của một jacket từ bãi chế tạo ra vị trí lắp đặt — mỗi chặng ứng với một phân tích:
   load-out, vận chuyển, hạ thủy, dựng đứng và đặt lên đáy, đóng cọc, nâng topside, in-place. Hình không theo tỉ lệ. */
GeoAnim.register('ch01_hanh_trinh_jacket', {
  bbox: [-10, 6.6, 10, -5.6],
  build: function (S, K) {
    var H = 6, b = 2.4, a = 1.2, nb = 3, phi = Math.atan((b - a) / (2 * H)) * 180 / Math.PI;
    /* đường gấp khúc đi qua mọi thanh của một mặt jacket (toạ độ cục bộ: u ngang, v dọc từ đáy) */
    function local() {
      function L(i) { var v = H * i / nb, w = b + (a - b) * i / nb; return [-w / 2, v]; }
      function R(i) { var p = L(i); return [-p[0], p[1]]; }
      var p = [L(0)];
      for (var i = 1; i <= nb; i++) { p.push(R(i)); p.push(L(i)); }
      for (i = nb - 1; i >= 0; i--) p.push(L(i));
      p.push(R(0));
      for (i = 1; i <= nb; i++) p.push(R(i));
      for (i = nb - 1; i >= 0; i--) { p.push(L(i + 1)); p.push(R(i)); }
      return p;
    }
    var LOC = local();
    function pose(x, y, ang) { var c = Math.cos(ang * Math.PI / 180), s = Math.sin(ang * Math.PI / 180); return LOC.map(function (q) { return [x + q[0] * c - q[1] * s, y + q[0] * s + q[1] * c]; }); }
    function lying(Dp) { var ang = -90 - phi, r = ang * Math.PI / 180; return pose(Dp[0] - b / 2 * Math.cos(r), Dp[1] - b / 2 * Math.sin(r), ang); }
    var sea = S.polygon([[-10, 0], [10, 0], [10, -5.6], [-10, -5.6]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.12 });
    var surf = S.segment([-10, 0], [10, 0], { color: K.blue, width: 2 });
    var bed = S.segment([-10, -4.6], [10, -4.6], { color: K.grey, width: 3 });
    var quay = S.polygon([[-10, 0.8], [-4.2, 0.8], [-4.2, -1.6], [-10, -1.6]], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.35 });
    var tQ = S.text([-7.1, -0.6], 'bãi chế tạo', { color: K.grey, size: 0.6 });
    var barge = S.polygon([[-4, 0.8], [5.6, 0.8], [5.6, -0.2], [5, -0.6], [-4, -0.6]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.5 });
    var jk = S.polyline(lying([-9.6, 0.8]), { color: K.yellow, width: 3 });
    var tag = S.text([0, 5.8], 'chế tạo', { color: K.yellow, size: 0.75 });
    S.step('Jacket được chế tạo nằm ngang trên bãi. Ngay từ lúc này nó đã là một kết cấu cần kiểm tra: gối tựa là các dầm trượt dưới chân, tải là trọng lượng bản thân.',
      [S.create([sea, surf, bed]), S.create(quay, { delay: 0.3 }), S.write(tQ, { delay: 0.5 }), S.create(barge, { delay: 0.6 }), S.create(jk, { dur: 2, delay: 0.8 }), S.write(tag, { delay: 1.5 })], { wait: 0.3 });
    var tLO = S.text([0, 5.8], 'load-out', { color: K.orange, size: 0.75 });
    var pull = S.arrow([4.2, 3.2], [6.4, 3.2], { color: K.red, width: 3 });
    S.step('<b>Load-out</b>: tời kéo jacket trượt từ bãi sang sà lan. Mỗi vị trí trên đường trượt là một sơ đồ gối khác, nên phải phân tích nhiều bước.',
      [S.fadeOut(tag), S.write(tLO), S.create(pull, { delay: 0.3 }), S.shift(jk, [6.4, 0], { dur: 3, delay: 0.6 }), S.fadeOut(pull, { delay: 3.4 })], { wait: 0.3 });
    var tTR = S.text([0, 5.8], 'vận chuyển', { color: K.orange, size: 0.75 });
    var c0 = [0.8, 0.1];
    S.step('<b>Vận chuyển</b>: sà lan lắc ngang, lắc dọc trên sóng. Jacket chịu thêm thành phần trọng lực nghiêng và lực quán tính; sea-fastening giữ nó trên sàn.',
      [S.fadeOut([tLO, quay, tQ]), S.write(tTR), S.rotate([barge, jk], 9, c0, { dur: 1.2, delay: 0.4 }), S.rotate([barge, jk], -18, c0, { dur: 1.6, delay: 1.6 }), S.rotate([barge, jk], 9, c0, { dur: 1.2, delay: 3.2 })], { wait: 0.3 });
    var tLA = S.text([0, 5.8], 'hạ thủy', { color: K.orange, size: 0.75 });
    var stern = [2.6, 0];
    var floatP = pose(3.6, -0.7, -90);
    S.step('<b>Hạ thủy</b>: sà lan dằn nghiêng về đuôi, jacket trượt qua cánh tay rocker xuống nước. Lúc qua rocker, phản lực tập trung rất lớn ở một vài nút.',
      [S.fadeOut(tTR), S.write(tLA), S.shift([barge, jk], [-3, 0], { dur: 1.2, delay: 0.2 }), S.rotate([barge, jk], -4, stern, { dur: 1, delay: 1.5 }),
       S.transform(jk, floatP, { dur: 2.2, delay: 2.6 }), S.fadeOut(barge, { delay: 4.4, dur: 0.8 })], { wait: 0.3 });
    var tUP = S.text([0, 5.8], 'dựng đứng, đặt lên đáy', { color: K.orange, size: 0.75 });
    var stand = pose(4, -4.6, 0);
    S.step('Bơm nước vào các ngăn chân để <b>dựng đứng</b> jacket rồi hạ xuống đáy biển. Trước khi có cọc, jacket đứng nhờ tấm đế (mudmat): cần kiểm tra ổn định trên đáy.',
      [S.fadeOut(tLA), S.write(tUP), S.rotate(jk, 90, [6.6, -0.7], { dur: 2.2, delay: 0.3 }), S.transform(jk, stand, { dur: 1.6, delay: 2.6 })], { wait: 0.3 });
    var p1 = S.segment([4 - b / 2, -4.6], [4 - b / 2 - 0.1, -5.6], { color: K.grey, width: 3, dash: 6 }), p2 = S.segment([4 + b / 2, -4.6], [4 + b / 2 + 0.1, -5.6], { color: K.grey, width: 3, dash: 6 });
    var top = S.polygon([[2.7, 5.2], [5.3, 5.2], [5.3, 6.2], [2.7, 6.2]], { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.3 });
    var hook = S.segment([4, 6.6], [4, 6.2], { color: K.grey, width: 2 });
    var tLI = S.text([-3.5, 3.6], 'nâng topside: sling, móc, hệ số nâng', { color: K.orange, size: 0.65 });
    S.step('Đóng <b>cọc</b> qua chân, rồi tàu cẩu <b>nâng</b> topside đặt lên đỉnh jacket. Phân tích nâng dùng mô hình treo trên sling, với các hệ số trọng lượng, trọng tâm, động lực.',
      [S.fadeOut(tUP), S.create([p1, p2], { dur: 1.2 }), S.create([top, hook], { delay: 1 }), S.write(tLI, { delay: 1.2 }), S.shift([top, hook], [0, -3.8], { dur: 2, delay: 1.6 })], { wait: 0.3 });
    var w1 = S.arrow([-4.5, -0.8], [1.8, -0.8], { color: K.red, width: 4 }), w2 = S.arrow([-4.5, -2.6], [1.8, -2.6], { color: K.red, width: 3 }), wd = S.arrow([-4.5, 2], [2, 2], { color: K.teal, width: 3 });
    var tIP = S.text([0, 5.8], 'in-place: vận hành, bão, mỏi, động đất', { color: K.orange, size: 0.75 });
    S.step('Giàn vào <b>vận hành</b>. Từ đây là các phân tích in-place với sóng, gió, dòng chảy (vận hành và bão), cùng mỏi, động đất và va tàu trong suốt tuổi thọ.',
      [S.fadeOut([tLI, hook]), S.write(tIP), S.create([w1, w2], { delay: 0.4 }), S.create(wd, { delay: 0.8 }), S.indicate(jk, { delay: 1.4 })], { wait: 1 });
  }
});
