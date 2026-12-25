/* ch02_khong_luc.js — Trò chơi tìm thanh không lực trên vì kèo. kN, m. */
(function () {
  'use strict';
  var XY = { A: [0, 0], C: [2, 0], E: [4, 0], G: [6, 0], B: [8, 0], D: [2, 1.5], F: [4, 3], H: [6, 1.5] };
  var MEM = ['AC', 'CE', 'EG', 'GB', 'AD', 'DF', 'FH', 'HB', 'CD', 'DE', 'EF', 'EH', 'GH'];
  GeoWidget.register('ch02_khong_luc', function (ui, el) {
    var st = { nut: 'F', P: 12, chon: [], xem: false }, B, P, chip = {};
    function T() { var L = {}; L[st.nut] = [0, -st.P]; return { nodes: XY, members: MEM, supports: { A: ['x', 'y'], B: ['y'] }, loads: L }; }
    var kq = function () { return KC.truss(T()); };
    var dung = function () { var r = kq(); return MEM.filter(function (m) { return Math.abs(r.N[m]) < 1e-6; }); };
    ui.select({ label: 'Đặt tải tại nút', value: st.nut, options: ['D', 'F', 'H', 'C', 'E', 'G'].map(function (k) { return [k, 'Nút ' + k]; }), onChange: function (v) { st.nut = v; st.chon = []; st.xem = false; ve(); } });
    ui.slider({ label: 'Độ lớn tải', min: 2, max: 30, step: 1, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; ve(); } });
    var row = ui.row('Thanh không lực là');
    function bam(m) { var i = st.chon.indexOf(m); if (i < 0) st.chon.push(m); else st.chon.splice(i, 1); st.xem = false; ve(); }
    MEM.forEach(function (m) { chip[m] = ui.button(row, m, function () { bam(m); }, 'chip'); });
    var row2 = ui.row();
    ui.button(row2, 'Kiểm tra', function () { st.xem = true; ve(); }, 'btn');
    ui.button(row2, '↺ Chọn lại', function () { st.chon = []; st.xem = false; ve(); }, 'btn secondary');
    var out = ui.readout([['c', 'Đã chọn'], ['k', 'Kết quả']]);
    B = CH02.board(ui, { bbox: [-1.3, 4.9, 9.3, -1.5], aria: 'Vì kèo: bấm vào thanh để chọn' }); P = CO.panel(ui);
    function ve() {
      MEM.forEach(function (m) { var on = st.chon.indexOf(m) >= 0; if (chip[m]) { chip[m].setAttribute('aria-pressed', on); chip[m].style.background = on ? '#e0b020' : ''; chip[m].style.color = on ? '#111' : ''; } });
      out('c', st.chon.length ? st.chon.join(', ') : 'chưa chọn thanh nào');
      var d = dung();
      if (!st.xem) { out('k', 'bấm “Kiểm tra” khi chọn xong'); P('<div>Gợi ý: tìm nút không có tải và không có phản lực, chỉ có hai thanh, hoặc ba thanh mà hai thanh thẳng hàng.</div>'); }
      else {
        var thieu = d.filter(function (m) { return st.chon.indexOf(m) < 0; }), sai = st.chon.filter(function (m) { return d.indexOf(m) < 0; });
        out('k', !thieu.length && !sai.length ? 'Đúng hoàn toàn! ' + d.length + ' thanh không lực.' : 'Đúng ' + (st.chon.length - sai.length) + '/' + d.length + (sai.length ? '; chọn nhầm: ' + sai.join(', ') : '') + (thieu.length ? '; còn thiếu: ' + thieu.length + ' thanh' : ''));
        P('<div>Sơ đồ đang hiện lực thật (kN): K là kéo, N là nén, nét đứt là không lực.</div>');
      }
      B && B.board.update();
    }
    function draw(board, C) {
      CH02.ve(board, C, function () { var t = T(); return { T: t, N: st.xem ? kq().N : null, vang: st.chon }; }, { nhanThanh: true });
      ['D', 'F', 'H', 'C', 'E', 'G'].forEach(function (k) {
        var tren = XY[k][1] > 0;
        CO.force(board, XY[k], function () { return st.nut === k ? [0, -1.2] : [0, 0]; }, C.blue, { scale: 1, into: tren });
        CO.text(board, [XY[k][0] + 0.85, tren ? XY[k][1] + 1.05 : -1.05], function () { return st.nut === k ? CO.s(st.P, 0) + ' kN' : ''; }, C.blue);
      });
      board.on('down', function (e) {
        var c = board.getUsrCoordsOfMouse(e), p = [c[0], c[1]], best = null, bd = 0.22;
        MEM.forEach(function (m) { var a = XY[m[0]], b = XY[m[1]], v = CO.sub(b, a), t = Math.max(0.12, Math.min(0.88, CO.dot(CO.sub(p, a), v) / CO.dot(v, v))), d = CO.len(CO.sub(p, CO.add(a, CO.mul(t, v)))); if (d < bd) { bd = d; best = m; } });
        if (best) bam(best);
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
