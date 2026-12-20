/* Trình tự các giai đoạn của đồ án 1: thi công tường, đào tới −1,5 m, lắp chống 1, đào, lắp chống…; mỗi giai đoạn tính tiếp từ cuối giai đoạn trước */
GeoAnim.register('ch10_trinh_tu_giai_doan', {
  bbox: [-9.5, 2.6, 9.5, -12.4],
  build: function (S, K) {
    var sc = 0.38, xw = 4.2, L = 30, zs = [1, 4.5, 7.5, 10.5], ex = S.value(0);
    function y(d) { return -d * sc; }
    var soilL = S.polygon([[-9, 0], [-xw, 0], [-xw, y(L)], [-9, y(L)]], { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 0 });
    var soilR = S.polygon([[xw, 0], [9, 0], [9, y(L)], [xw, y(L)]], { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 0 });
    var soilM = S.polygon(function () { return [[-xw, -ex.s.v * sc], [xw, -ex.s.v * sc], [xw, y(L)], [-xw, y(L)]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 0 });
    var wl = S.segment([-xw, 0.2], [-xw, y(L)], { color: K.white, width: 8 }), wr = S.segment([xw, 0.2], [xw, y(L)], { color: K.white, width: 8 });
    var qL = S.arrow([-7.5, 1.5], [-7.5, 0.1], { color: K.red, width: 3 }), qR = S.arrow([7.5, 1.5], [7.5, 0.1], { color: K.red, width: 3 }), tq = S.tex([-6, 1.9], 'q = 20', { color: K.red, size: 0.98 });
    var st = zs.map(function (z) { return S.segment([-xw, y(z)], [xw, y(z)], { color: K.yellow, width: 5 }); });
    var lab = ['\\text{chống 1}', '\\text{chống 2}', '\\text{chống 3}', '\\text{chống 4}'].map(function (t, i) { return S.tex([0, y(zs[i]) + 0.35], t, { color: K.yellow, size: 0.86 }); });
    var tsum = S.tex([0, -12.0], '\\Sigma M_{stage}=1\\ \\text{ở mỗi giai đoạn}', { color: K.green, size: 1.09 });
    S.step('Giai đoạn 1: thi công hai tường vây dài 30 m và đặt tải mặt $q = 20$ kN/m². Chưa đào, ứng suất chỉ thay đổi do tường và tải.', [S.fadeIn([soilL, soilR, soilM]), S.create([wl, wr], { delay: 0.5 }), S.create([qL, qR]), S.write(tq, { delay: 0.8 })]);
    S.step('Giai đoạn 2: hạ nước và đào tới −1,5 m. Đất giữa hai tường bị bỏ đi; chưa có chống nên tường làm việc như công xôn.', [S.set(ex, { v: 1.5 }, { dur: 2 })]);
    S.step('Giai đoạn 3: lắp tầng chống 1 tại −1 m. Thanh chống mới lắp chưa chịu lực: nó chỉ bị nén khi tường dịch chuyển thêm ở các giai đoạn sau.', [S.create(st[0], { dur: 1 }), S.fadeIn(lab[0], { delay: 0.6 })]);
    S.step('Giai đoạn 4: đào tới −5 m, tức sâu hơn vị trí tầng chống tiếp theo 0,5 m để có chỗ lắp. Tầng chống 1 bắt đầu nhận lực.', [S.set(ex, { v: 5 }, { dur: 2 })]);
    S.step('Giai đoạn 5 và 6: lắp chống 2 tại −4,5 m, đào tiếp tới −8 m. Mỗi giai đoạn bắt đầu từ trạng thái cuối của giai đoạn trước.', [S.create(st[1]), S.fadeIn(lab[1], { delay: 0.5 }), S.set(ex, { v: 8 }, { dur: 2, delay: 1 })]);
    S.step('Giai đoạn 7 và 8: lắp chống 3 tại −7,5 m, đào tới −11 m.', [S.create(st[2]), S.fadeIn(lab[2], { delay: 0.5 }), S.set(ex, { v: 11 }, { dur: 2, delay: 1 })]);
    S.step('Giai đoạn 9 và 10: lắp chống 4 tại −10,5 m, đào tới đáy −13 m. Tổng cộng 10 giai đoạn.', [S.create(st[3]), S.fadeIn(lab[3], { delay: 0.5 }), S.set(ex, { v: 13 }, { dur: 2, delay: 1 })]);
    S.step('Ở mỗi giai đoạn, phần mềm tăng $\\Sigma M_{stage}$ từ 0 lên 1. Thứ tự không đổi được: lắp chống sau khi đã đào thì chuyển vị đã xảy ra không lấy lại được.', [S.write(tsum), S.indicate(tsum, { delay: 0.6 })], { wait: 1.2 });
  }
});
