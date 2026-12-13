/* Hoạt hình ch08 bài 6: Central <-> Local, mượn phần tử, Synchronize / Reload Latest */
GeoAnim.register('ch08_worksets_central_local', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function T(p, s, o) { return S.tex(p, '\\text{' + s + '}', o); }
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    var rev = S.value(1);
    var C = [0, 3.2], xs = [-5.2, 0, 5.2], ly = -1.4;
    var names = ['An', 'Bình', 'Chi'], cols = [K.blue, K.green, K.purple];
    // Central
    var cen = S.polygon(rect(C[0], C[1], 6.4, 2.9), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var cenT = T([-1.5, 4.2], 'Central (máy chủ)', { color: K.white, size: 0.8 });
    var revT = S.tex([1.7, 4.2], function () { return '\\text{Revision } ' + Math.round(rev.s.v); }, { color: K.yellow, size: 0.8 });
    var wsn = ['Móng', 'Cột', 'Dầm', 'Sàn'], wcol = [K.orange, K.red, K.teal, K.pink];
    var wsq = [], wst = [], i;
    for (i = 0; i < 4; i++) {
      wsq.push(S.polygon(rect(-2.3 + i * 1.55, 2.9, 1.3, 1.0), { color: wcol[i], fill: wcol[i], fillOpacity: 0.3, width: 2 }));
      wst.push(T([-2.3 + i * 1.55, 2.9], wsn[i], { color: wcol[i], size: 0.55 }));
    }
    var wsT = T([0, 2.0], 'workset', { color: K.grey, size: 0.55 });
    // Local
    var loc = [], locT = [], elem = [], elemT = [];
    for (i = 0; i < 3; i++) {
      loc.push(S.polygon(rect(xs[i], ly, 3.6, 2.4), { color: cols[i], fill: cols[i], fillOpacity: 0.1, width: 2.5 }));
      locT.push(T([xs[i], ly - 1.5], 'Local của ' + names[i], { color: cols[i], size: 0.7 }));
      elem.push(S.polygon(rect(xs[i], ly + 0.1, 1.5, 1.2), { color: K.red, fill: K.red, fillOpacity: 0.3, width: 2.5 }));
      elemT.push(T([xs[i], ly + 0.1], 'Cột C1', { color: K.red, size: 0.65 }));
    }
    var down = [], up = [];
    for (i = 0; i < 3; i++) {
      down.push(S.arrow([xs[i] * 0.55, 1.8], [xs[i], ly + 1.3], { color: cols[i], width: 3 }));
      up.push(S.arrow([xs[i] * 0.45 + 0.4, ly + 1.3], [xs[i] * 0.2 + 0.4, 1.8], { color: cols[i], width: 3 }));
    }
    var dnT = T([-3.8, 1.5], 'Create New Local', { color: K.grey, size: 0.6 });
    // mượn
    var lock = S.polygon(rect(C[0] - 0.75, 2.9, 1.3, 1.0), { color: K.yellow, width: 4 });
    var lockT = T([-0.75 + 0.0, 3.85 - 0.0], '', {});
    var lockTxt = T([1.4, 1.3], 'C1 do An mượn', { color: K.yellow, size: 0.65 });
    var hl = S.polygon(rect(xs[0], ly + 0.1, 1.7, 1.4), { color: K.yellow, width: 4 });
    var edA = T([xs[0], ly - 0.85], 'đang sửa', { color: K.yellow, size: 0.6 });
    var blk = S.tex([xs[1], ly + 0.1], '\\times', { color: K.red, size: 2.2 });
    var blkT = T([xs[1], ly - 0.85], 'bị chặn: Editing Request', { color: K.red, size: 0.6 });
    var okT = T([xs[1], ly - 0.85], 'đã sửa được', { color: K.green, size: 0.6 });
    var syncT = T([-3.0, 0.2], 'Synchronize with Central', { color: K.blue, size: 0.62 });
    var reT = T([3.0, 0.2], 'Reload Latest', { color: K.green, size: 0.62 });
    var stale = T([xs[1], ly - 1.9], 'bản cũ: chưa thấy thay đổi', { color: K.grey, size: 0.55 });
    // tính toán
    var sync = 8 * 60 / 30, disk = 450 + 5 * 450;
    var c1 = S.tex([-4.6, -4.2], '\\dfrac{8\\cdot 60}{30}=' + sync + '\\ \\text{lần/ngày}', { color: K.yellow, size: 0.8 });
    var c2 = S.tex([3.0, -4.2], '450+5\\cdot 450=' + disk + '\\ \\text{MB}', { color: K.yellow, size: 0.8 });
    var sm1 = S.tex([0, -4.2], '\\text{Save (local)} \\neq \\text{Synchronize}', { color: K.yellow, size: 0.85 });

    S.step('Nhiều người cùng sửa một tệp thì người lưu sau ghi đè người trước. Giải pháp: một tệp gốc <b>Central</b> trên máy chủ, chia thành các <b>workset</b>.',
      [S.create([cen, cenT], { dur: 1 }), S.write(revT, { delay: 0.6 }), S.lag(S.create(wsq), 0.2, 0.8), S.lag(S.write(wst), 0.2, 1), S.write(wsT, { delay: 1.8 })]);
    S.step('Mỗi người mở Central với <b>Create New Local</b> để có bản sao riêng trên máy, và chỉ làm việc trên bản sao đó.',
      [S.lag(S.create(down), 0.3), S.write(dnT, { delay: 0.5 }), S.lag(S.create(loc), 0.3, 0.8), S.lag(S.write(locT), 0.3, 1), S.lag(S.create(elem), 0.3, 1.4), S.lag(S.write(elemT), 0.3, 1.5)]);
    S.step('An sửa cột C1: phần tử được <b>mượn</b> về An, ở Central nó bị khóa cho người khác.',
      [S.fadeOut(dnT, { dur: 0.3 }), S.create(hl), S.write(edA, { delay: 0.4 }), S.create(lock, { delay: 0.6 }), S.write(lockTxt, { delay: 0.9 })]);
    S.step('Bình cũng muốn sửa C1 nhưng bị <b>chặn</b>; Bình có thể gửi <b>Editing Request</b> hoặc làm phần khác.',
      [S.fadeIn(blk), S.write(blkT, { delay: 0.5 }), S.indicate(elem[1], { color: K.red, delay: 0.3 })]);
    S.step('An chạy <b>Synchronize with Central</b>: đẩy thay đổi lên, trả lại C1 và Central tăng thêm một revision.',
      [S.fadeOut([blk, blkT, edA, hl, lockTxt, lock], { dur: 0.4 }), S.create(up[0]), S.write(syncT, { delay: 0.3 }), S.set(rev, { v: 2 }, { delay: 1.2, dur: 0.6 }), S.indicate(revT, { delay: 1.2 })]);
    S.step('Local của Bình vẫn là bản cũ. Bình dùng <b>Reload Latest</b> chỉ để nhận thay đổi về, rồi mới sửa được C1.',
      [S.write(stale), S.create(down[1], { delay: 0.8 }), S.write(reT, { delay: 1 }), S.fadeOut(stale, { delay: 1.8, dur: 0.3 }), S.write(okT, { delay: 2.1 }), S.set(elem[1], { color: K.green, fill: K.green }, { delay: 2.1 })]);
    S.step('Nhịp làm việc: 8 giờ, đồng bộ mỗi 30 phút thì mỗi người đồng bộ ' + sync + ' lần. Mỗi người một Local cỡ 450 MB: Central và 5 Local chiếm ' + disk + ' MB.',
      [S.fadeOut([syncT, reT, okT], { dur: 0.3 }), S.write(c1, { delay: 0.5 }), S.write(c2, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> Save chỉ lưu trên máy; Synchronize đẩy lên và nhận về; Reload Latest chỉ nhận về; trước khi đóng nhớ <b>Relinquish All Mine</b>.',
      [S.fadeOut([c1, c2], { dur: 0.4 }), S.write(sm1, { delay: 0.5 }), S.indicate(cen, { delay: 0.8 })], { wait: 1.5 });
  }
});
