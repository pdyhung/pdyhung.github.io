/* ch09_nhom.js — Ma trận nhóm kết cấu / biên / tải / cáp theo giai đoạn thi công */
(function () {
  'use strict';
  GeoWidget.register('ch09_nhom', function (ui, el) {
    var X = CH09, f = MK.f, st = { k: 4 };
    var rows = [
      ['SG_Dam', 'Nhóm kết cấu: dầm DƯL', 1, 99, 0],
      ['SG_Ban', 'Nhóm kết cấu: bản mặt cầu', 4, 99, 0],
      ['BG_Be', 'Nhóm biên: gối bệ đúc', 1, 2, 0],
      ['BG_Goi', 'Nhóm biên: gối cầu', 3, 99, 0],
      ['LG_Dam', 'Nhóm tải: bản thân dầm', 1, 99, 15],
      ['LG_Ban', 'Nhóm tải: bê tông bản ướt', 4, 99, 12.5],
      ['LG_DW', 'Nhóm tải: lớp phủ, lan can', 6, 99, 4],
      ['TG_Cap', 'Nhóm cáp: bó cáp DƯL', 2, 99, 0]
    ];
    var g = ui.group('Giai đoạn thi công');
    ui.number({ label: 'Giai đoạn số (1 đến 7)', value: st.k, min: 1, max: 7, step: 1, onChange: function (v) { st.k = Math.max(1, Math.min(7, Math.round(v))); draw(); } }, g);
    var out = ui.readout([['nm', 'Giai đoạn'], ['tm', 'Thời gian (ngày)'], ['on', 'Kích hoạt mới'], ['off', 'Bỏ kích hoạt'], ['q', 'Tải đang tác dụng q'], ['M', 'M giữa nhịp (qL²/8)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(), x0 = 215, cw = 52, y0 = 46, rh = 31, i, j, S = X.stages, k = st.k, q = 0, on = [], off = [];
      K.clear();
      for (j = 1; j <= 7; j++) K.text(x0 + (j - 0.5) * cw, y0 - 12, 'CS' + j, { 'text-anchor': 'middle', 'font-size': 18, fill: j === k ? C.orange : C.text, 'font-weight': j === k ? 'bold' : 'normal' });
      K.poly([[x0 + (k - 1) * cw, y0], [x0 + k * cw, y0], [x0 + k * cw, y0 + 8 * rh], [x0 + (k - 1) * cw, y0 + 8 * rh]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 });
      rows.forEach(function (r, i) {
        var y = y0 + i * rh;
        K.text(8, y + rh - 9, r[0], { 'font-size': 18, fill: C.text });
        for (j = 1; j <= 7; j++) {
          var act = j >= r[2] && j <= r[3], first = j === r[2], gone = j === r[3] + 1;
          K.poly([[x0 + (j - 1) * cw + 2, y + 3], [x0 + j * cw - 2, y + 3], [x0 + j * cw - 2, y + rh - 3], [x0 + (j - 1) * cw + 2, y + rh - 3]],
            { fill: act ? (r[0].charAt(0) === 'S' ? C.steel : r[0].charAt(0) === 'B' ? C.green : r[0].charAt(0) === 'L' ? C.red : C.blue) : 'none', 'fill-opacity': act ? 0.55 : 0, stroke: act ? 'none' : C.border });
          if (first) K.text(x0 + (j - 0.5) * cw, y + rh - 9, '+', { 'text-anchor': 'middle', 'font-size': 20, fill: C.text, 'font-weight': 'bold' });
          if (gone) K.text(x0 + (j - 0.5) * cw, y + rh - 9, '−', { 'text-anchor': 'middle', 'font-size': 20, fill: C.text, 'font-weight': 'bold' });
        }
        if (k >= r[2] && k <= r[3]) q += r[4];
        if (k === r[2]) on.push(r[0]);
        if (k === r[3] + 1) off.push(r[0]);
      });
      K.text(8, y0 + 8 * rh + 30, '+ kích hoạt   − bỏ kích hoạt   (ô màu = đang tham gia)', { 'font-size': 17, fill: C.muted });
      out('nm', S[k - 1].name);
      out('tm', S[k - 1].t0 + ' → ' + S[k - 1].t1);
      out('on', on.length ? on.join(', ') : 'không');
      out('off', off.length ? off.join(', ') : 'không');
      out('q', f(q, 1) + ' kN/m');
      out('M', f(q * X.D.L * X.D.L / 8, 1) + ' kN·m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
