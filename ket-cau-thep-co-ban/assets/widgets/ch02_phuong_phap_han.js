/* ch02 bài 1: phương pháp hàn, tư thế hàn và năng lượng đường (heat input) Q = η U I / v.
   Hệ số hiệu suất nhiệt η theo cách dùng thông dụng (EN 1011-1): hàn tay que bọc thuốc 0,8; tự động dưới lớp thuốc 1,0; hàn trong khí bảo vệ 0,8.
   Vùng ảnh hưởng nhiệt vẽ định tính (tỉ lệ với √Q), không phải kích thước tính toán. */
(function () {
  'use strict';
  GeoWidget.register('ch02_phuong_phap_han', function (ui, el) {
    var L = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var MET = { tay: { n: 'Hàn hồ quang tay (que hàn bọc thuốc)', eta: 0.8, U: 24, I: 160, v: 150 },
      td: { n: 'Hàn tự động dưới lớp thuốc', eta: 1.0, U: 32, I: 600, v: 500 },
      khi: { n: 'Hàn bán tự động trong khí bảo vệ CO₂', eta: 0.8, U: 26, I: 220, v: 300 } };
    var POS = [['sap', 'Hàn sấp (bằng)'], ['ngang', 'Hàn ngang (trên mặt đứng)'], ['dung', 'Hàn đứng'], ['ngua', 'Hàn ngửa (trần)']];
    var st = { m: 'tay', pos: 'sap', U: 24, I: 160, v: 150 }, ctl = {};
    var sM = ui.select({ label: 'Phương pháp hàn', value: st.m, options: Object.keys(MET).map(function (k) { return [k, MET[k].n]; }), onChange: function (v) { st.m = v; var p = MET[v]; st.U = p.U; st.I = p.I; st.v = p.v; ['U', 'I', 'v'].forEach(function (k) { ctl[k].set(st[k]); }); redraw(); } });
    var sP = ui.select({ label: 'Tư thế hàn', value: st.pos, options: POS, onChange: function (v) { st.pos = v; redraw(); } });
    ctl.U = ui.slider({ label: 'Điện áp hồ quang U', min: 16, max: 40, step: 1, value: st.U, unit: 'V', onInput: function (v) { st.U = v; redraw(); } });
    ctl.I = ui.slider({ label: 'Cường độ dòng điện I', min: 60, max: 1000, step: 10, value: st.I, unit: 'A', onInput: function (v) { st.I = v; redraw(); } });
    ctl.v = ui.slider({ label: 'Tốc độ hàn v', min: 50, max: 1000, step: 10, value: st.v, unit: 'mm/phút', onInput: function (v) { st.v = v; redraw(); } });
    var out = ui.readout([['eta', 'Hiệu suất nhiệt η'], ['P', 'Công suất hồ quang η U I'], ['Q', 'Năng lượng đường Q = η U I / v'], ['note', 'Nhận xét tư thế']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 7, 10, -7], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Mặt cắt mối hàn và que hàn ở tư thế đã chọn · vùng ảnh hưởng nhiệt vẽ định tính theo Q · mũi tên tím: trọng lực', aria: 'Phương pháp hàn và tư thế hàn' });
    var r = {};
    var NOTE = { sap: 'dễ nhất, kim loại lỏng nằm yên trong rãnh, chất lượng tốt nhất; ưu tiên hàn sấp trong nhà máy',
      ngang: 'kim loại lỏng có xu hướng chảy xuống mép dưới, cần dòng nhỏ hơn và thợ có tay nghề',
      dung: 'thường hàn từ dưới lên; phải giảm dòng điện để vũng hàn không chảy',
      ngua: 'khó nhất, kim loại lỏng rơi xuống; hạn chế dùng, nhất là ở công trường' };
    function calc() {
      var p = MET[st.m], P = p.eta * st.U * st.I, Q = P * 60 / st.v / 1000;   // kJ/mm
      r = { eta: p.eta, P: P, Q: Q };
    }
    function rot(p, a) { return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), ang = { sap: 0, ngang: -Math.PI / 2, dung: 0, ngua: Math.PI }[st.pos];
      function T(p) { return rot(p, ang); }
      // hai bản vát mép chữ V, hàn từ phía +y
      var t = 2.4, g = 0.3, bev = 1.6;
      var Lp = [[-8, -t / 2], [-g, -t / 2], [-g - bev, t / 2], [-8, t / 2]], Rp = [[8, -t / 2], [g, -t / 2], [g + bev, t / 2], [8, t / 2]];
      var hz = 0.9 + 1.1 * Math.sqrt(r.Q);
      M.poly([[-hz - 1, -t / 2], [hz + 1, -t / 2], [hz + 1.6, t / 2], [-hz - 1.6, t / 2]].map(T), { fill: C.fillOrange, color: C.orange, width: 0.5, opacity: 0.6 });
      M.poly(Lp.map(T), { fill: C.bg, color: C.text }); M.poly(Rp.map(T), { fill: C.bg, color: C.text });
      M.poly([[-g, -t / 2], [g, -t / 2], [g + bev, t / 2], [g + bev + 0.2, t / 2 + 0.45], [-g - bev - 0.2, t / 2 + 0.45], [-g - bev, t / 2]].map(T), { fill: C.fillOrange, color: C.red, width: 2 });
      // que hàn / mỏ hàn nghiêng
      var e1 = [0.2, t / 2 + 0.9], e2 = [2.6, t / 2 + 5.2];
      M.line(T(e1), T(e2), { color: st.m === 'tay' ? C.text : C.purple, width: 7 });
      M.line(T([0, t / 2 + 0.5]), T(e1), { color: C.yellow, width: 3 });
      M.text(T([3.3, t / 2 + 5.6]), st.m === 'tay' ? 'que hàn' : st.m === 'td' ? 'dây hàn + lớp thuốc' : 'dây hàn + khí CO₂', { color: C.text, size: 13, ax: 'left' });
      M.text(T([-5.5, -t / 2 - 1.1]), 'vùng ảnh hưởng nhiệt', { color: C.orange, size: 12 });
      if (st.pos === 'dung') { M.text([0, -5.6], 'mặt cắt ngang (nhìn từ trên): đường hàn chạy theo phương đứng, trọng lực ⊗ vuông góc mặt hình', { color: C.purple, size: 12 }); }
      else M.force([8.5, 2.5], [8.5, 0.3], 'g', { color: C.purple, labelAt: [9.1, 1.6] });
    }
    function redraw() {
      calc();
      out('eta', fmt(r.eta, 1));
      out('P', fmt(r.P / 1000, 2) + ' kW');
      out('Q', fmt(r.Q, 2) + ' kJ/mm');
      out('note', NOTE[st.pos]);
      L.view(ui, B, [-10, 8, 10.5, -6.5], 0.62, 420, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
