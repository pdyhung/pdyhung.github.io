/* ch07_net.js — Edge Settings: bật từng hiệu ứng nét, và bẫy màu Selected/Locked trùng nhau. */
(function () {
  'use strict';
  GeoWidget.register('ch07_net', function (ui, el) {
    var st = { prof: true, depth: false, ext: false, end: false, jit: false, lock: 'red' };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;max-width:560px;margin:0 auto'; ui.stage.appendChild(box);
    var P = { A: [40, 190], B: [200, 265], C: [380, 185], D: [220, 120], E: [40, 100], F: [200, 175], G: [380, 95], H: [220, 40] };
    var edges = ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'], profile = ['AB', 'BC', 'CG', 'GH', 'HE', 'AE'];
    var faces = [['ABFE', '#e9e9e6'], ['BCGF', '#d6d6d2'], ['EFGH', '#b9bbb8']];
    function line(a, b, w, col) {
      var p = P[a], q = P[b], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), e = st.ext ? 16 / l : 0;
      var x0 = p[0] - dx * e, y0 = p[1] - dy * e, x1 = q[0] + dx * e, y1 = q[1] + dy * e, s = '', n = st.jit ? 3 : 1;
      for (var k = 0; k < n; k++) {
        var o = st.jit ? (k - 1) * 2.6 : 0, m = st.jit ? (k % 2 ? 4 : -4) : 0;
        s += '<path d="M' + (x0 + o) + ' ' + (y0 - o) + ' Q' + ((x0 + x1) / 2 - dy / l * m) + ' ' + ((y0 + y1) / 2 + dx / l * m) + ' ' + (x1 - o) + ' ' + (y1 + o) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"/>';
      }
      return s;
    }
    function draw() {
      var s = '<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="Khối hộp với các hiệu ứng nét"><rect width="560" height="300" fill="#f4f5f2" rx="8"/>';
      faces.forEach(function (f) { s += '<polygon points="' + f[0].split('').map(function (k) { return P[k].join(','); }).join(' ') + '" fill="' + f[1] + '"/>'; });
      var count = st.prof ? profile.length : 0;
      edges.forEach(function (e) {
        var w = 1.3;
        if (st.depth) w = e === 'BF' || e === 'AB' || e === 'BC' ? 4 : e === 'GH' || e === 'HE' ? 1 : 2.2;
        if (st.prof && profile.indexOf(e) >= 0) w = Math.max(w, 4.2);
        s += line(e[0], e[1], w, '#1b1f24'); count += st.jit ? 3 : 1;
      });
      if (st.end) edges.forEach(function (e) {
        var p = P[e[0]], q = P[e[1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = 14 / l;
        s += '<path d="M' + p[0] + ' ' + p[1] + 'L' + (p[0] + (q[0] - p[0]) * t) + ' ' + (p[1] + (q[1] - p[1]) * t) + 'M' + q[0] + ' ' + q[1] + 'L' + (q[0] - (q[0] - p[0]) * t) + ' ' + (q[1] - (q[1] - p[1]) * t) + '" stroke="#1b1f24" stroke-width="7"/>';
        count += 2;
      });
      var sel = '#1f5fe0', lk = st.lock === 'red' ? '#d92d20' : sel;
      function cube(x, col, label) {
        return '<g stroke="' + col + '" stroke-width="2.4" fill="#fff"><path d="M' + x + ' 232l34 16 34-16v-30l-34-16-34 16z"/><path fill="none" d="M' + x + ' 202l34 16 34-16M' + (x + 34) + ' 218v30"/></g><text x="' + (x + 34) + '" y="280" text-anchor="middle" font-size="15" fill="#1b1f24">' + label + '</text>';
      }
      s += cube(390, sel, 'đang chọn') + cube(478, lk, 'đã Lock') + '</svg>';
      box.innerHTML = s;
      var extra = [st.prof, st.depth, st.ext, st.end, st.jit].filter(Boolean).length;
      out('n', String(extra));
      out('seg', String(count));
      out('v', extra ? 'nặng thêm: khi dựng hình hãy tắt' : 'đúng kiểu dựng hình: chỉ còn Edges');
      out('lk', st.lock === 'red' ? 'phân biệt được khối bị khóa' : 'không nhận ra khối nào đang bị khóa');
    }
    [['prof', 'Profiles (đậm đường bao)'], ['depth', 'Depth Cue (đậm theo độ gần)'], ['ext', 'Extension (nét kéo quá góc)'], ['end', 'Endpoints (đậm đầu mút)'], ['jit', 'Jitter (nét run)']].forEach(function (a) {
      ui.checkbox(a[1], st[a[0]], function (v) { st[a[0]] = v; draw(); });
    });
    ui.select({ label: 'Màu Locked (Modeling Settings)', value: st.lock, options: [['red', 'Đỏ (khác màu Selected)'], ['blue', 'Xanh (lỗi: trùng Selected)']], onChange: function (v) { st.lock = v; draw(); } });
    var out = ui.readout([['n', 'Hiệu ứng nét đang bật'], ['seg', 'Số đoạn nét phải vẽ (minh họa)'], ['v', 'Nhận xét'], ['lk', 'Màu khóa']]);
    draw(); el.__debug = function () { return st; };
  });
})();
