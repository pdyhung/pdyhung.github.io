/* Hoạt hình ch08 bài 3: add-in — cách Revit nhận ra add-in và đường hòa vốn thời gian */
GeoAnim.register('ch08_add_in_thuong_dung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    function T(p, s, o) { return S.tex(p, '\\text{' + s + '}', o); }
    // số liệu
    var n = 30, a = 6, b = 1, setup = 120, pr = 3;
    var be = Math.ceil(setup / (a - b));
    var man = n * pr * a / 60, add = (n * pr * b + setup) / 60, sv = man - add;
    var f = function (x) { return String(Math.round(x * 10) / 10).replace('.', '{,}'); };
    // 1. cấu trúc add-in
    var rv = S.polygon(rect(4.6, 1.2, 4.4, 2.6), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var rvT = T([4.6, 2.0], 'Revit', { color: K.white, size: 0.9 });
    var btn = S.polygon(rect(4.6, 0.6, 2.6, 0.9), { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2.5 });
    var btnT = T([4.6, 0.6], 'Nút lệnh', { color: K.yellow, size: 0.75 });
    var fA = S.polygon(rect(-5.6, 2.2, 3.0, 1.3), { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var fAT = S.tex([-5.6, 2.2], '\\text{.addin}', { color: K.blue, size: 1 });
    var fAs = T([-5.6, 1.2], 'tệp mô tả (XML)', { color: K.blue, size: 0.65 });
    var fD = S.polygon(rect(-5.6, -0.8, 3.0, 1.3), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var fDT = S.tex([-5.6, -0.8], '\\text{.dll}', { color: K.green, size: 1 });
    var fDs = T([-5.6, -1.8], 'mã chương trình', { color: K.green, size: 0.65 });
    var ptr = S.arrow([-5.6, 1.5], [-5.6, -0.1], { color: K.white, width: 2 });
    var ld = S.arrow([-3.9, 2.2], [2.3, 1.6], { color: K.blue, width: 3 });
    var ld2 = S.arrow([-3.9, -0.8], [2.3, 0.8], { color: K.green, width: 3 });
    // 2. thư mục cài
    var pA = S.polygon(rect(-1.0, -3.4, 5.4, 1.5), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 2.5 });
    var pAT = S.tex([-1.0, -3.1], '\\%AppData\\%\\backslash Autodesk\\backslash Revit\\backslash Addins\\backslash 2024', { color: K.orange, size: 0.55 });
    var pAs = T([-1.0, -3.75], 'một người dùng', { color: K.orange, size: 0.65 });
    var pP = S.polygon(rect(5.2, -3.4, 4.8, 1.5), { color: K.purple, fill: K.purple, fillOpacity: 0.15, width: 2.5 });
    var pPT = S.tex([5.2, -3.1], '\\text{ProgramData}\\backslash\\ldots\\backslash 2024', { color: K.purple, size: 0.55 });
    var pPs = T([5.2, -3.75], 'mọi người trên máy', { color: K.purple, size: 0.65 });
    var up1 = S.arrow([-3.0, -2.7], [3.6, 0.0], { color: K.orange, width: 2.5 });
    // 3. hộp thoại bảo mật
    var dl = S.polygon(rect(0.2, 0, 6.6, 2.2), { color: K.white, fill: K.white, fillOpacity: 0.06, width: 2.5 });
    var dlT = T([0.2, 0.7], 'Add-in chưa ký số. Nạp không?', { color: K.white, size: 0.8 });
    var o1 = S.tex([-2.1, -0.4], '\\text{Always Load}', { color: K.green, size: 0.7 });
    var o2 = S.tex([0.2, -0.4], '\\text{Load Once}', { color: K.yellow, size: 0.7 });
    var o3 = S.tex([2.5, -0.4], '\\text{Do Not Load}', { color: K.red, size: 0.7 });
    // 4. đồ thị hòa vốn
    var X0 = -5.5, Y0 = -3.6, sx = 0.3, sy = 0.03;
    function P(nn, m) { return [X0 + nn * sx, Y0 + m * sy]; }
    var axX = S.arrow([X0, Y0], [X0 + 12.6, Y0], { color: K.grey, width: 2 });
    var axY = S.arrow([X0, Y0], [X0, Y0 + 7.6], { color: K.grey, width: 2 });
    var axXt = T([X0 + 11.2, Y0 - 0.45], 'số lần lặp', { color: K.grey, size: 0.65 });
    var axYt = T([X0 + 1.2, Y0 + 7.5], 'tổng thời gian (phút)', { color: K.grey, size: 0.65 });
    var gM = S.polyline([P(0, 0), P(40, a * 40)], { color: K.red, width: 4 });
    var gMt = S.tex(P(33, 215), '6n', { color: K.red, size: 0.9 });
    var gA = S.polyline([P(0, setup), P(40, setup + b * 40)], { color: K.green, width: 4 });
    var gAt = S.tex(P(36, 125), '120 + n', { color: K.green, size: 0.9 });
    var inter = S.point(P(be, a * be), { color: K.yellow, r: 7 });
    var dv = S.segment(P(be, 0), P(be, a * be), { color: K.yellow, width: 2, dash: 7 });
    var iT = S.tex([X0 + be * sx + 0.3, Y0 - 0.45], 'n = ' + be, { color: K.yellow, size: 0.9 });
    var i120 = S.tex([X0 - 0.6, Y0 + setup * sy], '120', { color: K.green, size: 0.7 });
    var eq = S.tex([-1.5, 3.3], '6n = 120 + n \\Rightarrow n = \\dfrac{120}{5} = ' + be, { color: K.yellow, size: 0.85, anchor: 'left' });
    // 5. ví dụ 30 sheet x 3 dự án
    var eM = S.tex([2.3, -0.3], '\\text{Tay: } 90\\cdot 6/60 = ' + f(man) + '\\ \\text{giờ}', { color: K.red, size: 0.7, anchor: 'left' });
    var eA = S.tex([2.3, -1.1], '\\text{Add-in: } (90\\cdot 1 + 120)/60 = ' + f(add) + '\\ \\text{giờ}', { color: K.green, size: 0.7, anchor: 'left' });
    var eS = S.tex([2.3, -1.9], '\\text{Tiết kiệm } ' + f(sv) + '\\ \\text{giờ}', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('<b>Add-in</b> là chương trình chạy bên trong Revit. Revit tìm thấy nó nhờ tệp mô tả <b>.addin</b>, tệp này trỏ tới mã <b>.dll</b>.',
      [S.create([rv, rvT]), S.create([fA, fAT, fAs]), S.create([fD, fDT, fDs], { delay: 0.5 }), S.create(ptr, { delay: 0.9 }),
       S.create([ld, ld2], { delay: 1.3 }), S.create([btn, btnT], { delay: 2 })]);
    S.step('Chép tệp vào thư mục <b>Addins</b> đúng năm Revit: <b>AppData</b> chỉ cho một tài khoản, <b>ProgramData</b> cho mọi người dùng trên máy.',
      [S.fadeOut([ld, ld2, ptr, fA, fAT, fAs, fD, fDT, fDs], { dur: 0.6 }), S.create([pA, pAT, pAs], { delay: 0.6 }), S.create([pP, pPT, pPs], { delay: 1.1 }), S.create(up1, { delay: 1.6 })]);
    S.step('Mở lại Revit, gặp add-in chưa ký số sẽ hỏi: chỉ nên chọn <b>Always Load</b> với nguồn tin cậy, còn lại thử bằng <b>Load Once</b>.',
      [S.fadeOut([pA, pAT, pAs, pP, pPT, pPs, up1, rv, rvT, btn, btnT], { dur: 0.6 }), S.create(dl, { delay: 0.6 }), S.write(dlT, { delay: 1 }), S.lag([S.write(o1), S.write(o2), S.write(o3)], 0.4, 1.5)]);
    S.step('Có đáng dùng không? Xuất ' + n + ' sheet PDF, mỗi sheet làm tay <b>' + a + ' phút</b>. Làm tay: tổng thời gian tăng đều theo số lần $n$.',
      [S.fadeOut([dl, dlT, o1, o2, o3], { dur: 0.6 }), S.create([axX, axY, axXt, axYt], { delay: 0.6 }), S.create(gM, { delay: 1.3, dur: 1.5 }), S.write(gMt, { delay: 2.6 })]);
    S.step('Dùng add-in: mất <b>120 phút</b> cài và học trước, nhưng mỗi lần chỉ <b>1 phút</b>. Đường xanh bắt đầu cao hơn nhưng dốc ít hơn.',
      [S.write(i120), S.create(gA, { delay: 0.4, dur: 1.5 }), S.write(gAt, { delay: 1.9 })]);
    S.step('Hai đường cắt nhau tại <b>' + be + ' lần lặp</b>: từ đó trở đi add-in lời.',
      [S.create(dv), S.create(inter, { delay: 0.5 }), S.write(iT, { delay: 0.8 }), S.write(eq, { delay: 1.2 })]);
    S.step('Ví dụ thực tế: 30 sheet × 3 dự án = 90 lần. Làm tay mất ' + f(man).replace('{,}', ',') + ' giờ, add-in chỉ ' + f(add).replace('{,}', ',') + ' giờ.',
      [S.fadeOut([eq], { dur: 0.4 }), S.write(eM, { delay: 0.5 }), S.write(eA, { delay: 1.4 }), S.write(eS, { delay: 2.3 })]);
    S.step('<b>Tóm lại:</b> .addin + .dll trong thư mục Addins đúng năm; chỉ Always Load nguồn tin cậy; chỉ dùng khi số lần lặp vượt điểm hòa vốn.',
      [S.indicate(eS, { dur: 1.2 }), S.indicate(inter, { delay: 0.3 })], { wait: 1.5 });
  }
});
