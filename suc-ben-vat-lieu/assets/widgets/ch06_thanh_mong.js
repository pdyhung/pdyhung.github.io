(function () {
  'use strict';
  /* Dòng cắt trong dầm chữ I và chữ U thành mỏng (kích thước theo đường trung bình, mm); tâm cắt chữ U */
  var DEF = { I: { V: 80, b: 150, h: 300, tf: 10, tw: 8 }, U: { V: 50, b: 80, h: 200, tf: 8, tw: 8 } };
  GeoWidget.register('ch06_thanh_mong', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var m0 = cfg.mode === 'U' ? 'U' : 'I';
    var st = Object.assign({ m: m0 }, DEF[m0]);
    var sel = ui.select({ label: 'Mặt cắt', value: st.m, options: [['I', 'Chữ I (cánh dày 10, bụng dày 8)'], ['U', 'Chữ U (thành dày đều 8)']], onChange: function (v) { st = Object.assign({ m: v }, DEF[v]); setAll(); redraw(); } });
    var sV = ui.slider({ label: 'Lực cắt V', min: 5, max: 200, step: 1, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    var sb = ui.slider({ label: 'Bề rộng cánh b', min: 40, max: 250, step: 5, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    var sh = ui.slider({ label: 'Chiều cao bụng h', min: 100, max: 400, step: 10, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    function setAll() { sV.set(st.V); sb.set(st.b); sh.set(st.h); sel.value = st.m; }
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({ m: m0 }, DEF[m0]); setAll(); redraw(); }, 'btn secondary');
    var out = ui.readout([['I', 'Mômen quán tính I'], ['f', 'Cánh tại chỗ nối: q; τ'], ['w', 'Bụng tại trục trung hòa: q; τ'], ['e', st.m === 'U' || cfg.sc ? 'Lực mỗi cánh F; tâm cắt e' : 'Tâm cắt']]);
    var B = GeoWidget.board2d(ui, { bbox: [-260, 260, 260, -260], axis: false, grid: false, keepAspect: true, ratio: 0.85, maxH: 420,
      hint: 'Đường cam: độ lớn dòng cắt dọc theo thành. Mũi tên: chiều dòng cắt', aria: 'Dòng cắt trong mặt cắt thành mỏng' });
    function calc() {
      var V = st.V * 1e3, b = st.b, h = st.h, tf = st.tf, tw = st.tw, U = st.m === 'U';
      var I = tw * h * h * h / 12 + 2 * b * tf * h * h / 4;
      var bf = U ? b : b / 2, qf = V * bf * tf * h / 2 / I, qj = U ? qf : 2 * qf, qna = V * (b * tf * h / 2 + tw * h * h / 8) / I;
      var F = U ? V * b * b * h * tf / (4 * I) : 0, e = U ? b * b * h * h * tf / (4 * I) : 0;
      return { I: I, qf: qf, qj: qj, qna: qna, F: F, e: e, U: U };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), b = st.b, h = st.h, U = r.U, s = 400 / Math.max(h + 60, (U ? b + 80 : b) * 1.2, 300);
      var X = function (x) { return (U ? x - b / 2 + 20 : x) * s; }, Y = function (y) { return y * s; }, kq = 70 / Math.max(r.qna, 1e-9), i;
      var x0 = U ? 0 : -b / 2, x1 = U ? b : b / 2;
      M.line([X(x0), Y(h / 2)], [X(x1), Y(h / 2)], { color: C.text, width: st.tf * s * 0.6 + 1 });
      M.line([X(x0), Y(-h / 2)], [X(x1), Y(-h / 2)], { color: C.text, width: st.tf * s * 0.6 + 1 });
      M.line([X(0), Y(-h / 2)], [X(0), Y(h / 2)], { color: C.text, width: st.tw * s * 0.6 + 1 });
      var curve = function (pts) { board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false }); };
      /* bụng: vẽ q về phía trái */
      var wp = [];
      for (i = 0; i <= 40; i++) { var y = -h / 2 + h * i / 40, q = st.V * 1e3 * (st.b * st.tf * h / 2 + st.tw * (h * h / 4 - y * y) / 2) / r.I; wp.push([X(0) - q * kq * s / s * 1, Y(y)]); }
      curve([[X(0), Y(-h / 2)]].concat(wp).concat([[X(0), Y(h / 2)]]));
      /* cánh: q tuyến tính từ mép tự do, vẽ phía ngoài */
      [1, -1].forEach(function (sg) {
        var ends = U ? [x1] : [x0, x1];
        ends.forEach(function (xe) { curve([[X(xe), Y(sg * h / 2)], [X(xe), Y(sg * h / 2)], [X(0), Y(sg * h / 2) + sg * r.qf * kq], [X(0), Y(sg * h / 2)]]); });
      });
      /* mũi tên chiều dòng: cánh trên chảy vào bụng, bụng chảy xuống, cánh dưới chảy ra */
      var arr = function (a, c) { board.create('arrow', [a, c], { strokeColor: C.red, strokeWidth: 2, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false }); };
      var xf = U ? [x1 * 0.6] : [x0 * 0.6, x1 * 0.6];
      xf.forEach(function (x) { var d = x > 0 ? -1 : 1; arr([X(x), Y(h / 2) - 14], [X(x + d * 25), Y(h / 2) - 14]); arr([X(x + d * 25), Y(-h / 2) + 14], [X(x), Y(-h / 2) + 14]); });
      arr([X(0) + 14, Y(30)], [X(0) + 14, Y(-30)]);
      if (U) {
        M.force([X(b / 2 + 30), Y(h / 2) + 34], [X(b / 2 - 30), Y(h / 2) + 34], 'F', { color: C.purple || C.blue, lx: 0, ly: 18, fontSize: 13 });
        M.force([X(b / 2 - 30), Y(-h / 2) - 34], [X(b / 2 + 30), Y(-h / 2) - 34], 'F', { color: C.purple || C.blue, lx: 0, ly: -18, fontSize: 13 });
        if (cfg.sc || true) { M.dot([X(-r.e), 0], { color: C.red, size: 5 }); M.text([X(-r.e), -18], 'S', { color: C.red, size: 14 }); M.dim([X(-r.e), Y(-h / 2) - 60], [X(0), Y(-h / 2) - 60], 'e = ' + GeoWidget.fmt(r.e, 1), [0, 0], { size: 12, ty: -14 }); }
      }
    }
    function redraw() {
      var r = calc();
      out('I', GeoWidget.fmt(r.I / 1e6, 2) + '·10⁶ mm⁴');
      out('f', GeoWidget.fmt(r.qf, 1) + ' N/mm; ' + GeoWidget.fmt(r.qf / st.tf, 1) + ' MPa' + (r.U ? '' : ' (bụng tại chỗ nối: ' + GeoWidget.fmt(r.qj / st.tw, 1) + ' MPa)'));
      out('w', GeoWidget.fmt(r.qna, 1) + ' N/mm; ' + GeoWidget.fmt(r.qna / st.tw, 1) + ' MPa');
      out('e', r.U ? 'F = ' + GeoWidget.fmt(r.F / 1e3, 2) + ' kN; e = ' + GeoWidget.fmt(r.e, 1) + ' mm từ bụng' : 'trùng trọng tâm (hai trục đối xứng)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
