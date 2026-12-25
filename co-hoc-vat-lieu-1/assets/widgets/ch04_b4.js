/* ch04_b4.js — Trò chơi: hai mặt chính A, B; mặt nào chịu σ1? */
(function () {
  'use strict';
  var D = Math.PI / 180;
  var DE = [[90, 30, 40], [10, 70, 40], [-80, 20, -30], [70, 10, -30], [20, -60, 30], [-10, 30, -20], [50, 50, 35], [-90, -30, 40]];
  GeoWidget.register('ch04_b4', function (ui, el) {
    var st = { x: 90, y: 30, xy: 40, i: 0, chon: null, dung: 0, lam: 0, dao: true }, B;
    function moi() { st.chon = null; }
    var dong = CH04.truotUS(ui, st, function () { moi(); ve(); });
    var row = ui.row('Mặt nào chịu σ1?');
    ui.button(row, 'Mặt A', function () { chon('A'); }, 'btn');
    ui.button(row, 'Mặt B', function () { chon('B'); }, 'btn');
    var row2 = ui.row();
    ui.button(row2, 'Đề khác', function () {
      st.i = (st.i + 1) % DE.length; st.x = DE[st.i][0]; st.y = DE[st.i][1]; st.xy = DE[st.i][2]; st.dao = [1, 1, 0, 1, 0, 0, 1, 0][st.i] === 1; moi(); dong(); ve();
    }, 'btn secondary');
    ui.button(row2, '↺ Đặt lại', function () { st.i = 0; st.x = 90; st.y = 30; st.xy = 40; st.dung = 0; st.lam = 0; st.dao = true; moi(); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['kq', 'Kết quả'], ['diem', 'Điểm'], ['A', 'Góc mặt A'], ['B', 'Góc mặt B'], ['s', 'σ trên A ; trên B'], ['gt', 'Vì sao']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.6, 5.3, 5.6, -6.6], 1), ratio: 1, aria: 'Phân tố gốc và hai mặt chính A, B', hint: 'Bấm "Mặt A" hoặc "Mặt B"' });
    var goc = function () { var p = VL.chinh(st); return st.dao ? [p.t2, p.t1] : [p.t1, p.t2]; };
    function chon(k) {
      var p = VL.chinh(st); if (p.R < 0.05) { st.chon = k; ve(); return; }
      if (!st.chon) { st.lam++; if ((k === 'A') === !st.dao) st.dung++; }
      st.chon = k; ve();
    }
    function ve() {
      var p = VL.chinh(st), g = goc(), h = !!st.chon;
      var dung = st.dao ? 'B' : 'A';
      out('kq', p.R < 0.05 ? 'R = 0: mọi mặt như nhau' : !h ? 'Hãy chọn' : st.chon === dung ? '✔ Đúng' : '✘ Chưa đúng, là mặt ' + dung);
      out('diem', st.dung + ' / ' + st.lam);
      out('A', CH04.s(g[0]) + '°'); out('B', CH04.s(g[1]) + '°');
      out('s', h ? CH04.s(VL.rot(st, g[0]).x) + ' ; ' + CH04.s(VL.rot(st, g[1]).x) + ' MPa' : '?');
      out('gt', !h || p.R < 0.05 ? '—' : (st.x > st.y ? 'σx > σy: |θp1| < 45°' : st.x < st.y ? 'σx < σy: |θp1| > 45°' : 'σx = σy: |θp1| = 45°') + (st.xy > 0 ? '; τ > 0: θp1 > 0' : st.xy < 0 ? '; τ < 0: θp1 < 0' : ''));
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      CH04.phanTo(board, C, [0, 2.3], 1, function () { return 0; }, function () { return st; });
      var c = [0, -3], a = 1.2;
      CO.draw(board, function () { var t = goc()[0] * D, co = Math.cos(t), si = Math.sin(t); return [[[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]].map(function (q) { return [c[0] + a * (q[0] * co - q[1] * si), c[1] + a * (q[0] * si + q[1] * co)]; })]; }, { color: C.text, fill: C.muted, opacity: 0.12 });
      CO.draw(board, [[c, [c[0] + 3, c[1]]]], { color: C.muted, width: 1.2, dash: 2 });
      ['A', 'B'].forEach(function (k, i) {
        var mau = i ? C.purple : C.green;
        var P = function (r) { var t = goc()[i] * D; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; };
        CO.draw(board, function () { var t = goc()[i] * D, n = [Math.cos(t), Math.sin(t)], u = [-n[1], n[0]], m = P(a); return [[[m[0] - a * u[0], m[1] - a * u[1]], [m[0] + a * u[0], m[1] + a * u[1]]]]; }, { color: mau, width: 5 });
        CO.text(board, function () { return P(a + 0.42); }, k, mau, { fontSize: 18 });
        var s1 = function () { return VL.rot(st, goc()[i]).x; };
        CO.draw(board, function () {
          if (!st.chon || Math.abs(s1()) < 0.05) return [];
          var v = s1(), t = goc()[i] * D, L = [];
          [1, -1].forEach(function (d) { var n = [d * Math.cos(t), d * Math.sin(t)], p = [c[0] + (a + 0.75) * n[0], c[1] + (a + 0.75) * n[1]], q = [c[0] + (a + 1.6) * n[0], c[1] + (a + 1.6) * n[1]]; var x = v > 0 ? p : q, y = v > 0 ? q : p; L = L.concat([[x, y]], CO.shape.head(y, CO.sub(y, x), 0.28)); });
          return L;
        }, { color: C.blue, width: 3 });
        CO.text(board, function () { var t = goc()[i] * D, r = a + 2.05; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; }, function () { return st.chon && Math.abs(s1()) >= 0.05 ? CH04.s(Math.abs(s1())) : ''; }, C.blue, { fontSize: 14 });
      });
      CO.text(board, [-3.9, 4], 'đề bài (MPa)', C.muted, { fontSize: 13 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
