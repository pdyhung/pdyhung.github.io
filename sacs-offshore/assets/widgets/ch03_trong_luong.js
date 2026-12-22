/* ch03 bài 1: trọng lượng khô và trọng lượng trong nước của một đoạn ống thép.
   Ngập nước (flooded): nước tràn vào lòng ống, lực đẩy nổi tính trên thể tích ngoài, cộng trọng lượng nước bên trong;
   kết quả bằng trọng lượng thép × (1 − ρw/ρs). Kín nước (sealed): lực đẩy nổi trên toàn bộ thể tích ngoài, lòng ống rỗng.
   Dùng GeoWidget.ch03.tubeWeight (đơn vị: D, t mm; L m; lực kN). */
(function () {
  'use strict';
  GeoWidget.register('ch03_trong_luong', function (ui, el) {
    var O = GeoWidget.Off, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D0 = { D: 610, t: 19, L: 12, mode: 'flooded' };
    var st = Object.assign({}, D0), ctl = {};
    var sM = ui.select({ label: 'Trạng thái phần tử', value: st.mode, options: [['flooded', 'Ngập nước (flooded), dưới nước'], ['sealed', 'Kín nước (sealed), dưới nước'], ['air', 'Trên mặt nước (trong không khí)']],
      onChange: function (v) { st.mode = v; redraw(); } });
    ctl.D = ui.slider({ label: 'Đường kính ngoài D', min: 168, max: 2500, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày thành t', min: 6, max: 80, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Chiều dài đoạn ống L', min: 1, max: 60, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Thanh giằng của Ví dụ 1', function () { st = Object.assign({}, D0); sM.value = st.mode; ['D', 't', 'L'].forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['geo', 'A thép ; D/t'], ['m', 'Khối lượng thép ; trọng lượng khô W_s'], ['ww', 'Nước trong lòng ống W_w'], ['b', 'Lực đẩy nổi B = ρ_w g V_ngoài'],
      ['sub', 'Trọng lượng trong nước W_s + W_w − B'], ['r', 'Tỉ số với trọng lượng khô'], ['kl', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 1.6, 7.6, -1.9], axis: false, grid: false, ratio: 0.55, maxH: 400,
      hint: 'Trái: mặt cắt ống (xanh nhạt: nước) · Phải: các lực trên đoạn ống, kN (đỏ: thép, xanh dương: nước bên trong, xanh lá: đẩy nổi, tím: tổng)', aria: 'Mặt cắt ống và các lực trọng lượng, đẩy nổi' });
    var cur = null;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1);
      var r = L3.tubeWeight(st.D, t, st.L, st.mode);
      r.Dt = st.D / t; r.t = t; r.ratio = r.Wsub / r.Ws;
      return r;
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), R = 1.15, ri = R * (1 - 2 * r.t / st.D);
      if (st.mode !== 'air') M.poly([[-1.5, 1.45], [1.5, 1.45], [1.5, -1.45], [-1.5, -1.45]], { fill: C.fillBlue, color: C.border, width: 0.5, opacity: 0.6 });
      board.create('circle', [[0, 0], R], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1.5, fillColor: C.muted, fillOpacity: 0.85 });
      board.create('circle', [[0, 0], Math.max(ri, 0.02)], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1,
        fillColor: st.mode === 'flooded' ? C.blue : C.bg, fillOpacity: st.mode === 'flooded' ? 0.35 : 1 });
      M.text([0, -1.7], 'Ø' + fmt(st.D, 0) + ' × ' + fmt(r.t, 1) + ' mm', { size: 13 });
      M.text([0, 0], st.mode === 'flooded' ? 'nước' : st.mode === 'sealed' ? 'rỗng (khí)' : 'không khí', { size: 12, color: st.mode === 'flooded' ? C.text : C.muted });
      // các mũi tên lực
      var big = Math.max(r.Ws, r.Ww, r.B, Math.abs(r.Wsub), 1e-6), sc = 1.35 / big, y0 = 0;
      M.line([2.2, y0], [7.3, y0], { color: C.muted, width: 1, dash: 2 });
      function bar(x, v, col, lab, up) {
        var h = v * sc, ya = up ? y0 : y0, yb = up ? y0 + h : y0 - h;
        if (Math.abs(h) > 1e-4) M.force([x, ya], [x, yb], null, { color: col, width: 5 });
        M.text([x, up ? yb + 0.16 : yb - 0.16], lab + ' ' + fmt(v, 1), { size: 12, color: col });
      }
      bar(2.7, r.Ws, C.red, 'W_s', false);
      if (st.mode === 'flooded') bar(3.9, r.Ww, C.blue, 'W_w', false);
      if (st.mode !== 'air') bar(5.1, r.B, C.green, 'B', true);
      bar(6.5, Math.abs(r.Wsub), C.purple, r.Wsub >= 0 ? 'tổng ↓' : 'tổng ↑', r.Wsub < 0);
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('geo', fmt(r.A, 0) + ' mm² ; ' + fmt(r.Dt, 1));
      out('m', fmt(r.m, 3) + ' t ; ' + fmt(r.Ws, 2) + ' kN (' + fmt(r.Ws / st.L, 3) + ' kN/m)');
      out('ww', st.mode === 'flooded' ? fmt(r.Ww, 2) + ' kN' : '0 (không có nước bên trong)');
      out('b', st.mode === 'air' ? '0 (trên mặt nước)' : fmt(r.B, 2) + ' kN (V_ngoài = ' + fmt(r.Vo, 3) + ' m³)');
      out('sub', fmt(r.Wsub, 2) + ' kN' + (r.Wsub < 0 ? ' (lực nổi ròng hướng lên)' : ''));
      out('r', fmt(r.ratio, 3) + (st.mode === 'flooded' ? ' = 1 − ρ_w/ρ_s = ' + fmt(1 - O.rhoW / O.rhoS, 3) : ''));
      out('kl', st.mode === 'sealed' ? (r.Wsub < 0 ? 'ống kín nổi: D/t = ' + fmt(r.Dt, 1) + ' lớn (khoảng D/t > 30 thì ống kín nổi)' : 'ống kín vẫn chìm vì thành dày (D/t nhỏ)')
        : st.mode === 'flooded' ? 'ống ngập: luôn chìm, nhẹ đi khoảng 13 %' : 'trên mặt nước: chỉ có trọng lượng khô');
      L3.view(ui, B, [-1.6, 1.6, 7.6, -1.9], 0.55, 400, draw);
    }
    redraw();
    el.__debug = function () { return { Ws: cur.Ws, Ww: cur.Ww, B: cur.B, Wsub: cur.Wsub, m: cur.m, ratio: cur.ratio }; };
  });
})();
