/* ch06_xa_go.js — Bố trí xà gồ mái Z200, giằng xà gồ (sag rod) và xà gồ tường C150 cho nhà xưởng BT-02. SVG thuần.
   Mô hình window.CH06_XAGO dùng lại để tính đáp số. Bước xà gồ đo DỌC MÁI; xà gồ đỉnh thêm vào nếu phần dư còn lại. */
(function () {
  'use strict';
  var DEF = { B: 11800, rise: 940, sp: 1200, e0: 0, Lb: 36000, nf: 5, rows: 1, hw: 4900, sw: 1000 };
  var kgZ = 2 * (200 + 68 + 62 + 20 + 20 - 4 * 2) * 7850e-6, kgC = 2 * (150 + 2 * 65 + 2 * 20 - 4 * 2) * 7850e-6, kgRod = Math.PI * 12 * 12 / 4 * 7850e-6;
  function model(p) {
    var half = p.B / 2, Lr = Math.hypot(half, p.rise), pos = [], k;
    for (k = 0; p.e0 + k * p.sp <= Lr - 1; k++) pos.push(p.e0 + k * p.sp);
    var ridge = pos[pos.length - 1] < Lr - 1; if (ridge) pos.push(Lr);
    var n1 = pos.length, bay = p.nf - 1, perLine = Lr, kgPur = 2 * n1 * p.Lb / 1000 * kgZ;
    var rods = p.rows * 2 * (n1 - 1) * bay, rodLen = p.sp, kgRods = rods * rodLen / 1000 * kgRod;
    var girts = Math.max(0, Math.floor(p.hw / p.sw)), kgGirt = 2 * girts * p.Lb / 1000 * kgC;
    return { half: half, Lr: Lr, pos: pos, ridge: ridge, n1: n1, nTot: 2 * n1, pieces: 2 * n1 * bay, bayLen: p.Lb / bay, kgPur: kgPur, rods: rods, kgRods: kgRods,
      girts: girts, kgGirt: kgGirt, kgZ: kgZ, kgC: kgC, kgRod: kgRod, last: Lr - pos[n1 - 2 >= 0 ? n1 - 2 : 0], deg: Math.atan2(p.rise, half) * 180 / Math.PI, hoSpacing: p.sp * Math.cos(Math.atan2(p.rise, half)) };
  }
  window.CH06_XAGO = model; window.CH06_XAGO_DEF = DEF;
  var CSS = '.c6x{padding:10px;color:var(--text);font-size:13.5px}.c6x svg{width:100%;height:auto;display:block}.c6x .cap{font-size:12.5px;color:var(--muted);text-align:center;margin-top:4px}';
  function addCss() { if (document.getElementById('c6x-css')) return; var s = document.createElement('style'); s.id = 'c6x-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }

  GeoWidget.register('ch06_xa_go', function (ui, el) {
    addCss();
    var st = Object.assign({}, DEF), refs = {};
    function inp(label, key, min, max, step, grp) { refs[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; render(); } }, grp); }
    var g1 = ui.group('Mái (mm)');
    inp('Nhịp khung B', 'B', 3000, 40000, 100, g1); inp('Chênh cao đỉnh – nách', 'rise', 100, 6000, 10, g1);
    inp('Bước xà gồ dọc mái', 'sp', 400, 2500, 50, g1); inp('Xà gồ đầu tiên cách nách (dọc mái)', 'e0', 0, 1500, 10, g1);
    var g2 = ui.group('Toàn nhà và giằng');
    inp('Chiều dài nhà', 'Lb', 3000, 120000, 500, g2); inp('Số khung', 'nf', 2, 20, 1, g2); inp('Số hàng sag rod mỗi nhịp', 'rows', 0, 4, 1, g2);
    var g3 = ui.group('Tường (xà gồ C150)');
    inp('Chiều cao tường', 'hw', 1000, 12000, 100, g3); inp('Bước xà gồ tường', 'sw', 500, 2000, 50, g3);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại BT-02', function () { st = Object.assign({}, DEF); Object.keys(refs).forEach(function (k) { refs[k].value = st[k]; }); render(); }, 'btn secondary');
    var out = ui.readout([['lr', 'Chiều dài mái mỗi bên (dọc dốc)'], ['dg', 'Góc dốc / bước nằm ngang'], ['n1', 'Xà gồ mỗi mái'], ['nt', 'Tổng số hàng xà gồ (2 mái)'], ['pc', 'Số thanh xà gồ (mỗi nhịp 1 thanh)'], ['kz', 'Khối lượng xà gồ Z200'], ['sr', 'Sag rod Ø12'], ['gt', 'Xà gồ tường C150 (2 tường dài)'], ['rm', 'Khoảng dư cuối (đỉnh)']]);
    var box = document.createElement('div'); box.className = 'c6x'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var M = model(st), W = 520, H = 190, X0 = 20, k = (W - 2 * X0) / st.B, ky = Math.min(k * 4, 150 / Math.max(st.rise, 1)), yb = 150;
      function P(side, s) { var th = Math.atan2(st.rise, M.half), x = side ? st.B - s * Math.cos(th) : s * Math.cos(th), y = s * Math.sin(th); return [X0 + x * k, yb - y * ky]; }
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
      var a = P(0, 0), b = P(0, M.Lr), c = P(1, 0);
      s += '<polyline points="' + a.join(',') + ' ' + b.join(',') + ' ' + c.join(',') + '" fill="none" stroke="currentColor" stroke-width="2"/>';
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + a[0] + '" y2="' + (yb + 20) + '" stroke="currentColor" stroke-width="2"/><line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[0] + '" y2="' + (yb + 20) + '" stroke="currentColor" stroke-width="2"/>';
      [0, 1].forEach(function (sd) {
        M.pos.forEach(function (p, i) { var q = P(sd, p), last = M.ridge && i === M.n1 - 1; s += '<rect x="' + (q[0] - 3.5) + '" y="' + (q[1] - 7) + '" width="7" height="7" fill="' + (last ? '#e03131' : '#2f9e44') + '" stroke="currentColor" stroke-width="0.8"/>'; });
      });
      var q1 = P(0, M.pos[Math.min(1, M.n1 - 1)]); 
      s += '<text x="' + (X0 + 4) + '" y="' + (H - 18) + '" font-size="11" fill="currentColor">Xanh: đúng bước ' + fm(st.sp, 0) + ' dọc mái' + (M.ridge ? '; đỏ: xà gồ đỉnh thêm' : '') + '.</text><text x="' + (X0 + 4) + '" y="' + (H - 4) + '" font-size="11" fill="currentColor">Thang đứng phóng 4 lần (chỉ để nhìn dốc).</text></svg>';
      box.innerHTML = s + '<div class="cap">Mặt cắt khung: ' + M.n1 + ' xà gồ mỗi mái (đếm cả xà gồ biên ở nách)</div>';
      out('lr', fm(M.Lr, 1) + ' mm'); out('dg', fm(M.deg, 2) + '° ; ' + fm(M.hoSpacing, 1) + ' mm');
      out('n1', M.n1 + (M.ridge ? ' (gồm 1 xà gồ đỉnh)' : ''));
      out('nt', M.nTot + ' hàng × ' + fm(st.Lb / 1000, 1) + ' m'); out('pc', M.pieces + ' thanh (mỗi thanh ' + fm(M.bayLen / 1000, 2) + ' m)');
      out('kz', fm(M.kgPur, 1) + ' kg (' + fm(kgZ, 3) + ' kg/m)'); out('sr', M.rods + ' thanh ≈ ' + fm(M.kgRods, 1) + ' kg');
      out('gt', M.girts + ' hàng/tường, ' + fm(M.kgGirt, 1) + ' kg'); out('rm', fm(M.Lr - M.pos[Math.max(0, M.n1 - 2)], 1) + ' mm giữa xà gồ cuối và xà gồ đỉnh');
    }
    render(); el.__debug = function () { return { st: st, M: model(st) }; };
  });
})();
