/* ch03 bài 3: nhận biết thanh không lực — chọn dàn và nút đặt tải, tự đoán, rồi bật đáp án (quy tắc nút + bộ giải) */
(function () {
  'use strict';
  GeoWidget.register('ch03_thanh_khong_luc', function (ui, el) {
    var L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    function lib(type, n, a, h) { var t = L3.truss(type, n, a, h); return { nodes: t.nodes, members: t.members, sup: [[0, 'pin'], [n, 'roller']] }; }
    var PRE = {
      howe: function () { return lib('howe', 4, 3, 3); },
      pratt: function () { return lib('pratt', 4, 3, 3); },
      cx: function () {
        return { nodes: [[0, 0], [0, 3], [3, 0], [3, 3], [6, 0], [6, 3]],
          members: [[0, 2], [2, 4], [1, 3], [3, 5], [2, 3], [4, 5], [1, 2], [3, 4]], sup: [[0, 'pin'], [1, 'pin']] };
      },
      mai: function () { return lib('mai', 6, 3, 4.5); }
    };
    var NAMES = [['howe', 'Dàn Howe có thanh đứng đầu dàn'], ['pratt', 'Dàn Pratt có thanh đứng đầu dàn'], ['cx', 'Dàn công xôn gắn vào tường'], ['mai', 'Dàn mái tam giác']];
    var D = { pre: 'howe', load: 'all', P: 12, show: false };
    var st = Object.assign({}, D), g = null;
    var sPre = ui.select({ label: 'Dàn', value: st.pre, options: NAMES, onChange: function (v) { st.pre = v; st.load = 'all'; setup(); redraw(); } });
    var loadBox = ui.select({ label: 'Tải P đặt ở', value: st.load, options: [['all', '…'], ['x', '…']], onChange: function (v) { st.load = v; redraw(); } });
    var sP = ui.slider({ label: 'Độ lớn P', min: 1, max: 40, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var cShow = ui.checkbox('Hiện đáp án (thanh không lực tô xanh lá)', st.show, function (v) { st.show = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sPre.value = st.pre; sP.set(st.P); cShow.checked = st.show; setup(); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số thanh không lực'], ['rule', 'Nhìn ra ngay bằng quy tắc nút'], ['more', 'Chỉ lộ ra khi giải tiếp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2.5, 7, 15, -3], axis: false, grid: false, ratio: 0.55, maxH: 420,
      hint: 'Đoán trước những thanh không lực, rồi bật “Hiện đáp án” để kiểm tra', aria: 'Dàn phẳng, đánh dấu các thanh không lực' });
    function supported(n) { return g.sup.some(function (s) { return s[0] === n; }); }
    function setup() {
      g = PRE[st.pre]();
      var opts = [['all', st.pre === 'mai' ? 'mọi nút biên trên' : st.pre === 'cx' ? 'mọi nút biên dưới (C, E)' : 'mọi nút biên dưới']];
      g.nodes.forEach(function (p, i) { if (!supported(i)) opts.push([String(i), 'chỉ nút ' + L3.name(i)]); });
      while (loadBox.options.length) loadBox.remove(0);
      opts.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; loadBox.appendChild(x); });
      loadBox.value = st.load;
      var xs = g.nodes.map(function (p) { return p[0]; }), ys = g.nodes.map(function (p) { return p[1]; });
      var x1 = Math.min.apply(null, xs), x2 = Math.max.apply(null, xs), y2 = Math.max.apply(null, ys), w = x2 - x1;
      g.bbox = [x1 - 0.16 * w - 1, y2 + 1.6, x2 + 0.16 * w + 1, -2.6];
    }
    function loadedNodes() {
      if (st.load !== 'all') return [+st.load];
      var res = [];
      g.nodes.forEach(function (p, i) {
        if (supported(i)) return;
        if (st.pre === 'mai') { if (p[1] > 1e-6) res.push(i); }
        else if (Math.abs(p[1]) < 1e-6) res.push(i);
      });
      return res;
    }
    function rules(loaded) {
      var zero = {}, why = {}, changed = true, nn = g.nodes.length;
      function dir(m, j) { var mm = g.members[m], o = mm[0] === j ? mm[1] : mm[0], a = g.nodes[j], b = g.nodes[o], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; }
      function col(u, v) { return Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-9; }
      while (changed) {
        changed = false;
        for (var j = 0; j < nn; j++) {
          if (supported(j) || loaded.indexOf(j) >= 0) continue;
          var act = [];
          g.members.forEach(function (mm, m) { if (!zero[m] && (mm[0] === j || mm[1] === j)) act.push(m); });
          if (act.length === 2 && !col(dir(act[0], j), dir(act[1], j))) {
            act.forEach(function (m) { zero[m] = 1; why[m] = 'nút ' + L3.name(j) + ', hai thanh không thẳng hàng'; }); changed = true;
          } else if (act.length === 3) {
            var d = act.map(function (m) { return dir(m, j); });
            for (var k = 0; k < 3; k++) {
              var a = (k + 1) % 3, b = (k + 2) % 3;
              if (col(d[a], d[b]) && !col(d[k], d[a])) { zero[act[k]] = 1; why[act[k]] = 'nút ' + L3.name(j) + ', hai thanh còn lại thẳng hàng'; changed = true; break; }
            }
          } else if (act.length === 1) { zero[act[0]] = 1; why[act[0]] = 'nút ' + L3.name(j) + ', chỉ còn một thanh'; changed = true; }
        }
      }
      return { zero: zero, why: why };
    }
    var cur = null;
    function calc() {
      var loaded = loadedNodes();
      var m = { nodes: g.nodes, members: g.members.map(function (q) { return { i: q[0], j: q[1], type: 'truss' }; }),
        supports: g.sup.map(function (s) { return { n: s[0], type: s[1] }; }), loads: loaded.map(function (n) { return { t: 'P', n: n, Fy: -st.P }; }), EA: 1e6 };
      var r = GeoWidget.Frame.solve(m), ru = rules(loaded), zs = [];
      if (r.ok) { var big = 0; r.mem.forEach(function (o) { big = Math.max(big, Math.abs(o.N(0))); }); r.mem.forEach(function (o, k) { if (Math.abs(o.N(0)) < 1e-7 * (big || 1)) zs.push(k); }); }
      return { m: m, r: r, ru: ru, zs: zs, loaded: loaded };
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C);
      if (st.show && c.r.ok) {
        L3.draw(board, C, c.m, c.r, { size: 0.42, diagram: 'N', showReactions: false, values: true });
        c.zs.forEach(function (k) { var q = g.members[k]; M.line(g.nodes[q[0]], g.nodes[q[1]], { color: C.green, width: 5, dash: 2 }); });
      } else {
        L3.draw(board, C, c.m, c.r, { size: 0.42, diagram: 'none', showReactions: false });
      }
    }
    function redraw() {
      cur = calc();
      if (!cur.r.ok) { out('n', 'hệ biến hình'); out('rule', '—'); out('more', '—'); L3.view(ui, B, g.bbox, 0.55, 420, draw); return; }
      if (!st.show) {
        out('n', 'bật “Hiện đáp án” để xem'); out('rule', '?'); out('more', '?');
      } else {
        var byRule = Object.keys(cur.ru.zero).map(Number);
        out('n', cur.zs.length + (cur.zs.length ? ': ' + cur.zs.map(function (k) { return L3.mname(g, k); }).join(', ') : ''));
        out('rule', byRule.length ? byRule.map(function (k) { return L3.mname(g, k) + ' (' + cur.ru.why[k] + ')'; }).join('; ') : 'không có');
        var more = cur.zs.filter(function (k) { return !cur.ru.zero[k]; });
        out('more', more.length ? more.map(function (k) { return L3.mname(g, k); }).join(', ') : 'không có');
      }
      L3.view(ui, B, g.bbox, 0.55, 420, draw);
    }
    setup(); redraw();
    el.__debug = function () { return { st: st, zs: cur.zs.map(function (k) { return L3.mname(g, k); }), rule: Object.keys(cur.ru.zero).map(function (k) { return L3.mname(g, +k); }) }; };
  });
})();
