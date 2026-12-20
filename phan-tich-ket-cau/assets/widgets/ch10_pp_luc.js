(function () {
  'use strict';
  /* Phương pháp lực tổng quát (1–3 ẩn), cấu hình JSON giống widget khung:
     { params, EI, EA, nodes, members, sup, loads           — hệ siêu tĩnh ban đầu (để so với lời giải độ cứng chính xác)
       choices: [ { name, nodes?, members?, sup?, loads?, memberMods?: {"3":{"EA":1e-6}},     — hệ cơ bản (mặc định lấy của hệ ban đầu)
                    X: [ { label:"X_1", sym:"R_B", loads:[…lực đơn vị trên hệ cơ bản…], flex?: "biểu thức" (cộng vào δii),
                           c?: "chuyển vị cho trước theo phương X (m)", exact: "biểu thức trên lời giải chính xác", unit:"kN",
                           note?: [x, y, "chữ"] } ] } ],
       diag: "M"|"N", layout: "stack"|"single", ref: {"label":"EI","v":"EI"}, table: true (bảng thanh dàn),
       labels, labelOff, size, scale, gap, bbox, out: [[nhãn, biểu thức trên lời giải chính xác, đơn vị, số lẻ]] }
     Tải có "hide": true vẫn được tính nhưng không vẽ (vd ngẫu lực thứ hai của cặp mômen tại khớp). */
  var MATHS = ['abs', 'sqrt', 'sin', 'cos', 'tan', 'atan', 'atan2', 'PI', 'max', 'min', 'pow', 'hypot'];
  var SUB = ['₀', '₁', '₂', '₃'];
  GeoWidget.register('ch10_pp_luc', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { ui.stage.textContent = 'Lỗi cấu hình: ' + e.message; return; }
    var F = GeoWidget.Frame, P = {}, ctrls = [];
    (cfg.params || []).forEach(function (p) {
      P[p.k] = p.v;
      ctrls.push({ p: p, s: ui.slider({ label: p.label || p.k, min: p.min, max: p.max, step: p.step || 'any', value: p.v, decimals: p.dec != null ? p.dec : (p.step && p.step < 1 ? String(p.step).split('.')[1].length : 0), unit: p.unit || '', onInput: function (v) { P[p.k] = v; redraw(); } }) });
    });
    var names = Object.keys(P);
    function ev(x) {
      if (typeof x !== 'string') return x;
      try { return Function.apply(null, names.concat(MATHS.map(function (m) { return '_' + m; }), ['return (' + x.replace(/\b(abs|sqrt|sin|cos|tan|atan2|atan|PI|max|min|pow|hypot)\b/g, '_$1') + ');'])).apply(null, names.map(function (k) { return P[k]; }).concat(MATHS.map(function (m) { return Math[m]; }))); }
      catch (e) { return NaN; }
    }
    function evObj(o) {
      if (Array.isArray(o)) return o.map(evObj);
      if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = (k === 't' || k === 'type' || k === 'label' || k === 'name') ? o[k] : evObj(o[k]); }); return r; }
      return ev(o);
    }
    function mems(list) {
      return (list || []).map(function (m) {
        if (Array.isArray(m)) return { i: m[0], j: m[1], type: m[2] || cfg.type || 'frame' };
        var o = evObj(m); o.type = o.type || cfg.type || 'frame'; if (o.hinge) o.hinge = o.hinge.map(Boolean); return o;
      });
    }
    function sups(list) { return (list || []).map(function (s) { return Array.isArray(s) ? { n: s[0], type: s[1] } : evObj(s); }); }
    function lds(list) { return evObj(list || []).filter(function (l) { return l.on == null || l.on; }); }
    function base() { return { nodes: evObj(cfg.nodes), members: mems(cfg.members), supports: sups(cfg.sup), loads: lds(cfg.loads), EI: ev(cfg.EI != null ? cfg.EI : 2e4), EA: cfg.EA != null ? ev(cfg.EA) : undefined }; }
    var choices = cfg.choices || [], ci = 0, diag = cfg.diag || 'M', layout = cfg.layout || 'stack', view = 'P';
    if (choices.length > 1) ui.select({ label: 'Hệ cơ bản', value: '0', options: choices.map(function (c, i) { return [String(i), c.name]; }), onChange: function (v) { ci = +v; buildViewSel(); redraw(); } });
    var viewSel = null, viewBox = null;
    function buildViewSel() {
      if (layout !== 'single') return;
      var nx = (choices[ci].X || []).length, opts = [['P', (diag === 'N' ? 'N' : 'M') + '_P: hệ cơ bản chịu tải']];
      for (var k = 0; k < nx; k++) opts.push(['x' + k, (diag === 'N' ? 'n̄' : 'm̄') + SUB[k + 1] + ': hệ cơ bản chịu X' + SUB[k + 1] + ' = 1']);
      opts.push(['F', (diag === 'N' ? 'N' : 'M') + ' = ' + (diag === 'N' ? 'N' : 'M') + '_P + Σ Xᵢ·' + (diag === 'N' ? 'n̄ᵢ' : 'm̄ᵢ')]);
      opts.push(['E', 'Lời giải chính xác (phương pháp độ cứng)']);
      if (!viewSel) viewSel = ui.select({ label: 'Biểu đồ', value: 'P', options: opts, onChange: function (v) { view = v; redraw(); } });
      else { viewSel.innerHTML = ''; opts.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; viewSel.appendChild(x); }); }
      if (!opts.some(function (o) { return o[0] === view; })) view = 'P';
      viewSel.value = view;
    }
    buildViewSel();
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ctrls.forEach(function (c) { P[c.p.k] = c.p.v; c.s.set(c.p.v); }); redraw(); }, 'btn secondary');
    var nxMax = Math.max.apply(null, choices.map(function (c) { return (c.X || []).length; }).concat([1]));
    var keys = [];
    var pre = cfg.ref ? cfg.ref.label + '·' : '';
    for (var a = 0; a < nxMax; a++) for (var b = a; b < nxMax; b++) keys.push(['d' + a + b, pre + 'δ' + SUB[a + 1] + SUB[b + 1]]);
    for (a = 0; a < nxMax; a++) keys.push(['D' + a, pre + 'Δ' + SUB[a + 1] + 'P']);
    for (a = 0; a < nxMax; a++) keys.push(['X' + a, 'X' + SUB[a + 1]]);
    (cfg.out || []).forEach(function (o, i) { keys.push(['o' + i, o[0]]); });
    var outF = ui.readout(keys), dt = [].slice.call(el.querySelectorAll('.readout dt'));
    function out(k, t) { outF(k, t); }
    var B = null, bb = null, tbl = cfg.table ? PTKC9.tableBox(el) : null;
    var S = {};   // trạng thái tính toán
    function api(r) {
      return {
        R: function (n, c) { var v = r.R[n]; return v ? v[c === 'x' ? 0 : c === 'y' ? 1 : 2] : 0; },
        D: function (n, c) { var d = r.d[n]; return c === 'r' ? d[2] : d[c === 'x' ? 0 : 1] * 1000; },
        N: function (i, x) { var o = r.mem[i]; return o.N(x == null ? o.L / 2 : x); }, V: function (i, x) { return r.mem[i].V(x); },
        M: function (i, x) { return r.mem[i].M(x); }, F: function (i) { var o = r.mem[i]; return o.N(o.L / 2); }, Lm: function (i) { return r.mem[i].L; }
      };
    }
    function evOut(expr, r) {
      var A = api(r), ks = Object.keys(A), all = names.concat(ks), vals = names.map(function (k) { return P[k]; }).concat(ks.map(function (k) { return A[k]; }));
      try { return Function.apply(null, all.concat(['with (Math) { return (' + expr + '); }'])).apply(null, vals); } catch (e) { return NaN; }
    }
    function primary(ch) {
      var m = base();
      if (ch.nodes) m.nodes = evObj(ch.nodes);
      if (ch.members) m.members = mems(ch.members);
      if (ch.sup) m.supports = sups(ch.sup);
      if (ch.loads) m.loads = lds(ch.loads);
      if (ch.memberMods) Object.keys(ch.memberMods).forEach(function (k) { Object.assign(m.members[+k], evObj(ch.memberMods[k])); });
      return m;
    }
    function withLoads(m, loads) { var c = Object.assign({}, m); c.loads = loads; return c; }
    function compute() {
      var ch = choices[ci], X = ch.X || [], n = X.length;
      var orig = base(), rE = F.solve(orig), pm = primary(ch), rP = F.solve(pm);
      var xl = X.map(function (x) { return lds(x.loads); });
      var rX = xl.map(function (l) { return F.solve(withLoads(pm, l)); });
      if (!rP.ok || rX.some(function (r) { return !r.ok; })) return { ok: false };
      var d = [], D = [], i, j;
      for (i = 0; i < n; i++) {
        d.push([]);
        for (j = 0; j < n; j++) d[i].push(PTKC9.mohr(rX[i], rX[j]).total + (i === j && X[i].flex ? ev(X[i].flex) : 0));
        D.push(PTKC9.mohr(rX[i], rP).total);
      }
      var rhs = D.map(function (v, k) { return (X[k].c ? ev(X[k].c) : 0) - v; });
      var Xv = F.solveLin(d, rhs) || rhs.map(function () { return NaN; });
      var fl = pm.loads.slice();
      xl.forEach(function (l, k) { l.forEach(function (q) { var c = Object.assign({}, q); ['Fx', 'Fy', 'Mz', 'M', 'P'].forEach(function (f) { if (c[f] != null) c[f] = c[f] * Xv[k]; }); if (!q.hide) c.label = (X[k].label || 'X' + SUB[k + 1]) + ' = ' + GeoWidget.fmt(Xv[k], 2); fl.push(c); }); });
      var fm = withLoads(pm, fl), rF = F.solve(fm);
      // thanh bị cắt (EA rất nhỏ trong hệ cơ bản): khi vẽ, lực dọc của nó là 1 (trạng thái đơn vị) và X (trạng thái cuối)
      X.forEach(function (x, k) {
        if (x.cutMember == null) return;
        var cm = x.cutMember, xv = Xv[k];
        if (rP.mem[cm]) rP.mem[cm].N = function () { return 0; };
        rX.forEach(function (r, kk) { if (r.mem[cm]) r.mem[cm].N = kk === k ? function () { return 1; } : function () { return 0; }; });
        if (rF.ok && rF.mem[cm]) rF.mem[cm].N = function () { return xv; };
      });
      return { ok: true, ch: ch, X: X, n: n, orig: orig, rE: rE, pm: pm, rP: rP, xl: xl, rX: rX, d: d, D: D, Xv: Xv, fm: fm, rF: rF };
    }
    function vis(loads) { return loads.filter(function (l) { return !l.hide; }); }
    function panels() {
      var p = [], s = S, dn = diag === 'N' ? 'N' : 'M';
      p.push({ t: dn + '_P: hệ cơ bản chịu tải', m: withLoads(s.pm, vis(s.pm.loads)), r: s.rP });
      s.X.forEach(function (x, k) { p.push({ t: (diag === 'N' ? 'n̄' : 'm̄') + SUB[k + 1] + ': X' + SUB[k + 1] + ' = 1' + (x.sym ? ' (' + x.sym + ')' : ''), m: withLoads(s.pm, vis(s.xl[k]).map(function (q) { var c = Object.assign({}, q); if (c.label == null) c.label = 'X' + SUB[k + 1] + ' = 1'; return c; })), r: s.rX[k], note: x.note ? [ev(x.note[0]), ev(x.note[1]), x.note[2]] : null }); });
      p.push({ t: dn + ' = ' + dn + '_P + Σ Xᵢ·' + (diag === 'N' ? 'n̄ᵢ' : 'm̄ᵢ'), m: withLoads(s.fm, vis(s.fm.loads)), r: s.rF });
      p.push({ t: 'Lời giải chính xác (độ cứng)', m: s.orig, r: s.rE, exact: true });
      return p;
    }
    function ext(m) {
      var xs = m.nodes.map(function (q) { return q[0]; }), ys = m.nodes.map(function (q) { return q[1]; });
      return [Math.min.apply(null, xs), Math.max.apply(null, ys), Math.max.apply(null, xs), Math.min.apply(null, ys)];
    }
    var e0 = ext(base()), W = e0[2] - e0[0], H = e0[1] - e0[3];
    var sz = cfg.size || Math.max(0.12, W / 34), scl = cfg.scale || W * 0.09, gap = cfg.gap || (H + 2.4 * scl + 4.2 * sz + 0.5);
    function nPanels() { return layout === 'stack' ? (choices[ci].X || []).length + 2 : 1; }
    function bbox() {
      if (cfg.bbox) return evObj(cfg.bbox);
      var pad = Math.max(W, H * 0.8) * 0.12 + sz * 3;
      if (layout === 'stack') return [e0[0] - pad, e0[1] + scl + 3.6 * sz + 0.3, e0[2] + pad, e0[3] - (nPanels() - 1) * gap - scl - 3 * sz];
      return [e0[0] - pad, e0[1] + pad + 0.6, e0[2] + pad, e0[3] - pad];
    }
    function draw(board, C) {
      if (!S.ok) return;
      var Mh = GeoWidget.mech(board, C), list = panels(), show;
      if (layout === 'stack') show = list.slice(0, list.length - 1);
      else show = [list[view === 'P' ? 0 : view === 'F' ? list.length - 2 : view === 'E' ? list.length - 1 : 1 + (+view.slice(1))]];
      show.forEach(function (pn, k) {
        var dy = layout === 'stack' ? -k * gap : 0, m = PTKC9.shift(pn.m, 0, dy);
        var ch = choices[ci], lb = pn.exact ? cfg.labels : (ch.labels || cfg.labels), lo = pn.exact ? cfg.labelOff : (ch.labelOff || cfg.labelOff);
        GeoWidget.drawFrame(board, C, m, pn.r, { size: sz, diagram: diag, scale: scl, showReactions: false, labels: k === 0 || layout !== 'stack' ? lb : null, labelOff: lo, values: true });
        var tb = layout === 'stack' ? [bb[0] + 0.1 * sz, e0[1] + dy + scl + sz * 2.7] : [bb[0] + 0.1 * sz, bb[1] - 0.45 * sz - 0.3];
        Mh.text(tb, pn.t, { color: pn.exact ? C.green : C.muted, size: 13, ax: 'left' });
        if (pn.note) Mh.text([pn.note[0], pn.note[1] + dy], pn.note[2], { color: C.red, size: 13 });
      });
    }
    function fmtd(v) { var r = cfg.ref ? ev(cfg.ref.v) : 1; return cfg.ref ? GeoWidget.fmt(v * r, Math.abs(v * r) >= 100 ? 1 : 3) : GeoWidget.sig(v, 4); }
    function redraw() {
      S = compute();
      var X = choices[ci].X || [], n = X.length;
      keys.forEach(function (k) { out(k[0], '—'); });
      dt.forEach(function (d, i) { var k = keys[i][0]; var hide = (k[0] === 'd' && (+k[1] >= n || +k[2] >= n)) || ((k[0] === 'D' || k[0] === 'X') && +k[1] >= n); d.style.display = hide ? 'none' : ''; if (d.nextElementSibling) d.nextElementSibling.style.display = hide ? 'none' : ''; });
      if (!S.ok) { out('X0', 'Hệ cơ bản biến hình — chọn lại'); if (B) B.build(function () {}); return; }
      for (var a = 0; a < n; a++) {
        for (var b = a; b < n; b++) out('d' + a + b, fmtd(S.d[a][b]));
        out('D' + a, fmtd(S.D[a]));
        var ex = X[a].exact ? evOut(X[a].exact, S.rE) : NaN;
        out('X' + a, (X[a].sym ? X[a].sym + ' = ' : '') + GeoWidget.fmt(S.Xv[a], 3) + ' ' + (X[a].unit || 'kN') + (isFinite(ex) ? '  (độ cứng: ' + GeoWidget.fmt(ex, 3) + ')' : ''));
      }
      (cfg.out || []).forEach(function (o, i) { var v = evOut(o[1], S.rE); out('o' + i, GeoWidget.fmt(v, o[3] != null ? o[3] : 2) + (o[2] ? ' ' + o[2] : '')); });
      if (tbl) table();
      var nb = bbox(), js = JSON.stringify(nb);
      if (!B) { bb = nb; B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: cfg.ratio || Math.max(0.42, Math.min(1.1, (bb[1] - bb[3]) / (bb[2] - bb[0]))), maxH: cfg.maxH || 560, hint: cfg.hint || 'Biểu đồ M vẽ về phía thớ căng · Số trên biểu đồ là giá trị tại đầu thanh và cực trị', aria: 'Phương pháp lực: hệ cơ bản và các biểu đồ' }); bb.s = js; }
      else if (js !== bb.s) { bb = nb; bb.s = js; if (B.board) B.board.setBoundingBox(nb, true); }
      if (B) B.build(draw);
    }
    function table() {
      var s = S, X = s.X, rows = [], sum = X.map(function () { return 0; });
      var hd = '<tr><th>Thanh</th><th>L (m)</th><th>N_P (kN)</th>' + X.map(function (x, k) { return '<th>n̄' + SUB[k + 1] + '</th>'; }).join('') +
        X.map(function (x, k) { return '<th>N_P·n̄' + SUB[k + 1] + '·L/EA</th><th>n̄' + SUB[k + 1] + '²·L/EA</th>'; }).join('') + '<th>N cuối (kN)</th><th>Độ cứng (kN)</th></tr>';
      var tr = cfg.tableRef || cfg.ref, r = tr ? ev(tr.v) : 1, lab = choices[ci].labels || cfg.labels || [];
      s.pm.members.forEach(function (m, i) {
        var o = s.rP.mem[i]; if (!o.truss) return;
        var Np = o.N(o.L / 2), cut = o.EA < 1e-3, Ns = X.map(function (x, k) { return s.rX[k].mem[i].N(o.L / 2); });
        X.forEach(function (x, k) { if (cut && x.cutMember === i) Ns[k] = 1; });
        var EAi = cut ? (s.orig.members[i] && s.orig.members[i].EA != null ? s.orig.members[i].EA : s.orig.EA) : o.EA;
        var nm = (lab[m.i] || m.i) + '' + (lab[m.j] || m.j);
        var cells = '<td>' + nm + (cut ? ' (cắt)' : '') + '</td><td>' + PTKC9.f(o.L, 2) + '</td><td>' + PTKC9.f(cut ? 0 : Np, 2) + '</td>' + Ns.map(function (v) { return '<td>' + PTKC9.f(v, 3) + '</td>'; }).join('');
        X.forEach(function (x, k) { var a1 = (cut ? 0 : Np) * Ns[k] * o.L / EAi * r, a2 = Ns[k] * Ns[k] * o.L / EAi * r; sum[k] += a1; cells += '<td>' + PTKC9.f(a1, 3) + '</td><td>' + PTKC9.f(a2, 3) + '</td>'; });
        var Nf = (cut ? 0 : Np) + Ns.reduce(function (t, v, k) { return t + v * s.Xv[k]; }, 0), Ne = s.rE.mem[i] ? s.rE.mem[i].N(o.L / 2) : NaN;
        rows.push('<tr>' + cells + '<td>' + PTKC9.f(Nf, 2) + '</td><td>' + PTKC9.f(Ne, 2) + '</td></tr>');
      });
      tbl.innerHTML = '<table class="so-lieu">' + hd + rows.join('') + '</table>' + (tr ? '<p style="font-size:14px;color:var(--muted);margin:.3em 0 0">Các cột tích đã nhân với ' + tr.label + ' = ' + GeoWidget.fmt(r, 0) + ' kN. Cộng cột n̄²·L/EA (gồm cả thanh bị cắt, n̄ = 1) được phần của dàn trong ' + tr.label + '·δ₁₁; cộng cột N_P·n̄·L/EA được phần của dàn trong ' + tr.label + '·Δ₁P.</p>' : '');
    }
    redraw();
    el.__debug = function () { return { X: S.Xv, d: S.d, D: S.D, ok: S.ok }; };
  });
})();
