(function () {
  'use strict';
  /* Dầm thép đơn giản nhịp 12 m tăng cường bằng dây căng gãy khúc A – D – B qua một thanh chống ở giữa nhịp.
     Ba trạng thái: dầm không có dây; giai đoạn căng (chỉ lực căng X); giai đoạn sử dụng (X + tải q).
     Giải bằng bộ giải độ cứng (GeoWidget.Frame), lực căng đặt bằng cách làm ngắn dây (KCT6.prestress). */
  var L = 12, E = 2.1e8;                                   // m, kN/m²
  var SEC = { A: 7808e-6, I: 2.1615e-4, W: 1.0807e-3 };   // I400 tổ hợp: cánh 200×12, bụng 376×8
  var AD = 280e-6, ED = 1.95e8, FD = 1100;                // 2 cáp 15,2 mm; f_d minh họa 1100 MPa
  GeoWidget.register('ch06_dam_cang_day', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { st: cfg.st || 'S', q: cfg.q != null ? cfg.q : 15, X: cfg.X != null ? cfg.X : 120, h: cfg.h || 1, diag: 'M' };
    var st = Object.assign({}, D0), ctl = {};
    ctl.st = ui.select({ label: 'Trạng thái', value: st.st, options: [['0', 'Dầm không có dây, chịu tải q'], ['C', 'Giai đoạn căng: chỉ lực căng X'], ['S', 'Giai đoạn sử dụng: X + tải q']], onChange: function (v) { st.st = v; redraw(); } });
    ctl.q = ui.slider({ label: 'Tải tính toán q', min: 0, max: 25, step: 0.5, value: st.q, decimals: 1, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    ctl.X = ui.slider({ label: 'Lực căng X (khi chưa có tải)', min: 0, max: 250, step: 5, value: st.X, unit: 'kN', onInput: function (v) { st.X = v; redraw(); } });
    ctl.h = ui.slider({ label: 'Chiều cao thanh chống h', min: 0.5, max: 1.5, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    ctl.diag = ui.select({ label: 'Biểu đồ', value: st.diag, options: [['M', 'Mômen uốn M'], ['N', 'Lực dọc N'], ['def', 'Hình dạng biến dạng']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); ['q', 'X', 'h'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.st.value = st.st; ctl.diag.value = st.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['T', 'Lực kéo trong dây'], ['Mc', 'Mômen giữa nhịp M_C'], ['Mx', '|M| lớn nhất trong dầm'], ['N', 'Lực dọc trong dầm'], ['s', 'Ứng suất lớn nhất trong dầm |N|/A + |M|/W'], ['k', 'Kiểm tra (f = 210 MPa; dây f_d = 1100 MPa)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.4, 4.2, 13.4, -3.4], axis: false, grid: false, ratio: 0.55, maxH: 420,
      hint: 'Dầm I400 (A = 78,1 cm², W = 1081 cm³), dây 2 cáp 15,2 mm. M vẽ về phía thớ căng; N: cam là kéo, xanh là nén.', aria: 'Dầm tăng cường bằng dây căng: sơ đồ và biểu đồ nội lực' });
    var mod, res;
    function model() {
      var full = st.st !== '0';
      var m = { nodes: [[0, 0], [L / 2, 0], [L, 0]], members: [{ i: 0, j: 1, EA: E * SEC.A }, { i: 1, j: 2, EA: E * SEC.A }],
        supports: [{ n: 0, type: 'pin' }, { n: 2, type: 'roller' }], EI: E * SEC.I, loads: [] };
      if (full) {
        m.nodes.push([L / 2, -st.h]);
        m.members.push({ i: 1, j: 3, type: 'truss', EA: E * 1e-3 }, { i: 0, j: 3, type: 'truss', EA: ED * AD }, { i: 3, j: 2, type: 'truss', EA: ED * AD });
      }
      return m;
    }
    function draw(board, C) {
      GeoWidget.drawFrame(board, C, mod, res, { size: 0.32, diagram: st.diag, scale: 2.2, defScale: 1.0, showReactions: false,
        labels: mod.nodes.length > 3 ? ['A', 'C', 'B', 'D'] : ['A', 'C', 'B'], labelOff: [[-1.3, 0.8], [0.9, 1.1], [1.3, 0.8], [1.5, -0.4]] });
      if (mod.nodes.length > 3 && st.st !== '0') {
        var Mh = GeoWidget.mech(board, C);
        Mh.text([L / 2 + 0.55, -st.h / 2], 'h', { color: C.muted, size: 13 });
      }
    }
    function redraw() {
      var q = st.q, loads = [{ t: 'wg', m: 0, w: q, label: 'q' }, { t: 'wg', m: 1, w: q, label: 'q' }];
      mod = model();
      var Tm = null, T;
      if (st.st === '0') { mod.loads = q > 0 ? loads : []; res = GeoWidget.Frame.solve(mod); }
      else {
        var ps = KCT6.prestress(mod, [3, 4], st.X, 3, loads);
        if (st.st === 'C') { res = ps.rX; mod.loads = [{ t: 'dL', m: 3, d: ps.d }, { t: 'dL', m: 4, d: ps.d }]; }
        else { res = ps.rT; mod.loads = (q > 0 ? loads : []).concat([{ t: 'dL', m: 3, d: ps.d }, { t: 'dL', m: 4, d: ps.d }]); }
        Tm = 3;
      }
      var Mx = 0, Nb = 0, s = 0;
      for (var k = 0; k < 2; k++) {
        var o = res.mem[k];
        for (var i = 0; i <= 60; i++) { var x = o.L * i / 60, M = o.M(x), N = o.N(x); Mx = Math.max(Mx, Math.abs(M)); s = Math.max(s, Math.abs(N) / SEC.A / 1000 + Math.abs(M) / SEC.W / 1000); }
        Nb = o.N(o.L / 2);
      }
      var Mc = res.mem[0].M(L / 2);
      if (Tm != null) { T = KCT6.N(res, Tm); out('T', KCT6.f(T, 1) + ' kN (σ_d = ' + KCT6.f(T / AD / 1000, 0) + ' MPa)'); }
      else out('T', 'không có dây');
      out('Mc', KCT6.f(Mc, 1) + ' kN·m' + (Mc < -0.05 ? ' (căng thớ trên)' : Mc > 0.05 ? ' (căng thớ dưới)' : ''));
      out('Mx', KCT6.f(Mx, 1) + ' kN·m');
      out('N', KCT6.f(Nb, 1) + ' kN' + (Nb < -0.05 ? ' (nén)' : ''));
      out('s', KCT6.f(s, 1) + ' MPa');
      var okB = s <= 210 + 1e-6, okD = Tm == null || T / AD / 1000 <= FD + 1e-6;
      out('k', (okB ? 'dầm đạt ✓' : 'dầm vượt f ✗') + ' · ' + (Tm == null ? '—' : okD ? 'dây đạt ✓' : 'dây vượt f_d ✗'));
      KCT6.show(ctl.X, st.st !== '0'); KCT6.show(ctl.h, st.st !== '0'); KCT6.show(ctl.q, st.st !== 'C');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, Mc: res && res.mem[0].M(L / 2) }; };
  });
})();
