/* ch07_cay_quyet_dinh.js — Cây quyết định chọn kiểu phân tích: Tv = cv·t/Hdr² rồi nhánh Drained / cố kết / Undrained (B hoặc A) */
(function () {
  'use strict';
  GeoWidget.register('ch07_cay_quyet_dinh', function (ui, el) {
    var st = { k: 4e-4, E: 3000, nu: 0.35, H: 7, t: 10, su: 'khong' }, TU = 0.05, TD = 1;
    var g = ui.group('Lớp đất và thời gian xét');
    [['k', 'Hệ số thấm k (m/ngày)', 1e-7, 1000, 1e-5], ['E', 'E′ (kN/m²)', 500, 300000, 100], ['nu', 'ν′', 0, 0.49, 0.01], ['H', 'Đường thoát nước Hdr (m)', 0.1, 100, 0.1], ['t', 'Thời gian xét t (ngày)', 0.001, 100000, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    ui.select({ label: 'Số liệu cường độ', value: st.su, options: [['co', 'Có su đáng tin (UU, cắt cánh)'], ['khong', 'Chỉ có c′, φ′ (CU, CD)']], onChange: function (v) { st.su = v; draw(); } });
    var out = ui.readout([['Tv', 'Tv = cv·t/Hdr²'], ['U', 'Độ cố kết U'], ['kq', 'Kiểu phân tích'], ['tso', 'Thông số nhập']]);
    var K = MK.svg(ui, 600, 440, draw);
    function calc() {
      var eo = st.E * (1 - st.nu) / ((1 + st.nu) * (1 - 2 * st.nu)), cv = st.k * eo / PK.GW, Tv = cv * st.t / (st.H * st.H), br = Tv < TU ? 0 : (Tv > TD ? 2 : 1), leaf;
      if (br === 0) leaf = st.su === 'co' ? { kq: 'Undrained (B)', ts: 'su, φ = 0, E′' } : { kq: 'Undrained (A)', ts: 'c′, φ′, E′ rồi kiểm su' };
      else if (br === 1) leaf = { kq: 'Consolidation hoặc lấy bao', ts: 'cả hai bộ thông số' };
      else leaf = { kq: 'Drained', ts: 'c′, φ′, E′, ν′' };
      return { Tv: Tv, U: PK.consU(Tv), br: br, leaf: leaf };
    }
    function draw() {
      var C = K.C(); K.clear(); var c = calc();
      function box(x, y, w, h, lines, on, col) {
        K.el('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: on ? (col || C.fillOrange) : C.panel, stroke: on ? (col ? C.text : C.orange) : C.border, 'stroke-width': on ? 3 : 1.5 });
        lines.forEach(function (s, i) { K.text(x + w / 2, y + h / 2 + 6 + (i - (lines.length - 1) / 2) * 22, s, { 'text-anchor': 'middle', 'font-size': 18, fill: on ? C.text : C.muted }); });
      }
      function link(x1, y1, x2, y2, on) { K.line(x1, y1, x1, (y1 + y2) / 2, { stroke: on ? C.orange : C.border, 'stroke-width': on ? 3 : 1.5 }); K.line(x1, (y1 + y2) / 2, x2, (y1 + y2) / 2, { stroke: on ? C.orange : C.border, 'stroke-width': on ? 3 : 1.5 }); K.line(x2, (y1 + y2) / 2, x2, y2, { stroke: on ? C.orange : C.border, 'stroke-width': on ? 3 : 1.5 }); }
      var cx = [100, 300, 500], i;
      box(180, 10, 240, 44, ['Tính Tv = cv·t / Hdr²'], true);
      for (i = 0; i < 3; i++) link(300, 54, cx[i], 96, c.br === i);
      [['Tv < 0,05'], ['0,05 ≤ Tv ≤ 1'], ['Tv > 1']].forEach(function (t, k) { box(cx[k] - 90, 96, 180, 40, t, c.br === k); });
      [['Undrained'], ['Trung gian'], ['Drained']].forEach(function (t, k) { K.line(cx[k], 136, cx[k], 170, { stroke: c.br === k ? C.orange : C.border, 'stroke-width': c.br === k ? 3 : 1.5 }); box(cx[k] - 90, 170, 180, 40, t, c.br === k); });
      K.line(cx[0], 210, cx[0], 244, { stroke: c.br === 0 ? C.orange : C.border, 'stroke-width': c.br === 0 ? 3 : 1.5 });
      box(cx[0] - 90, 244, 180, 56, ['Có su', 'đáng tin cậy?'], c.br === 0);
      K.line(cx[0], 300, cx[0], 334, { stroke: c.br === 0 ? C.orange : C.border, 'stroke-width': c.br === 0 ? 3 : 1.5 });
      box(cx[0] - 90, 334, 180, 56, st.su === 'co' ? ['B: su, φ = 0', 'độ cứng E′'] : ['A: c′, φ′', 'kiểm su sau khi tính'], c.br === 0, C.fillGreen);
      K.line(cx[1], 210, cx[1], 244, { stroke: c.br === 1 ? C.orange : C.border, 'stroke-width': c.br === 1 ? 3 : 1.5 });
      box(cx[1] - 90, 244, 180, 90, ['Consolidation', '(Chương 10) hoặc', 'chạy cả hai, lấy', 'kết quả bất lợi'], c.br === 1, C.fillGreen);
      K.line(cx[2], 210, cx[2], 244, { stroke: c.br === 2 ? C.orange : C.border, 'stroke-width': c.br === 2 ? 3 : 1.5 });
      box(cx[2] - 90, 244, 180, 70, ['Drained:', 'c′, φ′, E′, ν′'], c.br === 2, C.fillGreen);
      K.text(300, 424, 'Ngưỡng 0,05 và 1: quy ước thực hành của sách', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      out('Tv', MK.f(c.Tv, 3)); out('U', MK.f(c.U * 100, 1) + ' %'); out('kq', c.leaf.kq); out('tso', c.leaf.ts);
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
