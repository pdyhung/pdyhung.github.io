/* ch06_do_ho.js — Dò đầu hở với ngưỡng: ba kiểu phương án nối, nhấp đầu hở để vá, đủ kín thì phủ mặt được.
   Số đo A lấy theo video (49 = 23 + 26; 34; 2089); B là ví dụ. */
(function () {
  'use strict';
  GeoWidget.register('ch06_do_ho', function (ui, el) {
    var st = { r: 10, A: null, B: null, C: null, last: '' };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var ENDS = {
      A: { at: [330, 222], opts: [['corner', 49], ['close', 34], ['edge', 2089]] },
      B: { at: [190, 140], opts: [['edge', 2089]] },
      C: { at: [60, 120], opts: [['close', 8]] }
    };
    var NAME = { corner: 'kéo hai cạnh giao nhau (góc vuông)', close: 'nối thẳng tới đầu hở gần nhất', edge: 'kéo dài tới cạnh đối diện' };
    var COL = { corner: '#e03131', close: '#1c7ed6', edge: '#2f9e44' };
    var PATH = {
      A: { corner: 'M330,222 L355,222 L355,197', close: 'M330,222 L355,197', edge: 'M330,222 L388,222' },
      B: { edge: 'M190,140 L355,140' },
      C: { close: 'M60,120 L60,150' }
    };
    function pick(k) { var o = ENDS[k].opts.filter(function (p) { return p[1] <= st.r; }); return o.length ? o[0] : null; }
    function draw() {
      var closed = st.A && st.C && st.A !== 'edge';
      var s = '<svg viewBox="0 0 420 278" width="100%" role="img" aria-label="Mặt bằng tường có đầu hở" style="display:block">';
      if (closed) s += '<path d="M60,40 H355 V222 H60 Z" fill="#a5c8ff" opacity=".55"/>';
      s += '<g stroke="var(--text)" stroke-width="2.4" fill="none"><path d="M60,120 V40 H355 V197"/><path d="M330,222 H60 V150"/><path d="M60,140 H190"/><path d="M388,30 V240"/></g>';
      var n = 0;
      ['A', 'B', 'C'].forEach(function (k) {
        var e = ENDS[k], done = st[k];
        if (done) { s += '<path d="' + PATH[k][done] + '" stroke="' + COL[done] + '" stroke-width="3.5" fill="none"/>'; return; }
        n++;
        var best = pick(k);
        e.opts.forEach(function (p) {
          var inr = p[1] <= st.r, isBest = best && best[0] === p[0];
          s += '<path d="' + PATH[k][p[0]] + '" stroke="' + COL[p[0]] + '" stroke-width="' + (isBest ? 3 : 1.8) + '" fill="none" stroke-dasharray="' + (isBest ? '' : inr ? '9 5' : '2 5') + '"/>';
        });
        s += '<g data-end="' + k + '" style="cursor:pointer"><circle cx="' + e.at[0] + '" cy="' + e.at[1] + '" r="14" fill="transparent"/><circle cx="' + e.at[0] + '" cy="' + e.at[1] + '" r="8" fill="none" stroke="#1c7ed6" stroke-width="2.5"/></g>';
        s += '<text x="' + (e.at[0] + (k === 'C' ? -24 : k === 'A' ? -18 : -4)) + '" y="' + (e.at[1] + (k === 'A' ? 26 : k === 'B' ? -14 : 5)) + '" font-size="17" font-weight="700" fill="var(--text)">' + k + '</text>';
      });
      box.innerHTML = s + '<text x="60" y="272" font-size="12" fill="var(--muted)">Đỏ: góc · Xanh dương: nối gần nhất · Xanh lá: tới cạnh</text></svg>';
      box.querySelectorAll('[data-end]').forEach(function (g) { g.addEventListener('click', function () { patch(g.getAttribute('data-end')); }); });
      out('n', String(n));
      var a = pick('A');
      out('a', st.A ? 'đã vá: ' + NAME[st.A] : a ? NAME[a[0]] + ' (' + a[1] + ' mm)' : 'No solution within range');
      out('face', closed ? (st.B === 'edge' ? 'phủ được, nhưng nét B chia phòng làm hai' : 'phủ được (Ctrl+F của khóa)') : st.A === 'edge' ? 'chưa: góc dưới vẫn hở' : 'chưa: đường bao còn hở');
      out('msg', st.last || 'Nhấp vòng tròn (hoặc dùng nút) để vá');
    }
    function patch(k) {
      if (st[k]) return;
      var p = pick(k);
      if (!p) { st.last = k + ': không có phương án trong ngưỡng ' + st.r + ' mm'; draw(); return; }
      st[k] = p[0]; st.last = k + ': ' + NAME[p[0]] + ', ' + p[1].toLocaleString('vi-VN') + ' mm'; draw();
    }
    ui.number({ label: 'Ngưỡng dò (mm), gõ rồi Enter', value: st.r, min: 1, max: 5000, step: 1, onChange: function (v) { st.r = v; st.last = ''; draw(); } });
    var row = ui.row('Vá đầu hở');
    ['A', 'B', 'C'].forEach(function (k) { ui.button(row, k, function () { patch(k); }, 'chip'); });
    ui.button(row, 'Ctrl+Z (làm lại)', function () { st.A = st.B = st.C = null; st.last = ''; draw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Open ends'], ['a', 'Phương án tại A'], ['face', 'Phủ mặt'], ['msg', 'Vừa làm']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
