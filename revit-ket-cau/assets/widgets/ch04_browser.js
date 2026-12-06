/* ch04_browser.js — Bài 6: Project Parameter "Bộ môn", "Hạng mục" và Browser Organization (Group by / Then by). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function box(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(d); return d; }

  var LV = { bm: 'Bộ môn', hm: 'Hạng mục' };
  GeoWidget.register('ch04_browser', function (ui, el) {
    var st = { n: 3, miss: 0, g1: 'bm', g2: 'hm' };
    var g = ui.group('Dự án');
    ui.number({ label: 'Số tầng', value: st.n, min: 1, max: 8, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Số view chưa điền Bộ môn / Hạng mục', value: st.miss, min: 0, max: 40, step: 1, onChange: function (v) { st.miss = Math.round(v); draw(); } }, g);
    var opts = [['bm', 'Bộ môn'], ['hm', 'Hạng mục'], ['none', '(không)']];
    ui.select({ label: 'Group by', value: st.g1, options: opts, onChange: function (v) { st.g1 = v; draw(); } });
    ui.select({ label: 'Then by', value: st.g2, options: opts, onChange: function (v) { st.g2 = v; draw(); } });
    var out = ui.readout([['tot', 'Tổng số view'], ['n1', 'Số nhóm cấp 1'], ['n2', 'Số nhóm cấp 2'], ['q', 'View nằm trong nhóm "???"']]);
    var root = box(ui);
    function views() {
      var v = [], i;
      for (i = 1; i <= st.n; i++) { v.push(['Mặt bằng kết cấu tầng ' + i, 'KẾT CẤU', 'Mặt bằng kết cấu']); v.push(['Mặt bằng cột tầng ' + i, 'KẾT CẤU', 'Mặt bằng cột']); v.push(['Mặt bằng kiến trúc tầng ' + i, 'KIẾN TRÚC', 'Mặt bằng']); v.push(['Mặt cắt dầm tầng ' + i, 'KẾT CẤU', 'Chi tiết dầm']); }
      v.push(['Mặt đứng trục 1–4', 'KẾT CẤU', 'Mặt đứng']); v.push(['Mặt đứng trục A–C', 'KẾT CẤU', 'Mặt đứng']); v.push(['{3D}', 'KẾT CẤU', '3D']); v.push(['Mặt bằng cơ điện tầng 1', 'CƠ ĐIỆN', 'Mặt bằng']);
      for (i = 0; i < Math.min(st.miss, v.length); i++) { v[v.length - 1 - i][1] = '???'; v[v.length - 1 - i][2] = '???'; }
      return v;
    }
    function draw() {
      var v = views(), keys = [st.g1, st.g2].filter(function (k) { return k !== 'none'; }), tree = {}, n1 = 0, n2 = 0, q = 0;
      v.forEach(function (x) {
        var val = function (k) { return k === 'bm' ? x[1] : x[2]; }, node = tree;
        keys.forEach(function (k) { var a = val(k); node = node[a] = node[a] || {}; });
        (node.__v = node.__v || []).push(x[0]);
        if (x[1] === '???' || x[2] === '???') q++;
      });
      function cnt(n) { var c = (n.__v || []).length; Object.keys(n).forEach(function (k) { if (k !== '__v') c += cnt(n[k]); }); return c; }
      function html(n, lvl) {
        var h = '';
        Object.keys(n).sort().forEach(function (k) {
          if (k === '__v') return;
          h += '<div style="margin-left:' + (lvl ? 16 : 0) + 'px"><div style="font-weight:700;padding:2px 0">▾ ' + esc(k) + ' <span style="color:var(--muted);font-weight:400">(' + cnt(n[k]) + ')</span></div>' + html(n[k], lvl + 1) + '</div>';
        });
        (n.__v || []).forEach(function (t) { h += '<div style="margin-left:16px;padding:1px 0;color:var(--text)">▫ ' + esc(t) + '</div>'; });
        return h;
      }
      n1 = keys.length ? Object.keys(tree).length : 0;
      if (keys.length > 1) Object.keys(tree).forEach(function (k) { n2 += Object.keys(tree[k]).filter(function (x) { return x !== '__v'; }).length; });
      root.innerHTML = '<div style="border:1px solid var(--border);border-radius:8px;padding:8px 10px;background:var(--surface);font-size:13.5px;line-height:1.45;max-height:420px;overflow:auto"><div style="font-weight:700;color:var(--muted);margin-bottom:4px">Project Browser ▸ Views (' + (keys.length ? keys.map(function (k) { return LV[k]; }).join(' ▸ ') : 'phẳng') + ')</div>' + html(tree, 0) + '</div>';
      out('tot', v.length); out('n1', n1); out('n2', n2); out('q', q);
      st.res = { tot: v.length, n1: n1, n2: n2, q: q };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
