/* ch07_anh_xa.js — Sơ đồ mũi tên giữa hai tập hữu hạn: kiểm tra đơn ánh, toàn ánh, song ánh. */
(function () {
  'use strict';
  GeoWidget.register('ch07_anh_xa', function (ui, el) {
    var H = window.CH07, st = { m: 3, n: 4, f: [1, 2, 4], sel: 0 }, ins = [];
    var im = ui.number({ label: 'Số phần tử của tập nguồn X', value: st.m, min: 1, max: 5, step: 1, onChange: function (v) { st.m = Math.round(v); resize(); } });
    var inn = ui.number({ label: 'Số phần tử của tập đích Y', value: st.n, min: 1, max: 5, step: 1, onChange: function (v) { st.n = Math.round(v); resize(); } });
    var holder = ui.group('f(x) là phần tử thứ mấy của Y?');
    var row = ui.row('Mẫu');
    [['Đơn ánh', 3, 4, [1, 2, 4]], ['Toàn ánh', 4, 3, [1, 2, 2, 3]], ['Song ánh', 4, 4, [2, 4, 1, 3]], ['Không gì cả', 4, 4, [1, 1, 3, 3]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.m = s[1]; st.n = s[2]; st.f = s[3].slice(); H.sync(im, st.m); H.sync(inn, st.n); build(); }, 'chip');
    });
    var out = ui.readout([['i', 'Đơn ánh'], ['s', 'Toàn ánh'], ['b', 'Song ánh']]);
    var stage = H.htmlStage(ui);
    function resize() { while (st.f.length < st.m) st.f.push(1); st.f.length = st.m; st.f = st.f.map(function (v) { return Math.min(v, st.n); }); build(); }
    function build() {
      st.sel = 0; holder.querySelectorAll('.ctl').forEach(function (c) { c.remove(); });
      ins = st.f.map(function (v, i) { return ui.number({ label: 'f(x' + (i + 1) + ') = y số', value: v, min: 1, max: st.n, step: 1, onChange: function (t) { st.f[i] = Math.round(t); render(); } }, holder); });
      render();
    }
    function render() {
      ins.forEach(function (e, i) { H.sync(e, st.f[i]); });
      var count = []; for (var k = 0; k < st.n; k++) count.push(0); st.f.forEach(function (v) { count[v - 1]++; });
      var dup = count.map(function (c, k) { return c > 1 ? 'y' + (k + 1) : null; }).filter(Boolean), miss = count.map(function (c, k) { return c === 0 ? 'y' + (k + 1) : null; }).filter(Boolean);
      var inj = !dup.length, sur = !miss.length;
      out('i', inj ? 'có' : 'không (' + dup.join(', ') + ' nhận hơn một mũi tên)');
      out('s', sur ? 'có' : 'không (' + miss.join(', ') + ' không nhận mũi tên nào)');
      out('b', inj && sur ? 'có: đảo mọi mũi tên được hàm ngược' : 'không');
      var W = 340, Hh = 300;
      function y(i, n) { return 45 + (i + 0.5) * (Hh - 55) / n; }
      var s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" style="width:100%;max-width:460px;display:block;margin:auto;color:var(--text)" role="img" aria-label="Sơ đồ ánh xạ từ X đến Y">' +
        '<defs><marker id="c7ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>' +
        '<text x="70" y="24" text-anchor="middle" fill="currentColor" font-weight="700">X</text><text x="270" y="24" text-anchor="middle" fill="currentColor" font-weight="700">Y</text>';
      st.f.forEach(function (v, i) { s += '<line x1="86" y1="' + y(i, st.m) + '" x2="253" y2="' + y(v - 1, st.n) + '" stroke="currentColor" stroke-width="2" marker-end="url(#c7ah)"/>'; });
      for (var i = 0; i < st.m; i++) s += '<g data-x="' + i + '" style="cursor:pointer"><circle cx="70" cy="' + y(i, st.m) + '" r="16" fill="' + (i === st.sel ? 'rgba(130,80,223,.4)' : 'rgba(31,111,235,.2)') + '" stroke="#3b82f6" stroke-width="2"/><text x="70" y="' + (y(i, st.m) + 5) + '" text-anchor="middle" fill="currentColor">x' + (i + 1) + '</text></g>';
      for (var j = 0; j < st.n; j++) s += '<g data-y="' + j + '" style="cursor:pointer"><circle cx="270" cy="' + y(j, st.n) + '" r="16" fill="' + (count[j] === 0 ? 'rgba(207,34,46,.25)' : count[j] > 1 ? 'rgba(232,89,12,.35)' : 'rgba(26,127,55,.2)') + '" stroke="' + (count[j] === 0 ? '#cf222e' : count[j] > 1 ? '#e8590c' : '#1a9e4b') + '" stroke-width="2"/><text x="270" y="' + (y(j, st.n) + 5) + '" text-anchor="middle" fill="currentColor">y' + (j + 1) + '</text></g>';
      stage.innerHTML = s + '</svg><p style="font-size:13px;color:var(--muted);text-align:center;margin:6px 0 0">Bấm một phần tử của X rồi bấm một phần tử của Y để sửa mũi tên.</p>';
      stage.querySelectorAll('g[data-x]').forEach(function (g) { g.addEventListener('click', function () { st.sel = +g.getAttribute('data-x'); render(); }); });
      stage.querySelectorAll('g[data-y]').forEach(function (g) { g.addEventListener('click', function () { st.f[st.sel] = +g.getAttribute('data-y') + 1; st.sel = (st.sel + 1) % st.m; render(); }); });
    }
    build();
    el.__debug = function () { return st; };
  });
})();
