/* Trình tự giai đoạn semi-top-down của Đồ án 2: đào hở, đổ sàn B0, đào dưới sàn, đổ sàn B1, đào tới đáy; hai tường tải khác nhau */
GeoAnim.register('ch13_trinh_tu_giai_doan', {
  bbox: [-24, 7, 24, -22],
  build: function (S, K) {
    var D = window.DA2W, xw = 9, Lw = 20, st = D.stages('std'), RL = D.run('std', D.q, {}), RR = D.run('std', D.qPhai, {}), sc = 0.2;
    function box(x0, x1, y0, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var so = { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 0 };
    var sl = box(-24, -xw, 0, -Lw - 1, so), sr = box(xw, 24, 0, -Lw - 1, so), sm = box(-xw, xw, 0, -Lw - 1, so);
    var wl = box(-xw - 0.6, -xw, 0, -Lw, { color: K.white, fill: K.grey, fillOpacity: 0.9, width: 1 }), wr = box(xw, xw + 0.6, 0, -Lw, { color: K.white, fill: K.grey, fillOpacity: 0.9, width: 1 });
    var gr = S.segment([-24, 0], [24, 0], { color: K.muted, width: 2 });
    var qL = [-21, -18, -15].map(function (x) { return S.arrow([x, 2.2], [x, 0.2], { color: K.red, width: 3 }); }), qR = [15, 18].map(function (x) { return S.arrow([x, 1.2], [x, 0.2], { color: K.purple, width: 3 }); });
    var tq = S.tex([-18, 3.4], 'q_L=20', { color: K.red, size: 1.31 }), tr = S.tex([16.5, 3.4], 'q_R=10', { color: K.purple, size: 1.31 });
    var gw = S.value(3);
    var wt = S.segment(function () { return [-xw, -gw.s.v]; }, function () { return [xw, -gw.s.v]; }, { color: K.blue, dash: 8, width: 2 });
    function slab(z) { var g = 2.2, h = 0.45; return [box(-xw, -g, -z + h / 2, -z - h / 2, { color: K.purple, fill: K.purple, fillOpacity: 0.85, width: 1 }), box(g, xw, -z + h / 2, -z - h / 2, { color: K.purple, fill: K.purple, fillOpacity: 0.85, width: 1 })]; }
    var b0 = slab(0), b1 = slab(4);
    function curve(R, side) { return S.polyline(R.z.map(function (z, k) { return side < 0 ? [-xw + sc * R.w[k] * 1000, -z] : [xw - sc * R.w[k] * 1000, -z]; }), { color: side < 0 ? K.red : K.blue, width: 3 }); }
    var cL = [1, 3, 5].map(function (i) { return curve(RL[i], -1); }), cR = [1, 3, 5].map(function (i) { return curve(RR[i], 1); });
    var cap = S.tex([0, 5.6], '\\text{Giai đoạn 1: tường, cọc, kingpost; đặt tải}', { color: K.yellow, size: 1.38 });
    var res = S.tex([0, -17], 'w_{\\max}:\\ ' + S.fmt(RL[5].wmax * 1000, 1) + '\\ \\text{(trái)}\\ ;\\ ' + S.fmt(RR[5].wmax * 1000, 1) + '\\ \\text{(phải)}\\ \\mathrm{mm}', { color: K.green, size: 1.52 });
    var dn = S.tex([0, -19.5], '\\Delta N_{B1}=' + S.fmt(RL[5].N[1].N - RR[5].N[1].N, 0) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 1.52 });
    function ex(y) { return S.transform(sm, [[-xw, -y], [xw, -y], [xw, -Lw - 1], [-xw, -Lw - 1]], { dur: 1.6 }); }
    S.step('Giai đoạn 1: thi công hai tường vây, cọc và kingpost, rồi đặt tải. Tải hai bên <b>không bằng nhau</b> (trái 20, phải 10 kN/m²), nên phải vẽ và tính cả hai tường.', [S.fadeIn([sl, sr, sm]), S.create([wl, wr, gr], { delay: 0.4 }), S.create(qL.concat(qR), { delay: 0.8 }), S.write([tq, tr], { delay: 1 }), S.fadeIn(cap, { delay: 0.5 })]);
    S.step('Giai đoạn 2: đào hở tới −1,5 m. Chưa có chống, hai tường làm việc như công xôn thấp. Tường trái, chịu tải lớn hơn, dịch chuyển nhiều hơn.', [ex(1.5), S.create([cL[0], cR[0]], { delay: 0.8 }), S.retex(cap, '\\text{Giai đoạn 2: đào hở tới −1,5 m}')]);
    S.step('Giai đoạn 3: đổ sàn trệt B0 tại mặt đất, <b>chừa lỗ mở</b>. Sàn mới đổ chưa nhận lực; nó chỉ bị nén khi tường dịch chuyển thêm.', [S.fadeIn(b0), S.retex(cap, '\\text{Giai đoạn 3: đổ sàn trệt B0}')]);
    S.step('Giai đoạn 4: đào dưới sàn tới −5 m và hạ nước trong hố tới −5 m. Sàn B0 đã làm chống: chuyển vị tăng chậm hơn nhờ có điểm tựa.', [ex(5), S.set(gw, { v: 5 }, { dur: 1.6 }), S.fadeOut([cL[0], cR[0]]), S.create([cL[1], cR[1]], { delay: 1 }), S.retex(cap, '\\text{Giai đoạn 4: đào dưới sàn tới −5 m, hạ nước}')]);
    S.step('Giai đoạn 5: đổ sàn B1 tại −4 m. Từ đây hai tầng sàn cùng chống tường; khoảng cách giữa chúng là nhịp tự do của tường.', [S.fadeIn(b1), S.retex(cap, '\\text{Giai đoạn 5: đổ sàn B1 tại −4 m}')]);
    S.step('Giai đoạn 6: đào tới đáy −8,5 m, hạ nước tới −8,5 m. Đây là lúc chuyển vị và mô men lớn nhất, vì phần tường dưới B1 chỉ còn đất bị động giữ.', [ex(8.5), S.set(gw, { v: 8.5 }, { dur: 1.6 }), S.fadeOut([cL[1], cR[1]]), S.create([cL[2], cR[2]], { delay: 1 }), S.retex(cap, '\\text{Giai đoạn 6: đào tới đáy −8,5 m}')]);
    S.step('Hai tường dịch chuyển khác nhau và lực sàn hai phía lệch nhau. Phần lệch này truyền qua sàn và làm cả hộp hầm xô ngang một chút: kết quả cần đọc ở cả hai tường.', [S.write(res), S.write(dn, { delay: 0.8 }), S.indicate(dn, { delay: 1.6 })], { wait: 1 });
  }
});
