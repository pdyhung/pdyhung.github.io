(function () {
  'use strict';
  /* Widget kết cấu phẳng dùng chung (dầm, khung, dàn) — giải bằng GeoWidget.Frame (ptkc-frame.js).
     Cấu hình JSON trong data-cfg. Mọi giá trị số có thể viết dạng chuỗi biểu thức theo tham số, ví dụ "L/2", "-P", "h+1".
     {
       "params": [{"k":"P","label":"Lực P","min":0,"max":60,"v":24,"step":1,"unit":"kN","dec":0}],
       "nodes": [[0,0],["L",0]],
       "members": [[0,1]] | [{"i":0,"j":1,"type":"truss","EI":"2*EI0","hinge":[0,1]}],
       "sup": [[0,"pin"],[1,"roller"]] | [{"n":0,"type":"fixed","dir":[-1,0],"dy":"-d/1000"}],
       "loads": [{"t":"Pm","m":0,"a":"a","P":"-P","label":"P"}],   (xem ptkc-frame.js)
       "EI": 20000, "EA": 1e7,
       "diagrams": ["M","V","N","def"], "diag": "M",          danh sách biểu đồ cho ô chọn, và biểu đồ mặc định
       "reactions": true, "labels": ["A","B"], "memberLabels": ["1","2"],
       "out": [["Phản lực R_A","R(0,'y')","kN",2], ["M lớn nhất","Mmax()","kN·m",2]],
       "bbox": [x1,y2,x2,y1] (tuỳ chọn), "size": 0.35, "scale": 1.2, "defScale": 0.8, "ratio": 0.7, "hint": "…"
     }
     Biểu thức trong "out" dùng: R(n,'x'|'y'|'m'), D(n,'x'|'y') (mm), D(n,'r') (rad), N(m,x), V(m,x), M(m,x), v(m,x) (mm),
     F(m) (lực dọc thanh dàn), Mmax(), Mmin(), Mabs(), Vabs(), Nmax(), Nmin(), các tham số và Math (abs, sqrt, …). */
  var MATHS = ['abs', 'sqrt', 'sin', 'cos', 'tan', 'atan', 'atan2', 'PI', 'max', 'min', 'pow', 'hypot', 'round', 'floor', 'ceil', 'sign', 'exp', 'log'];
  GeoWidget.register('khung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { ui.stage.textContent = 'Lỗi cấu hình: ' + e.message; return; }
    var params = cfg.params || [], P = {}, ctrls = [];
    params.forEach(function (p) {
      P[p.k] = p.v;
      if (p.fixed) return;
      ctrls.push({ p: p, s: ui.slider({ label: p.label || p.k, min: p.min, max: p.max, step: p.step || 'any', value: p.v, decimals: p.dec != null ? p.dec : (p.step && p.step < 1 ? String(p.step).split('.')[1].length : 0), unit: p.unit || '', onInput: function (v) { P[p.k] = v; redraw(); } }) });
    });
    var names = Object.keys(P);
    function ev(x) {
      if (typeof x !== 'string') return x;
      try { return Function.apply(null, names.concat(MATHS.map(function (m) { return '_' + m; }), ['return (' + x.replace(/\b(abs|sqrt|sin|cos|tan|atan2|atan|PI|max|min|pow|hypot|round|floor|ceil|sign|exp|log)\b/g, '_$1') + ');'])).apply(null, names.map(function (k) { return P[k]; }).concat(MATHS.map(function (m) { return Math[m]; }))); }
      catch (e) { return NaN; }
    }
    function evObj(o) {
      if (Array.isArray(o)) return o.map(evObj);
      if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { r[k] = (k === 't' || k === 'type' || k === 'label' || k === 'name') ? o[k] : evObj(o[k]); }); return r; }
      return ev(o);
    }
    function model() {
      var nodes = evObj(cfg.nodes || []);
      var members = (cfg.members || []).map(function (m) {
        if (Array.isArray(m)) return { i: m[0], j: m[1], type: m[2] || cfg.type || 'frame' };
        var o = evObj(m); o.type = o.type || cfg.type || 'frame'; if (o.hinge) o.hinge = o.hinge.map(Boolean); return o;
      });
      var sup = (cfg.sup || []).map(function (s) { return Array.isArray(s) ? { n: s[0], type: s[1] } : evObj(s); });
      var loads = evObj(cfg.loads || []).filter(function (l) { return l.on == null || l.on; });
      if (cfg.label !== false) loads.forEach(function (l, i) { var src = (cfg.loads || [])[i]; if (src && src.label != null) l.label = src.label; });
      return { nodes: nodes, members: members, supports: sup, loads: loads, EI: ev(cfg.EI != null ? cfg.EI : 2e4), EA: cfg.EA != null ? ev(cfg.EA) : undefined };
    }
    var diags = cfg.diagrams || ['M', 'V', 'N', 'def'], diag = cfg.diag || diags[0] || 'none';
    var DL = { M: 'Mômen uốn M', V: 'Lực cắt V', N: 'Lực dọc N', def: 'Hình dạng biến dạng', none: 'Chỉ sơ đồ' };
    if (diags.length > 1) ui.select({ label: 'Hiển thị', value: diag, options: diags.concat(['none']).map(function (d) { return [d, DL[d] || d]; }), onChange: function (v) { diag = v; redraw(); } });
    var showR = cfg.reactions !== false;
    if (cfg.reactionToggle !== false) ui.checkbox('Hiện phản lực', showR, function (v) { showR = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ctrls.forEach(function (c) { P[c.p.k] = c.p.v; c.s.set(c.p.v); }); redraw(); }, 'btn secondary');
    var outs = cfg.out || [];
    var out = outs.length ? ui.readout(outs.map(function (o, i) { return ['o' + i, o[0]]; }).concat([['st', 'Trạng thái']])) : ui.readout([['st', 'Trạng thái']]);
    function box(m) {
      if (cfg.bbox) return evObj(cfg.bbox);
      var xs = m.nodes.map(function (p) { return p[0]; }), ys = m.nodes.map(function (p) { return p[1]; });
      var x1 = Math.min.apply(null, xs), x2 = Math.max.apply(null, xs), y1 = Math.min.apply(null, ys), y2 = Math.max.apply(null, ys);
      var w = Math.max(x2 - x1, (y2 - y1) * 0.8, 2), pad = 0.22 * w;
      return [x1 - pad, y2 + pad * 1.2, x2 + pad, y1 - pad * 1.2];
    }
    var m0 = model(), bb = box(m0), sz = cfg.size || Math.max(0.12, (bb[2] - bb[0]) / 32);
    var ratio = cfg.ratio || Math.max(0.5, Math.min(0.95, (bb[1] - bb[3]) / (bb[2] - bb[0])));
    /* Nới hộp nhìn cho đúng tỉ lệ khung vẽ (board2d: cao = w·ratio, kẹp 320…500 px) để giữ tỉ lệ trục mà không cắt mép */
    function fit(b) {
      var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(500, Math.round(w * ratio))), asp = h / w;
      var bw = b[2] - b[0], bh = b[1] - b[3], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      if (bh / bw < asp) bh = bw * asp; else bw = bh / asp;
      return [cx - bw / 2, cy + bh / 2, cx + bw / 2, cy - bh / 2];
    }
    var B = GeoWidget.board2d(ui, { bbox: fit(bb), axis: false, grid: false, ratio: ratio, maxH: 500,
      hint: cfg.hint || 'Biểu đồ M vẽ về phía thớ căng; V, N dương vẽ phía trên thanh · Cuộn để phóng to · Shift + kéo để dời', aria: cfg.aria || 'Sơ đồ kết cấu, tải trọng và biểu đồ nội lực' });
    var lastBox = JSON.stringify(bb), res = null, mod = null;
    function api(r) {
      function mm(i) { return r.mem[i]; }
      var F = GeoWidget.Frame;
      return {
        R: function (n, c) { var v = r.R[n]; return v ? v[c === 'x' ? 0 : c === 'y' ? 1 : 2] : 0; },
        D: function (n, c) { var d = r.d[n]; return c === 'r' ? d[2] : d[c === 'x' ? 0 : 1] * 1000; },
        N: function (i, x) { return mm(i).N(x == null ? mm(i).L / 2 : x); }, V: function (i, x) { return mm(i).V(x); }, M: function (i, x) { return mm(i).M(x); },
        v: function (i, x) { return mm(i).v(x) * 1000; }, F: function (i) { return mm(i).N(mm(i).L / 2); }, Lm: function (i) { return mm(i).L; },
        Mmax: function () { return F.extremes(r, 'M').max; }, Mmin: function () { return F.extremes(r, 'M').min; },
        Mabs: function () { var e = F.extremes(r, 'M'); return Math.max(Math.abs(e.max), Math.abs(e.min)); },
        Vabs: function () { var e = F.extremes(r, 'V'); return Math.max(Math.abs(e.max), Math.abs(e.min)); },
        Nmax: function () { return F.extremes(r, 'N').max; }, Nmin: function () { return F.extremes(r, 'N').min; }
      };
    }
    function evOut(expr, r) {
      var A = api(r), keys = Object.keys(A), all = names.concat(keys), vals = names.map(function (k) { return P[k]; }).concat(keys.map(function (k) { return A[k]; }));
      try { return Function.apply(null, all.concat(['with (Math) { return (' + expr + '); }'])).apply(null, vals); } catch (e) { return NaN; }
    }
    function draw(board, C) {
      GeoWidget.drawFrame(board, C, mod, res, { size: sz, diagram: diag, scale: cfg.scale || (bb[2] - bb[0]) * 0.11, defScale: cfg.defScale || (bb[2] - bb[0]) * 0.06,
        mTension: cfg.mTension, showReactions: showR, labels: cfg.labels, labelOff: cfg.labelOff, memberLabels: cfg.memberLabels, values: cfg.values });
    }
    function redraw() {
      mod = model();
      res = GeoWidget.Frame.solve(mod);
      if (!res.ok) out('st', 'Hệ biến hình: không cân bằng được (kiểm tra liên kết)');
      else out('st', cfg.status || 'Cân bằng ✓');
      outs.forEach(function (o, i) {
        if (!res.ok) { out('o' + i, '—'); return; }
        var v = evOut(o[1], res);
        out('o' + i, (typeof v === 'string' ? v : GeoWidget.fmt(v, o[3] != null ? o[3] : 2)) + (o[2] ? ' ' + o[2] : ''));
      });
      if (B) {
        B.build(draw);
        var nb = box(mod), s = JSON.stringify(nb);
        if (s !== lastBox && !cfg.bbox) { lastBox = s; bb = nb; if (B.board) B.board.setBoundingBox(fit(nb), true); }
      }
    }
    redraw();
    if (B && window.ResizeObserver) {
      var lw = ui.stage.clientWidth;
      new ResizeObserver(function () { var w = ui.stage.clientWidth; if (w === lw || !B.board) return; lw = w; setTimeout(function () { if (B.board) B.board.setBoundingBox(fit(bb), true); }, 0); }).observe(ui.stage);
    }
    el.__debug = function () { return { P: P, res: res }; };
  });
})();
