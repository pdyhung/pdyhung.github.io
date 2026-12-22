/* ch04_co_lap.js — Chỉ giữ một đối tượng bằng năm bước Z, K, Ctrl+A, Z, K (SVG). */
(function () {
  'use strict';
  GeoWidget.register('ch04_co_lap', function (ui, el) {
    var N = 6, st;
    function fresh(pre) { return { hid: pre ? { 6: 1 } : {}, sel: { 3: 1 }, target: 3, step: 0, hist: [], pre: pre, msg: 'Bàn số 3 đang được chọn. Làm theo thứ tự: Z, K, Ctrl+A, Z, K.' }; }
    st = fresh(false);
    var SEQ = ['Z', 'K', 'Ctrl+A', 'Z', 'K'];
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var cmd = ui.row('Lệnh'), more = ui.row('Thiết lập');
    var tnum = ui.number({ label: 'Bàn cần giữ (1–6)', value: 3, min: 1, max: 6, step: 1, onChange: function (v) { var p = st.pre; st = fresh(p); st.target = Math.round(v); st.sel = {}; st.sel[st.target] = 1; if (p && st.target === 6) st.hid = { 1: 1 }; st.msg = 'Bàn số ' + st.target + ' đang được chọn.'; draw(); } }, more);
    var chk = ui.checkbox('Đã lỡ ẩn một bàn khác từ trước', false, function (v) { var t = st.target; st = fresh(v); st.target = t; st.sel = {}; st.sel[t] = 1; if (v) { st.hid = {}; st.hid[t === 6 ? 1 : 6] = 1; st.msg = 'Đang có một bàn ẩn sẵn. Thử bỏ bước Z đầu tiên xem.'; } draw(); }, more);
    var out = ui.readout([['seq', 'Chuỗi đã bấm'], ['vis', 'Bàn đang thấy'], ['hid', 'Đang ẩn'], ['sel', 'Đang chọn'], ['msg', 'Kết quả']]);
    function list(o) { var a = Object.keys(o).filter(function (k) { return o[k]; }); return a.length ? a.join(', ') : 'không'; }
    function snap() { st.hist.push(JSON.stringify([st.hid, st.sel, st.step, st.seq || []])); }
    function act(c) {
      if (c === 'undo') { var p = st.hist.pop(); if (p) { var q = JSON.parse(p); st.hid = q[0]; st.sel = q[1]; st.step = q[2]; st.seq = q[3]; st.msg = 'Đã hoàn tác (Ctrl+Z).'; } draw(); return; }
      snap(); st.seq = (st.seq || []).concat(c);
      var i;
      if (c === 'Z') { st.hid = {}; st.msg = 'Hiện lại tất cả; vùng chọn giữ nguyên.'; }
      else if (c === 'K') { var n = 0; for (i = 1; i <= N; i++) if (st.sel[i] && !st.hid[i]) { st.hid[i] = 1; n++; } st.sel = {}; st.msg = n ? 'Đã ẩn ' + n + ' bàn.' : 'Không có gì đang chọn.'; }
      else if (c === 'Ctrl+A') { st.sel = {}; for (i = 1; i <= N; i++) if (!st.hid[i]) st.sel[i] = 1; st.msg = 'Chọn mọi thứ đang thấy (vật ẩn không bị chọn).'; }
      else if (c === 'Ctrl+T') { st.sel = {}; st.msg = 'Bỏ chọn tất cả.'; }
      var vis = []; for (i = 1; i <= N; i++) if (!st.hid[i]) vis.push(i);
      if (vis.length === 1 && vis[0] === st.target) st.msg = 'Thành công: chỉ còn bàn số ' + st.target + '.';
      else if (c === 'K' && st.seq.filter(function (x) { return x === 'K'; }).length >= 2 && vis.length > 1 && vis.indexOf(st.target) >= 0) st.msg = 'Còn thừa bàn ' + vis.filter(function (v) { return v !== st.target; }).join(', ') + ': bạn đã bỏ qua bước Z đầu tiên.';
      draw();
    }
    SEQ.filter(function (x, i) { return SEQ.indexOf(x) === i; }).concat('Ctrl+T').forEach(function (c) { ui.button(cmd, c, function () { act(c); }, 'chip'); });
    ui.button(cmd, 'Ctrl+Z', function () { act('undo'); }, 'chip');
    ui.button(more, 'Đặt lại', function () { var t = st.target; chk.checked = false; st = fresh(false); st.target = t; st.sel = {}; st.sel[t] = 1; draw(); }, 'btn secondary');
    function draw() {
      var s = '<svg viewBox="0 0 420 300" width="100%" role="img" aria-label="Cụm sáu bàn làm việc nhìn từ trên" style="display:block">';
      s += '<rect x="8" y="8" width="404" height="284" rx="6" fill="none" stroke="var(--muted)" stroke-dasharray="5 4"/>';
      s += '<text x="18" y="28" font-size="13" fill="var(--muted)">Trong component “cụm bàn” (nhìn từ trên)</text>';
      for (var i = 1; i <= N; i++) {
        var col = (i - 1) % 3, row = i > 3 ? 1 : 0, x = 30 + col * 126, y = 48 + row * 122;
        if (st.hid[i]) { s += '<g data-i="' + i + '" style="cursor:default"><text x="' + (x + 55) + '" y="' + (y + 55) + '" text-anchor="middle" font-size="12" fill="var(--muted)" opacity=".5">(ẩn)</text></g>'; continue; }
        var on = st.sel[i], stroke = on ? '#1f5fe0' : 'var(--text)', fill = on ? 'rgba(31,95,224,.18)' : 'var(--surface)';
        var d = row ? 'M' + x + ' ' + (y + 40) + 'H' + (x + 62) + 'Q' + (x + 72) + ' ' + (y + 40) + ' ' + (x + 72) + ' ' + (y + 28) + 'V' + y + 'H' + (x + 110) + 'V' + (y + 100) + 'H' + x + 'Z'
          : 'M' + x + ' ' + y + 'H' + (x + 110) + 'V' + (y + 100) + 'H' + (x + 72) + 'V' + (y + 72) + 'Q' + (x + 72) + ' ' + (y + 60) + ' ' + (x + 62) + ' ' + (y + 60) + 'H' + x + 'Z';
        s += '<g data-i="' + i + '" style="cursor:pointer"><path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (on ? 3 : 1.5) + '"/>' +
          '<text x="' + (x + 36) + '" y="' + (y + (row ? 76 : 34)) + '" font-size="17" text-anchor="middle" fill="' + stroke + '">Bàn ' + i + '</text></g>';
      }
      box.innerHTML = s + '</svg>';
      var v = [], h = []; for (i = 1; i <= N; i++) (st.hid[i] ? h : v).push(i);
      out('seq', (st.seq || []).join(' → ') || '(chưa bấm)'); out('vis', v.join(', ') || 'không'); out('hid', h.join(', ') || 'không'); out('sel', list(st.sel)); out('msg', st.msg);
    }
    box.addEventListener('click', function (e) {
      var g = e.target.closest('[data-i]'); if (!g) return; var i = +g.getAttribute('data-i'); if (st.hid[i]) return;
      snap(); st.sel[i] = !st.sel[i]; st.msg = 'Đổi vùng chọn (Shift đảo trạng thái chọn).'; draw();
    });
    draw();
    el.__debug = function () { return st; };
  });
})();
