/* ch04_copy.js — Sao chép liên kết: chân cột 1042 (khóa = tiết diện) hoặc đầu dầm 144 (khóa = tiết diện + chiều dầm), lệnh O (Copy to another object).
   Bấm một nút trên sơ đồ mặt bằng để chọn liên kết NGUỒN: các vị trí cùng nhóm sáng lên (O dùng được), vị trí khác nhóm cần tạo/Apply riêng.
   Nhập số nhịp, số trục, số click tạo mới → so sánh tổng số click khi tạo từng cái và khi dùng O. SVG thuần. */
(function () {
  'use strict';
  var PAL = ['#1c7ed6', '#e8590c', '#2f9e44', '#9c36b5', '#c2255c', '#0c8599'];
  /* items: {x, y (chỉ số lưới), key, label} */
  function items(mode, nx, ny) {
    var L = [], i, j;
    if (mode === 'base') {
      for (j = 0; j < ny; j++) for (i = 0; i <= nx; i++) L.push({ x: i, y: j, dx: 0, key: j % 2 === 1 ? 'H350' : 'H300', label: 'ABCDEFGHIJ'[i] + (j + 1) });
    } else {
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        L.push({ x: i, y: j, dx: 1, key: 'H250 · +X', label: 'ABCDEFGHIJ'[i] + (j + 1) + '→' });
        L.push({ x: i + 1, y: j, dx: -1, key: 'H250 · −X', label: 'ABCDEFGHIJ'[i + 1] + (j + 1) + '←' });
      }
    }
    return L;
  }
  function stats(mode, nx, ny, c) {
    var L = items(mode, nx, ny), keys = {}; L.forEach(function (q) { keys[q.key] = (keys[q.key] || 0) + 1; });
    var groups = Object.keys(keys).length, N = L.length;
    return { N: N, groups: groups, keys: keys, manual: N * c, withO: groups * (c + 1) + (N - groups) };
  }
  window.CH04_COPY = stats;
  GeoWidget.register('ch04_copy', function (ui, el) {
    var f = function (x, d) { return String(+(+x).toFixed(d == null ? 0 : d)).replace('.', ','); };
    var st = { mode: el.getAttribute('data-mode') || 'base', nx: 2, ny: 3, c: 3, src: 0 }, inp = {};
    var sel = ui.select({ label: 'Liên kết cần sao chép', value: st.mode, options: [['base', '1042 — chân cột'], ['beam', '144 — đầu dầm vào cánh cột (mức +3.00)']], onChange: function (v) { st.mode = v; st.src = 0; render(); } });
    var g = ui.group('Mô hình');
    inp.nx = ui.number({ label: 'Số nhịp theo X (A–B–C = 2)', value: st.nx, min: 1, max: 6, step: 1, onChange: function (v) { st.nx = Math.round(v); st.src = 0; render(); } }, g);
    inp.ny = ui.number({ label: 'Số trục Y (1–2–3 = 3)', value: st.ny, min: 1, max: 6, step: 1, onChange: function (v) { st.ny = Math.round(v); st.src = 0; render(); } }, g);
    inp.c = ui.number({ label: 'Số click để tạo MỚI một liên kết (giả định)', value: st.c, min: 1, max: 10, step: 1, onChange: function (v) { st.c = Math.round(v); render(); } }, g);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại', function () { st.nx = 2; st.ny = 3; st.c = 3; st.src = 0; inp.nx.value = 2; inp.ny.value = 3; inp.c.value = 3; render(); }, 'btn secondary');
    var out = ui.readout([['src', 'Liên kết nguồn đang chọn'], ['same', 'Vị trí O sao chép được (cùng nhóm)'], ['other', 'Vị trí khác nhóm (phải tạo / Apply riêng)'], ['groups', 'Số nhóm cần tạo gốc'], ['manual', 'Tổng click nếu tạo từng cái'], ['withO', 'Tổng click nếu tạo gốc từng nhóm rồi dùng O'], ['save', 'Số click tiết kiệm được']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:10px;color:var(--text)'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var L = items(st.mode, st.nx, st.ny), S = stats(st.mode, st.nx, st.ny, st.c), keys = Object.keys(S.keys);
      if (st.src >= L.length) st.src = 0;
      var cell = Math.min(70, 280 / Math.max(st.nx, 1)), W = st.nx * cell + 80, H = (st.ny - 1) * cell + 70, src = L[st.src];
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;max-height:420px" role="img" aria-label="Mặt bằng các vị trí liên kết"><g font-size="10" fill="currentColor" stroke="currentColor">';
      var X = function (i) { return 40 + i * cell; }, Y = function (j) { return 30 + j * cell; };
      for (var i = 0; i <= st.nx; i++) s += '<line x1="' + X(i) + '" y1="14" x2="' + X(i) + '" y2="' + (H - 14) + '" stroke="var(--border)" stroke-dasharray="3 3"/><text x="' + X(i) + '" y="10" text-anchor="middle" stroke="none">' + 'ABCDEFGHIJ'[i] + '</text>';
      for (var j = 0; j < st.ny; j++) s += '<line x1="22" y1="' + Y(j) + '" x2="' + (W - 22) + '" y2="' + Y(j) + '" stroke="var(--border)" stroke-dasharray="3 3"/><text x="10" y="' + (Y(j) + 3) + '" stroke="none">' + (j + 1) + '</text>';
      L.forEach(function (q, idx) {
        var kc = PAL[keys.indexOf(q.key) % PAL.length], same = q.key === src.key, cx = X(q.x) + q.dx * 9, cy = Y(q.y);
        s += '<g data-i="' + idx + '" style="cursor:pointer" tabindex="0" role="button" aria-label="' + q.label + ' nhóm ' + q.key + '">';
        if (st.mode === 'base') s += '<rect x="' + (cx - 8) + '" y="' + (cy - 8) + '" width="16" height="16" rx="2" fill="' + (same ? kc : 'var(--surface)') + '" stroke="' + kc + '" stroke-width="' + (idx === st.src ? 3 : 1.5) + '"/>';
        else s += '<path d="M' + (cx - q.dx * 6) + ' ' + (cy - 8) + 'L' + (cx + q.dx * 6) + ' ' + cy + 'L' + (cx - q.dx * 6) + ' ' + (cy + 8) + 'Z" fill="' + (same ? kc : 'var(--surface)') + '" stroke="' + kc + '" stroke-width="' + (idx === st.src ? 3 : 1.5) + '"/>';
        s += '</g>';
      });
      s += '</g></svg><div style="font-size:12.5px;color:var(--muted);margin-top:4px">Nhóm: ' + keys.map(function (k, n) { return '<span style="color:' + PAL[n % PAL.length] + '">■</span> ' + k + ' (' + S.keys[k] + ')'; }).join(' · ') + '. Ô đặc = cùng nhóm với nguồn. Bấm vào ô để chọn nguồn.</div>';
      box.innerHTML = s;
      [].forEach.call(box.querySelectorAll('g[data-i]'), function (e) {
        var go = function () { st.src = +e.getAttribute('data-i'); render(); };
        e.addEventListener('click', go); e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
      });
      var same = S.keys[src.key] - 1;
      out('src', src.label + ' — nhóm ' + src.key);
      out('same', same + ' vị trí');
      out('other', (S.N - 1 - same) + ' vị trí');
      out('groups', S.groups + ' (mỗi nhóm tạo 1 liên kết gốc)');
      out('manual', S.N + ' × ' + st.c + ' = ' + S.manual + ' click');
      out('withO', S.groups + ' × (' + st.c + ' + 1) + ' + (S.N - S.groups) + ' = ' + S.withO + ' click');
      out('save', (S.manual - S.withO) + ' click');
    }
    render();
    el.__debug = function () { return { st: st, S: stats(st.mode, st.nx, st.ny, st.c) }; };
  });
})();
