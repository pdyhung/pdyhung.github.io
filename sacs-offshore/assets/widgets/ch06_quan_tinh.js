/* ch06 bài 3: lực quán tính tại trọng tâm hàng khi sà lan lắc ngang (roll) hoặc lắc dọc (pitch) kèm chòng chành (heave).
   Chuyển động điều hoà, xét tại biên độ lớn nhất (GeoWidget.ch06.motion): theo trục gắn với boong,
   song song boong: a_h = g sinθ + ω²θ·z ; vuông góc boong: a_v = g cosθ ± ω²θ·|y| ± ω_h²·a_heave.
   z: chiều cao trọng tâm hàng trên trục lắc, y: khoảng cách từ trục lắc theo phương lắc (ngang với roll, dọc với pitch).
   Lực = khối lượng (t) × gia tốc (m/s²) = kN. Mọi biên độ, chu kỳ là giá trị minh họa. */
(function () {
  'use strict';
  GeoWidget.register('ch06_quan_tinh', function (ui, el) {
    var L6 = GeoWidget.ch06, fmt = GeoWidget.fmt, g = L6.g;
    var D = { mode: 'roll', th: 20, T: 10, ha: 2.5, hT: 10, z: 12, y: 0, W: 500 }, st = Object.assign({}, D), ctl = {};
    var sM = ui.select({ label: 'Chuyển động', value: st.mode, options: [['roll', 'Lắc ngang (roll) + chòng chành'], ['pitch', 'Lắc dọc (pitch) + chòng chành']], onChange: function (v) { st.mode = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('th', 'Biên độ góc lắc θ', 0, 30, 0.5, 1, '°');
    sl('T', 'Chu kỳ lắc T', 4, 20, 0.5, 1, 's');
    sl('ha', 'Biên độ chòng chành a', 0, 5, 0.1, 1, 'm');
    sl('hT', 'Chu kỳ chòng chành T_h', 4, 20, 0.5, 1, 's');
    sl('z', 'Trọng tâm hàng cao hơn trục lắc z', 0, 40, 0.5, 1, 'm');
    sl('y', 'Trọng tâm cách trục lắc theo phương lắc y', 0, 50, 0.5, 1, 'm');
    sl('W', 'Khối lượng hàng W', 50, 5000, 10, 0, 't');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1', function () { st = Object.assign({}, D); sM.value = st.mode; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Ví dụ 2 (pitch)', function () { st = Object.assign({}, D, { mode: 'pitch', th: 10, y: 30 }); sM.value = st.mode; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn chip');
    var out = ui.readout([['w', 'ω = 2π/T ; gia tốc góc α = ω²θ'], ['h', 'Song song boong: g sinθ + αz = a_h'], ['v', 'Vuông góc boong: g cosθ ; αy ; ω_h²a'],
      ['F', 'Lực ngang F_h = W·a_h'], ['V', 'Lực vuông góc boong lớn nhất ; nhỏ nhất'], ['k', 'Ghi chú']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 34, 40, -14], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Mặt cắt sà lan nghiêng góc θ quanh trục lắc (chấm tím) · Cam: lực quán tính song song boong · Xanh lá: lực vuông góc boong (lớn nhất) · Xám: trọng lực', aria: 'Sà lan nghiêng và lực quán tính tại trọng tâm hàng' });
    var cur = null;
    function calc() { var m = L6.motion(st); m.Fh = st.W * m.ah; m.FvMax = st.W * m.avMax; m.FvMin = st.W * m.avMin; m.Wg = st.W * g; return m; }
    function draw(board, C) {
      var m = cur, Mh = GeoWidget.mech(board, C), th = m.th * (st.mode === 'roll' ? -1 : -1), c = [0, 0];
      var half = st.mode === 'roll' ? 15 : 30, dep = 6, deck = 2;
      Mh.line([-40, 0], [40, 0], { color: C.blue, width: 1.5, dash: 3 });
      Mh.text([-38, 1], 'mặt nước tĩnh', { color: C.blue, size: 12, ax: 'left' });
      var hull = L6.rot([[-half, deck], [half, deck], [half, deck - dep], [-half, deck - dep]], c, th);
      Mh.poly(hull, { fill: C.fillBlue, color: C.blue, width: 2 });
      var cy = Math.min(st.y, half - 3), cz = Math.max(st.z, deck + 2), bw = 4;
      var box = L6.rot([[cy - bw, deck], [cy + bw, deck], [cy + bw, 2 * cz - deck], [cy - bw, 2 * cz - deck]], c, th);
      Mh.poly(box, { fill: C.fillOrange, color: C.orange, width: 2 });
      var G = L6.rot([[cy, cz]], c, th)[0];
      Mh.dot(c, { color: C.purple, size: 4 }); Mh.dot(G, { color: C.orange, size: 4 });
      Mh.line(c, G, { color: C.purple, width: 1, dash: 2 });
      var ux = [Math.cos(th), Math.sin(th)], uy = [-Math.sin(th), Math.cos(th)], sc = 13 / g;
      var dh = m.ah * sc, dv = m.avMax * sc, dg = g * sc;
      Mh.force(G, [G[0] + ux[0] * dh, G[1] + ux[1] * dh], 'F_h', { color: C.orange, labelAt: [G[0] + ux[0] * dh + 2.5, G[1] + ux[1] * dh] });
      Mh.force(G, [G[0] - uy[0] * dv, G[1] - uy[1] * dv], 'F_v', { color: C.green, labelAt: [G[0] - uy[0] * dv - 2.5, G[1] - uy[1] * dv] });
      Mh.force(G, [G[0], G[1] - dg], '', { color: C.muted, width: 1.5 });
      Mh.text([G[0] + 1.2, G[1] - dg * 0.6], 'g', { color: C.muted, size: 12, ax: 'left' });
      Mh.text([0, 31], (st.mode === 'roll' ? 'lắc ngang' : 'lắc dọc') + ' θ = ' + fmt(st.th, 1) + '° · T = ' + fmt(st.T, 1) + ' s', { size: 13 });
      Mh.text([0, -11], st.mode === 'roll' ? 'mặt cắt ngang sà lan' : 'mặt cắt dọc sà lan', { color: C.muted, size: 12 });
    }
    function redraw() {
      cur = calc(); var m = cur;
      out('w', fmt(m.w, 4) + ' rad/s ; ' + fmt(m.alpha, 4) + ' rad/s²');
      out('h', fmt(m.gs, 3) + ' + ' + fmt(m.at, 3) + ' = ' + fmt(m.ah, 3) + ' m/s² (' + fmt(m.ah / g, 3) + 'g)');
      out('v', fmt(m.gc, 3) + ' ; ' + fmt(m.ay, 3) + ' ; ' + fmt(m.aw, 3) + ' m/s² → ' + fmt(m.avMax / g, 3) + 'g … ' + fmt(m.avMin / g, 3) + 'g');
      out('F', fmt(m.Fh, 1) + ' kN (' + fmt(m.Fh / m.Wg * 100, 1) + ' % trọng lượng ' + fmt(m.Wg, 1) + ' kN)');
      out('V', fmt(m.FvMax, 1) + ' ; ' + fmt(m.FvMin, 1) + ' kN');
      out('k', m.avMin < 0 ? '✗ a_v nhỏ nhất âm: hàng có xu hướng nhấc khỏi boong, cần giằng chống nhổ' : 'giá trị minh họa; tiêu chí chuyển động lấy theo phân tích chuyển động hoặc yêu cầu marine warranty');
      if (B) L6.view(ui, B, [-40, 34, 40, -14], 0.62, 440, draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
