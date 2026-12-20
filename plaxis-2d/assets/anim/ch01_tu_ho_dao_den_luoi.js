/* Hố đào thật → mặt cắt → lưới tam giác → giải K·u = f → chuyển vị */
GeoAnim.register('ch01_tu_ho_dao_den_luoi', {
  bbox: [-8, 4.6, 8, -5.4],
  build: function (S, K) {
    var wL = S.value(0);
    function bul(y) { var t = (2 - y) / 5; return t < 0 || t > 1 ? 0 : wL.s.v * Math.sin(Math.PI * Math.min(1, t * 1.05)); }
    var soil = S.polygon([[-7, 2], [7, 2], [7, -4.6], [-7, -4.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.18 });
    var hole = S.polygon([[-2.5, 2], [2.5, 2], [2.5, -1], [-2.5, -1]], { color: K.muted, fill: '#111722', fillOpacity: 1 });
    var left = S.polyline(function () { var a = []; for (var i = 0; i <= 20; i++) { var y = 2 - 5 * i / 20; a.push([-2.5 + bul(y), y]); } return a; }, { color: K.blue, width: 7 });
    var right = S.polyline(function () { var a = []; for (var i = 0; i <= 20; i++) { var y = 2 - 5 * i / 20; a.push([2.5 - bul(y), y]); } return a; }, { color: K.blue, width: 7 });
    var st = S.segment([-2.5, 1.2], [2.5, 1.2], { color: K.green, width: 5 });
    var mesh = [], i, j;
    [-7, 2.5].forEach(function (x0) { for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) { var x = x0 + i * 1.5, y = 2 - j * 1.65; mesh.push(S.polygon([[x, y], [x + 1.5, y], [x, y - 1.65]], { color: K.yellow, width: 1.3, fillOpacity: 0 })); mesh.push(S.polygon([[x + 1.5, y - 1.65], [x + 1.5, y], [x, y - 1.65]], { color: K.yellow, width: 1.3, fillOpacity: 0 })); } });
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) { var a = -2.5 + i * 1.25, b = -1 - j * 1.8; mesh.push(S.polygon([[a, b], [a + 1.25, b], [a, b - 1.8]], { color: K.yellow, width: 1.3, fillOpacity: 0 })); mesh.push(S.polygon([[a + 1.25, b - 1.8], [a + 1.25, b], [a, b - 1.8]], { color: K.yellow, width: 1.3, fillOpacity: 0 })); }
    var t1 = S.text([0, 3.4], 'Mặt cắt hố đào', { size: 1.1 }), eq = S.tex([0, 3.4], '\\mathbf{K}\\,\\mathbf{u} = \\mathbf{f}', { size: 1.5, color: K.yellow });
    var tw = S.text([-4.7, 2.55], 'tường vây', { color: K.blue }), ts = S.text([0, 1.65], 'thanh chống', { color: K.green });
    S.step('Công trình thật là một khối đất rộng vô tận. Ta cắt một <b>mặt cắt ngang</b> và chỉ giữ phần đất đủ rộng quanh hố.', [S.create(soil, { dur: 1.4 }), S.write(t1, { delay: 0.6 })]);
    S.step('Trong đất có <b>tường vây</b>, vẽ bằng phần tử tấm (plate).', [S.create([left, right]), S.write(tw, { delay: 0.5 })]);
    S.step('Đào đất và lắp <b>thanh chống</b>: hai việc này được khai báo thành các giai đoạn.', [S.fadeIn(hole), S.create(st, { delay: 0.7 }), S.write(ts, { delay: 1 })]);
    S.step('Phần mềm chia đất thành các <b>tam giác nhỏ</b>. Mỗi tam giác có quan hệ ứng suất – biến dạng riêng.', [S.lag(S.create(mesh, { dur: 0.4 }), 0.03)]);
    S.step('Ghép tất cả tam giác lại, ta có một hệ phương trình: độ cứng nhân chuyển vị bằng tải trọng.', [S.fadeOut(t1, { dur: 0.4 }), S.write(eq, { delay: 0.5 })]);
    S.step('Giải hệ này được chuyển vị tại mọi nút. Ở đây tường <b>phình vào hố</b> (vẽ phóng đại).', [S.fadeOut(ts, { dur: 0.3 }), S.set(wL, { v: 0.7 }, { dur: 2 })]);
    S.step('Từ chuyển vị suy ra ứng suất trong đất, mô men trong tường và lực trong thanh chống. Việc của bạn: nhập đúng và <b>biết kiểm tra</b>.', [S.indicate(eq)], { wait: 1 });
  }
});
