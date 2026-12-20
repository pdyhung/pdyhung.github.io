/* ch12_du_lieu.js — Số liệu Đồ án 1 (sinh từ tools/src/_du_an.js, KHÔNG sửa tay) và hàm vẽ mặt cắt dùng chung của chương 12 (không phải widget). Nạp sau mk.js, pk.js. */
(function () {
  'use strict';
  var D = window.DA1W = {"B":32,"H":13,"L":30,"t":0.8,"Ec":32500000,"q":20,"qRong":6,"gwl":3,"dz":0.5,"Ls":5,"Es":210000000,"layers":[{"name":"Đất san lấp","h":1.5,"gu":17,"gs":19,"c":1,"phi":24,"psi":0,"E":8000,"nu":0.3,"k":1,"Rinter":0.7,"type":"Drained","kh":5000},{"name":"Sét dẻo mềm","h":4.5,"gu":16,"gs":16.5,"c":8,"phi":20,"psi":0,"E":6000,"nu":0.35,"k":0.000864,"Rinter":0.6,"type":"Undrained (A)","kh":5000},{"name":"Cát mịn chặt vừa","h":8,"gu":18.5,"gs":19.5,"c":1,"phi":30,"psi":0,"E":25000,"nu":0.3,"k":2,"Rinter":0.8,"type":"Drained","kh":20000},{"name":"Cát lẫn sét, chặt vừa","h":18,"gu":19,"gs":20,"c":3,"phi":31,"psi":1,"E":35000,"nu":0.3,"k":0.8,"Rinter":0.8,"type":"Drained","kh":30000},{"name":"Sét nửa cứng","h":18,"gu":20,"gs":20.5,"c":30,"phi":24,"psi":0,"E":45000,"nu":0.3,"k":0.0000864,"Rinter":0.7,"type":"Undrained (A)","kh":40000}],"struts":[{"z":1,"thep":"H350","EA":3609900,"k":45123.75},{"z":4.5,"thep":"H400","EA":4592700,"k":57408.75},{"z":7.5,"thep":"H400","EA":4592700,"k":57408.75},{"z":10.5,"thep":"H400","EA":4592700,"k":57408.75}],"stages":[{"name":"Thi công tường, đặt tải 20 kN/m²","exc":0,"struts":[]},{"name":"Hạ nước và đào tới −1,5 m","exc":1.5,"struts":[]},{"name":"Lắp tầng chống 1 tại −1 m","exc":1.5,"struts":[{"z":1,"k":45123.75}]},{"name":"Hạ nước và đào tới −5 m","exc":5,"struts":[{"z":1,"k":45123.75}]},{"name":"Lắp tầng chống 2 tại −4,5 m","exc":5,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75}]},{"name":"Hạ nước và đào tới −8 m","exc":8,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75}]},{"name":"Lắp tầng chống 3 tại −7,5 m","exc":8,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75},{"z":7.5,"k":57408.75}]},{"name":"Hạ nước và đào tới −11 m","exc":11,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75},{"z":7.5,"k":57408.75}]},{"name":"Lắp tầng chống 4 tại −10,5 m","exc":11,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75},{"z":7.5,"k":57408.75},{"z":10.5,"k":57408.75}]},{"name":"Hạ nước và đào tới −13 m","exc":13,"struts":[{"z":1,"k":45123.75},{"z":4.5,"k":57408.75},{"z":7.5,"k":57408.75},{"z":10.5,"k":57408.75}]}],"thep":{"H350":{"ten":"H350×350×12×19","A":0.01719,"w":1.35},"H400":{"ten":"H400×400×13×21","A":0.02187,"w":1.72},"H300":{"ten":"H300×300×10×15","A":0.01184,"w":0.93}}};

  var PK = window.PK, MK = window.MK;
  D.wall = PK.sec.wall(D.t, D.Ec);
  D.run = function (over) { return PK.wall(Object.assign({ L: D.L, EI: D.wall.EI, layers: D.layers, q: D.q, gwl: D.gwl, seep: true, dz: D.dz, stages: D.stages }, over || {})); };
  D.num = function (v, lo, hi, def) { v = +v; if (!isFinite(v)) return def; return Math.min(hi, Math.max(lo, v)); };
  D.bot = []; (function () { var t = 0; D.layers.forEach(function (l) { t += l.h; D.bot.push(t); }); })();
  D.layerAt = function (z) { for (var i = 0; i < D.layers.length; i++) if (z < D.bot[i] - 1e-9) return i; return D.layers.length - 1; };
  D.short = ['1 San lấp', '2 Sét dẻo mềm', '3 Cát mịn', '4 Cát lẫn sét', '5 Sét nửa cứng'];
  D.fmt = function (z) { return MK.f(z, 1).replace('−', '-'); };
  /* Mặt cắt: tường tại x0, đất bên trái, hố bên phải. o = { x0, y0, s, xL, xR, zmax, H, L, gwl, t, struts: [z], q: bool, defl: {z[], w[] (m), sc (px/mm)}, names: bool } */
  D.section = function (K, o) {
    var C = K.C(), s = o.s, wp = Math.max(8, o.t * s), xa = o.x0 - wp / 2, xb = o.x0 + wp / 2, top = 0, i;
    D.layers.forEach(function (l, k) {
      var t = top, b = k === D.layers.length - 1 ? o.zmax : Math.min(o.zmax, top + l.h); top += l.h; if (t >= o.zmax) return;
      K.el('rect', { x: o.xL, y: o.y0 + t * s, width: xa - o.xL, height: (b - t) * s, fill: PK.col(C, k), stroke: C.border });
      var t2 = Math.max(t, o.H); if (b > t2) K.el('rect', { x: xb, y: o.y0 + t2 * s, width: o.xR - xb, height: (b - t2) * s, fill: PK.col(C, k), stroke: C.border });
      if (o.names && b - t >= 2.5) K.text(xa - 8, o.y0 + (t + (b - t) * (k === 1 ? 0.8 : 0.55)) * s + 6, D.short[k], { 'text-anchor': 'end', 'font-size': 18, fill: C.text });
    });
    if (o.names) K.text(xa - 8, o.y0 + 1.05 * s + 2, D.short[0], { 'text-anchor': 'end', 'font-size': 18, fill: C.text });
    K.line(o.xL, o.y0, xa, o.y0, { 'stroke-width': 2 }); K.line(xb, o.y0, o.xR, o.y0, { 'stroke-width': 2 });
    if (o.gwl < o.zmax) PK.water(K, o.xL, xa, o.y0 + o.gwl * s, { xt: o.xL + 16 });
    if (o.H > o.gwl) K.line(xb, o.y0 + o.H * s - 1, o.xR, o.y0 + o.H * s - 1, { stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
    K.el('rect', { x: o.x0 - wp / 2, y: o.y0, width: wp, height: o.L * s, fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
    (o.struts || []).forEach(function (z) { K.line(xb, o.y0 + z * s, o.xR, o.y0 + z * s, { stroke: C.orange, 'stroke-width': 6 }); K.el('rect', { x: xb - 1, y: o.y0 + z * s - 6, width: 8, height: 12, fill: C.orange }); });
    if (o.q) { var qa = xa - 1 * s - 6 * s, qb = xa - 1 * s; for (i = 0; i <= 4; i++) K.arrow(qa + (qb - qa) * i / 4, o.y0 - 30, qa + (qb - qa) * i / 4, o.y0 - 3, C.red, 2); K.line(qa, o.y0 - 30, qb, o.y0 - 30, { stroke: C.red, 'stroke-width': 2 }); K.text((qa + qb) / 2, o.y0 - 38, 'q', { 'text-anchor': 'middle', 'font-size': 18, fill: C.red }); }
    if (o.defl) { var P = o.defl.z.map(function (z, j) { return [o.x0 + o.defl.sc * o.defl.w[j] * 1000, o.y0 + z * s]; }); K.poly(P, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 }); }
  };

})();
