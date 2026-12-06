/* ch02_mat_nghieng.js — Vật trên mặt phẳng nghiêng: giản đồ lực tự do, phân tích P thành mg sinθ và mg cosθ. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function hp(board, x, y) { return board.create('point', [x, y], { visible: false, name: '', fixed: true, withLabel: false }); }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_mat_nghieng', function (ui, el) {
    var D0 = { th: 30, m: 2, mu: 0 };
    var st = { th: D0.th, m: D0.m, mu: D0.mu, comp: true, t: 0, playing: false, last: 0 };
    var L = 9, S0 = 6.5, SMIN = 1.6;
    function W() { return st.m * G; }
    function Ppar() { return W() * Math.sin(st.th * RAD); }
    function Pper() { return W() * Math.cos(st.th * RAD); }
    function fmax() { return st.mu * Pper(); }
    function slides() { return Ppar() > fmax() + 1e-9; }
    function fr() { return slides() ? fmax() : Ppar(); }
    function acc() { return slides() ? (Ppar() - fmax()) / st.m : 0; }
    function sPos() { return Math.max(SMIN, S0 - 0.5 * acc() * st.t * st.t * 0.4); }
    var sth = ui.slider({ label: 'Góc nghiêng θ', min: 0, max: 60, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; stopAnim(); fit(); refresh(); } });
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.5, max: 10, step: 0.5, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; stopAnim(); refresh(); } });
    var smu = ui.slider({ label: 'Hệ số ma sát μ', min: 0, max: 1, step: 0.05, value: st.mu, decimals: 2, onInput: function (v) { st.mu = v; stopAnim(); refresh(); } });
    ui.checkbox('Hiện hai thành phần của trọng lực', st.comp, function (c) { st.comp = c; if (B) B.build(draw); });
    var row = ui.row();
    ui.button(row, '▶ Thả vật', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.th = D0.th; st.m = D0.m; st.mu = D0.mu; sth.set(D0.th); sm.set(D0.m); smu.set(D0.mu); stopAnim(); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['W', 'Trọng lực P = mg'], ['par', 'Thành phần dọc mặt nghiêng mg sinθ'], ['per', 'Thành phần vuông góc mg cosθ'], ['N', 'Phản lực pháp tuyến N'], ['f', 'Lực ma sát f'], ['F', 'Hợp lực dọc mặt nghiêng'], ['a', 'Gia tốc a'], ['st', 'Trạng thái']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 9, 12, -1], axis: false, grid: false, aria: 'Vật trên mặt phẳng nghiêng với các lực: trọng lực, phản lực pháp tuyến, ma sát', hint: 'Đổi góc, khối lượng, hệ số ma sát rồi bấm ▶ Thả vật · Mũi tên vẽ cùng tỉ lệ' });
    function stopAnim() { st.t = 0; st.playing = false; }
    function fit() { fitBox(B, -2, 12, 3.6); }
    function u() { return [Math.cos(st.th * RAD), Math.sin(st.th * RAD)]; }
    function n() { return [-Math.sin(st.th * RAD), Math.cos(st.th * RAD)]; }
    function cx() { var a = u(), b = n(), s = sPos(); return L * 0 + s * a[0] + 0.65 * b[0]; }
    function cy() { var a = u(), b = n(), s = sPos(); return s * a[1] + 0.65 * b[1]; }
    function k() { return 2.4 / W(); }
    function refresh() {
      out('W', f(W()) + ' N'); out('par', f(Ppar()) + ' N'); out('per', f(Pper()) + ' N'); out('N', f(Pper()) + ' N');
      out('f', f(fr()) + ' N'); out('F', f(Ppar() - fr()) + ' N'); out('a', f(acc()) + ' m/s²');
      out('st', slides() ? 'trượt xuống' : (st.th === 0 ? 'nằm yên trên mặt ngang' : 'đứng yên (ma sát nghỉ giữ lại)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var tx = function () { return L * Math.cos(st.th * RAD); }, ty = function () { return L * Math.sin(st.th * RAD); };
      board.create('polygon', [[0, 0], [tx, 0], [tx, ty]], { fillColor: C.fillPurple, borders: { strokeColor: C.muted, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('arc', [hp(board, 0, 0), hp(board, 1.4, 0), hp(board, function () { return 1.4 * Math.cos(st.th * RAD); }, function () { return 1.4 * Math.sin(st.th * RAD); })], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false });
      txt(board, 1.6, 0.18, function () { return 'θ = ' + f(st.th) + '°'; }, C.muted, 13);
      var sq = function (i) {
        return [function () { var a = u(), b = n(), s = sPos(); return s * a[0] + (i === 1 || i === 2 ? 1.3 : 0) * b[0] + (i === 0 || i === 1 ? -0.65 : 0.65) * a[0]; },
          function () { var a = u(), b = n(), s = sPos(); return s * a[1] + (i === 1 || i === 2 ? 1.3 : 0) * b[1] + (i === 0 || i === 1 ? -0.65 : 0.65) * a[1]; }];
      };
      board.create('polygon', [sq(0), sq(1), sq(2), sq(3)], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      var O = [cx, cy];
      arr(board, O, [function () { return cx(); }, function () { return cy() - k() * W(); }], C.red, 4);
      txt(board, function () { return cx() + 0.2; }, function () { return cy() - k() * W() * 0.9; }, 'P = mg', C.red, 13);
      arr(board, O, [function () { return cx() + n()[0] * k() * Pper(); }, function () { return cy() + n()[1] * k() * Pper(); }], C.green, 4);
      txt(board, function () { return cx() + n()[0] * k() * Pper() + 0.1; }, function () { return cy() + n()[1] * k() * Pper() + 0.1; }, 'N', C.green, 13);
      arr(board, O, [function () { return cx() + u()[0] * k() * fr(); }, function () { return cy() + u()[1] * k() * fr() + 0.001; }], C.orange, 4);
      txt(board, function () { return cx() + u()[0] * k() * fr() + 0.1; }, function () { return cy() + u()[1] * k() * fr() + 0.2; }, function () { return fr() > 0.01 ? 'f' : ''; }, C.orange, 13);
      arr(board, O, [function () { return cx() - u()[0] * k() * Ppar(); }, function () { return cy() - u()[1] * k() * Ppar() + 0.001; }], C.purple, 3, 2, function () { return st.comp; });
      arr(board, [function () { return cx() - u()[0] * k() * Ppar(); }, function () { return cy() - u()[1] * k() * Ppar(); }], [function () { return cx() - u()[0] * k() * Ppar() - n()[0] * k() * Pper(); }, function () { return cy() - u()[1] * k() * Ppar() - n()[1] * k() * Pper(); }], C.purple, 3, 2, function () { return st.comp; });
      if (st.comp) txt(board, function () { return cx() - u()[0] * k() * Ppar() - 1.7; }, function () { return cy() - u()[1] * k() * Ppar() + 0.1; }, 'mg sinθ', C.purple, 12);
      if (st.comp) txt(board, function () { return cx() - u()[0] * k() * Ppar() - n()[0] * k() * Pper() * 0.5 - 1.7; }, function () { return cy() - u()[1] * k() * Ppar() - n()[1] * k() * Pper() * 0.5 - 0.4; }, 'mg cosθ', C.purple, 12);
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t += (now - st.last) / 1000; st.last = now;
        if (sPos() <= SMIN + 1e-9 || !slides()) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { th: st.th, m: st.m, mu: st.mu, W: W(), par: Ppar(), per: Pper(), f: fr(), a: acc() }; };
  });
})();
