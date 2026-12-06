(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var H = 6.63e-34, CL = 3.00e8, QE = 1.60e-19, HC = 1240;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function spec(l) {
    var r = 0, g = 0, b = 0, k = 1;
    if (l < 380) return '#8a5cf6';
    if (l > 780) return '#b0413e';
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
    if (l < 420) k = 0.4 + 0.6 * (l - 380) / 40; else if (l > 700) k = 0.4 + 0.6 * (780 - l) / 80;
    var c = function (v) { return Math.round(255 * Math.pow(v * k, 0.8)); };
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  GeoWidget.register('ch07_phong_xa', function (ui, el) {
    var SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ');
    var PAR = { u238: ['U-238', 92, 146, 'a'], ra226: ['Ra-226', 88, 138, 'a'], po210: ['Po-210', 84, 126, 'a'], c14: ['C-14', 6, 8, 'b-'], co60: ['Co-60', 27, 33, 'b-'], i131: ['I-131', 53, 78, 'b-'], c11: ['C-11', 6, 5, 'b+'], f18: ['F-18', 9, 9, 'b+'], na22: ['Na-22', 11, 11, 'b+'], tc99m: ['Tc-99m', 43, 56, 'g'] };
    var TY = { 'a': ['Phân rã α (hạt ⁴₂He)', -4, -2, 'Hạt α bị tờ giấy hoặc da chặn lại; ion hóa rất mạnh, nguy hiểm khi nuốt/hít chất phát α'], 'b-': ['Phân rã β⁻ (electron + phản neutrino)', 0, 1, 'Hạt β đi qua tờ giấy, bị tấm nhôm dày vài mm chặn; ion hóa trung bình'], 'b+': ['Phân rã β⁺ (pôzitron + neutrino)', 0, -1, 'Giống β⁻ về khả năng đâm xuyên; pôzitron gặp electron thì hủy cặp thành hai photon γ'], 'g': ['Phân rã γ (photon năng lượng cao)', 0, 0, 'Photon γ đâm xuyên rất mạnh; cần chì dày hoặc bê tông; ion hóa yếu']};
    var D0 = { p: 'u238', ty: 'a' };
    var st = { Z: 92, N: 146, ty: 'a', steps: 0, p: 'u238' };
    function nm(Z, N) { return (SYM[Z - 1] || '?') + '-' + (Z + N); }
    function daughter() { var t = TY[st.ty], A = st.Z + st.N + t[1], Z = st.Z + t[2]; return { A: A, Z: Z, N: A - Z }; }
    var selP = ui.select({ label: 'Hạt nhân mẹ', value: st.p, options: Object.keys(PAR).map(function (k) { return [k, PAR[k][0] + '  (Z = ' + PAR[k][1] + ', N = ' + PAR[k][2] + ')']; }), onChange: function (v) { st.p = v; st.Z = PAR[v][1]; st.N = PAR[v][2]; st.ty = PAR[v][3]; st.steps = 0; var ss = ui.side.querySelectorAll('select'); if (ss[1]) ss[1].value = st.ty; refresh(); } });
    var selT = ui.select({ label: 'Kiểu phân rã', value: st.ty, options: Object.keys(TY).map(function (k) { return [k, TY[k][0]]; }), onChange: function (v) { st.ty = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↳ Phân rã tiếp (đặt hạt nhân con làm mẹ)', function () { var d = daughter(); if (d.Z < 1 || d.N < 0) return; st.Z = d.Z; st.N = d.N; st.steps++; refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.p = D0.p; st.Z = 92; st.N = 146; st.ty = 'a'; st.steps = 0; var ss = ui.side.querySelectorAll('select'); if (ss[0]) ss[0].value = D0.p; if (ss[1]) ss[1].value = 'a'; refresh(); }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['par', 'Hạt nhân mẹ (A ; Z ; N)'], ['dau', 'Hạt nhân con (A ; Z ; N)'], ['cons', 'Kiểm tra bảo toàn'], ['pen', 'Đâm xuyên / ion hóa'], ['steps', 'Số lần phân rã đã thực hiện']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 4.6, 5, -4.9], axis: false, grid: false, aria: 'Bảng nuclit mini với hạt nhân mẹ và hạt nhân con sau phân rã', hint: 'Trục ngang N (số nơtron), trục đứng Z (số prôtôn) · ô cam: mẹ · ô lục: con' });
    function eqn() {
      var d = daughter(), A = st.Z + st.N, p = SYM[st.Z - 1] || '?', q = SYM[d.Z - 1] || '?';
      var emit = { 'a': '⁴₂He', 'b-': '⁰₋₁e + ν̄', 'b+': '⁰₊₁e + ν', 'g': 'γ' }[st.ty];
      return A + '_' + st.Z + p + ' → ' + d.A + '_' + d.Z + q + (st.ty === 'g' ? '*' : '') + ' + ' + emit;
    }
    function refresh() {
      var d = daughter(), A = st.Z + st.N, t = TY[st.ty];
      out('eq', d.Z < 1 || d.N < 0 ? 'không hợp lệ' : nm(st.Z, st.N) + ' → ' + nm(d.Z, d.N) + (st.ty === 'g' ? '*' : '') + ' + ' + { 'a': '⁴₂He (α)', 'b-': 'e⁻ + ν̄', 'b+': 'e⁺ + ν', 'g': 'γ' }[st.ty]);
      out('par', A + ' ; ' + st.Z + ' ; ' + st.N + '  (' + nm(st.Z, st.N) + ')');
      out('dau', d.Z < 1 || d.N < 0 ? 'không hợp lệ' : d.A + ' ; ' + d.Z + ' ; ' + d.N + '  (' + nm(d.Z, d.N) + ')');
      var lepA = st.ty === 'a' ? 4 : 0, lepZ = { 'a': 2, 'b-': -1, 'b+': 1, 'g': 0 }[st.ty];
      out('cons', 'A: ' + A + ' = ' + d.A + ' + ' + lepA + ' ;  Z: ' + st.Z + ' = ' + d.Z + ' + ' + lepZ);
      out('pen', t[3]);
      out('steps', String(st.steps));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cell = function (dz, dn) { return [dn, dz]; };
      for (var dz = -3; dz <= 3; dz++) for (var dn = -4; dn <= 4; dn++) {
        (function (dz, dn) {
          var bx = dn * 1.0 - 0.5, by = dz * 1.0 - 0.5;
          var isP = dz === 0 && dn === 0;
          board.create('polygon', [[bx, by], [bx + 1, by], [bx + 1, by + 1], [bx, by + 1]], { fillColor: function () { var d = daughter(), dZ = d.Z - st.Z, dN = d.N - st.N; return isP ? C.fillOrange : (dz === dZ && dn === dN) ? C.fillGreen : 'none'; }, fillOpacity: function () { var d = daughter(), dZ = d.Z - st.Z, dN = d.N - st.N; return (isP || (dz === dZ && dn === dN)) ? 1 : 0; }, borders: { strokeColor: C.muted, strokeWidth: 0.8 }, vertices: { visible: false }, fixed: true, highlight: false });
          board.create('text', [bx + 0.08, by + 0.3, function () { var Z = st.Z + dz, N = st.N + dn; return Z < 1 || N < 0 ? '' : (SYM[Z - 1] || '?') + (Z + N); }], { color: C.text, fontSize: 12, fixed: true });
        })(dz, dn);
      }
      board.create('arrow', [[0, 0], [function () { return daughter().N - st.N; }, function () { return daughter().Z - st.Z; }]], { strokeColor: C.red, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return st.ty !== 'g'; } });
      board.create('text', [-4.9, 4.1, 'Z ↑ (prôtôn)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [2.6, -3.95, 'N → (nơtron)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [-4.9, -3.95, function () { return 'mẹ: ' + nm(st.Z, st.N) + '   con: ' + (function () { var d = daughter(); return d.Z < 1 || d.N < 0 ? '?' : nm(d.Z, d.N); })(); }], { color: C.text, fontSize: 13, fixed: true });
      fitTo(B, -5, 4.6, 5, -4.9); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var d = daughter(); return { Z: st.Z, N: st.N, A: st.Z + st.N, ty: st.ty, dA: d.A, dZ: d.Z, dN: d.N, steps: st.steps }; };
  });
})();
