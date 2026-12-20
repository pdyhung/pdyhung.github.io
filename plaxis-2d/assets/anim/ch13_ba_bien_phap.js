/* Ba biện pháp thi công tầng hầm trên cùng một hố: bottom-up (chống thép), semi-top-down và top-down (sàn làm chống) */
GeoAnim.register('ch13_ba_bien_phap', {
  bbox: [-24, 7, 24, -22],
  build: function (S, K) {
    var D = window.DA2W, xw = 9, Lw = 20, Hh = 8.5, kt = D.kThep(5), ks = D.kSan(D.loMo, D.sanDay, D.EcSan);
    var W = ['bu', 'std', 'td'].map(function (m) { return D.last(D.run(m, D.q, {})).wmax * 1000; });
    function box(x0, x1, y0, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var so = { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 0 };
    var sl = box(-24, -xw, 0, -Lw - 1, so), sr = box(xw, 24, 0, -Lw - 1, so), sm = box(-xw, xw, -Hh, -Lw - 1, so);
    var wl = box(-xw - 0.6, -xw, 0, -Lw, { color: K.white, fill: K.grey, fillOpacity: 0.9, width: 1 }), wr = box(xw, xw + 0.6, 0, -Lw, { color: K.white, fill: K.grey, fillOpacity: 0.9, width: 1 });
    var gr = S.segment([-24, 0], [24, 0], { color: K.muted, width: 2 });
    var th = [1, 4.5, 7.5].map(function (z) { return S.segment([-xw, -z], [xw, -z], { color: K.yellow, width: 5 }); });
    function slab(z) { var g = 2.2, h = 0.45; return [box(-xw, -g, -z + h / 2, -z - h / 2, { color: K.purple, fill: K.purple, fillOpacity: 0.85, width: 1 }), box(g, xw, -z + h / 2, -z - h / 2, { color: K.purple, fill: K.purple, fillOpacity: 0.85, width: 1 })]; }
    var base = slab(Hh).concat([]), b0 = slab(0), b1 = slab(4);
    var kp = [-6, 6].map(function (x) { return S.segment([x, -0.3], [x, -12], { color: K.teal, width: 4 }); });
    var up = S.arrow([0, -7.5], [0, -0.8], { color: K.green, width: 4 });
    var bld = [1, 2, 3, 4].map(function (i) { return S.segment([-xw, i * 1.4], [xw, i * 1.4], { color: K.blue, width: 4 }); });
    var col = [-xw, xw].map(function (x) { return S.segment([x, 0.2], [x, 5.6], { color: K.blue, width: 3 }); });
    var t1 = S.tex([0, 6], '\\text{Bottom-up: chống thép, sàn xây từ đáy lên}', { color: K.yellow, size: 1.62 });
    var t2 = S.tex([0, 6], '\\text{Semi-top-down: sàn B0, B1 làm chống}', { color: K.purple, size: 1.62 });
    var t3 = S.tex([0, 6.3], '\\text{Top-down: thân tòa nhà đi lên cùng lúc}', { color: K.blue, size: 1.62 });
    var eq = S.tex([0, -16], 'k_{\\text{thép}}=' + S.fmt(kt, 0) + '\\ ;\\ k_{\\text{sàn}}=' + S.fmt(ks, 0) + '\\ \\Rightarrow\\ \\times' + S.fmt(ks / kt, 1), { color: K.yellow, size: 1.35 });
    var res = S.tex([0, -18.5], 'w:\\ ' + S.fmt(W[0], 1) + '\\ >\\ ' + S.fmt(W[1], 1) + '\\ >\\ ' + S.fmt(W[2], 1) + '\\ \\mathrm{mm}', { color: K.green, size: 1.79 });
    var tl = S.tex([0, -14], '\\text{(bề rộng hố vẽ thu hẹp)}', { color: K.muted, size: 1.3 });
    S.step('Hố đào sâu 8,5 m cho hai tầng hầm, tường vây dài 20 m. Ba biện pháp khác nhau ở chỗ <b>ai chống tường</b> và <b>thân nhà làm lúc nào</b>.', [S.fadeIn([sl, sr, sm]), S.create([wl, wr, gr], { delay: 0.4 }), S.fadeIn(tl, { delay: 1 })]);
    S.step('<b>Bottom-up</b>: đào từng đợt, mỗi đợt lắp một tầng chống thép tạm tại −1, −4,5, −7,5 m. Chống thép đặt cách nhau 5 m nên mỗi mét tường chỉ nhận một phần.', [S.write(t1, { delay: 0.3 }), S.lag(th.map(function (s) { return S.create(s); }), 0.5, 0.6)]);
    S.step('Đào xong mới đổ sàn đáy, rồi xây lên và tháo chống dần. Chống thép là kết cấu <b>tạm</b>, bỏ đi sau khi sàn thật đủ cường độ.', [S.fadeIn(base, { delay: 0.2 }), S.fadeOut(th, { delay: 1.2 })]);
    S.step('<b>Semi-top-down</b>: sàn B0 (mặt đất) và B1 (−4 m) được đổ trước, <b>chừa lỗ mở</b>. Sàn chính là hệ chống, liên tục suốt bề rộng hố.', [S.fadeOut(base), S.fadeOut(t1), S.write(t2, { delay: 0.4 }), S.fadeIn(b0.concat(b1), { delay: 0.5 })]);
    S.step('Kingpost (cột thép tạm, nét xanh lơ) đỡ sàn khi chưa có cột thật. Đất đào dưới sàn được đưa lên qua lỗ mở.', [S.create(kp), S.create(up, { delay: 0.6 })]);
    S.step('<b>Top-down</b>: thân tòa nhà bắt đầu đi lên ngay sau khi sàn B0 xong, trong khi dưới đất vẫn đào. Tiến độ ngắn hơn, nhưng tải trên kingpost lớn dần.', [S.fadeOut([t2, up]), S.write(t3, { delay: 0.3 }), S.create(col, { delay: 0.6 }), S.lag(bld.map(function (s) { return S.create(s); }), 0.4, 0.8)]);
    S.step('Độ cứng hệ chống: sàn có lỗ mở vẫn cứng gấp khoảng ' + (ks / kt).toFixed(1).replace('.', ',') + ' lần hệ chống thép cách 5 m (cùng quy về mỗi mét tường).', [S.write(eq)]);
    S.step('Bộ giải Winkler của sách trên cùng hố: chuyển vị lớn nhất giảm dần từ bottom-up, semi-top-down tới top-down. PLAXIS của bạn sẽ khác số, nhưng thứ tự này là điều cần kiểm tra.', [S.write(res), S.indicate(res, { delay: 0.7 })], { wait: 1 });
  }
});
