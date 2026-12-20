/* ch12_luoi_dot.js — Lưới nút nửa cầu: khoảng cách nút, số hiệu nút, nhóm đốt đúc (K0, K1…, hợp long, đà giáo) */
(function () {
  'use strict';
  GeoWidget.register('ch12_luoi_dot', function (ui, el) {
    var st = { n: 12, Ls: 4, L1: 3, K0: 14, fal: 14, hl: 2 };
    var g = ui.group('Chia đốt');
    ui.number({ label: 'Số đốt đúc hẫng n (mỗi phía)', value: st.n, min: 2, max: 16, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Chiều dài đốt tiêu chuẩn Ls (m)', value: st.Ls, min: 2.5, max: 5, step: 0.5, onChange: function (v) { st.Ls = v; draw(); } }, g);
    ui.number({ label: 'Đốt K1 (m)', value: st.L1, min: 2, max: 5, step: 0.5, onChange: function (v) { st.L1 = v; draw(); } }, g);
    ui.number({ label: 'Đốt trên trụ K0 (m)', value: st.K0, min: 8, max: 20, step: 1, onChange: function (v) { st.K0 = v; draw(); } }, g);
    ui.number({ label: 'Đoạn đà giáo đầu cầu (m)', value: st.fal, min: 8, max: 20, step: 1, onChange: function (v) { st.fal = v; draw(); } }, g);
    var out = ui.readout([['tong', 'Chiều dài tới giữa nhịp'], ['nut', 'Số nút nửa trái'], ['pier', 'Nút tim trụ'], ['cant', 'Vươn từ tim trụ'], ['span', 'Nhịp biên (đầu→tim trụ)'], ['mid', 'Nhịp giữa (2 trụ)']]);
    var K = MK.svg(ui, 600, 260, draw);
    var pre = document.createElement('div'); pre.style.cssText = 'font:14px ui-monospace,monospace;margin-top:6px;color:var(--text);word-break:break-word';
    ui.stage.appendChild(pre);
    function build() {
      var segs = [], d = [], x = 0;
      function add(L, name, grp) { segs.push({ a: x, b: x + L, name: name, grp: grp }); x += L; d.push(L); }
      var nf = Math.round((st.fal - 2) / 4), rem = st.fal - 2 - 4 * nf;
      add(1, 'ĐG', 'fal'); add(1, 'ĐG', 'fal');
      for (var i = 0; i < nf; i++) add(4, 'ĐG', 'fal');
      if (rem > 0) add(rem, 'ĐG', 'fal');
      add(1, 'HL', 'hl'); add(1, 'HL', 'hl');
      for (i = st.n; i >= 2; i--) add(st.Ls, 'K' + i, 'k');
      add(st.L1, 'K1', 'k');
      var h = (st.K0 - 3) / 2;
      add(h, 'K0', 'k0'); add(1.5, 'K0', 'k0'); var pierX = x; add(1.5, 'K0', 'k0'); add(h, 'K0', 'k0');
      add(st.L1, 'K1', 'k');
      for (i = 2; i <= st.n; i++) add(st.Ls, 'K' + i, 'k');
      add(st.hl / 2, 'HL', 'hl');
      return { segs: segs, d: d, x: x, pierX: pierX };
    }
    function draw() {
      var C = K.C(); K.clear(); var b = build(), sx = 540 / b.x, x0 = 30, y = 120, i;
      function X(v) { return x0 + v * sx; }
      var col = { fal: C.muted, hl: C.red, k0: C.purple, k: C.blue };
      b.segs.forEach(function (s, q) {
        K.el('rect', { x: X(s.a), y: y - 18, width: Math.max(1, (s.b - s.a) * sx - 1), height: 36, fill: (q % 2 && s.grp === 'k') ? C.fillBlue : (s.grp === 'k' ? C.fillOrange : C.panel), stroke: col[s.grp] });
      });
      for (i = 0; i <= b.segs.length; i++) { var xx = i === 0 ? 0 : b.segs[i - 1].b; K.circle(X(xx), y, 2.5, { fill: C.text }); }
      K.el('rect', { x: X(b.pierX) - 8, y: y + 18, width: 16, height: 46, fill: C.concrete, stroke: C.text });
      K.text(X(b.pierX), y + 84, 'trụ', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(b.pierX), y - 28, 'K0', { 'text-anchor': 'middle', fill: C.purple, 'font-size': 20 });
      K.text(X(0) + 2, y - 28, 'đà giáo', { fill: C.muted, 'font-size': 18 });
      K.text(X(b.x), y - 28, 'giữa nhịp', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      K.text(X(b.segs[b.segs.length - 1].a) - 6, y + 48, 'HL', { 'text-anchor': 'middle', fill: C.red, 'font-size': 18 });
      K.text(X((b.pierX + b.x) / 2), y + 48, 'K1…K' + st.n + ' →', { 'text-anchor': 'middle', fill: C.blue, 'font-size': 18 });
      K.dim(X(0), X(b.pierX), 215, 'đầu cầu → tim trụ ' + MK.f(b.pierX, 1) + ' m', C.muted);
      K.dim(X(b.pierX), X(b.x), 245, 'tim trụ → giữa nhịp ' + MK.f(b.x - b.pierX, 1) + ' m', C.muted);
      out('tong', MK.f(b.x, 1) + ' m'); out('nut', String(b.d.length + 1)); out('pier', String(b.segs.findIndex(function (s) { return s.a === b.pierX; }) + 1));
      out('cant', MK.f(b.x - b.pierX, 1) + ' m'); out('span', MK.f(b.pierX, 1) + ' m'); out('mid', MK.f(2 * (b.x - b.pierX), 1) + ' m');
      var parts = [], j = 0; while (j < b.d.length) { var k2 = j; while (k2 + 1 < b.d.length && b.d[k2 + 1] === b.d[j]) k2++; var c = k2 - j + 1; parts.push(c > 1 ? c + '@' + b.d[j] : String(b.d[j])); j = k2 + 1; }
      pre.textContent = 'Khoảng cách (m): ' + parts.join(', ');
      st.b = b; st.text = pre.textContent;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
