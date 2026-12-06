/* ch02_luoi.js — Mô phỏng hộp thoại Grid của Tekla: gõ Coordinates X, Y (khoảng cách liên tiếp, cú pháp n*d), Z (cao độ tuyệt đối), Labels, Line extension → lưới 3D + bảng số đo. dùng tk3d. */
(function () {
  'use strict';
  var PRESET = {
    bt01: { x: '0 3000 3000', y: '0 3000 3000', z: '0 3000 6000', lx: 'A B C', ly: '1 2 3', lz: '±0.00 +3.00 +6.00', ext: 1000 },
    bt02: { x: '0 10000 10000 8000 8000', y: '0 5900 5900', z: '0 400 5300 6240', lx: '1 2 3 4 5', ly: 'A B C', lz: '±0.00 +0.40 +5.30 +6.24', ext: 1000 },
    short: { x: '0 3*3000', y: '0 2*4000', z: '0 3000 6000', lx: 'A B C D', ly: '1 2 3', lz: '±0.00 +3.00 +6.00', ext: 2000 },
    wrongz: { x: '0 3000 3000', y: '0 3000 3000', z: '0 3000 3000', lx: 'A B C', ly: '1 2 3', lz: '±0.00 +3.00 +6.00', ext: 1000 }
  };
  function parse(str, relative) {
    var toks = String(str || '').trim().split(/[\s;]+/).filter(Boolean), d = [], err = '';
    toks.forEach(function (t) {
      var m = /^(\d+)\*(-?\d+(?:[.,]\d+)?)$/.exec(t);
      if (m) { var n = Math.min(+m[1], 40), v = parseFloat(m[2].replace(',', '.')); for (var i = 0; i < n; i++) d.push(v); return; }
      var v2 = parseFloat(t.replace(',', '.'));
      if (isNaN(v2) || !/^-?\d+(?:[.,]\d+)?$/.test(t)) { err = 'Không đọc được "' + t + '"'; return; }
      d.push(v2);
    });
    var vals = [], s = 0;
    d.forEach(function (v) { if (relative) { s += v; vals.push(s); } else vals.push(v); });
    return { vals: vals, err: err };
  }
  window.CH02_GRID_PARSE = parse;
  GeoWidget.register('ch02_luoi', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var st = JSON.parse(JSON.stringify(PRESET[el.getAttribute('data-preset') || 'bt01']));
    var inputs = {};
    function txt(label, key, parent) {
      var box = document.createElement('div'), id = 'w' + Math.random().toString(36).slice(2);
      box.className = 'ctl ctl-inline';
      box.innerHTML = '<label for="' + id + '">' + label + '</label>';
      var inp = document.createElement('input'); inp.type = 'text'; inp.id = id; inp.className = 'num'; inp.value = st[key]; inp.style.width = '100%';
      function commit() { st[key] = inp.value; draw(true); }
      inp.addEventListener('change', commit);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') commit(); });
      box.appendChild(inp); parent.appendChild(box); inputs[key] = inp; return inp;
    }
    var gc = ui.group('Coordinates (mm)');
    txt('X — khoảng cách liên tiếp', 'x', gc);
    txt('Y — khoảng cách liên tiếp', 'y', gc);
    txt('Z — cao độ tuyệt đối', 'z', gc);
    var gl = ui.group('Labels');
    txt('Nhãn phương X', 'lx', gl); txt('Nhãn phương Y', 'ly', gl); txt('Nhãn cao độ Z', 'lz', gl);
    var ge = ui.group('Line extension');
    var next = ui.number({ label: 'Độ vươn (mm)', value: st.ext, min: 0, max: 10000, step: 100, onChange: function (v) { st.ext = v; draw(); } }, ge);
    var row = ui.row('Nạp mẫu');
    function load(k) { st = JSON.parse(JSON.stringify(PRESET[k])); Object.keys(inputs).forEach(function (q) { inputs[q].value = st[q]; }); next.value = st.ext; draw(true); }
    ui.button(row, 'BT-01', function () { load('bt01'); }, 'chip');
    ui.button(row, 'BT-02', function () { load('bt02'); }, 'chip');
    ui.button(row, 'Dùng n*d', function () { load('short'); }, 'chip');
    ui.button(row, 'Lỗi: Z như X', function () { load('wrongz'); }, 'chip');
    var out = ui.readout([['nx', 'Số trục phương X'], ['ny', 'Số trục phương Y'], ['nz', 'Số cao độ Z'], ['ax', 'Vị trí tuyệt đối X'], ['ay', 'Vị trí tuyệt đối Y'], ['az', 'Cao độ Z (mm)'], ['dim', 'Kích thước tổng X × Y × cao'], ['lab', 'Nhãn đang gán'], ['chk', 'Kiểm tra']]);
    var S = GeoWidget.scene3d(ui, { cam: [5.2, 3.6, 6.2], aria: 'Lưới trục Tekla ba chiều' });
    var g = null, P = null, inited = false;
    function words(s, n, dflt) { var a = String(s || '').trim().split(/\s+/).filter(Boolean); var r = []; for (var i = 0; i < n; i++) r.push(a[i] != null ? a[i] : dflt(i)); return r; }
    function calc() {
      var X = parse(st.x, true), Y = parse(st.y, true), Z = parse(st.z, false);
      var nx = X.vals.length, ny = Y.vals.length, nz = Z.vals.length;
      var lx = String(st.lx || '').trim().split(/\s+/).filter(Boolean), ly = String(st.ly || '').trim().split(/\s+/).filter(Boolean), lz = String(st.lz || '').trim().split(/\s+/).filter(Boolean);
      var msgs = [];
      if (X.err || Y.err || Z.err) msgs.push(X.err || Y.err || Z.err);
      if (lx.length < nx) msgs.push('thiếu ' + (nx - lx.length) + ' nhãn X');
      if (ly.length < ny) msgs.push('thiếu ' + (ny - ly.length) + ' nhãn Y');
      if (lz.length < nz) msgs.push('thiếu ' + (nz - lz.length) + ' nhãn Z');
      for (var i = 1; i < nz; i++) if (Z.vals[i] <= Z.vals[i - 1]) { msgs.push('Z phải tăng dần (cao độ tuyệt đối)'); break; }
      return { X: X.vals, Y: Y.vals, Z: Z.vals, nx: nx, ny: ny, nz: nz, lx: lx, ly: ly, lz: lz, msgs: msgs };
    }
    function refresh() {
      var p = P;
      out('nx', p.nx + ' (' + p.lx.slice(0, p.nx).join(', ') + ')');
      out('ny', p.ny + ' (' + p.ly.slice(0, p.ny).join(', ') + ')');
      out('nz', p.nz + ' (' + p.lz.slice(0, p.nz).join(' ') + ')');
      out('ax', p.X.join('; ') || '–');
      out('ay', p.Y.join('; ') || '–');
      out('az', p.Z.join('; ') || '–');
      out('dim', (p.nx ? f(p.X[p.nx - 1], 0) : 0) + ' × ' + (p.ny ? f(p.Y[p.ny - 1], 0) : 0) + ' × ' + (p.nz ? f(p.Z[p.nz - 1], 0) : 0) + ' mm');
      out('lab', 'X: ' + (p.lx.length >= p.nx ? 'đủ' : 'thiếu') + ' · Y: ' + (p.ly.length >= p.ny ? 'đủ' : 'thiếu') + ' · Z: ' + (p.lz.length >= p.nz ? 'đủ' : 'thiếu'));
      out('chk', p.msgs.length ? '⚠ ' + p.msgs.join('; ') : '✔ hợp lệ');
    }
    function draw(reset) {
      P = calc(); refresh();
      if (!S) return;
      if (g) S.dispose(g);
      g = new THREE.Group(); S.scene.add(g);
      if (P.nx < 1 || P.ny < 1 || P.nz < 1) return;
      var X = P.X.map(function (v) { return v / 1000; }), Y = P.Y.map(function (v) { return v / 1000; }), Z = P.Z.map(function (v) { return v / 1000; });
      var lx = Math.max(X[P.nx - 1] - X[0], 0.5), ly = Math.max(Y[P.ny - 1] - Y[0], 0.5), zt = Math.max(Z[P.nz - 1], 1), e = st.ext / 1000;
      var cx = (X[0] + X[P.nx - 1]) / 2, cy = (Y[0] + Y[P.ny - 1]) / 2, cz = zt / 2;
      var span = Math.max(lx, ly, zt);
      if (reset || !inited) S.setView(span * 0.6 + 0.6, -cz - 0.45, { reset: !!reset });
      g.position.fromArray(TK.P(-cx, -cy, -cz));
      var sz = Math.max(0.25, span * 0.03);
      TK.grids(S, g, X, Y, { z: 0, ext: e, size: sz, namesX: words(st.lx, P.nx, function (i) { return String.fromCharCode(65 + i); }), namesY: words(st.ly, P.ny, function (i) { return String(i + 1); }) });
      var lzs = words(st.lz, P.nz, function (i) { return '+' + Z[i].toFixed(2); });
      Z.forEach(function (z, i) {
        if (i > 0) TK.level(S, g, z, '', [X[0] - e, Y[0] - e, X[P.nx - 1] + e, Y[P.ny - 1] + e]);
        g.add(S.label(lzs[i], TK.P(X[P.nx - 1] + e + sz * 2, Y[0] - e, z), sz * 0.8));
      });
      X.forEach(function (x) { Y.forEach(function (y) { g.add(S.line(TK.P(x, y, Z[0]), TK.P(x, y, zt), { color: TK.COL.grid, dashed: true })); }); });
      inited = true;
    }
    draw('view');
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, P: P }; };
  });
})();
