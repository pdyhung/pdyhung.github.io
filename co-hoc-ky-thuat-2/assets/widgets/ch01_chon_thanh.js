/* ch01_chon_thanh.js — Trò chơi: bấm chọn các thanh hai lực trong ba hệ; dời tải thì có thanh đổi loại. */
(function () {
  'use strict';
  /* Màn hình hẹp: nới khung theo chiều đứng (chủ yếu phía dưới, chừa chỗ cho dòng gợi ý) để không bị cắt hai bên. */
  function vua(ui, b) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(520, Math.round(w * 0.72))), W = b[2] - b[0], H = b[1] - b[3], k = w < 480 ? 1.13 : 1;
    if (w >= 480) return b;
    H = Math.max(H * k, W * h / w) - H;
    return [b[0], b[1] + H * 0.15, b[2], b[3] - H * 0.85];
  }
  /* Điểm kéo: get() → [x,y]; set([x,y]) nhận vị trí chuột, ghi vào st */
  function keo(board, get, set, color) {
    var p = board.create('point', get(), { name: '', size: 7, color: color, fillOpacity: 0.4, withLabel: false });
    p.on('drag', function () { set([p.X(), p.Y()]); p.setPosition(JXG.COORDS_BY_USER, get()); });
    board.on('update', function () { var g = get(); if (Math.abs(p.X() - g[0]) + Math.abs(p.Y() - g[1]) > 1e-9) { p.coords.setCoordinates(JXG.COORDS_BY_USER, g); p.fullUpdate(); } });
    return p;
  }
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* mỗi hệ: thanh [tên, đường gãy, hàm(x) → true nếu là thanh hai lực, giải thích(x)], tai(x) → điểm đặt tải */
  var HE = {
    gia: { ten: 'Giá đỡ có thanh chống', max: 4, x: 2.5, bbox: [-1.6, 2.2, 5.8, -3.9], goi: [[[0, 0], -90], [[0, -2.5], -90]], khop: [[0, 0], [4, 0], [0, -2.5]], chu: [['A', 0.05, 0.42], ['B', 4.4, 0.25], ['C', 0.05, -3]], tai: function (x) { return [x, 0]; },
      thanh: [['Xà AB', [[0, 0], [4, 0]], function (x) { return x === 0 || x === 4; }, function (x) { return x === 0 || x === 4 ? 'Xà AB: tải nằm đúng tại khớp, thân xà không có lực nào khác, nên là thanh hai lực.' : 'Xà AB chịu lực ở A, B và chỗ đặt tải: ba điểm, là thanh nhiều lực.'; }],
        ['Thanh chống BC', [[0, -2.5], [4, 0]], function () { return true; }, function () { return 'BC chỉ chịu lực ở hai khớp: thanh hai lực.'; }]] },
    chuA: { ten: 'Khung chữ A', max: 1.6, x: 1, bbox: [-3.4, 5.6, 3.4, -0.9], dat: true, khop: [[0, 4], [-1.12, 1.2], [1.12, 1.2]], chu: [['A', -2, 0.1], ['B', 2, 0.1], ['C', 0.4, 4.15], ['D', -1.5, 1.35], ['E', 1.5, 1.35]], tai: function (x) { return [x - 1.6, 2.5 * x]; },
      thanh: [['Chân AC', [[-1.6, 0], [0, 4]], function () { return false; }, function () { return 'Chân AC chịu lực ở A, D, C (và chỗ đặt tải): thanh nhiều lực.'; }],
        ['Chân BC', [[1.6, 0], [0, 4]], function () { return false; }, function () { return 'Chân BC không có tải nhưng vẫn chịu lực ở B, E, C: ba điểm, thanh nhiều lực.'; }],
        ['Giằng DE', [[-1.12, 1.2], [1.12, 1.2]], function () { return true; }, function () { return 'DE chỉ có hai khớp: thanh hai lực.'; }]] },
    khung: { ten: 'Khung ba khớp', max: 6, x: 1.5, bbox: [-1.4, 5.2, 7.4, -1.8], goi: [[[0, 0], 0], [[6, 0], 0]], khop: [[0, 0], [3, 3], [6, 0]], chu: [['A', -0.45, 0.2], ['B', 6.45, 0.2], ['C', 3, 2.55]], tai: function (x) { return [x, 3]; },
      thanh: [['Nửa trái AC', [[0, 0], [0, 3], [3, 3]], function (x) { return x >= 3; }, function (x) { return x >= 3 ? 'Nửa AC không có tải trên thân, chỉ chịu lực ở A và C: thanh hai lực dù gấp khúc!' : 'Nửa AC có tải trên thân: ba điểm chịu lực, thanh nhiều lực.'; }],
        ['Nửa phải BC', [[6, 0], [6, 3], [3, 3]], function (x) { return x <= 3; }, function (x) { return x <= 3 ? 'Nửa BC không có tải trên thân, chỉ chịu lực ở B và C: thanh hai lực dù gấp khúc!' : 'Nửa BC có tải trên thân: ba điểm chịu lực, thanh nhiều lực.'; }]] }
  };
  function cach(p, L) { var m = 1e9, i; for (i = 1; i < L.length; i++) { var d = CO.sub(L[i], L[i - 1]), t = kep(CO.dot(CO.sub(p, L[i - 1]), d) / CO.dot(d, d), 0, 1); m = Math.min(m, CO.len(CO.sub(p, CO.add(L[i - 1], CO.mul(t, d))))); } return m; }
  GeoWidget.register('ch01_chon_thanh', function (ui, el) {
    var st = { he: 'gia', x: 2.5, chon: {}, cham: false }, B, bang, oChon, h = function () { return HE[st.he]; };
    ui.select({ label: 'Hệ kết cấu', value: st.he, options: Object.keys(HE).map(function (k) { return [k, HE[k].ten]; }), onChange: function (v) { st.he = v; st.x = h().x; st.chon = {}; st.cham = false; sl.input.max = h().max; dungLai(); } });
    var sl = ui.slider({ label: 'Tải P cách mép trái', min: 0, max: 6, step: 0.1, value: st.x, decimals: 1, unit: 'm', onInput: function (v) { st.x = Math.min(v, h().max); if (v > h().max) sl.set(st.x); st.cham = false; ve(); } }); sl.input.max = h().max;
    oChon = ui.row('Thanh bạn chọn là thanh hai lực');
    var hang = ui.row(); ui.button(hang, '✔ Chấm điểm', function () { st.cham = true; ve(); }, 'btn'); ui.button(hang, '↺ Chọn lại', function () { st.chon = {}; st.cham = false; dungO(); ve(); }, 'btn secondary');
    var out = ui.readout([['n', 'Đã chọn'], ['d', 'Kết quả']]), o = [];
    B = GeoWidget.board2d(ui, { bbox: vua(ui, h().bbox), aria: 'Bấm vào thanh để chọn', hint: 'Bấm vào thanh để chọn · Kéo chấm xanh để dời tải' }); bang = CO.panel(ui);
    function dungO() { oChon.innerHTML = ''; o = h().thanh.map(function (t, i) { return ui.checkbox(t[0], !!st.chon[i], function (v) { st.chon[i] = v; st.cham = false; ve(); }, oChon); }); }
    var dung = function (i) { return !!st.chon[i] === h().thanh[i][2](st.x); };
    function ve() {
      var T = h().thanh, n = T.filter(function (_, i) { return st.chon[i]; }).length, k = T.filter(function (_, i) { return dung(i); }).length;
      out('n', n + ' thanh'); out('d', st.cham ? k + '/' + T.length + ' thanh đúng' + (k === T.length ? ' 🎉' : '') : 'bấm “Chấm điểm”');
      bang(st.cham ? '<ul style="margin:4px 0;padding-left:20px">' + T.map(function (t, i) { return '<li>' + (dung(i) ? '✔ ' : '✘ ') + t[3](st.x) + '</li>'; }).join('') + '</ul>' : '<p style="margin:4px 0">Đếm số điểm chịu lực trên từng thanh, đừng để hình dạng đánh lừa.</p>');
      o.forEach(function (c, i) { c.checked = !!st.chon[i]; }); B && B.board && B.board.update();
    }
    function dungLai() { sl.set(st.x); dungO(); var r = B.resetView; B.bbox = vua(ui, h().bbox); if (B.board) B.board.setBoundingBox(vua(ui, h().bbox), true); B.build(draw); ve(); }
    function draw(board, C) {
      var H = h();
      (H.goi || []).forEach(function (g) { CO.draw(board, CO.shape.pin(g[0], 0.55, g[1]), { color: C.muted, width: 1.5 }); }); if (H.dat) CO.draw(board, CO.shape.ground(-2.6, 2.6, -0.05, 0.2), { color: C.muted, width: 1.5 });
      H.thanh.forEach(function (t, i) {
        var mau = [[C.muted, function () { return !st.cham && !st.chon[i]; }], [C.yellow, function () { return !st.cham && st.chon[i]; }], [C.green, function () { return st.cham && dung(i); }], [C.red, function () { return st.cham && !dung(i); }]];
        mau.forEach(function (m) { CO.draw(board, function () { return m[1]() ? [t[1]] : []; }, { color: m[0], width: 9 }); });
      });
      H.khop.forEach(function (p) { CO.draw(board, CO.shape.circle(p, 0.13), { color: C.text, fill: C.bg, opacity: 1, layer: 7 }); });
      H.chu.forEach(function (c) { CO.text(board, [c[1], c[2]], c[0], C.text, { fontSize: 16 }); });
      CO.force(board, function () { return CO.add(H.tai(st.x), [0, 0.1]); }, [0, -1.1], C.blue, { into: true, label: 'P', off: 0.25 });
      keo(board, function () { return CO.add(H.tai(st.x), [0, 0.75]); }, function (p) { var v = kep(st.he === 'chuA' ? p[0] + 1.6 : p[0], 0, H.max); if (st.he === 'khung' && Math.abs(v - 3) < 0.15) v = 3; st.x = +v.toFixed(1); st.cham = false; sl.set(st.x); ve(); }, C.blue);
      board.on('down', function (e) {
        var q = board.getUsrCoordsOfMouse(e), k = -1, m = 0.4; if (CO.len(CO.sub(q, CO.add(H.tai(st.x), [0, 0.75]))) < 0.4) return;
        H.thanh.forEach(function (t, i) { var d = cach(q, t[1]); if (d < m) { m = d; k = i; } }); if (k < 0) return; st.chon[k] = !st.chon[k]; st.cham = false; ve();
      });
    }
    dungO(); B.build(draw); ve(); el.__debug = function () { return st; };
  });
})();
