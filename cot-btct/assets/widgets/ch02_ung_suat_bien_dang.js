(function () {
  'use strict';
  /* Widget ch02_ung_suat_bien_dang: quan hệ ứng suất – biến dạng của bê tông và cốt thép, và khối ứng suất chữ nhật quy đổi.
     Cấu hình JSON: {"mode":"betong"|"thep"|"khoi", "code":"tcvn"|"aci", "B":"B25", "thep":"CB400-V", "fc":28, "fy":420, "eps":1.5 (‰), "b":300, "c":200}
     Bê tông TCVN: đường parabol – chữ nhật lý tưởng hoá (minh họa): σ = Rb[1 − (1 − ε/εb0)²] khi ε ≤ εb0 = 2‰, σ = Rb tới εb2 = 3,5‰.
     Bê tông ACI: đường Hognestad (minh họa): parabol tới ε0 = 2f'c/Ec (tiếp tuyến ban đầu = Ec = 4700√f'c), rồi giảm tuyến tính 15% tới 3,8‰; dùng tới εcu = 3‰.
     Thép: đàn hồi – dẻo lý tưởng. Khối quy đổi: TCVN Rb trên 0,8c; ACI 0,85f'c trên β1c. */
  GeoWidget.register('ch02_ung_suat_bien_dang', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { mode: cfg.mode || 'betong', code: cfg.code || 'tcvn', B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V', fc: cfg.fc || 28, fy: cfg.fy || 420,
      eps: cfg.eps != null ? cfg.eps : 1.5, b: cfg.b || 300, c: cfg.c || 200 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.mode = ui.select({ label: 'Nội dung', value: st.mode, options: [['betong', 'Bê tông: ứng suất – biến dạng'], ['thep', 'Cốt thép: ứng suất – biến dạng'], ['khoi', 'Vùng nén: phân bố thực và khối chữ nhật']], onChange: function (v) { st.mode = v; redraw(); } });
    W.code = ui.select({ label: 'Tiêu chuẩn', value: st.code, options: [['tcvn', 'TCVN 5574:2018'], ['aci', 'ACI 318-19']], onChange: function (v) { st.code = v; redraw(); } });
    W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ' MPa)']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.thep = ui.select({ label: 'TCVN: cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rs = ' + L.TCVN_THEP[k].Rs + ' MPa)']; }), onChange: function (v) { st.thep = v; redraw(); } });
    W.fc = ui.slider({ label: 'ACI: f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    W.fy = ui.select({ label: 'ACI: cốt thép', value: String(st.fy), options: [['280', 'Grade 280 (fy = 280 MPa)'], ['420', 'Grade 420 (fy = 420 MPa)'], ['520', 'Grade 520 (fy = 520 MPa)']], onChange: function (v) { st.fy = +v; redraw(); } });
    W.eps = ui.slider({ label: 'Biến dạng ε để đọc ứng suất (nén +, ‰)', min: -10, max: 10, step: 0.05, value: st.eps, decimals: 2, unit: '‰', onInput: function (v) { st.eps = v; redraw(); } });
    W.c = ui.slider({ label: 'Vùng nén: chiều cao thực c', min: 50, max: 500, step: 5, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      W.mode.value = st.mode; W.code.value = st.code; W.B.value = st.B; W.thep.value = st.thep; W.fy.value = String(st.fy);
      W.fc.set(st.fc); W.eps.set(st.eps); W.c.set(st.c); redraw();
    }, 'btn secondary');
    var out = ui.readout([['r1', 'Đặc trưng vật liệu'], ['r2', 'Biến dạng đặc trưng'], ['r3', 'Giá trị đọc tại ε / khối nén'], ['r4', 'So sánh']]);
    var g = {};
    // các quy luật σ(ε), ε tính bằng số thực (không ‰), nén dương
    function concLaw() {
      if (st.code === 'aci') {
        var fc = st.fc, Ec = 4700 * Math.sqrt(fc), e0 = 2 * fc / Ec;
        return { peak: fc, Ec: Ec, e0: e0, eu: 0.003, emax: 0.0038,
          f: function (e) { if (e <= 0) return 0; if (e <= e0) return fc * (2 * e / e0 - (e / e0) * (e / e0)); return fc * Math.max(0, 1 - 0.15 * (e - e0) / (0.0038 - e0)); } };
      }
      var m = L.TCVN_BT[st.B], Rb = m.Rb;
      return { peak: Rb, Rbn: m.Rbn, e0: 0.002, eu: 0.0035, emax: 0.0035,
        f: function (e, R) { R = R || Rb; if (e <= 0) return 0; if (e <= 0.002) return R * (1 - Math.pow(1 - e / 0.002, 2)); return e <= 0.0035 ? R : 0; } };
    }
    function steelLaw() {
      if (st.code === 'aci') { var fy = st.fy; return { fy: fy, fyc: fy, Es: 200000, f: function (e) { return Math.max(-fy, Math.min(fy, 200000 * e)); } }; }
      var s = L.TCVN_THEP[st.thep];
      return { fy: s.Rs, fyc: s.Rsc, fn: s.Rsn, Es: 200000, f: function (e) { return e >= 0 ? Math.min(s.Rsc, 200000 * e) : Math.max(-s.Rs, 200000 * e); } };
    }
    function integ(f, eu, n) { var A = 0, Mt = 0; for (var i = 0; i < n; i++) { var u = (i + 0.5) / n, s = f(eu * u); A += s / n; Mt += s * u / n; } return { alpha: A, ytop: 1 - Mt / A }; }
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 40, 4.5, -4], axis: false, grid: false, keepAspect: false, ratio: 0.7, maxH: 500,
      hint: 'Bê tông và thép: trục ngang ε (‰), trục đứng σ (MPa), nén dương · Vùng nén: biến dạng (trái), ứng suất thực và khối chữ nhật (phải)',
      aria: 'Biểu đồ ứng suất biến dạng của vật liệu và khối ứng suất quy đổi' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function grid(Mh, C, bb, xl, yl) {
      var x0 = bb[0], x1 = bb[2], y0 = bb[3], y1 = bb[1], sx = nice(x1 - x0), sy = nice(y1 - y0), k;
      for (k = Math.ceil(x0 / sx) * sx; k <= x1 + 1e-9; k += sx) { Mh.line([k, y0], [k, y1], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, sx < 1 ? 1 : 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(y0 / sy) * sy; k <= y1 + 1e-9; k += sy) { Mh.line([x0, k], [x1, k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([x0, 0], [x1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, y0], [0, y1], { color: C.muted, width: 1.5 });
      Mh.text([x1, 0], xl + ' ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, y1 - (y1 - y0) * 0.01], '  ' + yl, { size: 12, color: C.muted, ax: 'left', ay: 'top' });
    }
    function curve(board, f, a, b, col, w, dash) {
      var xs = [], ys = []; for (var i = 0; i <= 160; i++) { var x = a + (b - a) * i / 160; xs.push(x); ys.push(f(x)); }
      board.create('curve', [xs, ys], { strokeColor: col, strokeWidth: w, dash: dash || 0, fixed: true, highlight: false });
    }
    function vmark(Mh, C, x, y1, lab, col) { Mh.line([x, 0], [x, y1], { color: col || C.purple, width: 1.2, dash: 2 }); Mh.text([x, y1], lab, { size: 11, color: col || C.purple, ay: 'bottom' }); }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), aci = st.code === 'aci', col = aci ? C.orange : C.blue, bb;
      if (st.mode === 'betong') {
        var cl = g.cl, top = cl.peak * 1.25;
        bb = [-0.45, top * 1.08, (aci ? 3.8 : 3.5) * 1.12, -top * 0.1]; board.setBoundingBox(bb, false);
        grid(Mh, C, bb, 'ε (‰)', 'σ (MPa)');
        if (!aci) {
          curve(board, function (x) { return cl.f(x / 1000, cl.Rbn); }, 0, 3.5, C.muted, 1.5, 2);
          Mh.text([2.75, cl.Rbn], 'Rbn', { size: 11, color: C.muted, ay: 'bottom' });
          curve(board, function (x) { return cl.f(x / 1000); }, 0, 3.5, col, 3);
          Mh.line([3.5, 0], [3.5, cl.peak], { color: col, width: 3 });
          Mh.text([2.75, cl.peak], 'Rb', { size: 12, color: col, ay: 'top' });
          vmark(Mh, C, 2, top * 0.98, 'εb0 = 2‰'); vmark(Mh, C, 3.5, top * 1.04, 'εb2 = 3,5‰');
        } else {
          curve(board, function (x) { return cl.f(x / 1000); }, 0, 3.8, col, 1.5, 2);
          curve(board, function (x) { return cl.f(x / 1000); }, 0, 3.0, col, 3);
          var x1t = Math.min(3.0, cl.peak * 1.15 / cl.Ec * 1000);
          Mh.line([0, 0], [x1t, cl.Ec * x1t / 1000], { color: C.green, width: 1.5, dash: 2 });
          Mh.text([x1t, cl.Ec * x1t / 1000], '  Ec', { size: 12, color: C.green, ax: 'left' });
          Mh.line([0, 0.85 * cl.peak], [3.8, 0.85 * cl.peak], { color: C.purple, width: 1.2, dash: 1 });
          Mh.text([3.8, 0.85 * cl.peak], '0,85f\'c ', { size: 11, color: C.purple, ax: 'right', ay: 'top' });
          Mh.text([cl.e0 * 1000 - 0.08, cl.peak * 1.02], 'f\'c', { size: 12, color: col, ax: 'right', ay: 'bottom' });
          vmark(Mh, C, cl.e0 * 1000, top * 0.98, 'ε0 = ' + F(cl.e0 * 1000, 2) + '‰'); vmark(Mh, C, 3, top * 1.04, 'εcu = 3‰');
        }
        var ee = Math.max(0, Math.min(st.eps, aci ? 3.8 : 3.5));
        Mh.dot([ee, cl.f(ee / 1000)], { color: C.red, size: 5 });
      } else if (st.mode === 'thep') {
        var sl = g.sl, fy = sl.fy, ex = 10;
        bb = [-ex * 1.08, fy * 1.35, ex * 1.08, -fy * 1.35]; board.setBoundingBox(bb, false);
        grid(Mh, C, bb, 'ε (‰)', 'σ (MPa)');
        curve(board, function (x) { return sl.f(x / 1000); }, -ex, ex, col, 3);
        if (!aci) {
          var fn = sl.fn; curve(board, function (x) { return Math.max(-fn, Math.min(fn, 200 * x)); }, -ex, ex, C.muted, 1.5, 2);
          Mh.text([ex, fn], 'Rsn ', { size: 11, color: C.muted, ax: 'right', ay: 'bottom' });
          Mh.text([ex, sl.fyc], 'Rsc ', { size: 12, color: col, ax: 'right', ay: 'top' });
          Mh.text([-ex, -sl.fy], ' Rs (kéo)', { size: 12, color: col, ax: 'left', ay: 'bottom' });
          vmark(Mh, C, sl.fy / 200, -fy * 1.25, 'εs,el', C.purple);
          Mh.line([-sl.fy / 200, 0], [-sl.fy / 200, -sl.fy], { color: C.purple, width: 1.2, dash: 2 });
        } else {
          Mh.text([ex, fy], 'fy ', { size: 12, color: col, ax: 'right', ay: 'top' });
          var ety = fy / 200;
          Mh.line([-ety, 0], [-ety, -fy], { color: C.purple, width: 1.2, dash: 2 }); Mh.text([-ety, -fy * 1.12], '−εty', { size: 11, color: C.purple });
          Mh.line([-(ety + 3), 0], [-(ety + 3), -fy], { color: C.green, width: 1.2, dash: 2 }); Mh.text([-(ety + 3), -fy * 1.24], 'kéo: εty + 3‰', { size: 11, color: C.green });
        }
        Mh.dot([st.eps, sl.f(st.eps / 1000)], { color: C.red, size: 5 });
      } else {
        // vùng nén: trục đứng = chiều sâu từ thớ nén (0 ở trên), đơn vị mm; trái: biến dạng; phải: ứng suất
        var c = st.c, cl2 = g.cl, sx = 120 / (cl2.peak), gap = 60, ew = 120;
        bb = [-ew - gap - 45, c * 0.25, 165, -c * 1.3]; // y: 0 là thớ nén biên, −c là trục trung hoà
        board.setBoundingBox(bb, false);
        var ex0 = -gap;
        Mh.line([ex0, 0], [ex0, -c * 1.15], { color: C.muted, width: 1.5 }); Mh.line([0, 0], [0, -c * 1.15], { color: C.muted, width: 1.5 });
        Mh.poly([[ex0, 0], [ex0 - ew, 0], [ex0, -c]], { fill: C.fillPurple, color: C.purple, width: 1.5 });
        Mh.text([ex0 - ew, 0], (aci ? 'εcu = 3‰' : 'εb2 = 3,5‰'), { size: 11, color: C.purple, ay: 'bottom' });
        Mh.text([ex0 - ew / 2, -c * 1.08], 'biến dạng', { size: 12, color: C.purple });
        Mh.line([ex0 - ew - 10, -c], [160, -c], { color: C.purple, width: 1.5, dash: 2 });
        Mh.text([150, -c], 'trục trung hoà ', { size: 11, color: C.purple, ax: 'right', ay: 'top' });
        // ứng suất thực
        var pts = [[0, -c]];
        for (var i = 0; i <= 60; i++) { var u = i / 60, e = cl2.eu * u, y = -c + c * u; pts.push([cl2.f(e) * sx, y]); }
        pts.push([0, 0]);
        Mh.poly(pts, { fill: C.fillBlue, color: col, width: 2 });
        var blk = g.blk;
        Mh.poly([[0, 0], [blk.s * sx, 0], [blk.s * sx, -blk.a], [0, -blk.a]], { fill: 'none', color: C.orange, width: 2.5 });
        Mh.line([0, -blk.a], [blk.s * sx + 8, -blk.a], { color: C.orange, width: 1.2, dash: 2 });
        Mh.text([blk.s * sx + 10, -blk.a], (aci ? 'a = β₁c' : 'x = 0,8c'), { size: 11, color: C.orange, ax: 'left' });
        Mh.text([blk.s * sx, 0], (aci ? '0,85f\'c' : 'Rb'), { size: 11, color: C.orange, ay: 'bottom' });
        // hợp lực
        var yr = -g.cur.ytop * c, yb = -blk.a / 2;
        Mh.force([cl2.peak * sx * 1.25, yr], [cl2.peak * sx * 0.9, yr], '', { color: col, width: 2 });
        Mh.force([cl2.peak * sx * 1.25, yb], [cl2.peak * sx * 0.9, yb], '', { color: C.orange, width: 2 });
        Mh.text([60, -c * 1.08], 'ứng suất', { size: 12, color: col });
      }
    }
    function redraw() {
      var aci = st.code === 'aci';
      g.cl = concLaw(); g.sl = steelLaw();
      if (st.mode === 'betong') {
        var cl = g.cl, ee = Math.max(0, Math.min(st.eps, aci ? 3.8 : 3.5));
        if (aci) {
          out('r1', 'f\'c = ' + st.fc + ' MPa ; Ec = 4700√f\'c = ' + F(cl.Ec, 0) + ' MPa ; β₁ = ' + F(L.beta1(st.fc), 3));
          out('r2', 'ε0 = 2f\'c/Ec = ' + F(cl.e0 * 1000, 2) + '‰ ; εcu = 3‰ (giới hạn thiết kế)');
        } else {
          var m = L.TCVN_BT[st.B];
          out('r1', st.B + ': Rbn = ' + F(m.Rbn, 1) + ' MPa, Rb = ' + F(m.Rb, 1) + ' MPa, Rbt = ' + F(m.Rbt, 2) + ' MPa, Eb = ' + F(m.Eb, 0) + ' MPa');
          out('r2', 'εb0 = 2‰ (nén đều) ; εb2 = 3,5‰ (nén khi uốn, nén lệch tâm)');
        }
        out('r3', 'ε = ' + F(ee, 2) + '‰ → σ = ' + F(cl.f(ee / 1000), 2) + ' MPa' + (st.eps < 0 ? ' (bê tông chịu kéo: bỏ qua khi tính khả năng chịu lực)' : ''));
        out('r4', aci ? 'Đường cong minh họa dạng Hognestad, tiếp tuyến ban đầu bằng Ec' : 'Đường parabol – chữ nhật minh họa; nét đứt dùng Rbn');
      } else if (st.mode === 'thep') {
        var sl = g.sl, sg = sl.f(st.eps / 1000);
        if (aci) {
          out('r1', 'Grade ' + st.fy + ': fy = ' + st.fy + ' MPa ; Es = 200 000 MPa');
          out('r2', 'εty = fy/Es = ' + F(st.fy / 200, 2) + '‰ ; kiểm soát kéo khi εt ≥ εty + 3‰ = ' + F(st.fy / 200 + 3, 2) + '‰');
        } else {
          var s = L.TCVN_THEP[st.thep];
          out('r1', st.thep + ': Rsn = ' + s.Rsn + ' MPa, Rs = ' + s.Rs + ' MPa, Rsc = ' + s.Rsc + ' MPa ; Es = 200 000 MPa');
          out('r2', 'εs,el = Rs/Es = ' + F(s.Rs / 200, 3) + '‰ ; ξR = 0,8/(1 + εs,el/3,5‰) = ' + F(L.xiR(L.tcvnMat('B25', st.thep)), 3));
        }
        out('r3', 'ε = ' + F(st.eps, 2) + '‰ → σ = ' + F(sg, 0) + ' MPa (' + (sg > 0 ? 'nén' : sg < 0 ? 'kéo' : 'không') + (Math.abs(sg) >= (sg > 0 ? sl.fyc : sl.fy) - 1e-9 && sg !== 0 ? ', đã chảy' : ', đàn hồi') + ')');
        out('r4', 'Mô hình đàn hồi – dẻo lý tưởng: không kể tái bền');
      } else {
        var c = st.c, cl2 = g.cl, cur = integ(function (e) { return cl2.f(e) / cl2.peak; }, cl2.eu, 400);
        var b1 = aci ? L.beta1(st.fc) : 0.8, sb = aci ? 0.85 * st.fc : cl2.peak;
        g.cur = cur; g.blk = { a: b1 * c, s: sb };
        var Fc = cur.alpha * cl2.peak * st.b * c / 1000, Fb = sb * st.b * b1 * c / 1000;
        out('r1', aci ? 'f\'c = ' + st.fc + ' MPa ; β₁ = ' + F(b1, 3) + ' ; b = ' + st.b + ' mm' : st.B + ': Rb = ' + F(cl2.peak, 1) + ' MPa ; b = ' + st.b + ' mm');
        out('r2', 'Phân bố thực (minh họa): hợp lực = ' + F(cur.alpha, 3) + '·' + (aci ? 'f\'c' : 'Rb') + '·b·c = ' + F(Fc, 1) + ' kN ; điểm đặt cách thớ nén ' + F(cur.ytop, 3) + 'c = ' + F(cur.ytop * c, 1) + ' mm');
        out('r3', 'Khối chữ nhật: ' + (aci ? '0,85f\'c trên β₁c' : 'Rb trên 0,8c') + ' → ' + F(Fb, 1) + ' kN ; điểm đặt ' + F(b1 / 2, 3) + 'c = ' + F(b1 * c / 2, 1) + ' mm');
        out('r4', 'Chênh lệch hợp lực ' + F((Fb / Fc - 1) * 100, 1) + '% ; chênh lệch cánh tay đòn ' + F((b1 / 2 - cur.ytop) * c, 1) + ' mm');
      }
      if (B) B.build(draw);
    }
    el.__debug = function () { return { mode: st.mode, code: st.code, cur: g.cur, blk: g.blk }; };
    redraw();
  });
})();
