/* ch02 bài 6: ứng suất hàn (ứng suất dư) trong bản thép có đường hàn dọc.
   Mô hình đơn giản: vùng sát đường hàn chịu kéo bằng f_y trên bề rộng tổng w_t, phần còn lại chịu nén đều σ_c;
   cân bằng lực trên mặt cắt ngang: f_y w_t = σ_c (b − w_t). Phần dưới: ứng suất nhiệt khi bị ngăn giãn nở σ = k E α ΔT ≤ f_y. */
(function () {
  'use strict';
  GeoWidget.register('ch02_ung_suat_du', function (ui, el) {
    var L = GeoWidget.ch02, S = GeoWidget.Steel, fmt = GeoWidget.fmt, ALPHA = 12e-6;
    var D = { mode: 'giua', grade: 'CCT38', b: 300, wt: 60, sa: 0, dT: 100, k: 1 };
    var st = Object.assign({}, D), ctl = {};
    var sM = ui.select({ label: 'Vị trí đường hàn', value: st.mode, options: [['giua', 'Một đường hàn giữa bản (cánh dầm chữ I)'], ['mep', 'Hai đường hàn ở hai mép (bản của tiết diện hộp)']], onChange: function (v) { st.mode = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Bề rộng bản b', min: 100, max: 600, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.wt = ui.slider({ label: 'Tổng bề rộng vùng kéo w_t', min: 10, max: 200, step: 2, value: st.wt, unit: 'mm', onInput: function (v) { st.wt = v; redraw(); } });
    ctl.sa = ui.slider({ label: 'Ứng suất nén do tải σ_tải', min: 0, max: 240, step: 5, value: st.sa, unit: 'MPa', onInput: function (v) { st.sa = v; redraw(); } });
    ctl.dT = ui.slider({ label: 'Độ tăng nhiệt ΔT của dải bị ngăn giãn nở', min: 0, max: 600, step: 5, value: st.dT, unit: '°C', onInput: function (v) { st.dT = v; redraw(); } });
    ctl.k = ui.slider({ label: 'Mức độ ngăn cản k (0: tự do, 1: ngàm hoàn toàn)', min: 0, max: 1, step: 0.05, value: st.k, decimals: 2, onInput: function (v) { st.k = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (q) { ctl[q].set(st[q]); }); sM.value = st.mode; sG.value = st.grade; redraw(); }, 'btn secondary');
    var out = ui.readout([['c', 'Ứng suất nén dư σ_c = f_y w_t/(b − w_t)'], ['bal', 'Kiểm tra cân bằng lực (trên 1 mm chiều dày)'], ['y', 'Vùng nén bắt đầu chảy khi σ_tải bằng'], ['th', 'Ứng suất nhiệt k E α ΔT (≤ f_y)'], ['dTy', 'ΔT làm thép chảy (k = 1)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-350, 250, 350, -250], axis: false, grid: false, ratio: 0.62, maxH: 430,
      hint: 'Trên: mặt bằng bản và đường hàn · dưới: biểu đồ ứng suất dư dọc trên mặt cắt ngang (cam: kéo, xanh: nén)', aria: 'Phân bố ứng suất dư trong bản thép hàn' });
    var r = {};
    function calc() {
      var g = S.grade(st.grade), fy = g.fy, wt = Math.min(st.wt, st.b * 0.6), sc = fy * wt / (st.b - wt);
      var th = Math.min(st.k * S.E * ALPHA * st.dT, fy);
      r = { fy: fy, wt: wt, sc: sc, Ft: fy * wt, Fc: sc * (st.b - wt), sy: fy - sc, th: th, dTy: fy / (S.E * ALPHA) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), hb = st.b / 2, yP = 120, k = 100 / r.fy, w = r.wt;
      M.poly([[-hb, yP - 40], [hb, yP - 40], [hb, yP + 40], [-hb, yP + 40]], { fill: C.bg, color: C.text });
      var welds = st.mode === 'giua' ? [0] : [-hb + 4, hb - 4];
      welds.forEach(function (x) { M.line([x, yP - 40], [x, yP + 40], { color: C.orange, width: 6 }); });
      M.text([0, yP + 56], st.mode === 'giua' ? 'đường hàn dọc ở giữa bản' : 'đường hàn dọc ở hai mép', { color: C.orange, size: 13 });
      // biểu đồ: trục ngang = bề rộng, trục đứng = ứng suất
      var y0 = -60;
      M.line([-hb - 20, y0], [hb + 20, y0], { color: C.muted, width: 1 });
      var zones = st.mode === 'giua' ? [[-w / 2, w / 2]] : [[-hb, -hb + w / 2], [hb - w / 2, hb]];
      zones.forEach(function (z) { M.poly([[z[0], y0], [z[1], y0], [z[1], y0 + k * r.fy], [z[0], y0 + k * r.fy]], { fill: C.fillOrange, color: C.orange, width: 1.5 }); });
      var comp = st.mode === 'giua' ? [[-hb, -w / 2], [w / 2, hb]] : [[-hb + w / 2, hb - w / 2]];
      comp.forEach(function (z) { M.poly([[z[0], y0], [z[1], y0], [z[1], y0 - k * r.sc], [z[0], y0 - k * r.sc]], { fill: C.fillBlue, color: C.blue, width: 1.5 }); });
      M.text([st.mode === 'giua' ? 0 : hb - w / 4, y0 + k * r.fy + 14], '+f_y = ' + r.fy, { color: C.orange, size: 13 });
      M.text([st.mode === 'giua' ? -hb / 2 - w / 4 : 0, y0 - k * r.sc - 16], '−σ_c = −' + fmt(r.sc, 1), { color: C.blue, size: 13 });
      if (st.sa > 0) {
        var ys = y0 - k * (r.sc + st.sa);
        M.line([-hb, ys], [hb, ys], { color: st.sa >= r.sy ? C.red : C.purple, width: 2, dash: 2 });
        M.text([hb + 8, ys], 'σ_c + σ_tải = ' + fmt(r.sc + st.sa, 0), { color: st.sa >= r.sy ? C.red : C.purple, size: 12, ax: 'left' });
      }
      M.text([-hb - 26, y0], 'σ', { color: C.muted, size: 13, ax: 'right' });
    }
    function redraw() {
      calc();
      out('c', fmt(r.sc, 1) + ' MPa (f_y = ' + r.fy + ' MPa' + (r.wt < st.wt ? ', w_t giới hạn 0,6b' : '') + ')');
      out('bal', 'kéo ' + fmt(r.Ft / 1000, 2) + ' kN = nén ' + fmt(r.Fc / 1000, 2) + ' kN ✓');
      out('y', fmt(r.sy, 1) + ' MPa = f_y − σ_c' + (st.sa > 0 ? (st.sa >= r.sy ? ' → vùng nén đã chảy' : ' → chưa chảy') : ''));
      out('th', fmt(r.th, 1) + ' MPa' + (st.k * S.E * ALPHA * st.dT > r.fy ? ' (đã chạm f_y: dải bị nén dẻo)' : ''));
      out('dTy', fmt(r.dTy, 1) + ' °C');
      L.view(ui, B, [-st.b / 2 - 60, 190, st.b / 2 + 150, -230], 0.62, 430, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
