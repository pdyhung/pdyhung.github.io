/* ch01_dam_ghep.js — Dầm ghép A(0) – B(4) – C(5, khớp) – D(8). Tải P tại x, tải đều q trên CD. Chọn vật để xét và điểm O lấy mômen. kN, m. */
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
  var XB = 4, XC = 5, XD = 8;
  GeoWidget.register('ch01_dam_ghep', function (ui, el) {
    var dau = { P: 12, x: 2, q: 6, o: 0, vat: 'ca' }, st = Object.assign({}, dau), sl = {}, B, bang;
    var chon = ui.select({ label: 'Vật được xét', value: st.vat, options: [['ca', 'Cả hệ AD'], ['AC', 'Đoạn AC'], ['CD', 'Đoạn CD']], onChange: function (v) { st.vat = v; ve(); } });
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('o', 'Điểm O cách A', 0, 8, 0.1, 'm'); truot('P', 'Tải tập trung P', 0, 20, 0.5, 'kN'); truot('x', 'Vị trí của P', 0, 8, 0.1, 'm'); truot('q', 'Tải đều q trên CD', 0, 10, 0.5, 'kN/m');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); chon.value = st.vat; Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['Ay', 'Phản lực A_y'], ['By', 'Phản lực B_y'], ['Dy', 'Phản lực D_y'], ['Cy', 'Lực khớp C_y'], ['an', 'Số ẩn trong ΣM_O']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-1.3, 3.6, 9.3, -3.8]), aria: 'Dầm ghép có khớp trong, kéo được tải và điểm lấy mômen' }); bang = CO.panel(ui);
    function R() {
      var pr = st.x > XC + 1e-9 ? st.P : 0, pl = st.P - pr, Q = 3 * st.q, r = {};
      r.Dy = (pr * (st.x - XC) + Q * 1.5) / 3; r.Cy = pr + Q - r.Dy; r.By = (pl * st.x + r.Cy * XC) / XB; r.Ay = pl + r.Cy - r.By; return r;
    }
    var coL = function () { return st.vat !== 'CD'; }, coR = function () { return st.vat !== 'AC'; }, coP = function () { return st.x > XC + 1e-9 ? coR() : coL(); };
    /* Ẩn có mặt trên vật đang xét: [kí hiệu, vị trí, dấu, giá trị] */
    function an() {
      var r = R(), L = [];
      if (coL()) L.push(['A_y', 0, 1, r.Ay], ['B_y', XB, 1, r.By]);
      if (st.vat === 'AC') L.push(['C_y', XC, -1, r.Cy]); if (st.vat === 'CD') L.push(['C_y', XC, 1, r.Cy]);
      if (coR()) L.push(['D_y', XD, 1, r.Dy]); return L;
    }
    function ve() {
      var r = R(), L = an(), s = '', con = 0, tong = 0, het = [];
      L.forEach(function (a) { var c = a[2] * (a[1] - st.o); if (Math.abs(c) < 1e-9) { het.push(a[0]); return; } con++; tong += c * a[3]; s += (c < 0 ? ' - ' : s ? ' + ' : '') + (Math.abs(Math.abs(c) - 1) < 1e-9 ? '' : CO.n(Math.abs(c), 1) + '\\,') + a[0]; });
      var m = 0; if (coP()) m -= st.P * (st.x - st.o); if (coR()) m -= 3 * st.q * (6.5 - st.o); tong += m;
      ['Ay', 'By', 'Dy', 'Cy'].forEach(function (k) { out(k, CO.s(r[k], 2) + ' kN' + (k !== 'Cy' && r[k] < -1e-9 ? ' (giữ xuống)' : '')); });
      out('an', con + (con === 1 ? ' → giải được ngay' : ''));
      bang('$$\\sum M_O = 0:\\quad ' + s + (m < 0 ? ' - ' : ' + ') + CO.n(Math.abs(m), 2) + ' = 0$$<p style="text-align:center;margin:4px 0">' + (het.length ? 'Ẩn đi qua $O$ nên biến mất: $' + het.join(',\\ ') + '$. ' : 'Không ẩn nào đi qua $O$. ') + 'Thay số vào vế trái: $' + CO.n(tong, 2) + '$.</p>');
      B && B.board.update();
    }
    function draw(board, C) {
      var mo = function (co) { return function () { return co() ? CO.shape : null; }; }, nt = 0.1;
      [[0, XC, coL], [XC, XD, coR]].forEach(function (d) {
        CO.draw(board, function () { return d[2]() ? CO.shape.bar([d[0], 0], [d[1], 0], 0.2) : []; }, { color: C.text, fill: C.muted, opacity: 0.35 });
        CO.draw(board, function () { return d[2]() ? [] : CO.shape.bar([d[0], 0], [d[1], 0], 0.2); }, { color: C.border, width: 1.5, dash: 2 });
      });
      CO.draw(board, function () { return CO.shape.pin([0, -nt], 0.5); }, { color: C.muted, width: 1.3 }); CO.draw(board, CO.shape.roller([XB, -nt], 0.5), { color: C.muted, width: 1.3 }); CO.draw(board, CO.shape.roller([XD, -nt], 0.5), { color: C.muted, width: 1.3 });
      CO.draw(board, function () { return coR() && st.q > 0 ? CO.shape.dist(XC, XD, 0.12, [st.q, st.q], 0.1, 8) : []; }, { color: C.blue, width: 1.5 });
      CO.text(board, function () { return [7.2, 0.12 + 0.1 * st.q + 0.3]; }, function () { return coR() && st.q > 0 ? 'q = ' + CO.s(st.q, 1) + ' kN/m' : ''; }, C.blue);
      CO.force(board, function () { return [st.x, 0.12 + (st.x > XC ? 0.1 * st.q : 0)]; }, function () { return coP() && st.P ? [0, -(0.6 + st.P * 0.06)] : [0, 0]; }, C.blue, { into: true, label: function () { return CO.s(st.P, 1) + ' kN'; }, off: 0.3 });
      ['A_y', 'B_y', 'C_y', 'D_y'].forEach(function (k) {
        var g = function () { return an().filter(function (a) { return a[0] === k; })[0]; }, v = function () { var a = g(); if (!a || Math.abs(a[3]) < 1e-9) return 0; var F = a[2] * a[3]; return (F < 0 ? -1 : 1) * (0.5 + Math.min(1.5, Math.abs(F) * 0.05)); };
        var y0 = k === 'C_y' ? 0.12 : 0.68, x = { A_y: 0, B_y: XB, C_y: XC, D_y: XD }[k], nh = function () { var a = g(); return k + ' = ' + CO.s(Math.abs(a ? a[3] : 0), 2); };
        CO.force(board, [x, -y0], function () { return [0, Math.max(0, v())]; }, C.orange, { into: true, label: nh, off: 0.3 });
        CO.force(board, [x, k === 'C_y' ? 0.12 : -y0], function () { return [0, Math.min(0, v())]; }, C.orange, { into: k === 'C_y', label: nh, off: 0.3 });
      });
      CO.draw(board, CO.shape.circle([XC, 0], 0.12), { color: C.text, fill: C.bg, opacity: 1, layer: 7 });
      CO.text(board, [-0.3, 0.32], 'A', C.text); CO.text(board, [XB - 0.3, 0.32], 'B', C.text); CO.text(board, function () { return st.vat === 'AC' ? [XC, -0.42] : [XC - 0.27, 0.38]; }, function () { return st.vat === 'CD' || st.q === 0 || st.vat === 'AC' ? 'C' : ''; }, C.text); CO.text(board, [XD + 0.35, 0.32], 'D', C.text);
      board.create('segment', [[function () { return st.o; }, 3.1], [function () { return st.o; }, 0.1]], { strokeColor: C.purple, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      CO.text(board, function () { return [st.o + 0.3, 3.2]; }, 'O', C.purple, { fontSize: 17 });
      keo(board, function () { return [st.x, 0]; }, function (p) { st.x = +kep(p[0], 0, 8).toFixed(1); sl.x.set(st.x); ve(); }, C.blue);
      keo(board, function () { return [st.o, 2.8]; }, function (p) { var v = kep(p[0], 0, 8); [0, XB, XC, XD].forEach(function (a) { if (Math.abs(v - a) < 0.12) v = a; }); st.o = +v.toFixed(1); sl.o.set(st.o); ve(); }, C.purple);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign(R(), st); };
  });
})();
