/* ch03_lien_hop.js — Mặt cắt liên hợp thép - bê tông: hệ số quy đổi n = Es/Ec, mặt cắt quy đổi, trục trung hòa, ứng suất */
(function () {
  'use strict';
  GeoWidget.register('ch03_lien_hop', function (ui, el) {
    var st = { Ec: 33000, Es: 200000, bs: 2000, ts: 200, hh: 50, bt: 300, tt: 20, hw: 1000, tw: 14, bb: 400, tb: 30, psi: 1, M: 3000 };
    function add(label, key, min, max, step, g) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    ui.select({ label: 'Tác dụng của tải', value: '1', options: [['1', 'Ngắn hạn: n = Es/Ec'], ['3', 'Dài hạn (tĩnh tải): 3n']], onChange: function (v) { st.psi = +v; draw(); } });
    var g1 = ui.group('Bản bê tông (mm, MPa)');
    add('E bê tông Ec (MPa)', 'Ec', 10000, 60000, 500, g1);
    add('Bề rộng hữu hiệu bs (mm)', 'bs', 200, 6000, 50, g1);
    add('Dày bản ts (mm)', 'ts', 80, 500, 10, g1);
    add('Vút (đệm) hh (mm)', 'hh', 0, 300, 5, g1);
    var g2 = ui.group('Dầm thép I (mm)');
    add('Rộng cánh trên bt', 'bt', 100, 1000, 10, g2);
    add('Dày cánh trên tt', 'tt', 8, 100, 1, g2);
    add('Cao bụng hw', 'hw', 200, 3000, 10, g2);
    add('Dày bụng tw', 'tw', 6, 60, 1, g2);
    add('Rộng cánh dưới bb', 'bb', 100, 1000, 10, g2);
    add('Dày cánh dưới tb', 'tb', 8, 100, 1, g2);
    var g3 = ui.group('Tải');
    add('Mô men uốn M (kN·m, dương = căng thớ dưới)', 'M', -20000, 20000, 100, g3);
    var out = ui.readout([['n', 'n hiệu dụng'], ['A', 'A quy đổi (m²)'], ['y', 'Trục TH, từ đáy thép (m)'], ['I', 'I quy đổi (m⁴)'], ['rI', 'I / I dầm thép'], ['sc', 'σ đỉnh bản BT (MPa)'], ['st', 'σ cánh trên thép (MPa)'], ['sb', 'σ cánh dưới thép (MPa)']]);
    var K = MK.svg(ui, 600, 400, draw);
    function calc(p) {
      var n = p.Es / p.Ec * p.psi, m = function (v) { return v / 1000; };
      var Hs = m(p.tb + p.hw + p.tt);
      var R = [
        { x0: -m(p.bb) / 2, x1: m(p.bb) / 2, y0: 0, y1: m(p.tb), k: 's' },
        { x0: -m(p.tw) / 2, x1: m(p.tw) / 2, y0: m(p.tb), y1: m(p.tb + p.hw), k: 's' },
        { x0: -m(p.bt) / 2, x1: m(p.bt) / 2, y0: m(p.tb + p.hw), y1: Hs, k: 's' },
        { x0: -m(p.bs) / n / 2, x1: m(p.bs) / n / 2, y0: Hs + m(p.hh), y1: Hs + m(p.hh + p.ts), k: 'c', w: m(p.bs) }
      ];
      function props(list) {
        var A = 0, S = 0, I = 0, i, r;
        list.forEach(function (r) { r.A = (r.x1 - r.x0) * (r.y1 - r.y0); r.yc = (r.y0 + r.y1) / 2; A += r.A; S += r.A * r.yc; });
        var y = S / A; list.forEach(function (r) { I += (r.x1 - r.x0) * Math.pow(r.y1 - r.y0, 3) / 12 + r.A * Math.pow(r.yc - y, 2); });
        return { A: A, y: y, I: I };
      }
      var all = props(R), ss = props(R.slice(0, 3)), top = Hs + m(p.hh + p.ts);
      var M = p.M;
      return { n: n, R: R, A: all.A, y: all.y, I: all.I, Is: ss.I, As: ss.A, ys: ss.y, Hs: Hs, top: top,
        sc: -M * (top - all.y) / (n * all.I) / 1000, st: -M * (Hs - all.y) / all.I / 1000, sb: M * all.y / all.I / 1000 };
    }
    function draw() {
      var C = K.C(); K.clear();
      var r = calc(st); st.res = r;
      out('n', MK.f(r.n, 2)); out('A', MK.f(r.A, 4)); out('y', MK.f(r.y, 4)); out('I', MK.f(r.I, 5)); out('rI', MK.f(r.I / r.Is, 2));
      out('sc', MK.f(r.sc, 2)); out('st', MK.f(r.st, 1)); out('sb', MK.f(r.sb, 1));
      var Hm = r.top, Wm = st.bs / 1000, sc = Math.min(300 / Hm, 400 / Wm), ox = 215, oy = 365;
      function X(x) { return ox + x * sc; } function Y(y) { return oy - y * sc; }
      r.R.forEach(function (q) {
        var x0 = q.k === 'c' ? -Wm / 2 : q.x0, x1 = q.k === 'c' ? Wm / 2 : q.x1;
        K.poly([[X(x0), Y(q.y0)], [X(x1), Y(q.y0)], [X(x1), Y(q.y1)], [X(x0), Y(q.y1)]], { fill: q.k === 'c' ? C.concrete : C.steel, stroke: C.text, 'stroke-width': 2 });
        if (q.k === 'c') K.poly([[X(q.x0), Y(q.y0)], [X(q.x1), Y(q.y0)], [X(q.x1), Y(q.y1)], [X(q.x0), Y(q.y1)]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '6 4' });
      });
      var yc = Y(r.y);
      K.line(X(-Wm / 2) - 10, yc, X(Wm / 2) + 10, yc, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
      K.text(X(Wm / 2) + 14, yc + 6, 'TH', { fill: C.red, 'font-size': 20 });
      K.text(X(Wm / 2) + 14, Y(r.top) + 16, 'bản BT', { fill: C.muted, 'font-size': 18 });
      K.text(X(Wm / 2) + 14, Y(r.Hs / 2) + 6, 'dầm thép', { fill: C.muted, 'font-size': 18 });
      K.text(ox, 26, 'Cam nét đứt: bản BT quy đổi, rộng bs/n = ' + MK.f(st.bs / r.n, 0) + ' mm', { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
