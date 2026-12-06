/* ch05_phan_xa.js — Phản xạ trên gương phẳng: định luật phản xạ và ảnh của vật.
   Gương đặt tại x = 0 (đường thẳng đứng), vật mũi tên ở x = −d, ảnh đối xứng ở x = +d. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var DEG = 180 / Math.PI;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  GeoWidget.register('ch05_phan_xa', function (ui, el) {
    var D0 = { d: 3, h: 1.5, ym: 0 };
    var st = { d: D0.d, h: D0.h, ym: D0.ym, diffuse: false };
    function inc() { return Math.atan2(Math.abs(st.h - st.ym), st.d) * DEG; }
    var s1 = ui.slider({ label: 'Khoảng cách vật – gương d', min: 0.5, max: 6, step: 0.1, value: st.d, decimals: 1, unit: 'm', onInput: function (v) { st.d = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Chiều cao vật h', min: 0.2, max: 3, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; refresh(); } });
    var s3 = ui.slider({ label: 'Độ cao điểm tới trên gương', min: -2, max: 2, step: 0.1, value: st.ym, decimals: 1, unit: 'm', onInput: function (v) { st.ym = v; refresh(); } });
    ui.checkbox('Bề mặt nhám (phản xạ khuếch tán)', false, function (v) { st.diffuse = v; refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.d = D0.d; st.h = D0.h; st.ym = D0.ym; s1.set(D0.d); s2.set(D0.h); s3.set(D0.ym); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['i', 'Góc tới i'], ['ir', "Góc phản xạ i′"], ['dev', 'Góc giữa tia tới và tia phản xạ (2i)'], ['lech', 'Góc lệch của tia (180° − 2i)'], ['dimg', 'Ảnh cách gương'], ['dtot', 'Khoảng cách vật – ảnh'], ['himg', 'Chiều cao ảnh'], ['type', 'Tính chất ảnh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 4, 8, -4], axis: false, grid: false, aria: 'Tia sáng phản xạ trên gương phẳng và ảnh ảo của vật', hint: 'Đổi d, h và điểm tới · Cuộn để phóng to' });
    function fit() { var w = Math.max(2 * st.d + 3, 8); fitTo(B, -w / 2, 4, w / 2, -4); }
    function refresh() {
      var i = inc();
      if (st.diffuse) {
        out('i', 'tia tới: ' + f(i, 2) + '° (so với pháp tuyến tại điểm tới)'); out('ir', 'mỗi điểm nhỏ vẫn có i′ = i, nhưng pháp tuyến mỗi điểm một khác');
        out('dev', '–'); out('lech', '–'); out('dimg', 'không có ảnh rõ nét'); out('dtot', '–'); out('himg', '–'); out('type', 'phản xạ khuếch tán: ánh sáng tỏa mọi hướng');
      } else {
        out('i', f(i, 2) + '°'); out('ir', f(i, 2) + '°'); out('dev', f(2 * i, 2) + '°'); out('lech', f(180 - 2 * i, 2) + '°');
        out('dimg', f(st.d, 2) + ' m (sau gương)'); out('dtot', f(2 * st.d, 2) + ' m'); out('himg', f(st.h, 2) + ' m (bằng vật)'); out('type', 'ảnh ảo, cùng chiều, bằng vật, đối xứng qua gương');
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var sg = function () { return st.h - st.ym >= 0 ? 1 : -1; };
      for (var k = -3.4; k <= 3.5; k += 0.5) (function (y) {
        board.create('segment', [[0, y], [0.25, y - 0.25]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      })(k);
      board.create('segment', [[0, -3.5], [0, 3.5]], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[function () { return -st.d - 1; }, 0], [function () { return st.d + 1; }, 0]], { strokeColor: C.border || C.muted, strokeWidth: 1, dash: 3, fixed: true, highlight: false, visible: false });
      var M = [0, function () { return st.ym; }];
      /* pháp tuyến */
      board.create('segment', [[function () { return -st.d - 0.6; }, function () { return st.ym; }], [1.2, function () { return st.ym; }]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('text', [function () { return -st.d - 0.6; }, function () { return st.ym + 0.18; }, 'pháp tuyến'], { color: C.muted, fontSize: 12, fixed: true });
      /* vật */
      board.create('arrow', [[function () { return -st.d; }, 0], [function () { return -st.d; }, function () { return st.h; }]], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      board.create('text', [function () { return -st.d - 0.35; }, -0.4, 'vật'], { color: C.blue, fontSize: 13, fixed: true });
      /* ảnh */
      board.create('arrow', [[function () { return st.d; }, 0], [function () { return st.d; }, function () { return st.h; }]], { strokeColor: C.orange, strokeWidth: 5, dash: 2, fixed: true, highlight: false, visible: function () { return !st.diffuse; } });
      board.create('text', [function () { return st.d - 0.3; }, -0.4, 'ảnh ảo'], { color: C.orange, fontSize: 13, fixed: true, visible: function () { return !st.diffuse; } });
      /* tia tới */
      board.create('segment', [[function () { return -st.d; }, function () { return st.h; }], M], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      /* tia phản xạ (đối xứng) và phần kéo dài phía sau gương */
      board.create('arrow', [M, [function () { return -st.d; }, function () { return 2 * st.ym - st.h; }]], { strokeColor: C.red, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return !st.diffuse; } });
      board.create('segment', [M, [function () { return st.d; }, function () { return st.h; }]], { strokeColor: C.red, strokeWidth: 2, dash: 2, fixed: true, highlight: false, visible: function () { return !st.diffuse; } });
      board.create('text', [function () { return -st.d * 0.5 - 0.1; }, function () { return st.ym + sg() * 0.45; }, 'i'], { color: C.green, fontSize: 15, fixed: true, visible: function () { return !st.diffuse; } });
      board.create('text', [function () { return -st.d * 0.5 - 0.1; }, function () { return st.ym - sg() * 0.65; }, 'i′'], { color: C.red, fontSize: 15, fixed: true, visible: function () { return !st.diffuse; } });
      /* khuếch tán */
      [-65, -35, -10, 20, 50].forEach(function (a) {
        board.create('arrow', [M, [function () { return -2.6 * Math.cos(a / DEG); }, function () { return st.ym + 2.6 * Math.sin(a / DEG); }]], { strokeColor: C.red, strokeWidth: 2, fixed: true, highlight: false, visible: function () { return st.diffuse; } });
      });
      board.create('point', M, { name: '', size: 4, color: C.text, fixed: true });
      fit(); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { d: st.d, h: st.h, ym: st.ym, i: inc(), diffuse: st.diffuse }; };
  });
})();
