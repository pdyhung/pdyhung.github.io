/* Cát và sét chịu cùng một tải: nước lỗ rỗng tiêu tán nhanh hay chậm (sơ đồ minh họa, không phải nghiệm số) */
GeoAnim.register('ch07_hai_trang_thai', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var D = 50, us = S.value(0), uc = S.value(0), ld = S.value(0.01), base = -1, sc = 0.05;
    function col(x0, x1, y0, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var sand = S.polygon(col(-6.2, -2.6, -4, 0), { color: K.orange, fill: K.orange, fillOpacity: 0.28 });
    var clay = S.polygon(col(2.6, 6.2, -4, 0), { color: K.purple, fill: K.purple, fillOpacity: 0.28 });
    var tS = S.text([-4.4, -4.7], 'Cát (k lớn)', { color: K.orange }), tC = S.text([4.4, -4.7], 'Sét (k nhỏ)', { color: K.purple });
    function tube(x0, x1) { return S.polyline([[x0, -3], [x0, 3.2], [x1, 3.2], [x1, -3]], { color: K.grey, width: 2 }); }
    var pipeS = S.segment([-2.6, -3], [-1.2, -3], { color: K.grey, width: 2 }), pipeC = S.segment([1.2, -3], [2.6, -3], { color: K.grey, width: 2 });
    var tubS = tube(-1.8, -1.2), tubC = tube(1.2, 1.8);
    function water(x0, x1, v) { return S.polygon(function () { var y = base + sc * v.s.v; return [[x0, -3], [x1, -3], [x1, y], [x0, y]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.55 }); }
    var wS = water(-1.8, -1.2, us), wC = water(1.2, 1.8, uc);
    var lvl = S.segment([-1.1, base], [-0.5, base], { color: K.muted, dash: 5, width: 1.5 }), lvl2 = S.segment([0.5, base], [1.1, base], { color: K.muted, dash: 5, width: 1.5 });
    var plS = S.segment([-6.4, 0.15], [-2.4, 0.15], { color: K.white, width: 5 }), plC = S.segment([2.4, 0.15], [6.4, 0.15], { color: K.white, width: 5 });
    var aS = S.arrow(function () { return [-4.4, 1.2 + 0.5 * ld.s.v]; }, [-4.4, 0.35], { color: K.red, width: 4 }), aC = S.arrow(function () { return [4.4, 1.2 + 0.5 * ld.s.v]; }, [4.4, 0.35], { color: K.red, width: 4 });
    var tl = S.tex([0, 4.4], '\\Delta\\sigma = 50\\ \\mathrm{kN/m^2}', { color: K.red });
    var uS = S.tex([-4.4, -1.6], function () { return '\\Delta u = ' + S.fmt(us.s.v, 0); }, { color: K.blue, size: 0.95 }), uC = S.tex([4.4, -1.6], function () { return '\\Delta u = ' + S.fmt(uc.s.v, 0); }, { color: K.blue, size: 0.95 });
    var eS = S.tex([-4.4, -2.7], function () { return "\\Delta\\sigma' = " + S.fmt(D - us.s.v, 0); }, { color: K.green, size: 0.95 }), eC = S.tex([4.4, -2.7], function () { return "\\Delta\\sigma' = " + S.fmt(D - uc.s.v, 0); }, { color: K.green, size: 0.95 });
    var hint = S.text([0, -4.7], 'Ống đo: mực nước dâng bằng $\\Delta u / \\gamma_w$', { color: K.muted });
    S.step('Hai cột đất bão hòa nước: cát bên trái, sét bên phải. Ống đo bên cạnh cho thấy áp lực nước lỗ rỗng; lúc đầu chỉ là áp lực thủy tĩnh.', [S.create([sand, clay]), S.fadeIn([tS, tC], { delay: 0.5 }), S.create([tubS, tubC, pipeS, pipeC], { delay: 0.5 }), S.fadeIn([wS, wC], { delay: 1 }), S.show([lvl, lvl2])]);
    S.step('Đặt lên cả hai cột cùng một tải thêm $\\Delta\\sigma = 50$ kN/m². Bản ép đi xuống.', [S.create([plS, plC]), S.fadeIn([aS, aC], { delay: 0.3 }), S.write(tl, { delay: 0.5 }), S.set(ld, { v: 1 }, { dur: 0.8 })]);
    S.step('Trong tích tắc đầu, nước chưa kịp đi đâu. Nước gần như không nén được nên nhận hết tải: ống dâng, $\\Delta u = \\Delta\\sigma$. Hạt đất chưa chịu thêm gì.', [S.set([us, uc], { v: D }, { dur: 1.4 }), S.write([uS, uC], { delay: 0.3 }), S.write([eS, eC], { delay: 0.6 })]);
    S.step('Ở <b>cát</b>, lỗ rỗng lớn, nước chảy ra rất nhanh. Ống tụt xuống chỉ sau vài phút: ứng suất hữu hiệu tăng tới $\\Delta\\sigma$. Đó là trạng thái <b>Drained</b>.', [S.set(us, { v: 0 }, { dur: 2.2 })]);
    S.step('Ở <b>sét</b>, lỗ rỗng nhỏ li ti, nước chảy ra rất chậm. Ống gần như đứng yên: hạt đất vẫn chưa nhận thêm tải. Đó là trạng thái <b>Undrained</b>.', [S.indicate(uC), S.set(uc, { v: 44 }, { dur: 1.6 })]);
    S.step('Nếu tải chỉ tồn tại ngắn hơn thời gian nước cần để thoát, sét sẽ vẫn ở trạng thái Undrained suốt thời gian đó. Hố đào mở vài tuần trong sét rơi vào trường hợp này.', [S.set(uc, { v: 30 }, { dur: 1.6 })]);
    S.step('Qua nhiều tháng, nước thoát dần: ống sét tụt, $\\Delta\\sigma\'$ tăng, đất lún theo. Ta so <b>thời gian thoát nước</b> với <b>thời gian thi công</b> để chọn kiểu phân tích.', [S.set(uc, { v: 4 }, { dur: 2.6 }), S.indicate([eC, tC], { delay: 1.2 })], { wait: 1 });
  }
});
