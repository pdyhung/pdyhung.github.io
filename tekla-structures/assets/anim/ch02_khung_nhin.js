/* Hoạt hình ch02 b3: tạo khung nhìn theo lưới (n = nZ + nX + nY) và độ sâu nhìn */
GeoAnim.register('ch02_khung_nhin', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.00072, ox = -6.9, oy = -4.3, L = 6000;
    function P(x, y, z) { return [ox + (x + y * 0.45) * k, oy + (z + y * 0.3) * k]; }
    var XA = [0, 3000, 6000], YA = [0, 3000, 6000], ZA = [0, 3000, 6000];
    var nX = XA.length, nY = YA.length, nZ = ZA.length, total = nX + nY + nZ;
    var total02 = 4 + 5 + 3;
    var frame = [], i;
    function seg(a, b, o) { frame.push(S.segment(P(a[0], a[1], a[2]), P(b[0], b[1], b[2]), o)); }
    var so = { color: K.muted, width: 2.5 }, thin = { color: K.muted, width: 1.5 }, hid = { color: K.muted, width: 2, dash: 7 };
    seg([0, 0, 0], [L, 0, 0], so); seg([L, 0, 0], [L, L, 0], so);
    seg([0, 0, 0], [0, L, 0], hid); seg([0, L, 0], [L, L, 0], hid);
    [[0, 0], [L, 0], [L, L]].forEach(function (c) { seg([c[0], c[1], 0], [c[0], c[1], L], so); });
    seg([0, L, 0], [0, L, L], hid);
    seg([0, 0, L], [L, 0, L], so); seg([L, 0, L], [L, L, L], so); seg([L, L, L], [0, L, L], so); seg([0, L, L], [0, 0, L], so);
    seg([0, 0, 3000], [L, 0, 3000], thin); seg([L, 0, 3000], [L, L, 3000], thin); seg([L, L, 3000], [0, L, 3000], thin); seg([0, L, 3000], [0, 0, 3000], thin);
    var labs = [], zl = ['\\pm 0.00', '+3.00', '+6.00'], xl = ['A', 'B', 'C'], yl = ['1', '2', '3'];
    for (i = 0; i < 3; i++) {
      var q = P(0, 0, ZA[i]); labs.push(S.tex([q[0] - 0.55, q[1]], zl[i], { color: K.orange, size: 0.85 }));
      q = P(XA[i], 0, 0); labs.push(S.tex([q[0], q[1] - 0.45], xl[i], { color: K.blue, size: 1 }));
      q = P(L, YA[i], 0); labs.push(S.tex([q[0] + 0.45, q[1] - 0.15], yl[i], { color: K.green, size: 1 }));
    }
    var pz = S.value(0), px = S.value(0), py = S.value(0);
    var plZ = S.polygon(function () { return [P(0, 0, pz.s.v), P(L, 0, pz.s.v), P(L, L, pz.s.v), P(0, L, pz.s.v)]; }, { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.28 });
    var plX = S.polygon(function () { return [P(px.s.v, 0, 0), P(px.s.v, L, 0), P(px.s.v, L, L), P(px.s.v, 0, L)]; }, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.28 });
    var plY = S.polygon(function () { return [P(0, py.s.v, 0), P(L, py.s.v, 0), P(L, py.s.v, L), P(0, py.s.v, L)]; }, { color: K.green, width: 3, fill: K.green, fillOpacity: 0.28 });
    var cz = S.value(0), cx = S.value(0), cy = S.value(0);
    var tZ = S.tex([0.9, 3.7], function () { return 'n_Z = ' + Math.round(cz.s.v); }, { color: K.orange, size: 1.15, anchor: 'left' });
    var tX = S.tex([0.9, 2.5], function () { return 'n_X = ' + Math.round(cx.s.v); }, { color: K.blue, size: 1.15, anchor: 'left' });
    var tY = S.tex([0.9, 1.3], function () { return 'n_Y = ' + Math.round(cy.s.v); }, { color: K.green, size: 1.15, anchor: 'left' });
    var tN = S.tex([0.9, -0.2], function () { return 'n = n_Z + n_X + n_Y'; }, { color: K.yellow, size: 1.05, anchor: 'left' });
    var tN1 = S.tex([0.9, -1.25], '\\;= ' + nZ + ' + ' + nX + ' + ' + nY + ' = ' + total, { color: K.yellow, size: 1.05, anchor: 'left' });
    var tN2 = S.tex([0.9, -2.5], '\\text{BT-02: } 4 + 5 + 3 = ' + total02, { color: K.white, size: 0.95, anchor: 'left' });
    var hdr = S.text([0.9, 4.5], 'Khung nhìn theo lưới BT-01', { color: K.muted, size: 0.8, anchor: 'left' });

    /* mặt đứng minh họa độ sâu nhìn */
    function yy(z) { return -3.8 + z * 0.00125; }
    var up = S.value(1000), down = 1000;
    var lvl = [], lvT = [];
    [0, 3000, 6000].forEach(function (z, j) {
      lvl.push(S.segment([-5.4, yy(z)], [2.2, yy(z)], { color: z === 3000 ? K.orange : K.muted, width: z === 3000 ? 4 : 2 }));
      lvT.push(S.tex([-5.7, yy(z)], zl[j], { color: z === 3000 ? K.orange : K.muted, size: 0.85, anchor: 'right' }));
    });
    var band = S.polygon(function () { return [[-5.4, yy(3000 - down)], [2.2, yy(3000 - down)], [2.2, yy(3000 + up.s.v)], [-5.4, yy(3000 + up.s.v)]]; }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.16 });
    var col = S.segment([-3.5, yy(0)], [-3.5, yy(6000)], { color: K.purple, width: 7 });
    var b3 = S.segment([-3.5, yy(3000)], [0.5, yy(3000)], { color: K.green, width: 7 });
    var b6a = S.segment([-3.5, yy(6000)], [0.5, yy(6000)], { color: K.pink, width: 7, dash: 9, visible: function () { return up.s.v < 2999; } });
    var b6b = S.segment([-3.5, yy(6000)], [0.5, yy(6000)], { color: K.pink, width: 7, visible: function () { return up.s.v >= 2999; } });
    var upA = S.arrow([2.8, yy(3000)], function () { return [2.8, yy(3000 + up.s.v)]; }, { color: K.orange, width: 3 });
    var dnA = S.arrow([2.8, yy(3000)], [2.8, yy(3000 - down)], { color: K.teal, width: 3 });
    var upT = S.tex(function () { return [4.4, yy(3000 + up.s.v / 2)]; }, function () { return '\\text{Up} = ' + Math.round(up.s.v); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var dnT = S.tex([4.4, yy(3000 - down / 2)], '\\text{Down}', { color: K.teal, size: 0.9, anchor: 'left' });
    var hid1 = S.text([-1.5, yy(6000) - 0.5], 'dầm +6.00: ngoài độ sâu, không vẽ', { color: K.pink, size: 0.8, anchor: 'left', visible: function () { return up.s.v < 2999; } });
    var hid2 = S.text([-1.5, yy(6000) - 0.5], 'Expand: dầm +6.00 đã hiện', { color: K.green, size: 0.8, anchor: 'left', visible: function () { return up.s.v >= 2999; } });
    var cap = S.text([-5.4, 4.6], 'Mặt bằng +3.00 (nhìn từ cạnh): chỉ vẽ vật trong dải cam', { color: K.muted, size: 0.8, anchor: 'left' });
    var sm1 = S.text([-5.4, -4.7], 'Khung nhìn: n = n_Z + n_X + n_Y; mỗi khung có độ sâu nhìn', { color: K.yellow, size: 0.85, anchor: 'left' });

    var all3d = frame.concat(labs, [plZ, plX, plY, tZ, tX, tY, tN, tN1, tN2, hdr]);
    S.step('Mô hình BT-01: lưới có 3 trục X (A, B, C), 3 trục Y (1, 2, 3) và 3 cao độ Z (±0.00, +3.00, +6.00). Ta sẽ <b>nhìn</b> vào nó bằng nhiều khung nhìn.',
      [S.lag(S.create(frame, { dur: 0.8 }), 0.06), S.lag(S.write(labs), 0.1, 1), S.fadeIn(hdr, { delay: 0.5 })]);
    S.step('Khung nhìn <b>mặt bằng</b>: cắt ngang theo từng cao độ Z, mỗi mức một mặt bằng: ±0.00, +3.00, +6.00.',
      [S.fadeIn(plZ, { dur: 0.5 }), S.set(pz, { v: 3000, dur: 1, delay: 0.8 }), S.set(pz, { v: 6000, dur: 1, delay: 2.1 }), S.write(tZ, { delay: 0.5 }), S.set(cz, { v: nZ, dur: 2.4, delay: 0.8, ease: 'linear' })]);
    S.step('Khung nhìn <b>mặt đứng dọc trục X</b>: một mặt đứng cho mỗi trục A, B, C.',
      [S.fadeOut(plZ, { dur: 0.4 }), S.fadeIn(plX, { delay: 0.3, dur: 0.5 }), S.set(px, { v: 3000, dur: 1, delay: 1.1 }), S.set(px, { v: 6000, dur: 1, delay: 2.4 }), S.write(tX, { delay: 0.6 }), S.set(cx, { v: nX, dur: 2.4, delay: 1.1, ease: 'linear' })]);
    S.step('Cùng cách đó với trục Y: một mặt đứng cho mỗi trục 1, 2, 3.',
      [S.fadeOut(plX, { dur: 0.4 }), S.fadeIn(plY, { delay: 0.3, dur: 0.5 }), S.set(py, { v: 3000, dur: 1, delay: 1.1 }), S.set(py, { v: 6000, dur: 1, delay: 2.4 }), S.write(tY, { delay: 0.6 }), S.set(cy, { v: nY, dur: 2.4, delay: 1.1, ease: 'linear' })]);
    S.step('Lệnh <b>Create view ▸ Along grid</b> tạo tất cả cùng lúc: $n = n_Z + n_X + n_Y = ' + total + '$. Lưới BT-02 (4 cao độ, 5 trục X, 3 trục Y) cho $' + total02 + '$ khung nhìn.',
      [S.fadeOut(plY, { dur: 0.4 }), S.write([tN, tN1], { delay: 0.5 }), S.write(tN2, { delay: 1.5 }), S.indicate([tN, tN1], { delay: 2.2 })]);
    S.step('Mỗi khung nhìn chỉ vẽ các cấu kiện nằm trong <b>độ sâu nhìn</b>. Mặt bằng +3.00 với Up = 1000: cột và dầm +3.00 hiện, dầm +6.00 nằm ngoài nên biến mất.',
      [S.fadeOut(all3d, { dur: 0.6 }), S.fadeIn([cap].concat(lvl, lvT, [band, col, b3, b6a, upA, dnA, upT, dnT, hid1]), { delay: 0.7 })]);
    S.step('Không phải mất thật: chọn <b>Expand</b> để mở rộng độ sâu (Up tăng tới 3000) là dầm +6.00 hiện lại.',
      [S.set(up, { v: 3000, dur: 2 }), S.indicate(b6b, { delay: 2 })]);
    S.step('Nhớ: tạo theo lưới được $n_Z + n_X + n_Y$ khung nhìn; cấu kiện "biến mất" thường chỉ nằm ngoài độ sâu nhìn.',
      [S.fadeIn(sm1, { delay: 0.3 }), S.indicate(sm1, { delay: 1 })], { wait: 1.5 });
  }
});
