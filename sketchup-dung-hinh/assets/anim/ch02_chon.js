/* ch02_chon.js — Quét khung hai chiều và nhấp 1, 2, 3 lần. */
GeoAnim.register('ch02_chon', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    var X = [-6, -2.5, 1, 4.5], yb = -2, yt = 1.6;
    var faces = [0, 1, 2].map(function (i) { return S.polygon([[X[i], yb], [X[i + 1], yb], [X[i + 1], yt], [X[i], yt]], { color: K.white, fill: K.grey, fillOpacity: 0.15, width: 3 }); });
    function sel(i, o) { return S.polygon([[X[i], yb], [X[i + 1], yb], [X[i + 1], yt], [X[i], yt]], Object.assign({ color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 6 }, o || {})); }
    var s0 = sel(0), s1 = sel(1), s2 = sel(2), m1 = S.polygon([[X[1], yb], [X[2], yb], [X[2], yt], [X[1], yt]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 0 }), e1 = sel(1);
    var bx = S.value(-6.6);
    var win = S.polygon(function () { return [[-6.6, 2.4], [bx.s.v, 2.4], [bx.s.v, -2.7], [-6.6, -2.7]]; }, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.05 });
    var cx = S.value(2);
    var cro = S.polygon(function () { return [[2, 2.4], [cx.s.v, 2.4], [cx.s.v, -2.7], [2, -2.7]]; }, { color: K.green, width: 3, dash: 9, fill: K.green, fillOpacity: 0.05 });
    var t = S.text([-7.4, 4.2], 'Kéo trái → phải', { color: K.yellow, size: 1, anchor: 'left' });
    var t2 = S.text([-7.4, 4.2], 'Kéo phải → trái', { color: K.green, size: 1, anchor: 'left' });
    var t3 = S.text([-7.4, 4.2], 'Nhấp 1 lần: một mặt', { color: K.orange, size: 1, anchor: 'left' });
    var t4 = S.text([-7.4, 4.2], 'Nhấp 2 lần: mặt + cạnh bao', { color: K.orange, size: 1, anchor: 'left' });
    var t5 = S.text([-7.4, 4.2], 'Nhấp 3 lần: tất cả phần dính liền', { color: K.orange, size: 1, anchor: 'left' });
    S.step('Ba ô liền nhau, chung cạnh: đây là hình học tự do, chưa gom thành nhóm.', [S.create(faces)]);
    S.step('Quét <b>trái → phải</b> (khung liền): chỉ lấy thứ nằm trọn trong khung. Ô thứ nhất được chọn.', [S.fadeIn(t), S.fadeIn(win), S.set(bx, { v: -0.5 }, { dur: 1.5 }), S.fadeIn(s0, { delay: 1.5 })]);
    S.step('Quét <b>phải → trái</b> (khung đứt): chạm một phần cũng được chọn.', [S.fadeOut([t, win, s0], { dur: 0.3 }), S.fadeIn(t2, { delay: 0.3 }), S.fadeIn(cro, { delay: 0.3 }), S.set(cx, { v: -3.2 }, { dur: 1.5, delay: 0.5 }), S.fadeIn([s0, s1, s2], { delay: 2 })]);
    S.step('Nhấp <b>1 lần</b> vào mặt giữa: chỉ mặt đó được chọn, cạnh không.', [S.fadeOut([t2, cro, s0, s1, s2], { dur: 0.3 }), S.fadeIn(t3, { delay: 0.3 }), S.fadeIn(m1, { delay: 0.5 })]);
    S.step('Nhấp <b>2 lần</b>: mặt cùng bốn cạnh bao quanh.', [S.fadeOut([t3, m1], { dur: 0.3 }), S.fadeIn(t4, { delay: 0.3 }), S.fadeIn(e1, { delay: 0.5 })]);
    S.step('Nhấp <b>3 lần</b>: mọi mặt và cạnh dính liền nhau, cả khối.', [S.fadeOut([t4], { dur: 0.3 }), S.fadeIn(t5, { delay: 0.3 }), S.fadeIn([s0, s2], { delay: 0.5 })]);
    S.step('Giữ <b>Ctrl</b> để thêm, <b>Ctrl + Shift</b> để bớt. Ví dụ bớt ô phải: còn lại hai ô.', [S.fadeOut(s2), S.indicate(e1, { delay: 0.6 })]);
  }
});
