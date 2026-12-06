/* ch06_tag.js — Bài 4: Tag thép chủ (Quantity & Type), tag đai (Type & Spacing), Multi-Rebar Annotation trên mặt cắt ngang,
   và hàng thống kê tương ứng (Quantity, Số CK, Tổng chiều dài, Tổng khối lượng). */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 1 : d)).toString().replace('-', '−').replace('.', ','); }
  function calc(st) {
    var D = st.sym === 'd' ? 'd' : 'Ø', o = {};
    o.tBot = st.n1 + D + st.d1; o.tTop = st.n2 + D + st.d2; o.tStir = D + st.ds + 'a' + st.s;
    o.As1 = st.n1 * Math.PI * st.d1 * st.d1 / 4; o.As2 = st.n2 * Math.PI * st.d2 * st.d2 / 4;
    var h0 = st.h - st.c - st.ds - st.d1 / 2; o.mu1 = o.As1 / (st.b * h0) * 100;
    o.qty = st.n1 * st.sock; o.TD = o.qty * st.L; o.TKL = o.TD * 0.00617 * st.d1 * st.d1;
    return o;
  }
  GeoWidget.register('ch06_tag', function (ui, el) {
    var st = { b: 220, h: 400, c: 25, ds: 8, s: 150, n1: 3, d1: 20, n2: 2, d2: 16, sock: 4, L: 4.5, sym: 'Ø' };
    var upd = function (k) { return function (v) { st[k] = v; draw(); }; };
    ui.select({ label: 'Ký hiệu đường kính trong tag', value: st.sym, options: [['Ø', 'Ø (3Ø20)'], ['d', 'd (3d20)']], onChange: function (v) { st.sym = v; draw(); } });
    var g = ui.group('Mặt cắt ngang dầm');
    ui.number({ label: 'b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: upd('b') }, g);
    ui.number({ label: 'h (mm)', value: st.h, min: 200, max: 1000, step: 10, onChange: upd('h') }, g);
    ui.number({ label: 'Lớp bảo vệ c (mm)', value: st.c, min: 15, max: 50, step: 5, onChange: upd('c') }, g);
    var g2 = ui.group('Nhóm thép (Tag)');
    ui.number({ label: 'Lớp dưới: số thanh', value: st.n1, min: 1, max: 6, step: 1, onChange: upd('n1') }, g2);
    ui.number({ label: 'Lớp dưới: Ø (mm)', value: st.d1, min: 10, max: 32, step: 2, onChange: upd('d1') }, g2);
    ui.number({ label: 'Lớp trên: số thanh', value: st.n2, min: 1, max: 6, step: 1, onChange: upd('n2') }, g2);
    ui.number({ label: 'Lớp trên: Ø (mm)', value: st.d2, min: 10, max: 32, step: 2, onChange: upd('d2') }, g2);
    ui.number({ label: 'Đai: Ø (mm)', value: st.ds, min: 6, max: 12, step: 2, onChange: upd('ds') }, g2);
    ui.number({ label: 'Đai: bước s (mm)', value: st.s, min: 50, max: 300, step: 10, onChange: upd('s') }, g2);
    var g3 = ui.group('Dòng thống kê của nhóm thép dưới');
    ui.number({ label: 'Số cấu kiện (So CK)', value: st.sock, min: 1, max: 100, step: 1, onChange: upd('sock') }, g3);
    ui.number({ label: 'Chiều dài mỗi thanh (m)', value: st.L, min: 1, max: 12, step: 0.1, onChange: upd('L') }, g3);
    var out = ui.readout([['tb', 'Tag thép dưới (Quantity & Type)'], ['tt', 'Tag thép trên'], ['ts', 'Tag đai (Type & Spacing)'], ['as', 'As dưới / As trên'], ['mu', 'Hàm lượng μ lớp dưới'], ['q', 'Tổng số thanh (Quantity × So CK)'], ['td', 'Tổng chiều dài TD'], ['tkl', 'Tổng khối lượng TKL']]);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function draw() {
      var o = calc(st), W = 520, H = 430, k = Math.min(200 / st.b, 230 / st.h), ox = 120, oy = 90, w = st.b * k, h = st.h * k, s = '', i, T = 'style="fill:var(--text)"';
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + h + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
      var q = (st.c + st.ds / 2) * k;
      s += '<rect x="' + (ox + q) + '" y="' + (oy + q) + '" width="' + (w - 2 * q) + '" height="' + (h - 2 * q) + '" rx="' + (3 * st.ds * k) + '" fill="none" stroke="#2f9e44" stroke-width="' + Math.max(2, st.ds * k) + '"/>';
      function pos(n, d) { var a = st.c + st.ds + d / 2, r = [], j; for (j = 0; j < n; j++) r.push(n > 1 ? a + j * (st.b - 2 * a) / (n - 1) : st.b / 2); return r; }
      var yb = oy + (st.h - st.c - st.ds - st.d1 / 2) * k, yt = oy + (st.c + st.ds + st.d2 / 2) * k, xb = pos(st.n1, st.d1), xt = pos(st.n2, st.d2);
      xb.forEach(function (x) { s += '<circle cx="' + (ox + x * k) + '" cy="' + yb + '" r="' + Math.max(3, st.d1 / 2 * k) + '" fill="#d9480f"/>'; });
      xt.forEach(function (x) { s += '<circle cx="' + (ox + x * k) + '" cy="' + yt + '" r="' + Math.max(3, st.d2 / 2 * k) + '" fill="#c2255c"/>'; });
      /* Multi-Rebar Annotation: đường dim qua các thanh + tag */
      var yd = oy + h + 26, x0 = ox + xb[0] * k, x1 = ox + xb[xb.length - 1] * k;
      s += '<line x1="' + x0 + '" y1="' + yd + '" x2="' + x1 + '" y2="' + yd + '" stroke="#1c7ed6" stroke-width="1.5"/>';
      xb.forEach(function (x) { s += '<line x1="' + (ox + x * k) + '" y1="' + (yb + 4) + '" x2="' + (ox + x * k) + '" y2="' + (yd + 5) + '" stroke="#1c7ed6" stroke-width="1" stroke-dasharray="3 2"/>'; });
      s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (yd + 24) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1c7ed6">' + o.tBot + '</text>';
      var ydt = oy - 24, tx0 = ox + xt[0] * k, tx1 = ox + xt[xt.length - 1] * k;
      s += '<line x1="' + tx0 + '" y1="' + ydt + '" x2="' + tx1 + '" y2="' + ydt + '" stroke="#1c7ed6" stroke-width="1.5"/>';
      xt.forEach(function (x) { s += '<line x1="' + (ox + x * k) + '" y1="' + (yt - 4) + '" x2="' + (ox + x * k) + '" y2="' + (ydt - 5) + '" stroke="#1c7ed6" stroke-width="1" stroke-dasharray="3 2"/>'; });
      s += '<text x="' + ((tx0 + tx1) / 2) + '" y="' + (ydt - 8) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1c7ed6">' + o.tTop + '</text>';
      /* tag đai với leader */
      var sx = ox + w - q, sy = oy + h * 0.5;
      s += '<line x1="' + sx + '" y1="' + sy + '" x2="' + (ox + w + 40) + '" y2="' + (sy - 30) + '" stroke="#2f9e44" stroke-width="1.5"/><text x="' + (ox + w + 44) + '" y="' + (sy - 28) + '" font-size="15" font-weight="700" fill="#2f9e44">' + o.tStir + '</text>';
      s += '<text x="' + (ox + w / 2) + '" y="' + (oy + h / 2 + 4) + '" text-anchor="middle" font-size="12" style="fill:var(--muted)">' + st.b + '×' + st.h + '</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:560px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt cắt ngang dầm có tag thép">' + s + '</svg>';
      out('tb', o.tBot); out('tt', o.tTop); out('ts', o.tStir); out('as', fm(o.As1, 0) + ' / ' + fm(o.As2, 0) + ' mm²'); out('mu', fm(o.mu1, 2) + '%');
      out('q', o.qty + ' thanh'); out('td', fm(o.TD, 1) + ' m'); out('tkl', fm(o.TKL, 1) + ' kg');
    }
    draw();
    el.__debug = function () { return { st: st, o: calc(st) }; };
  });
})();
