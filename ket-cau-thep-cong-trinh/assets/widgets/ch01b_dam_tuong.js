(function () {
  'use strict';
  /* Dầm tường (xà gồ tường) chữ C uốn hai phương: gió vuông góc tường (trục khỏe), trọng lượng vách và dầm (trục yếu),
     thanh giằng (thanh treo) chia nhịp theo phương yếu. Tiết diện chữ C ghép từ các hình chữ nhật (mm).
     cfg: {"B":6,"s":1.5,"w":0.8,"g":0.12,"gd":0.10,"n":1,"h":120,"b":52,"tw":4.5,"tf":7,"f":210} */
  GeoWidget.register('ch01b_dam_tuong', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { B: 6, s: 1.5, w: 0.8, g: 0.12, gd: 0.10, n: 1, h: 120, b: 52, tw: 4.5, tf: 7, f: 210 };
    Object.keys(cfg).forEach(function (k) { D0[k] = cfg[k]; });
    var st = JSON.parse(JSON.stringify(D0)), Lb = GeoWidget.ch01b, R = {}, gG = 1.1, gW = 1.2;
    var COEF = [0.125, 0.125, 0.100, 0.1071];   // hệ số mômen lớn nhất dầm liên tục 1, 2, 3, 4 nhịp đều chịu tải đều
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('B', 'Nhịp dầm tường B (bước cột)', 3, 12, 0.5, 'm', 1);
    S('s', 'Khoảng cách các dầm tường s', 0.8, 3, 0.1, 'm', 1);
    S('w', 'Áp lực gió tính toán lên tường w', 0.2, 2.5, 0.05, 'kN/m²', 2);
    S('g', 'Trọng lượng vách (tôn, cách nhiệt) g', 0.05, 0.6, 0.01, 'kN/m²', 2);
    S('gd', 'Trọng lượng bản thân dầm tường', 0.03, 0.4, 0.01, 'kN/m', 2);
    var sN = ui.select({ label: 'Số thanh giằng (thanh treo) trong nhịp', value: String(st.n), options: [['0', 'Không có'], ['1', '1 thanh ở giữa nhịp'], ['2', '2 thanh (chia ba nhịp)'], ['3', '3 thanh (chia bốn nhịp)']], onChange: function (v) { st.n = +v; redraw(); } });
    S('h', 'Chữ C: chiều cao h', 60, 300, 2, 'mm', 0);
    S('b', 'Chữ C: bề rộng cánh b', 30, 100, 1, 'mm', 0);
    S('tw', 'Chữ C: dày bụng t_w', 2, 10, 0.1, 'mm', 1);
    S('tf', 'Chữ C: dày cánh t_f', 2, 14, 0.1, 'mm', 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.n = D0.n; sN.value = String(st.n); redraw(); }, 'btn secondary');
    var out = ui.readout([['q', 'q_x (gió) · q_y (trọng lượng)'], ['m', 'M_x · M_y'], ['sec', 'A · W_x · W_y (đến mép cánh)']]);
    var tab = Lb.table(ui, 'Kiểm tra');
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 5.2, 12.2, -1.4], axis: false, grid: false, ratio: 0.56, maxH: 440,
      hint: 'Trái: mặt đứng một ô tường giữa hai cột, các dầm tường nằm ngang, thanh giằng (tím) treo dầm tường theo phương đứng. Phải: tiết diện chữ C, mũi tên đỏ là gió (theo trục khỏe), mũi tên cam là trọng lượng (theo trục yếu).', aria: 'Mặt đứng tường với dầm tường và tiết diện chữ C' });
    function compute() {
      var c = Lb.chan(st.h, st.b, st.tw, st.tf), r = { c: c };
      r.qx = st.w * st.s; r.qy = gG * (st.g * st.s + st.gd);
      r.Mx = r.qx * st.B * st.B / 8;
      var l = st.B / (st.n + 1); r.ly = l;
      r.My = COEF[st.n] * r.qy * l * l;
      r.sx = r.Mx * 1e6 / c.Wx; r.sy = r.My * 1e6 / c.Wy; r.sig = r.sx + r.sy;
      r.fx = 5 * (r.qx / gW) * Math.pow(st.B * 1000, 4) / (384 * Lb.E * c.Ix);
      r.flim = st.B * 1000 / 200;
      R = r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), F = GeoWidget.fmt, W = 6.2, k = W / st.B, Ht = 4.6, kv = Math.min(k, Ht / (2.2 * st.s)), ns = Math.floor(Ht / (st.s * kv));
      // hai cột
      M.poly([[-0.15, -0.6], [0.15, -0.6], [0.15, Ht], [-0.15, Ht]], { fill: C.fillBlue, color: C.blue });
      M.poly([[W - 0.15, -0.6], [W + 0.15, -0.6], [W + 0.15, Ht], [W - 0.15, Ht]], { fill: C.fillBlue, color: C.blue });
      M.line([-0.8, -0.6], [W + 0.8, -0.6], { color: C.muted, width: 1.5 });
      // dầm tường
      var ys = []; for (var i = 0; i <= ns; i++) { var y = i * st.s * kv; if (y <= Ht + 1e-9) ys.push(y); }
      ys.forEach(function (y, i) { M.line([0.15, y], [W - 0.15, y], { color: i === 1 ? C.orange : C.text, width: i === 1 ? 4 : 2.5 }); });
      // thanh giằng
      for (var j = 1; j <= st.n; j++) { var x = W * j / (st.n + 1); M.line([x, ys[0]], [x, ys[ys.length - 1] + 0.3], { color: C.purple, width: 1.8 }); }
      if (st.n > 0) M.text([W * 1 / (st.n + 1) + 0.1, ys[ys.length - 1] + 0.55], 'thanh giằng', { color: C.purple, size: 12, ax: 'left' });
      M.text([W / 2, ys[1] + 0.3], 'dầm tường đang xét', { color: C.orange, size: 12 });
      M.dim([0, -0.6], [W, -0.6], 'B = ' + F(st.B, 1) + ' m', [0, -0.45], { ty: -0.3 });
      if (ys.length > 2) M.dim([W + 0.15, ys[1]], [W + 0.15, ys[2]], 's', [0.45, 0], { tx: 0.35, ty: 0 });
      // tiết diện chữ C
      var cx = 9.9, cy = 2.1, sc = 2.6 / Math.max(st.h, 1.6 * st.b), h = st.h * sc, b = st.b * sc, tw = Math.max(st.tw * sc, 0.03), tf = Math.max(st.tf * sc, 0.03);
      var x0 = cx - b / 2, y0 = cy - h / 2;
      M.poly([[x0, y0], [x0 + b, y0], [x0 + b, y0 + tf], [x0 + tw, y0 + tf], [x0 + tw, y0 + h - tf], [x0 + b, y0 + h - tf], [x0 + b, y0 + h], [x0, y0 + h]], { fill: C.fillBlue, color: C.blue });
      M.force([x0 - 1.4, cy], [x0 - 0.08, cy], 'q_x', { color: C.red, labelAt: [x0 - 1.0, cy + 0.3] });
      M.force([cx + 0.1, y0 + h + 1.2], [cx + 0.1, y0 + h + 0.08], 'q_y', { color: C.orange, labelAt: [cx + 0.55, y0 + h + 0.9] });
      M.text([cx, y0 - 0.45], 'tường ở phía trái', { color: C.muted, size: 11 });
      M.line([x0 - 0.12, y0 - 0.25], [x0 - 0.12, y0 + h + 0.25], { color: C.muted, width: 3 });
    }
    function redraw() {
      compute();
      var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); }, c = R.c;
      out('q', F(R.qx, 3) + ' kN/m · ' + F(R.qy, 3) + ' kN/m');
      out('m', F(R.Mx, 2) + ' kN·m · ' + F(R.My, 3) + ' kN·m (nhịp phương yếu ' + F(R.ly, 2) + ' m)');
      out('sec', F(c.A / 100, 2) + ' cm² · ' + F(c.Wx / 1000, 2) + ' cm³ · ' + F(c.Wy / 1000, 2) + ' cm³');
      tab([['Ứng suất M_x/W_x + M_y/W_y (MPa)', F(R.sx, 1) + ' + ' + F(R.sy, 1) + ' = ' + F(R.sig, 1), F(st.f, 0), R.sig / st.f],
        ['Độ võng do gió tiêu chuẩn (mm)', F(R.fx, 1), F(R.flim, 1), R.fx / R.flim]],
        'q_y lấy hệ số 1,1 cho trọng lượng; độ võng dùng gió tiêu chuẩn q_x/1,2; giới hạn B/200 là giá trị minh họa. Chữ C chịu tải không qua tâm uốn còn bị xoắn: vách tôn bắt vít vào cánh giúp giữ dầm.');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
