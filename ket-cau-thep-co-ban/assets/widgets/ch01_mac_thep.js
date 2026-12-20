/* ch01 bài 2: đương lượng cacbon và tính hàn; bảng mác thép CCT34/38/42 theo chiều dày (số liệu GeoWidget.Steel).
   CEV = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15 (công thức của Viện Hàn quốc tế IIW).
   Ngưỡng 0,40 và 0,45 là ngưỡng định hướng thường dùng trong thực hành; quy trình hàn thật theo tiêu chuẩn hàn và chiều dày. */
(function () {
  'use strict';
  GeoWidget.register('ch01_mac_thep', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var D = { C: 0.18, Mn: 0.6, CMV: 0.05, NC: 0.10, g: 'CCT38', t: 12 };
    var st = Object.assign({}, D), ctl = {};
    ctl.C = ui.slider({ label: 'Cacbon C (% khối lượng)', min: 0.05, max: 0.30, step: 0.01, value: st.C, decimals: 2, unit: '%', onInput: function (v) { st.C = v; redraw(); } });
    ctl.Mn = ui.slider({ label: 'Mangan Mn', min: 0.3, max: 1.6, step: 0.05, value: st.Mn, decimals: 2, unit: '%', onInput: function (v) { st.Mn = v; redraw(); } });
    ctl.CMV = ui.slider({ label: 'Cr + Mo + V', min: 0, max: 0.5, step: 0.01, value: st.CMV, decimals: 2, unit: '%', onInput: function (v) { st.CMV = v; redraw(); } });
    ctl.NC = ui.slider({ label: 'Ni + Cu', min: 0, max: 0.6, step: 0.01, value: st.NC, decimals: 2, unit: '%', onInput: function (v) { st.NC = v; redraw(); } });
    var sg = ui.select({ label: 'Mác thép (TCVN 5709:2009)', value: st.g, options: S.GRADES.map(function (g) { return [g, g]; }), onChange: function (v) { st.g = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày thép t', min: 4, max: 100, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['C', 'Mn', 'CMV', 'NC', 't'].forEach(function (k) { ctl[k].set(st[k]); }); sg.value = st.g; redraw(); }, 'btn secondary');
    var out = ui.readout([['cev', 'Đương lượng cacbon CEV'], ['han', 'Tính hàn (định hướng)'], ['gr', 'Cường độ của mác đã chọn'], ['fv', 'f_v = 0,58f ; f_c = f_u/γ_M']]);
    var B = GeoWidget.board2d(ui, { bbox: [0, 10, 10, 0], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 430,
      hint: 'Trên: thang CEV · Dưới: f_y, f và f_u của ba mác thép ở chiều dày đã chọn', aria: 'Thang đương lượng cacbon và biểu đồ cường độ các mác thép' });
    var cur = null;
    function calc() {
      var cev = st.C + st.Mn / 6 + st.CMV / 5 + st.NC / 15;
      return { cev: cev, gr: S.grade(st.g, st.t), all: S.GRADES.map(function (g) { return S.grade(g, st.t); }) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C);
      // thang CEV 0,2 … 0,6 trên đoạn x = 1 … 9, y = 8 … 8,7
      function X(c) { return 1 + (Math.max(0.2, Math.min(0.6, c)) - 0.2) / 0.4 * 8; }
      M.poly([[X(0.2), 8], [X(0.40), 8], [X(0.40), 8.7], [X(0.2), 8.7]], { fill: C.fillGreen, color: C.green, width: 1 });
      M.poly([[X(0.40), 8], [X(0.45), 8], [X(0.45), 8.7], [X(0.40), 8.7]], { fill: C.fillOrange, color: C.yellow, width: 1 });
      M.poly([[X(0.45), 8], [X(0.6), 8], [X(0.6), 8.7], [X(0.45), 8.7]], { fill: C.fillOrange, color: C.red, width: 1, opacity: 1 });
      [0.2, 0.3, 0.4, 0.45, 0.5, 0.6].forEach(function (c) { M.text([X(c), 7.3], fmt(c, 2), { color: C.muted, size: 12 }); });
      M.text([X(0.3), 9.05], 'dễ hàn', { color: C.green, size: 12 });
      M.text([X(0.425), 9.05], 'cẩn thận', { color: C.yellow, size: 12 });
      M.text([X(0.53), 9.05], 'sấy nóng trước', { color: C.red, size: 12 });
      var xm = X(cur.cev);
      board.create('polygon', [[xm, 7.95], [xm - 0.15, 7.55], [xm + 0.15, 7.55]], { fixed: true, highlight: false, fillColor: C.text, fillOpacity: 1, borders: { visible: false }, vertices: { visible: false } });
      M.line([xm, 7.95], [xm, 8.75], { color: C.text, width: 3 });
      M.text([xm, 9.6], 'CEV = ' + fmt(cur.cev, 3), { size: 14 });
      // biểu đồ cột cường độ: y = 0,8 … 6,3 ứng với 0 … 450 MPa
      function Y(s) { return 0.8 + s / 450 * 5.5; }
      M.line([0.6, Y(0)], [9.6, Y(0)], { color: C.muted, width: 1.2 });
      [100, 200, 300, 400].forEach(function (s) { M.line([0.6, Y(s)], [9.6, Y(s)], { color: C.border, width: 0.8, dash: 2 }); M.text([0.5, Y(s)], String(s), { color: C.muted, size: 11, ax: 'right' }); });
      M.text([0.5, Y(450) + 0.25], 'MPa', { color: C.muted, size: 11, ax: 'right' });
      cur.all.forEach(function (g, i) {
        var x = 1.4 + i * 2.85, on = g.name === st.g, w = 0.65;
        [[g.fy, C.blue, 'f_y'], [g.f, C.green, 'f'], [g.fu, C.orange, 'f_u']].forEach(function (b, k) {
          var x1 = x + k * (w + 0.08);
          M.poly([[x1, Y(0)], [x1 + w, Y(0)], [x1 + w, Y(b[0])], [x1, Y(b[0])]], { fill: b[1], opacity: on ? 0.75 : 0.25, color: b[1], width: on ? 2 : 1 });
          M.text([x1 + w / 2, Y(b[0]) + 0.22], String(b[0]), { size: 11, color: on ? C.text : C.muted });
        });
        M.text([x + 1.07, 0.35], g.name, { size: 13, color: on ? C.text : C.muted });
      });
      M.text([9.6, 7.05], 'xanh: f_y · lục: f · cam: f_u (t = ' + st.t + ' mm)', { color: C.muted, size: 11, ax: 'right' });
    }
    function redraw() {
      cur = calc();
      var c = cur.cev, g = cur.gr;
      out('cev', fmt(c, 3) + ' %');
      out('han', c <= 0.40 ? 'tốt: hàn thông thường' : c <= 0.45 ? 'trung bình: cân nhắc sấy nóng với tấm dày' : 'kém: phải sấy nóng trước, kiểm soát quy trình hàn');
      out('gr', g.name + ', t = ' + st.t + ' mm: f_y = ' + g.fy + ' · f = ' + g.f + ' · f_u = ' + g.fu + ' MPa');
      out('fv', g.fv + ' MPa ; ' + g.fc + ' MPa');
      L1.view(ui, B, [0, 10, 10, 0], 0.62, 430, draw, false);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
