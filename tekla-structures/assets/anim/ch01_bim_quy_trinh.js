/* Hoạt hình ch01 b1: mô hình BIM — part, assembly, một mô hình nhiều sản phẩm, quy trình, đơn trọng */
GeoAnim.register('ch01_bim_quy_trinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }

    function box(cx, cy, w, h, col, fo) { return S.polygon(rect(cx, cy, w, h), { color: col, fill: col, fillOpacity: fo == null ? 0.15 : fo, width: 2.5 }); }
    // cột (assembly) ở bên trái
    var X0 = -5.2;
    var shaft = S.polygon(rect(X0, 0.9, 0.9, 5.2), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var plate = S.polygon(rect(X0, -1.85, 2.6, 0.3), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2.5 });
    var st1 = S.polygon([[X0 - 0.45, -1.7], [X0 - 1.15, -1.7], [X0 - 0.45, -0.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 });
    var st2 = S.polygon([[X0 + 0.45, -1.7], [X0 + 1.15, -1.7], [X0 + 0.45, -0.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 });
    var nShaft = S.text([X0 + 0.9, 2.6], 'thân cột H300', { color: K.blue, anchor: 'left' });
    var nPlate = S.text([X0 + 1.5, -2.0], 'bản đế', { color: K.green, anchor: 'left' });
    var nSt = S.text([X0 - 1.2, -0.9], 'sườn', { color: K.orange, anchor: 'right' });
    var cnt = S.tex([X0, -3.3], '1 + 1 + 2 = 4 \\text{ part}', { color: K.white, size: 0.9 });
    var cnt2 = S.tex([X0, -3.3], '4 \\text{ part} \\to 1 \\text{ assembly}', { color: K.yellow, size: 0.9 });
    var weld = [S.polyline([[X0 - 0.45, -1.7], [X0 - 0.45, -0.5]], { color: K.red, width: 4 }), S.polyline([[X0 + 0.45, -1.7], [X0 + 0.45, -0.5]], { color: K.red, width: 4 }),
      S.polyline([[X0 - 0.45, -1.7], [X0 + 0.45, -1.7]], { color: K.red, width: 4 })];
    var asm = S.polygon(rect(X0, 0.4, 3.0, 6.0), { color: K.yellow, width: 2.5, dash: 8 });
    var asmLab = S.tex([X0, 4.05], '\\text{SC-1}', { color: K.yellow, size: 1 });
    var model = S.text([X0, 4.65], 'MÔ HÌNH', { color: K.white });
    // sản phẩm
    var hub = [S.point([-2.2, 0.4], { r: 7, color: K.yellow })];
    var outs = [['Bản vẽ chế tạo', 2.4, K.blue], ['Báo cáo khối lượng', 0, K.green], ['Mã số cấu kiện', -2.4, K.orange]];
    var oBox = [], oTxt = [], oArr = [];
    outs.forEach(function (o) {
      oBox.push(box(4.4, o[1] + 0.4, 5.4, 1.6, o[2]));
      oTxt.push(S.text([4.4, o[1] + 0.4], o[0], { color: o[2] }));
      oArr.push(S.arrow([-3.4, 0.4], [1.6, o[1] + 0.4], { color: o[2], width: 3 }));
    });
    var one = S.tex([-0.9, -3.9], '\\text{1 mô hình} \\Rightarrow \\text{nhiều sản phẩm}', { color: K.yellow, size: 1 });
    // quy trình
    var names = ['Lưới', 'Cột, dầm', 'Liên kết', 'Va chạm', 'Đánh số', 'Báo cáo', 'Bản vẽ'];
    var cb = [], ct = [], ca = [], i;
    for (i = 0; i < names.length; i++) {
      var cx = i < 4 ? -5.4 + i * 3.6 : -3.6 + (i - 4) * 3.6, cy = i < 4 ? 3.0 : 0.6;
      cb.push(box(cx, cy, 3.0, 1.3, K.blue, 0.12));
      ct.push(S.text([cx, cy], (i + 1) + '. ' + names[i], { color: K.text }));
    }
    var chainArr = [];
    for (i = 0; i < 6; i++) {
      var p = i < 4 ? [-5.4 + i * 3.6, 3.0] : [-3.6 + (i - 4) * 3.6, 0.6];
      var q = i + 1 < 4 ? [-5.4 + (i + 1) * 3.6, 3.0] : [-3.6 + (i + 1 - 4) * 3.6, 0.6];
      if (i === 3) chainArr.push(S.arrow([5.4 - 0.2, 2.3], [-3.6 + 0.2, 1.3], { color: K.muted, width: 2 }));
      else chainArr.push(S.arrow([p[0] + 1.55, p[1]], [q[0] - 1.55, q[1]], { color: K.muted, width: 2 }));
    }
    var warn = S.text([0, -2.0], 'Chưa đánh số → báo cáo hiện "?" ở cột mark', { color: K.red });
    // đơn trọng
    var A = 2 * 150 * 9 + (300 - 2 * 9) * 6.5, g = A * 7850e-6;
    var L = S.value(3);
    var c1 = S.tex([0, 3.5], 'A = 2\\cdot 150\\cdot 9 + (300-18)\\cdot 6{,}5 = ' + A + '\\ \\text{mm}^2', { color: K.white, size: 1 });
    var c2 = S.tex([0, 1.9], 'g = A\\cdot 7850\\cdot 10^{-6} \\approx ' + S.fmt(g, 2) + '\\ \\text{kg/m}', { color: K.yellow, size: 1.1 });
    var c3 = S.tex([0, -0.4], function () { return 'L = ' + S.fmt(L.s.v, 1) + '\\ \\text{m}\\ \\Rightarrow\\ m = g\\cdot L \\approx ' + S.fmt(g * L.s.v, 1) + '\\ \\text{kg}'; }, { color: K.green, size: 1.2 });
    var bar = S.polygon(function () { return rect(-4 + L.s.v * 0.5, -2.4, L.s.v, 0.7); }, { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var bar2 = S.polygon(function () { return [[-5.5, -2.1], [-5.5 + L.s.v, -2.1], [-5.5 + L.s.v, -2.7], [-5.5, -2.7]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var fin = S.tex([0, -4.0], '\\text{Sửa mô hình một lần} \\Rightarrow \\text{bản vẽ, báo cáo cập nhật}', { color: K.yellow, size: 1 });

    S.step('Đây là một <b>cột thép</b> trong mô hình Tekla. Mỗi đối tượng không chỉ có hình dạng mà còn mang tiết diện, vật liệu, tên, mã số.',
      [S.fadeIn(model), S.create(shaft, { dur: 1.2 }), S.create(plate, { delay: 0.6 })]);
    S.step('Cột gồm nhiều <b>part</b> (phần tử rời): thân cột, bản đế và hai sườn tăng cứng.',
      [S.create([st1, st2], { delay: 0.2 }), S.fadeIn([nShaft, nPlate, nSt], { delay: 0.5 }), S.write(cnt, { delay: 0.8 })]);
    S.step('Các part được <b>hàn với nhau tại xưởng</b> thành một khối vận chuyển: đó là <b>assembly</b>, ví dụ SC-1.',
      [S.lag(weld.map(function (w) { return S.create(w); }), 0.2), S.create(asm, { delay: 0.6 }), S.write(asmLab, { delay: 1 }), S.fadeOut(cnt, { delay: 0.5 }), S.write(cnt2, { delay: 1 })]);
    S.step('Bản vẽ chế tạo, báo cáo khối lượng và mã số đều được <b>sinh ra từ chính mô hình này</b>.',
      [S.fadeOut([nShaft, nPlate, nSt, cnt2], { dur: 0.5 }), S.show(hub[0]), S.lag(oArr.map(function (a) { return S.create(a); }), 0.3, 0.3),
        S.lag([S.fadeIn(oBox.concat(oTxt))], 0.2, 0.8), S.write(one, { delay: 1.8 })]);
    S.step('Vì vậy phải làm theo <b>quy trình</b>: lưới, cột dầm, liên kết, kiểm tra va chạm, đánh số, báo cáo rồi mới đến bản vẽ.',
      [S.fadeOut([shaft, plate, st1, st2, asm, asmLab, model, one].concat(weld, hub, oBox, oTxt, oArr), { dur: 0.6 }),
        S.lag(cb.map(function (b, k) { return S.fadeIn([b, ct[k]], { scale: 0.3 }); }), 0.35, 0.7),
        S.lag(chainArr.map(function (a) { return S.create(a); }), 0.35, 1)], { wait: 1 });
    S.step('Bước 5 phải đứng trước 6 và 7: chưa đánh số thì báo cáo không có mã cấu kiện và bản vẽ thiếu mark.',
      [S.indicate([cb[4], ct[4]], { dur: 1.2 }), S.set(cb[4], { color: K.yellow, fill: K.yellow }, { delay: 0.2 }), S.fadeIn(warn, { delay: 1.2 })]);
    S.step('Số liệu cũng lấy từ mô hình: cột H-300X150X6.5X9 có tiết diện $A = ' + A + '$ mm² nên nặng khoảng $' + S.fmt(g, 2) + '$ kg mỗi mét.',
      [S.fadeOut(cb.concat(ct, chainArr, [warn]), { dur: 0.5 }), S.write(c1, { delay: 0.6 }), S.write(c2, { delay: 1.6 })]);
    S.step('Tăng chiều dài cột thì khối lượng đổi theo: cột $L = 6$ m nặng $m = g \\cdot L \\approx ' + S.fmt(g * 6, 1) + '$ kg.',
      [S.fadeIn(c3, { delay: 0.2 }), S.fadeIn(bar2, { delay: 0.2 }), S.set(L, { v: 6 }, { delay: 1, dur: 2.5 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> một mô hình, nhiều sản phẩm. Muốn đổi bản vẽ thì sửa mô hình rồi cập nhật, không vẽ đè bằng tay.',
      [S.write(fin), S.indicate(fin, { dur: 1.2, delay: 0.8 })], { wait: 1.5 });
  }
});
