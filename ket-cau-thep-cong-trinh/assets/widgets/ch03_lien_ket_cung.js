(function () {
  'use strict';
  /* Liên kết cứng dầm – cột bằng bản bích (mặt bích) bulông: mômen M quy thành cặp lực ở cánh F = M/(h − t_f),
     số bulông chịu kéo quanh cánh kéo, kiểm tra cắt của bulông do V, chiều cao đường hàn góc cánh dầm với bản bích.
     Cường độ bulông, đường hàn: giá trị minh họa. cfg: {"M":180,"V":120,"h":450,"tf":14,"bf":200,"d":20,"cls":"8.8"} */
  var BOLT = { 16: [2.01, 1.57], 20: [3.14, 2.45], 22: [3.80, 3.03], 24: [4.52, 3.52], 27: [5.73, 4.59], 30: [7.07, 5.61] };   // A, A_bn (cm²)
  var CLS = { '5.6': [190, 210], '8.8': [320, 400], '10.9': [400, 500] };                                                        // f_vb, f_tb (MPa)
  GeoWidget.register('ch03_lien_ket_cung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { M: cfg.M != null ? cfg.M : 180, V: cfg.V != null ? cfg.V : 120, h: cfg.h || 450, tf: cfg.tf || 14, bf: cfg.bf || 200, d: String(cfg.d || 20), cls: cfg.cls || '8.8' };
    var st = JSON.parse(JSON.stringify(D0)), L3 = GeoWidget.ch03, sl = {}, GB = 0.9, BF = 0.7, FWF = 180;
    function S(k, label, min, max, step, unit) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('M', 'Mômen ở đầu dầm M', 0, 700, 5, 'kN·m');
    S('V', 'Lực cắt ở đầu dầm V', 0, 500, 5, 'kN');
    S('h', 'Chiều cao dầm h', 250, 900, 10, 'mm');
    S('tf', 'Chiều dày cánh dầm t_f', 8, 30, 1, 'mm');
    S('bf', 'Bề rộng cánh dầm b_f', 120, 320, 10, 'mm');
    var sD = ui.select({ label: 'Đường kính bulông', value: st.d, options: Object.keys(BOLT).map(function (k) { return [k, 'M' + k]; }), onChange: function (v) { st.d = v; redraw(); } });
    var sC = ui.select({ label: 'Cấp bền bulông', value: st.cls, options: Object.keys(CLS).map(function (k) { return [k, k + ' (f_vb = ' + CLS[k][0] + ', f_tb = ' + CLS[k][1] + ' MPa)']; }), onChange: function (v) { st.cls = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.d = D0.d; sD.value = D0.d; st.cls = D0.cls; sC.value = D0.cls; redraw(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực ở cánh F = M/(h − t_f)'], ['nt', 'Một bulông chịu kéo [N]_tb = f_tb·A_bn'], ['n', 'Số bulông chịu kéo quanh cánh kéo'], ['v', 'Cắt: V/n_tổng so với [N]_vb'], ['hf', 'Đường hàn góc cánh dầm: h_f cần'], ['ok', 'Kết luận']]);
    var R = {};
    function compute() {
      var b = BOLT[st.d], c = CLS[st.cls], F = st.M / ((st.h - st.tf) / 1000);
      var Ntb = c[1] * b[1] * 100 / 1000, Nvb = c[0] * GB * b[0] * 100 / 1000;
      var n = Math.max(2, L3.ceilEven(F / Ntb)), ntot = n + 2, vb = st.V / ntot, lw = 2 * (st.bf - 10);
      R = { F: F, Ntb: Ntb, Nvb: Nvb, n: n, ntot: ntot, vb: vb, hf: F * 1000 / (BF * FWF * lw), lw: lw, rows: n / 2 };
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); };
    function readouts() {
      out('F', f1(R.F) + ' kN');
      out('nt', f1(R.Ntb) + ' kN (M' + st.d + ', A_bn = ' + GeoWidget.fmt(BOLT[st.d][1], 2) + ' cm²)');
      out('n', R.n + ' bulông = ' + R.rows + ' hàng × 2 (F/[N]_tb = ' + GeoWidget.fmt(R.F / R.Ntb, 2) + ')');
      out('v', f1(R.vb) + ' kN/bulông (' + R.ntot + ' bulông) ≤ ' + f1(R.Nvb) + ' kN' + (R.vb <= R.Nvb ? ' ✓' : ' ✗'));
      out('hf', GeoWidget.fmt(R.hf, 1) + ' mm (Σl_w = ' + R.lw + ' mm, β_f·f_wf = ' + GeoWidget.fmt(BF * FWF, 0) + ' MPa)');
      out('ok', R.rows > 4 ? 'Quá nhiều hàng bulông: tăng đường kính, cấp bền hoặc chiều cao dầm' : R.vb > R.Nvb ? 'Bulông không đủ chịu cắt' : 'Bố trí được ✓');
    }
    var B = GeoWidget.board2d(ui, { bbox: [-400, 720, 1000, -620], axis: false, grid: false, ratio: 0.8, maxH: 520,
      hint: 'Trái: mặt cạnh nút (cột, bản bích, dầm), cặp lực F ở hai cánh. Phải: mặt bích nhìn chính diện với các hàng bulông (đỏ: chịu kéo). Đơn vị mm.', aria: 'Liên kết cứng dầm cột bằng bản bích bulông' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), h = st.h, tf = st.tf, hh = h / 2, tp = 20, ext = 100, g = 0.5;
      var sc = Math.min(1, 900 / (h + 2 * ext + 300)), y = function (v) { return v * sc; };
      // cột (cánh cột) và dầm, mặt cạnh
      M.poly([[-260, y(-hh - 300)], [-230, y(-hh - 300)], [-230, y(hh + 300)], [-260, y(hh + 300)]], { fill: C.fillPurple, color: C.text, width: 1 });
      M.poly([[-60, y(-hh - 300)], [-30, y(-hh - 300)], [-30, y(hh + 300)], [-60, y(hh + 300)]], { fill: C.fillPurple, color: C.text, width: 1 });
      M.line([-230, y(-hh - 300)], [-60, y(-hh - 300)], { color: C.muted, width: 1 }); M.text([-145, y(hh + 330)], 'cột', { color: C.muted, size: 12 });
      M.poly([[-30, y(-hh - ext)], [-30 + tp, y(-hh - ext)], [-30 + tp, y(hh + ext)], [-30, y(hh + ext)]], { fill: C.fillOrange, color: C.text, width: 1.2 });
      var x0 = -10, x1 = 330;
      M.poly([[x0, y(hh - tf)], [x1, y(hh - tf)], [x1, y(hh)], [x0, y(hh)]], { fill: C.fillBlue, color: C.text, width: 1.2 });
      M.poly([[x0, y(-hh)], [x1, y(-hh)], [x1, y(-hh + tf)], [x0, y(-hh + tf)]], { fill: C.fillBlue, color: C.text, width: 1.2 });
      M.poly([[x0, y(-hh + tf)], [x1, y(-hh + tf)], [x1, y(hh - tf)], [x0, y(hh - tf)]], { fill: C.fillBlue, opacity: 0.45, color: C.text, width: 1 });
      M.text([x1 - 50, y(0)], 'dầm', { color: C.muted, size: 12 });
      // bulông (mặt cạnh): đường ngang qua bản bích và cánh cột
      var rowsY = [];
      var pitch = 70;
      rowsY.push(hh + 50);                                       // hàng ngoài cánh kéo (bản bích kéo dài)
      for (var k = 1; k < R.rows; k++) rowsY.push(hh - tf - 50 - (k - 1) * pitch);
      var comp = -hh + tf + 50;
      rowsY.forEach(function (v) { M.line([-75, y(v)], [x0 + 15, y(v)], { color: C.red, width: 3 }); });
      M.line([-75, y(comp)], [x0 + 15, y(comp)], { color: C.text, width: 3 });
      // cặp lực ở cánh (lực dầm tác dụng lên liên kết)
      M.force([60, y(hh) + 28], [230, y(hh) + 28], 'F = ' + f1(R.F) + ' kN', { color: C.red, labelAt: [145, y(hh) + 62], fontSize: 12 });
      M.force([230, y(-hh) - 28], [60, y(-hh) - 28], 'F', { color: C.blue, labelAt: [145, y(-hh) - 62], fontSize: 12 });
      M.dim([x1, y(-hh + tf / 2)], [x1, y(hh - tf / 2)], '', [45, 0], { size: 11 });
      M.text([x1 + 65, y(0) + 22], 'h − t_f', { color: C.muted, size: 12, ax: 'left' });
      M.text([x1 + 65, y(0) - 22], '= ' + (h - tf) + ' mm', { color: C.muted, size: 12, ax: 'left' });
      // mặt bích nhìn chính diện
      var cx = 780, bp = st.bf + 40, gx = Math.min(bp - 70, Math.max(90, st.bf - 60));
      var top = hh + ext, bot = -hh - 30;
      M.poly([[cx - bp / 2 * sc, y(bot)], [cx + bp / 2 * sc, y(bot)], [cx + bp / 2 * sc, y(top)], [cx - bp / 2 * sc, y(top)]], { fill: C.fillOrange, color: C.text, width: 1.2 });
      M.poly([[cx - st.bf / 2 * sc, y(hh - tf)], [cx + st.bf / 2 * sc, y(hh - tf)], [cx + st.bf / 2 * sc, y(hh)], [cx - st.bf / 2 * sc, y(hh)]], { fill: C.fillBlue, color: C.text, width: 1 });
      M.poly([[cx - st.bf / 2 * sc, y(-hh)], [cx + st.bf / 2 * sc, y(-hh)], [cx + st.bf / 2 * sc, y(-hh + tf)], [cx - st.bf / 2 * sc, y(-hh + tf)]], { fill: C.fillBlue, color: C.text, width: 1 });
      M.line([cx, y(hh - tf)], [cx, y(-hh + tf)], { color: C.text, width: 2 });
      var r = Math.max(7, +st.d * 0.55) * sc;
      rowsY.concat([comp]).forEach(function (v, i) {
        [-1, 1].forEach(function (s) {
          board.create('circle', [[cx + s * gx / 2 * sc, y(v)], r], { fixed: true, highlight: false, strokeColor: i < rowsY.length ? C.red : C.text, strokeWidth: 2, fillColor: i < rowsY.length ? C.red : C.bg, fillOpacity: i < rowsY.length ? 0.35 : 1 });
        });
      });
      M.text([cx, y(top) + 35], 'mặt bích (' + R.n + ' + 2 bulông M' + st.d + ')', { size: 12 });
    }
    function redraw() { compute(); readouts(); if (B) B.build(draw); }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
