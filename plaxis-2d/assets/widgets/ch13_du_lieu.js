/* ch13_du_lieu.js — Số liệu Đồ án 2 (sinh từ tools/src/_du_an.js, KHÔNG sửa tay phần JSON) và hàm dùng chung của chương 13 (không phải widget). Nạp sau mk.js, pk.js. */
(function () {
  'use strict';
  var D = window.DA2W = {"B":36,"H":8.5,"L":20,"t":0.6,"Ec":32500000,"q":20,"qPhai":10,"gwl":3,"dz":0.5,"sanDay":0.25,"EcSan":30000000,"loMo":0.2,"Es":210000000,"layers":[{"name":"Cát mịn chặt vừa","h":5,"gu":18,"gs":19,"c":1,"phi":29,"psi":0,"E":18000,"nu":0.3,"k":2,"Rinter":0.8,"type":"Drained","N":"10–15","kh":12000},{"name":"Cát thô chặt vừa","h":5,"gu":18.5,"gs":19.5,"c":1,"phi":32,"psi":2,"E":28000,"nu":0.3,"k":5,"Rinter":0.8,"type":"Drained","N":"15–22","kh":22000},{"name":"Cát bụi rời","h":4,"gu":17.5,"gs":18.8,"c":1,"phi":26,"psi":0,"E":12000,"nu":0.3,"k":1,"Rinter":0.7,"type":"Drained","N":"6–9","kh":9000},{"name":"Á sét dẻo cứng","h":10,"gu":19,"gs":19.8,"c":18,"phi":22,"psi":0,"E":20000,"nu":0.3,"k":0.000864,"Rinter":0.7,"type":"Undrained (A)","N":"12–18","kh":20000},{"name":"Cát mịn chặt","h":20,"gu":19.5,"gs":20.5,"c":1,"phi":35,"psi":5,"E":50000,"nu":0.28,"k":2,"Rinter":0.8,"type":"Drained","N":"32–45","kh":45000}],"thep":{"ten":"H400×400×13×21","A":0.02187,"w":1.72},"san":[{"z":0,"ten":"Sàn tầng trệt B0"},{"z":4,"ten":"Sàn hầm B1"}],"Lp":60,"Ls":5};
  var PK = window.PK, MK = window.MK;
  D.wall = PK.sec.wall(D.t, D.Ec);
  D.num = function (v, lo, hi, def) { v = +v; if (!isFinite(v)) return def; return Math.min(hi, Math.max(lo, v)); };
  D.fmt = function (z) { return MK.f(z, 1).replace('−', '-'); };
  D.short = ['1 Cát mịn', '2 Cát thô', '3 Cát bụi rời', '4 Á sét', '5 Cát mịn chặt'];
  /* độ cứng thanh chống thép H400, bước Ls (m); k trên mỗi mét tường (kN/m/m) */
  D.kThep = function (Ls) { return PK.strutK(D.Es, D.thep.A, Ls, D.B / 2); };
  /* độ cứng sàn có lỗ mở: EA tương đương = Ec·t·(1 − lo); k = EA/(B/2) */
  D.eaSan = function (lo, ts, Ec) { return Ec * ts * (1 - lo); };
  D.kSan = function (lo, ts, Ec) { return D.eaSan(lo, ts, Ec) / (D.B / 2); };
  /* Ba biện pháp trên cùng hố: p = { lo, ts, Ec, Ls }; trả về mảng giai đoạn cho PK.wall */
  D.stages = function (m, p) {
    p = p || {}; var ks = D.kSan(p.lo === undefined ? D.loMo : p.lo, p.ts || D.sanDay, p.Ec || D.EcSan), kh = D.kThep(p.Ls || D.Ls), S = [];
    function sl(zs) { return zs.map(function (z) { return { z: z, k: ks }; }); }
    function th(zs) { return zs.map(function (z) { return { z: z, k: kh }; }); }
    if (m === 'bu') {
      S = [{ name: 'Thi công tường, đặt tải', exc: 0, struts: [] }, { name: 'Đào tới −1,5 m', exc: 1.5, struts: [] }, { name: 'Lắp chống thép tại −1,0 m', exc: 1.5, struts: th([1]) },
        { name: 'Đào tới −5,0 m', exc: 5, struts: th([1]) }, { name: 'Lắp chống thép tại −4,5 m', exc: 5, struts: th([1, 4.5]) }, { name: 'Đào tới −8,0 m', exc: 8, struts: th([1, 4.5]) },
        { name: 'Lắp chống thép tại −7,5 m', exc: 8, struts: th([1, 4.5, 7.5]) }, { name: 'Đào tới đáy −8,5 m', exc: 8.5, struts: th([1, 4.5, 7.5]) }];
    } else if (m === 'std') {
      S = [{ name: 'Thi công tường, cọc, kingpost; đặt tải', exc: 0, struts: [] }, { name: 'Đào hở tới −1,5 m', exc: 1.5, struts: [] }, { name: 'Đổ sàn trệt B0 (chừa lỗ)', exc: 1.5, struts: sl([0]) },
        { name: 'Đào dưới sàn tới −5,0 m, hạ nước', exc: 5, struts: sl([0]) }, { name: 'Đổ sàn B1 tại −4,0 m', exc: 5, struts: sl([0, 4]) }, { name: 'Đào tới đáy −8,5 m, hạ nước', exc: 8.5, struts: sl([0, 4]) }];
    } else {
      S = [{ name: 'Thi công tường, cọc, kingpost; đổ sàn B0 tại mặt đất', exc: 0, struts: sl([0]) }, { name: 'Đào dưới sàn B0 tới −4,0 m', exc: 4, struts: sl([0]) },
        { name: 'Đổ sàn B1 tại −4,0 m', exc: 4, struts: sl([0, 4]) }, { name: 'Đào tới đáy −8,5 m, hạ nước', exc: 8.5, struts: sl([0, 4]) }];
    }
    return S;
  };
  D.names = { bu: 'Bottom-up (chống thép)', std: 'Semi-top-down', td: 'Top-down' };
  /* chạy bộ giải Winkler cho một tường: q = tải mặt phía đất (kN/m²) */
  D.run = function (m, q, p, over) {
    return PK.wall(Object.assign({ L: D.L, EI: D.wall.EI, layers: D.layers, q: q, gwl: D.gwl, seep: true, dz: D.dz, stages: D.stages(m, p) }, over || {}));
  };
  D.last = function (res) { return res[res.length - 1]; };
  /* Hệ số cố kết và thời gian (Chương 7): Eoed = E(1−ν)/((1+ν)(1−2ν)), cv = k·Eoed/γw */
  D.eoed = function (E, nu) { return E * (1 - nu) / ((1 + nu) * (1 - 2 * nu)); };
  D.cv = function (k, E, nu) { return k * D.eoed(E, nu) / PK.GW; };
  /* chênh áp lực chủ động Rankine do chênh tải mặt: ΔF = Δq · Σ Ka,i · h_i (tới độ sâu H) */
  D.dF = function (dq, H) { var top = 0, s = 0; D.layers.forEach(function (l) { var b = Math.min(H, top + l.h); if (b > top) s += PK.Ka(l.phi) * (b - top); top += l.h; }); return dq * s; };
  D.bot = []; (function () { var t = 0; D.layers.forEach(function (l) { t += l.h; D.bot.push(t); }); })();
  /* Mặt cắt cả hố: tường trái tại xl, tường phải tại xr = xl + B·s. o = { x0, y0, s, mx (m đất mỗi bên), zmax, H, gwl, slabs: [z], struts: [z], qL, qR, dL: {z, w}, dR: {z, w}, sc (px/mm), names, lo } */
  D.hole = function (K, o) {
    var C = K.C(), s = o.s, wp = Math.max(7, D.t * s), xl = o.x0 + o.mx * s, xr = xl + D.B * s, top = 0, i, y0 = o.y0;
    D.layers.forEach(function (l, k) {
      var t = top, b = k === D.layers.length - 1 ? o.zmax : Math.min(o.zmax, top + l.h); top += l.h; if (t >= o.zmax) return;
      K.el('rect', { x: o.x0, y: y0 + t * s, width: xl - wp / 2 - o.x0, height: (b - t) * s, fill: PK.col(C, k), stroke: C.border });
      K.el('rect', { x: xr + wp / 2, y: y0 + t * s, width: o.x0 + (D.B + 2 * o.mx) * s - xr - wp / 2, height: (b - t) * s, fill: PK.col(C, k), stroke: C.border });
      var t2 = Math.max(t, o.H); if (b > t2) K.el('rect', { x: xl + wp / 2, y: y0 + t2 * s, width: xr - xl - wp, height: (b - t2) * s, fill: PK.col(C, k), stroke: C.border });
    });
    K.line(o.x0, y0, xl - wp / 2, y0, { 'stroke-width': 2 }); K.line(xr + wp / 2, y0, o.x0 + (D.B + 2 * o.mx) * s, y0, { 'stroke-width': 2 });
    if (o.gwl < o.zmax) { PK.water(K, o.x0, xl - wp / 2, y0 + o.gwl * s, { xt: o.x0 + 14 }); K.line(xr + wp / 2, y0 + o.gwl * s, o.x0 + (D.B + 2 * o.mx) * s, y0 + o.gwl * s, { stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '8 5' }); }
    if (o.H > o.gwl) K.line(xl + wp / 2, y0 + o.H * s - 1, xr - wp / 2, y0 + o.H * s - 1, { stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
    [xl, xr].forEach(function (x) { K.el('rect', { x: x - wp / 2, y: y0, width: wp, height: D.L * s, fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 }); });
    (o.struts || []).forEach(function (z) { K.line(xl + wp / 2, y0 + z * s, xr - wp / 2, y0 + z * s, { stroke: C.orange, 'stroke-width': 4 }); });
    (o.slabs || []).forEach(function (z) {
      var h = Math.max(6, D.sanDay * s), g = (o.lo || 0) * (xr - xl - wp) / 2, xm = (xl + xr) / 2, ya = y0 + z * s - h / 2;
      K.el('rect', { x: xl + wp / 2, y: ya, width: xm - g - xl - wp / 2, height: h, fill: C.purple, stroke: C.text });
      K.el('rect', { x: xm + g, y: ya, width: xr - wp / 2 - xm - g, height: h, fill: C.purple, stroke: C.text });
    });
    function qb(xa, xb, q, col) { if (!(q > 0)) return; for (i = 0; i <= 4; i++) K.arrow(xa + (xb - xa) * i / 4, y0 - 26, xa + (xb - xa) * i / 4, y0 - 3, col, 2); K.line(xa, y0 - 26, xb, y0 - 26, { stroke: col, 'stroke-width': 2 }); K.text((xa + xb) / 2, y0 - 32, MK.f(q, 0) + ' kN/m²', { 'text-anchor': 'middle', 'font-size': 18, fill: col }); }
    if (o.qL !== undefined) qb(xl - wp / 2 - 6 * s, xl - wp / 2 - 1 * s, o.qL, C.red);
    if (o.qR !== undefined) qb(xr + wp / 2 + 1 * s, xr + wp / 2 + 6 * s, o.qR, C.purple);
    if (o.dL) K.poly(o.dL.z.map(function (z, j) { return [xl + o.sc * o.dL.w[j] * 1000, y0 + z * s]; }), { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
    if (o.dR) K.poly(o.dR.z.map(function (z, j) { return [xr - o.sc * o.dR.w[j] * 1000, y0 + z * s]; }), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
    return { xl: xl, xr: xr };
  };
})();
