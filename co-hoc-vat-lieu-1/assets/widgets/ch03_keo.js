/* ch03_keo.js — Thí nghiệm kéo ảo: chọn vật liệu, kéo điểm trên đường cong, mẫu giãn theo. */
(function () {
  'use strict';
  var TEN = { thep: 'Thép dẻo (kéo)', nhom: 'Nhôm hợp kim (kéo)', gang: 'Gang xám (kéo)', betong: 'Bê tông (nén)', caosu: 'Cao su (kéo)' };
  var MAX = { thep: [0.26, 480], nhom: [0.12, 400], gang: [0.006, 200], betong: [0.0035, 40], caosu: [5, 12] };
  function vung(m, e) {
    if (m === 'thep') return e <= 0.00125 ? 'đàn hồi tuyến tính' : e <= 0.015 ? 'thềm chảy' : e <= 0.2 ? 'tái bền' : e < 0.26 - 1e-9 ? 'thắt cổ chai' : 'đứt';
    if (m === 'nhom') return e <= 0.0035 ? 'gần như tuyến tính' : e < 0.12 - 1e-9 ? 'chảy dẻo, không có thềm' : 'đứt';
    if (m === 'gang') return e < 0.006 - 1e-9 ? 'cong nhẹ, chưa đứt' : 'đứt giòn';
    if (m === 'betong') return e < 0.002 ? 'cong lên' : e < 0.0035 - 1e-9 ? 'đi ngang' : 'vỡ';
    return e < 5 - 1e-9 ? 'đàn hồi phi tuyến' : 'đứt';
  }
  GeoWidget.register('ch03_keo', function (ui, el) {
    var dau = { m: 'thep', p: 40, d: 10, L: 50 }, st = Object.assign({}, dau);
    var eps = function () { var x = MAX[st.m][0] * Math.pow(st.p / 100, st.m === 'thep' ? 3 : st.m === 'nhom' ? 2 : 1); return x; };
    var sig = function () { return VL.cong[st.m](Math.min(eps(), MAX[st.m][0])); };
    var sm = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(TEN).map(function (k) { return [k, TEN[k]]; }), onChange: function (v) { st.m = v; st.p = 40; dong(); ve(); } });
    var g = ui.group('Mẫu thử');
    var iE = ui.number({ label: 'Biến dạng ε (%)', value: 0, min: 0, max: 500, step: 0.01, onChange: function (v) { datE(v / 100); } }, g);
    var iD = ui.number({ label: 'Đường kính d (mm)', value: st.d, min: 2, max: 50, step: 1, onChange: function (v) { if (v > 0) st.d = v; ve(); } }, g);
    var iL = ui.number({ label: 'Chiều dài đo L₀ (mm)', value: st.L, min: 10, max: 500, step: 5, onChange: function (v) { if (v > 0) st.L = v; ve(); } }, g);
    var sl = ui.slider({ label: 'Tiến trình thí nghiệm', min: 0, max: 100, step: 0.1, value: st.p, decimals: 0, unit: '%', onInput: function (v) { st.p = v; dong(); ve(); } });
    function mu() { return st.m === 'thep' ? 3 : st.m === 'nhom' ? 2 : 1; }
    function datE(e) { if (!isFinite(e)) return; e = Math.max(0, Math.min(MAX[st.m][0], e)); st.p = 100 * Math.pow(e / MAX[st.m][0], 1 / mu()); sl.set(st.p); dong(); ve(); }
    function dong() { iE.value = +(eps() * 100).toFixed(4); iE.classList.remove('invalid'); }
    var row = ui.row();
    ui.button(row, '▶ Kéo đến đứt', function () { st.p = 0; chay = true; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); chay = false; sm.value = st.m; sl.set(st.p); iD.value = st.d; iL.value = st.L; B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var chay = false, last = null, PT = null;
    var out = ui.readout([['v', 'Giai đoạn'], ['e', 'Biến dạng ε'], ['s', 'Ứng suất σ'], ['dl', 'Độ giãn ΔL'], ['F', 'Lực F'], ['L', 'Chiều dài đo L']]);
    var B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-5.6, 10.6, 11.4, -3], aria: 'Mẫu kéo và đường cong ứng suất – biến dạng' });
    var X = function (e) { return 10 * e / MAX[st.m][0]; }, Y = function (s) { return 8.6 * s / MAX[st.m][1]; };
    function ve() {
      var e = eps(), s = sig(), A = Math.PI * st.d * st.d / 4, F = s * A, nen = st.m === 'betong';
      out('v', vung(st.m, e)); out('e', CO.s(e, 5) + ' = ' + CO.s(e * 100, 3) + '%');
      out('s', CO.s(s, 1) + ' MPa'); out('dl', CO.s(e * st.L, 3) + ' mm' + (nen ? ' (co)' : ''));
      out('F', CO.s(F / 1000, 2) + ' kN'); out('L', CO.s(st.L * (1 + (nen ? -e : e)), 2) + ' mm');
      PT && PT.setPositionDirectly(JXG.COORDS_BY_USER, [X(e), Y(s)]);
      B && B.board.update();
    }
    function draw(board, C) {
      var i;
      CO.draw(board, [[[0, 0], [10.7, 0]], [[0, 0], [0, 9.4]]], { color: C.text, width: 1.6 });
      CO.vach(board, 'x', 10, function () { return MAX[st.m][0] * 100; }, C.muted, { luoi: 8.6, off: 0.45, duoi: '%' }); CO.vach(board, 'y', 8.6, function () { return MAX[st.m][1]; }, C.muted, { luoi: 10, off: 0.15 });
      CO.text(board, [5, -1.35], 'biến dạng ε', C.muted, { fontSize: 13 });
      CO.text(board, [0.25, 10], 'σ (MPa)', C.muted, { fontSize: 13, anchorX: 'left' });
      var pts = function (den) { var L = [], k, x; for (k = 0; k <= 300; k++) { x = den * Math.pow(k / 300, 2.5); var v = VL.cong[st.m](Math.min(x, MAX[st.m][0])); L.push([X(x), Y(v)]); } return L; };
      CO.draw(board, function () { return [pts(MAX[st.m][0])]; }, { color: C.muted, width: 2 });
      CO.draw(board, function () { return [pts(Math.max(1e-9, eps()))]; }, { color: C.blue, width: 3.5 });
      var P = board.create('point', [X(eps()), Y(sig())], { name: '', size: 6, color: C.red, showInfobox: false });
      P.on('drag', function () { chay = false; var e = Math.max(0, Math.min(MAX[st.m][0], P.X() / 10 * MAX[st.m][0])); st.p = 100 * Math.pow(e / MAX[st.m][0], 1 / mu()); sl.set(st.p); dong(); ve(); });
      PT = P;
      /* mẫu thử: giãn phóng đại để nhìn thấy */
      var cx = -3.4, mauY = 4.6;
      var hinh = function () {
        var e = eps(), em = MAX[st.m][0], k = e / em, nen = st.m === 'betong';
        var h = 2.3 * (nen ? 1 - 0.12 * k : 1 + (st.m === 'thep' || st.m === 'nhom' ? 0.45 : st.m === 'caosu' ? 0.7 : 0.05) * k);
        var bw = nen ? 0.7 * (1 + 0.04 * k) : 0.42 * (st.m === 'caosu' ? 1 / Math.sqrt(1 + k * 2) : 1 - 0.12 * k);
        var c = st.m === 'thep' && e > 0.2 ? (e - 0.2) / 0.06 * 0.55 : 0, R = [], L = [], j;
        if (nen) return [[[cx - bw, mauY - h], [cx + bw, mauY - h], [cx + bw, mauY + h], [cx - bw, mauY + h], [cx - bw, mauY - h]]];
        R.push([cx + 0.95, mauY + h + 0.9], [cx + 0.95, mauY + h + 0.35]);
        for (j = 0; j <= 30; j++) { var y = h - 2 * h * j / 30, w = bw * (1 - c * Math.exp(-Math.pow(y / (0.28 * h), 2))); R.push([cx + w, mauY + y]); }
        R.push([cx + 0.95, mauY - h - 0.35], [cx + 0.95, mauY - h - 0.9]);
        for (j = R.length - 1; j >= 0; j--) L.push([2 * cx - R[j][0], R[j][1]]);
        return [R.concat(L, [R[0]])];
      };
      CO.draw(board, hinh, { color: C.text, fill: C.muted, opacity: 0.3, width: 2 });
      var dau = function (sg) { return function () { var h = hinh()[0], yy = sg > 0 ? Math.max.apply(null, h.map(function (p) { return p[1]; })) : Math.min.apply(null, h.map(function (p) { return p[1]; })); var nen = st.m === 'betong', l = 0.95; var a = [cx, yy + (nen ? sg * l : 0)], b = [cx, yy + (nen ? 0 : sg * l)]; return [[a, b]].concat(CO.shape.head(b, CO.sub(b, a), 0.32)); }; };
      CO.draw(board, dau(1), { color: C.blue, width: 3.5 }); CO.draw(board, dau(-1), { color: C.blue, width: 3.5 });
      CO.text(board, [cx, 9.9], function () { return st.m === 'betong' ? 'mẫu nén' : 'mẫu kéo'; }, C.text);
      CO.text(board, [cx, -1.35], 'phóng đại', C.muted, { fontSize: 12 });
    }
    B.build(draw); dong(); ve();
    ui.loop(function () { if (!chay) return; var now = Date.now(), d = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; st.p = Math.min(100, st.p + 14 * d); if (st.p >= 100) { chay = false; last = null; } sl.set(st.p); dong(); ve(); });
    el.__debug = function () { return st; };
  });
})();
