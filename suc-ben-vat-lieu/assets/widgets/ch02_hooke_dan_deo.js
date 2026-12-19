(function () {
  'use strict';
  /* Vật liệu đàn hồi – dẻo lý tưởng: chất tải tới ε_max, dỡ tải song song đường đàn hồi, chất tải lại */
  GeoWidget.register('ch02_hooke_dan_deo', function (ui, el) {
    var E = 200000, sY = 250, eY = sY / E;
    var D = { em: 4, state: 'tai' };           // em: ‰
    var st = Object.assign({}, D);
    var sE = ui.slider({ label: 'Kéo tới ε_max', min: 0, max: 10, step: 0.05, value: st.em, decimals: 2, unit: '‰', onInput: function (v) { st.em = v; st.state = 'tai'; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Dỡ tải', function () { st.state = 'do'; redraw(); }, 'chip');
    ui.button(row, 'Chất tải lại', function () { st.state = 'lai'; redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sE.set(st.em); redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'Ứng suất lớn nhất đạt được'], ['ed', 'Biến dạng dư sau dỡ tải'], ['st', 'Trạng thái'], ['dl', 'Thanh dài 2 m còn dãn thêm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.0008, 300, 0.0108, -40], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 400,
      hint: 'Xanh: chất tải; cam: dỡ tải (song song đoạn đàn hồi); tím: chất tải lại', aria: 'Biểu đồ chất tải và dỡ tải của vật liệu đàn hồi dẻo' });
    function calc() { var e = st.em / 1000, s = Math.min(E * e, sY), ed = Math.max(0, e - eY); return { e: e, s: s, ed: ed }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), i;
      M.line([0, 0], [0.0105, 0], { color: C.muted, width: 1.2 }); M.line([0, 0], [0, 290], { color: C.muted, width: 1.2 });
      for (i = 2; i <= 10; i += 2) { M.line([i / 1000, 0], [i / 1000, 280], { color: C.border, width: 0.6 }); M.text([i / 1000, -18], i + '‰', { color: C.muted, size: 11 }); }
      [100, 200].forEach(function (y) { M.line([0, y], [0.0105, y], { color: C.border, width: 0.6 }); M.text([-0.0005, y], String(y), { color: C.muted, size: 11 }); });
      M.line([0, sY], [0.0105, sY], { color: C.muted, width: 1, dash: 2 }); M.text([0.0103, sY + 14], 'σ_Y = 250 MPa', { color: C.muted, size: 12, ax: 'right' });
      /* đường chất tải */
      var pts = r.e <= eY ? [[0, 0], [r.e, r.s]] : [[0, 0], [eY, sY], [r.e, sY]];
      for (i = 1; i < pts.length; i++) M.line(pts[i - 1], pts[i], { color: C.blue, width: 3 });
      if (st.state !== 'tai') {
        M.line([r.e, r.s], [r.ed, 0], { color: C.orange, width: 3 });
        M.dot([r.ed, 0], { color: C.orange, size: 4 });
        if (r.ed > 0) M.text([r.ed, 22], 'ε_dư', { color: C.orange, size: 12 });
      }
      if (st.state === 'lai') {
        M.line([r.ed, 0], [r.e, r.s], { color: C.purple, width: 2, dash: 3 });
        M.line([r.e, r.s], [Math.max(r.e, 0.0105), r.s], { color: C.purple, width: 2, dash: 3 });
      }
      M.dot([r.e, r.s], { color: C.text, size: 4 });
    }
    function redraw() {
      var r = calc();
      out('s', GeoWidget.fmt(r.s, 1) + ' MPa');
      out('ed', st.state === 'tai' ? '(bấm "Dỡ tải")' : GeoWidget.fmt(r.ed * 1000, 2) + ' ‰');
      out('st', r.e <= eY ? 'Còn đàn hồi: dỡ tải về đúng gốc' : (st.state === 'lai' ? 'Chất tải lại: đàn hồi tới ' + GeoWidget.fmt(r.s, 0) + ' MPa rồi chảy tiếp' : 'Đã chảy dẻo'));
      out('dl', st.state === 'tai' ? '—' : GeoWidget.fmt(r.ed * 2000, 2) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
