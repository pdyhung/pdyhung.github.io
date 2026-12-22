/* ch06_co_cua.js — Hạ thấp cửa: quét chọn (trái→phải / phải→trái) rồi Move xuống. */
(function () {
  'use strict';
  GeoWidget.register('ch06_co_cua', function (ui, el) {
    var st = { mode: 'window', zone: 'top', d: 290, done: false };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var H = 2490, W = 1100, k = 0.085, X0 = 160, YB = 285;
    function X(x) { return X0 + x * k; } function Y(z) { return YB - z * k; }
    function selected() {
      /* khung quét (mm): top = chỉ quanh mép trên; all = trùm cả cửa */
      var B = st.zone === 'top' ? [-200, 2150, 1300, 2800] : [-200, -100, 1300, 2800];
      var E = { top: [[0, H], [W, H]], left: [[0, 0], [0, H]], right: [[W, 0], [W, H]] };
      var sel = {};
      Object.keys(E).forEach(function (n) {
        var e = E[n];
        var ins = e.map(function (p) { return p[0] >= B[0] && p[0] <= B[2] && p[1] >= B[1] && p[1] <= B[3]; });
        var touch = !(Math.max(e[0][0], e[1][0]) < B[0] || Math.min(e[0][0], e[1][0]) > B[2] || Math.max(e[0][1], e[1][1]) < B[1] || Math.min(e[0][1], e[1][1]) > B[3]);
        sel[n] = st.mode === 'window' ? ins[0] && ins[1] : touch;
      });
      return { sel: sel, B: B };
    }
    function draw() {
      var q = selected(), s = q.sel, B = q.B, d = st.done ? st.d : 0;
      var all = s.left && s.right && s.top && st.zone === 'all';
      var topZ = H - (s.top ? d : 0), botZ = all ? -d : 0;
      var h = '<svg viewBox="0 0 420 320" width="100%" role="img" aria-label="Mặt đứng ô cửa thang máy" style="display:block">';
      h += '<line x1="20" y1="' + Y(0) + '" x2="400" y2="' + Y(0) + '" stroke="var(--muted)" stroke-width="2"/><text x="24" y="' + (Y(0) + 18) + '" font-size="13" fill="var(--muted)">mặt sàn</text>';
      function ln(a, b, c, e, on) { return '<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c) + '" y2="' + Y(e) + '" stroke="' + (on ? '#1c7ed6' : 'var(--text)') + '" stroke-width="' + (on ? 4 : 2) + '"/>'; }
      h += ln(0, botZ, 0, topZ, s.left) + ln(W, botZ, W, topZ, s.right) + ln(0, topZ, W, topZ, s.top);
      if (!st.done) h += '<rect x="' + X(B[0]) + '" y="' + Y(B[3]) + '" width="' + (B[2] - B[0]) * k + '" height="' + (B[3] - B[1]) * k + '" fill="' + (st.mode === 'window' ? 'rgba(28,126,214,.08)' : 'rgba(47,158,68,.08)') + '" stroke="' + (st.mode === 'window' ? '#1c7ed6' : '#2f9e44') + '" stroke-dasharray="' + (st.mode === 'window' ? '' : '6 4') + '"/>';
      h += '<text x="' + (X(W) + 34) + '" y="' + Y((topZ + botZ) / 2) + '" font-size="16" fill="var(--text)">cao ' + (topZ - botZ) + '</text>';
      box.innerHTML = h + '</svg>';
      var names = [['top', 'mép trên'], ['left', 'cạnh trái'], ['right', 'cạnh phải']].filter(function (p) { return s[p[0]]; }).map(function (p) { return p[1]; });
      out('sel', names.length ? names.join(', ') : 'không có cạnh nào');
      out('h', (topZ - botZ) + ' mm');
      out('msg', !st.done ? 'Bấm "Move xuống" để xem' : !s.top ? 'Không có gì được dời' : all ? 'Cả ô cửa tụt xuống ' + botZ.toString().replace('-', '') + ' mm dưới sàn, chiều cao không đổi' : 'Đúng: chỉ mép trên hạ, hai cạnh đứng ngắn lại');
    }
    ui.select({ label: 'Chiều quét', value: st.mode, options: [['window', 'Trái → phải (nằm trọn trong khung)'], ['cross', 'Phải → trái (khung cắt qua)']], onChange: function (v) { st.mode = v; st.done = false; draw(); } });
    ui.select({ label: 'Vùng quét', value: st.zone, options: [['top', 'Chỉ quanh mép trên'], ['all', 'Trùm cả ô cửa']], onChange: function (v) { st.zone = v; st.done = false; draw(); } });
    ui.number({ label: 'Hạ xuống (mm)', value: st.d, min: 0, max: 900, step: 10, onChange: function (v) { st.d = v; draw(); } });
    var row = ui.row('Lệnh');
    ui.button(row, 'Move xuống', function () { st.done = true; draw(); }, 'chip');
    ui.button(row, 'Ctrl+Z', function () { st.done = false; draw(); }, 'btn secondary');
    var out = ui.readout([['sel', 'Đang chọn'], ['h', 'Cao ô cửa'], ['msg', 'Kết quả']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
