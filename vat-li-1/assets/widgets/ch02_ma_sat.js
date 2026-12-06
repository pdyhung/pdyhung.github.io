/* ch02_ma_sat.js — Kéo hộp bằng lực F (hợp góc φ với mặt ngang): ma sát nghỉ f = F cosφ khi F cosφ ≤ μs·N, sau đó ma sát trượt μk·N. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_ma_sat', function (ui, el) {
    var D0 = { m: 5, ms: 0.5, mk: 0.4, ph: 0, F: 15 };
    var st = { m: D0.m, ms: D0.ms, mk: D0.mk, ph: D0.ph, F: D0.F, playing: false, last: 0 }, FMAX = 100;
    function N() { return Math.max(0, st.m * G - st.F * Math.sin(st.ph * RAD)); }
    function fsmax() { return st.ms * N(); }
    function fxx(F) { var n = Math.max(0, st.m * G - F * Math.sin(st.ph * RAD)), p = F * Math.cos(st.ph * RAD); return p <= st.ms * n + 1e-9 ? p : st.mk * n; }
    function moving() { return st.F * Math.cos(st.ph * RAD) > fsmax() + 1e-9; }
    function fnow() { return fxx(st.F); }
    function acc() { return moving() ? (st.F * Math.cos(st.ph * RAD) - st.mk * N()) / st.m : 0; }
    function ymax() { return Math.max(1, st.ms * st.m * G * 1.25, st.F * Math.cos(st.ph * RAD) * 0.3); }
    var sm = ui.slider({ label: 'Khối lượng hộp m', min: 1, max: 20, step: 0.5, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; fit(); refresh(); } });
    var sms = ui.slider({ label: 'Hệ số ma sát nghỉ μₛ', min: 0.1, max: 1, step: 0.05, value: st.ms, decimals: 2, onInput: function (v) { st.ms = v; if (st.mk > v) { st.mk = v; smk.set(v); } fit(); refresh(); } });
    var smk = ui.slider({ label: 'Hệ số ma sát trượt μₖ', min: 0.05, max: 1, step: 0.05, value: st.mk, decimals: 2, onInput: function (v) { st.mk = Math.min(v, st.ms); if (st.mk !== v) smk.set(st.mk); refresh(); } });
    var sph = ui.slider({ label: 'Góc kéo φ so với mặt ngang', min: 0, max: 60, step: 1, value: st.ph, decimals: 0, unit: '°', onInput: function (v) { st.ph = v; fit(); refresh(); } });
    var sF = ui.slider({ label: 'Lực kéo F', min: 0, max: FMAX, step: 0.5, value: st.F, decimals: 1, unit: 'N', onInput: function (v) { st.F = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Tăng dần F', function () { st.F = 0; st.playing = true; st.last = 0; sF.set(0); });
    ui.button(row, '↺ Đặt lại', function () { st.m = D0.m; st.ms = D0.ms; st.mk = D0.mk; st.ph = D0.ph; st.F = D0.F; st.playing = false; sm.set(D0.m); sms.set(D0.ms); smk.set(D0.mk); sph.set(D0.ph); sF.set(D0.F); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['N', 'Phản lực pháp tuyến N'], ['fs', 'Ma sát nghỉ cực đại μₛN'], ['fk', 'Ma sát trượt μₖN'], ['f', 'Lực ma sát hiện tại f'], ['st', 'Trạng thái'], ['a', 'Gia tốc a'], ['F0', 'F tối thiểu để bắt đầu trượt'], ['th', 'Góc nghiêng bắt đầu trượt: tanθ = μₛ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 14, 105, -2], axis: true, grid: false, keepAspect: false, ratio: 0.6, maxH: 400, aria: 'Đồ thị lực ma sát f theo lực kéo F', hint: 'Đồ thị f–F: đường thẳng f = F cosφ rồi gấp xuống mức ma sát trượt · Bấm ▶ để tăng F' });
    function fit() { if (B && B.board) { var y = ymax(); B.board.setBoundingBox([-0.12 * FMAX, 1.3 * y, 1.05 * FMAX, -0.2 * y], false); } }
    function refresh() {
      out('N', f(N()) + ' N'); out('fs', f(fsmax()) + ' N'); out('fk', f(st.mk * N()) + ' N'); out('f', f(fnow()) + ' N');
      out('st', N() <= 0 ? 'hộp bị nhấc khỏi mặt sàn' : (moving() ? 'đang trượt (ma sát trượt)' : 'đứng yên (ma sát nghỉ)'));
      out('a', f(acc()) + ' m/s²'); out('F0', f(st.ms * st.m * G / (Math.cos(st.ph * RAD) + st.ms * Math.sin(st.ph * RAD))) + ' N'); out('th', f(Math.atan(st.ms) / RAD) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (F) { return fxx(F); }, 0, FMAX], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (F) { return F * Math.cos(st.ph * RAD); }, 0, FMAX], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false });
      board.create('line', [[0, function () { return fsmax(); }], [1, function () { return fsmax(); }]], { strokeColor: C.orange, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      board.create('line', [[0, function () { return st.mk * N(); }], [1, function () { return st.mk * N(); }]], { strokeColor: C.green, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      txt(board, 0.5 * FMAX, function () { return fsmax() + ymax() * 0.04; }, 'μₛN (ma sát nghỉ cực đại)', C.orange, 12);
      txt(board, 0.62 * FMAX, function () { return st.mk * N() - ymax() * 0.12; }, 'μₖN (ma sát trượt)', C.green, 12);
      txt(board, 2, function () { return 1.22 * ymax(); }, 'f (N)', C.muted, 12); txt(board, 0.93 * FMAX, function () { return 0.1 * ymax(); }, 'F (N)', C.muted, 12);
      board.create('point', [function () { return st.F; }, fnow], { name: '', size: 6, color: C.red, fixed: true, highlight: false });
      fit(); refresh();
    }
    if (B) { B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.F = Math.min(FMAX, st.F + 12 * (now - st.last) / 1000); st.last = now; sF.set(st.F);
        if (st.F >= FMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, ms: st.ms, mk: st.mk, ph: st.ph, F: st.F, N: N(), f: fnow(), moving: moving(), a: acc() }; };
  });
})();
