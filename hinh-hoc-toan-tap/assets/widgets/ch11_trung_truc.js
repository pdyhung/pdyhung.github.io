/* ch11_trung_truc.js — Bài 4: đường trung trực; điểm cách đều hai đầu đoạn thẳng. */
(function () {
  'use strict';
  GeoWidget.register('ch11_trung_truc', function (ui, el) {
    var H = CH11, f = H.f;
    var INIT = { A: [-4, -1], B: [2, -1], M: [-1, 3] };
    var st = { A: INIT.A.slice(), B: INIT.B.slice(), M: INIT.M.slice() };
    var KS = ['A', 'B', 'M'];
    function mid() { return H.mid(st.A, st.B); }
    function snapM() {   // chiếu M lên trung trực của AB
      var I = mid(), d = H.sub(st.B, st.A), L = Math.hypot(d[0], d[1]) || 1, n = [-d[1] / L, d[0] / L];
      var t = (st.M[0] - I[0]) * n[0] + (st.M[1] - I[1]) * n[1];
      st.M = H.add(I, H.mul(n, t));
    }
    var g = ui.group('Tọa độ các điểm (nhập số)');
    var ins = {};
    KS.forEach(function (k) {
      [0, 1].forEach(function (j) {
        ins[k + j] = ui.number({ label: k + ': ' + (j ? 'tung độ' : 'hoành độ'), value: st[k][j], min: -20, max: 20, onChange: function (v) { st[k][j] = v; sync(); } }, g);
      });
    });
    var row = ui.row();
    ui.button(row, 'Đặt M lên trung trực', function () { snapM(); sync(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { KS.forEach(function (k) { st[k] = INIT[k].slice(); }); sync(); }, 'btn secondary');
    var out = ui.readout([['ab', 'AB; trung điểm I'], ['ma', 'MA; MB'], ['diff', 'MA − MB'], ['rel', 'M và trung trực của AB']]);
    var BD = GeoWidget.board2d(ui, { bbox: [-8, 7, 8, -5], grid: true, aria: 'Đoạn thẳng AB, đường trung trực và điểm M',
      hint: 'Kéo A, B, M · Cuộn để phóng to' });
    var P = {};
    function sync() { KS.forEach(function (k) { H.put(ins[k + 0], st[k][0]); H.put(ins[k + 1], st[k][1]); if (P[k]) P[k].moveTo(st[k]); }); refresh(); if (BD && BD.board) BD.board.update(); }
    function refresh() {
      var ma = H.dist(st.M, st.A), mb = H.dist(st.M, st.B), I = mid();
      out('ab', f(H.dist(st.A, st.B)) + '; ' + H.pt(I));
      out('ma', f(ma) + '; ' + f(mb));
      out('diff', f(ma - mb));
      out('rel', Math.abs(ma - mb) < 5e-3 ? 'M thuộc trung trực (MA = MB) ✓' : (ma < mb ? 'M lệch về phía A (MA < MB)' : 'M lệch về phía B (MA > MB)'));
    }
    function draw(board, C) {
      KS.forEach(function (k) {
        P[k] = board.create('point', st[k], { name: k, size: 4, color: k === 'M' ? C.orange : C.blue, label: { offset: [8, 10] } });
        P[k].on('drag', function () { st[k] = H.xy(P[k]); KS.forEach(function (q) { H.put(ins[q + 0], st[q][0]); H.put(ins[q + 1], st[q][1]); }); refresh(); });
      });
      board.create('segment', [P.A, P.B], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      H.path(board, function () { var I = mid(), d = H.sub(st.B, st.A), L = Math.hypot(d[0], d[1]) || 1, n = [-d[1] / L, d[0] / L]; return [H.add(I, H.mul(n, -30)), H.add(I, H.mul(n, 30))]; }, { strokeColor: C.purple, strokeWidth: 2, dash: 2 });
      H.dep(board, mid, { name: 'I', color: C.purple, size: 3, label: { offset: [8, -12] } });
      board.create('segment', [P.M, P.A], { strokeColor: C.green, strokeWidth: 2, highlight: false, fixed: true });
      board.create('segment', [P.M, P.B], { strokeColor: C.red, strokeWidth: 2, highlight: false, fixed: true });
      H.label(board, function () { return H.add(H.mid(st.M, st.A), [-0.4, 0.3]); }, function () { return f(H.dist(st.M, st.A)); }, { strokeColor: C.green, fontSize: 14 });
      H.label(board, function () { return H.add(H.mid(st.M, st.B), [0.4, 0.3]); }, function () { return f(H.dist(st.M, st.B)); }, { strokeColor: C.red, fontSize: 14 });
      refresh();
    }
    if (BD) BD.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
