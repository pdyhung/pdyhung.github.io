/* Không hội tụ: đọc danh sách giai đoạn và Log info, phân biệt phá hoại thật với lỗi khai báo (đồ án 1 khi quên khai báo hết thanh chống: giai đoạn 8 dừng ở ΣMstage = 0,711) */
GeoAnim.register('ch10_doc_log_info', {
  bbox: [-8.4, 5.4, 8.4, -5.4],
  build: function (S, K) {
    var rows = [['1. Tường, tải', 'ok'], ['2. Đào −1,5 m', 'ok'], ['3. Lắp chống 1', 'ok'], ['4. Đào −5 m', 'ok'], ['5. Lắp chống 2', 'ok'], ['6. Đào −8 m', 'ok'], ['7. Lắp chống 3', 'ok'], ['8. Đào −11 m', 'bad']], R = [], T = [];
    rows.forEach(function (r, i) {
      var y = 4.4 - i * 0.62, c = r[1] === 'ok' ? K.green : K.red;
      R.push(S.segment([-7.9, y - 0.2], [-7.9 + (r[1] === 'ok' ? 4.2 : 0.711 * 4.2), y - 0.2], { color: c, width: 6 }));
      T.push(S.text([-7.9, y + 0.1], r[0], { color: K.white, size: 0.8, anchor: 'left' }));
    });
    var mk = rows.map(function (r, i) { return S.text([-3.2, 4.4 - i * 0.62 + 0.1], r[1] === 'ok' ? '✓' : '✗ ΣM = 0,711', { color: r[1] === 'ok' ? K.green : K.red, size: 0.85, anchor: 'left' }); });
    var log = S.text([0.6, 4.1], 'Log info', { color: K.yellow, size: 0.95, anchor: 'left' }), l1 = S.text([0.6, 3.2], '"Soil body seems to collapse"', { color: K.red, size: 0.85, anchor: 'left' }), l2 = S.text([0.6, 2.4], 'hoặc "Prescribed ultimate state not reached"', { color: K.red, size: 0.75, anchor: 'left' });
    var q = S.text([-7.9, -1.1], 'Do đất thật sự sắp phá hoại, hay do khai báo sai?', { color: K.yellow, size: 0.95, anchor: 'left' });
    var a = S.text([-7.9, -2.0], 'A. Thật: thiếu chống, thông số đất quá thấp, đào quá sâu một lần', { color: K.orange, size: 0.8, anchor: 'left' });
    var b = S.text([-7.9, -2.8], 'B. Lỗi: sai đơn vị, quên bật chống, lưới xấu, bước quá thưa', { color: K.teal, size: 0.8, anchor: 'left' });
    var t1 = S.text([-7.9, -3.8], 'Phép thử: chạy Phi-c reduction từ giai đoạn 7 (ngay trước giai đoạn lỗi)', { color: K.white, size: 0.85, anchor: 'left' });
    var t2 = S.text([-7.9, -4.6], 'F gần 1 → phá hoại thật.   F lớn → xem lại khai báo.', { color: K.green, size: 0.85, anchor: 'left' });
    var fix = S.text([0.6, 1.4], 'Cách xử lý thường dùng:', { color: K.yellow, size: 0.85, anchor: 'left' });
    var f1 = S.text([0.6, 0.6], '• đào chia nhỏ hơn, lắp chống sớm', { color: K.white, size: 0.8, anchor: 'left' }), f2 = S.text([0.6, -0.1], '• kiểm tra c′, φ′, ψ, mô đun', { color: K.white, size: 0.8, anchor: 'left' });
    S.step('Sau khi bấm Calculate, cột trạng thái cho biết từng giai đoạn: ✓ tính xong, ✗ không đạt. Bảy giai đoạn đầu đạt $\\Sigma M_{stage} = 1$.', [S.fadeIn(T.slice(0, 7)), S.create(R.slice(0, 7)), S.fadeIn(mk.slice(0, 7), { delay: 0.8 })]);
    S.step('Giai đoạn 8, đào tới −11 m, dừng ở $\\Sigma M_{stage} = 0{,}711$: mới đào được 71 % bước này thì phần mềm không giải được nữa.', [S.fadeIn(T[7]), S.create(R[7]), S.fadeIn(mk[7], { delay: 0.6 }), S.indicate(R[7], { delay: 1 })]);
    S.step('Hãy mở Log info: thông báo cho biết lý do phần mềm dừng. Không đọc nó thì mọi cách sửa chỉ là đoán mò.', [S.fadeIn([log, l1, l2])]);
    S.step('Đây là câu hỏi cần trả lời trước khi sửa bất cứ thứ gì: đất sắp phá hoại thật, hay mô hình có lỗi?', [S.fadeIn([q, a, b])]);
    S.step('Phép thử gọn: tính hệ số an toàn bằng giảm c–φ từ giai đoạn đã đạt ngay trước đó. F xấp xỉ 1 thì đất đã gần phá hoại thật.', [S.fadeIn([t1, t2])]);
    S.step('Với bài này, nguyên nhân là chưa bật các tầng chống ở giai đoạn lắp chống. Thêm chống và chia nhỏ giai đoạn đào là cách xử lý đúng.', [S.fadeIn([fix, f1, f2])]);
    S.step('Tăng số bước tính tối đa chỉ giúp khi lỗi do bước quá thưa. Với phá hoại thật, phải đổi thiết kế, không đổi con số điều khiển.', [S.indicate([fix, f1, f2])], { wait: 1.2 });
  }
});
