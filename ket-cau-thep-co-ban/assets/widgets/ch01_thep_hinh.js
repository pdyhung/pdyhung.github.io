/* ch01 bài 5: bộ chọn thép hình — I cán nóng GOST 8239-89 (bảng GeoWidget.Steel), thép góc đều cạnh (gần đúng, bỏ góc lượn),
   ống tròn và hộp vuông/chữ nhật (tính từ kích thước). Hiện đặc trưng hình học, khối lượng 1 m dài và vẽ tiết diện đúng tỉ lệ. */
(function () {
  'use strict';
  GeoWidget.register('ch01_thep_hinh', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var ANG = [[50, 5], [63, 6], [70, 7], [75, 6], [75, 8], [80, 8], [90, 8], [100, 10], [125, 10], [140, 12], [160, 12]];
    var D = { type: 'I', I: 'I30', ang: '3', D: 219, tt: 6, Bb: 200, Hh: 200, tb: 8 };
    var st = Object.assign({}, D), ctl = {};
    var sT = ui.select({ label: 'Loại thép hình', value: st.type, options: [['I', 'Thép I cán nóng (GOST 8239-89)'], ['L', 'Thép góc đều cạnh L'], ['O', 'Thép ống tròn'], ['H', 'Thép hộp']], onChange: function (v) { st.type = v; show(); redraw(); } });
    var sI = ui.select({ label: 'Số hiệu I', value: st.I, options: S.IBEAMS.map(function (n) { return [n, n]; }), onChange: function (v) { st.I = v; redraw(); } });
    var sL = ui.select({ label: 'Thép góc b × t (mm)', value: st.ang, options: ANG.map(function (a, i) { return [String(i), 'L' + a[0] + '×' + a[1]]; }), onChange: function (v) { st.ang = v; redraw(); } });
    ctl.D = ui.slider({ label: 'Đường kính ngoài D', min: 48, max: 508, step: 1, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.tt = ui.slider({ label: 'Chiều dày ống t', min: 3, max: 16, step: 0.5, value: st.tt, decimals: 1, unit: 'mm', onInput: function (v) { st.tt = v; redraw(); } });
    ctl.Bb = ui.slider({ label: 'Bề rộng hộp B', min: 50, max: 400, step: 10, value: st.Bb, unit: 'mm', onInput: function (v) { st.Bb = v; redraw(); } });
    ctl.Hh = ui.slider({ label: 'Chiều cao hộp H', min: 50, max: 500, step: 10, value: st.Hh, unit: 'mm', onInput: function (v) { st.Hh = v; redraw(); } });
    ctl.tb = ui.slider({ label: 'Chiều dày hộp t', min: 3, max: 20, step: 1, value: st.tb, unit: 'mm', onInput: function (v) { st.tb = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var t = st.type; st = Object.assign({}, D); st.type = t; sI.value = st.I; sL.value = st.ang; ['D', 'tt', 'Bb', 'Hh', 'tb'].forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Ký hiệu'], ['A', 'Diện tích A'], ['I', 'Mômen quán tính'], ['W', 'Mômen kháng uốn'], ['i', 'Bán kính quán tính'], ['m', 'Khối lượng 1 m dài']]);
    var B = GeoWidget.board2d(ui, { bbox: [-300, 300, 300, -300], axis: false, grid: false, ratio: 0.7, maxH: 440,
      hint: 'Tiết diện vẽ đúng tỉ lệ (mm) · Nét chấm gạch: trục trọng tâm', aria: 'Tiết diện thép hình đã chọn' });
    var GROUP = { I: [sI], L: [sL], O: ['D', 'tt'], H: ['Bb', 'Hh', 'tb'] };
    function box(x) { return typeof x === 'string' ? ctl[x].input.parentNode : x.parentNode; }
    function show() { Object.keys(GROUP).forEach(function (k) { GROUP[k].forEach(function (x) { box(x).style.display = k === st.type ? '' : 'none'; }); }); }
    var cur = null;
    function calc() {
      var r = { type: st.type };
      if (st.type === 'I') {
        var I = S.I(st.I);
        r.name = I.name + ' (h = ' + I.h + ', b = ' + I.b + ', t_w = ' + fmt(I.tw, 1) + ', t_f = ' + fmt(I.tf, 1) + ' mm)';
        r.A = I.A; r.Ix = I.Ix; r.Iy = I.Iy; r.Wx = I.Wx; r.Wy = 2 * I.Iy / (I.b / 10); r.ix = I.ix; r.iy = I.iy; r.m = I.m; r.geo = I;
      } else if (st.type === 'L') {
        var a = ANG[+st.ang], g = S.angle(a[0], a[1]);
        r.name = 'L' + a[0] + '×' + a[1] + ' (gần đúng, bỏ góc lượn)'; r.b = a[0]; r.t = a[1];
        r.A = g.A / 100; r.Ix = g.Ix / 1e4; r.Iu = g.Iu / 1e4; r.Iv = g.Iv / 1e4; r.z0 = g.z0; r.ix = g.ix / 10; r.imin = g.imin / 10;
        r.Wx = g.Ix / (a[0] - g.z0) / 1e3; r.m = g.A * 1e-6 * S.rho;
      } else if (st.type === 'O') {
        var t = Math.min(st.tt, st.D / 4), o = S.tube(st.D, t);
        r.name = 'Ống D' + st.D + '×' + fmt(t, 1); r.D = st.D; r.t = t;
        r.A = o.A / 100; r.Ix = o.I / 1e4; r.Wx = o.W / 1e3; r.ix = o.i / 10; r.m = o.A * 1e-6 * S.rho;
      } else {
        var tb = Math.min(st.tb, Math.min(st.Bb, st.Hh) / 4), h = S.box(st.Bb, st.Hh, tb);
        r.name = 'Hộp ' + st.Bb + '×' + st.Hh + '×' + tb; r.Bb = st.Bb; r.Hh = st.Hh; r.t = tb;
        r.A = h.A / 100; r.Ix = h.Ix / 1e4; r.Iy = h.Iy / 1e4; r.Wx = h.Wx / 1e3; r.Wy = h.Wy / 1e3; r.ix = h.ix / 10; r.iy = h.iy / 10; r.m = h.A * 1e-6 * S.rho;
      }
      return r;
    }
    function axisLines(M, C, w, h, cx, cy) {
      M.line([cx - 0.65 * w, cy], [cx + 0.65 * w, cy], { color: C.purple, width: 1, dash: 4 }); M.text([cx + 0.7 * w, cy], 'x', { color: C.purple, size: 13, ax: 'left' });
      M.line([cx, cy - 0.65 * h], [cx, cy + 0.65 * h], { color: C.purple, width: 1, dash: 4 }); M.text([cx, cy + 0.7 * h], 'y', { color: C.purple, size: 13, ay: 'bottom' });
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), sty = { fill: C.fillBlue, color: C.blue, width: 1.5 };
      if (r.type === 'I') {
        var I = r.geo, b = I.b, h = I.h, tw = I.tw, tf = I.tf;
        M.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [tw / 2, -h / 2 + tf], [tw / 2, h / 2 - tf], [b / 2, h / 2 - tf], [b / 2, h / 2], [-b / 2, h / 2], [-b / 2, h / 2 - tf], [-tw / 2, h / 2 - tf], [-tw / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]], sty);
        axisLines(M, C, b, h, 0, 0);
        M.dim([-b / 2, -h / 2], [b / 2, -h / 2], 'b = ' + b, [0, -0.1 * h], { ty: -0.05 * h });
        M.dim([b / 2, -h / 2], [b / 2, h / 2], 'h = ' + h, [0.15 * h, 0], { tx: 0.16 * h, ty: 0 });
      } else if (r.type === 'L') {
        var bb = r.b, t = r.t, z = r.z0;
        M.poly([[-z, -z], [bb - z, -z], [bb - z, t - z], [t - z, t - z], [t - z, bb - z], [-z, bb - z]], sty);
        axisLines(M, C, bb, bb, 0, 0);
        var u = Math.SQRT1_2;
        M.line([-0.75 * bb * u, -0.75 * bb * u], [0.75 * bb * u, 0.75 * bb * u], { color: C.green, width: 1, dash: 2 }); M.text([0.8 * bb * u, 0.8 * bb * u], 'u', { color: C.green, size: 13 });
        M.line([0.6 * bb * u, -0.6 * bb * u], [-0.6 * bb * u, 0.6 * bb * u], { color: C.orange, width: 1, dash: 2 }); M.text([0.66 * bb * u, -0.66 * bb * u], 'v (yếu nhất)', { color: C.orange, size: 12, ax: 'left' });
        M.dim([-z, -z], [bb - z, -z], 'b = ' + bb, [0, -0.15 * bb], { ty: -0.07 * bb });
        M.text([-z - 0.05 * bb, -z - 0.05 * bb], 'z₀ = ' + fmt(z, 1), { color: C.muted, size: 12, ax: 'right', ay: 'top' });
      } else if (r.type === 'O') {
        var R = r.D / 2, Ri = R - r.t, pts = [];
        for (var i = 0; i <= 72; i++) { var a = 2 * Math.PI * i / 72; pts.push([R * Math.cos(a), R * Math.sin(a)]); }
        for (i = 72; i >= 0; i--) { a = 2 * Math.PI * i / 72; pts.push([Ri * Math.cos(a), Ri * Math.sin(a)]); }
        M.poly(pts, sty); axisLines(M, C, r.D, r.D, 0, 0);
        M.dim([-R, -R], [R, -R], 'D = ' + r.D, [0, -0.12 * r.D], { ty: -0.06 * r.D });
      } else {
        var Bw = r.Bb, Hh = r.Hh, tb = r.t;
        M.poly([[-Bw / 2, -Hh / 2], [Bw / 2, -Hh / 2], [Bw / 2, Hh / 2], [-Bw / 2, Hh / 2], [-Bw / 2, -Hh / 2], [-Bw / 2 + tb, -Hh / 2 + tb], [-Bw / 2 + tb, Hh / 2 - tb], [Bw / 2 - tb, Hh / 2 - tb], [Bw / 2 - tb, -Hh / 2 + tb], [-Bw / 2 + tb, -Hh / 2 + tb]], sty);
        axisLines(M, C, Bw, Hh, 0, 0);
        M.dim([-Bw / 2, -Hh / 2], [Bw / 2, -Hh / 2], 'B = ' + Bw, [0, -0.1 * Hh], { ty: -0.05 * Hh });
        M.dim([Bw / 2, -Hh / 2], [Bw / 2, Hh / 2], 'H = ' + Hh, [0.12 * Math.max(Bw, Hh), 0], { tx: 0.13 * Math.max(Bw, Hh), ty: 0.12 * Hh });
      }
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('n', r.name);
      out('A', fmt(r.A, 2) + ' cm²');
      if (r.type === 'L') { out('I', 'I_x = ' + fmt(r.Ix, 1) + ' ; I_u = ' + fmt(r.Iu, 1) + ' ; I_v = ' + fmt(r.Iv, 1) + ' cm⁴'); out('W', 'W_x,min = ' + fmt(r.Wx, 2) + ' cm³'); out('i', 'i_x = ' + fmt(r.ix, 2) + ' ; i_min = i_v = ' + fmt(r.imin, 2) + ' cm'); }
      else if (r.type === 'O') { out('I', 'I = ' + fmt(r.Ix, 0) + ' cm⁴ (mọi trục)'); out('W', 'W = ' + fmt(r.Wx, 1) + ' cm³'); out('i', 'i = ' + fmt(r.ix, 2) + ' cm'); }
      else { out('I', 'I_x = ' + fmt(r.Ix, 0) + ' ; I_y = ' + fmt(r.Iy, 1) + ' cm⁴'); out('W', 'W_x = ' + fmt(r.Wx, 1) + ' ; W_y = ' + fmt(r.Wy, 1) + ' cm³'); out('i', 'i_x = ' + fmt(r.ix, 2) + ' ; i_y = ' + fmt(r.iy, 2) + ' cm'); }
      out('m', fmt(r.m, 1) + ' kg/m');
      var s = r.type === 'I' ? Math.max(r.geo.h, r.geo.b) : r.type === 'L' ? r.b * 1.3 : r.type === 'O' ? r.D : Math.max(r.Bb, r.Hh);
      L1.view(ui, B, [-0.85 * s, 0.75 * s, 0.85 * s, -0.75 * s], 0.7, 440, draw);
    }
    show(); redraw();
    el.__debug = function () { return cur; };
  });
})();
