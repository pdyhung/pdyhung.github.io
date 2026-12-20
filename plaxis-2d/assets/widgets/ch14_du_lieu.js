/* ch14_du_lieu.js — Số liệu Đồ án 3 (dòng DATA sinh từ tools/src/_du_an.js bởi tools/src/ch14.js, KHÔNG sửa tay dòng đó) và hàm dùng chung của chương 14 (không phải widget).
   Nạp sau mk.js, pk.js. D.run(over) = PK.wall với số liệu Đồ án 3; D.mom/D.solve = cân bằng mô men giới hạn (free earth support / công xôn) bằng PK.pa, PK.pp;
   D.heave = hệ số an toàn đẩy trồi Terzaghi; D.section(K, o) vẽ mặt cắt. Cùng mã này được Node nạp lại trong ch14.js để đáp số khớp widget. */
(function () {
  'use strict';
  var D = window.DA3W = /*DATA*/{"B":24,"H":4.5,"L":12,"q":10,"qRong":5,"gwl":1,"dz":0.25,"Ls":5,"Es":210000000,"fy":240,"ns":1.5,"cu":{"ten":"SP-IV","b":400,"h":170,"t":15.5,"A":242.5,"I":38600,"W":2270,"g":190},"layers":[{"name":"Đất san lấp","h":1,"gu":17.5,"gs":18.5,"c":3,"phi":22,"psi":0,"E":6000,"nu":0.3,"k":1,"Rinter":0.65,"type":"Drained","N":"3–5","kh":4000},{"name":"Bùn sét dẻo chảy","h":7,"gu":15,"gs":15.5,"c":7,"phi":18,"psi":0,"E":3000,"nu":0.35,"k":0.0004,"Rinter":0.5,"type":"Undrained (A)","N":"0–2","su":18,"kh":2500},{"name":"Sét dẻo cứng","h":10,"gu":18.5,"gs":19,"c":20,"phi":20,"psi":0,"E":14000,"nu":0.3,"k":0.0002,"Rinter":0.5,"type":"Undrained (A)","N":"10–16","su":65,"kh":12000},{"name":"Cát mịn chặt vừa","h":20,"gu":18.5,"gs":19.5,"c":1,"phi":31,"psi":1,"E":30000,"nu":0.3,"k":2,"Rinter":0.65,"type":"Drained","N":"18–25","kh":25000}],"thep":{"H300":{"ten":"H300×300×10×15","A":0.01184,"w":0.93},"H350":{"ten":"H350×350×12×19","A":0.01719,"w":1.35},"H400":{"ten":"H400×400×13×21","A":0.02187,"w":1.72}},"struts":[{"z":0.75,"thep":"H300","EA":2486400,"k":41440}],"stages":[{"name":"Ép cừ, đặt tải 10 kN/m²","exc":0,"struts":[]},{"name":"Đào tới −1,0 m (cừ làm việc công xôn)","exc":1,"struts":[]},{"name":"Lắp tầng chống tại −0,75 m","exc":1,"struts":[{"z":0.75,"k":41440}]},{"name":"Đào tới −3,0 m, hạ nước","exc":3,"struts":[{"z":0.75,"k":41440}]},{"name":"Đào tới đáy −4,5 m, hạ nước","exc":4.5,"struts":[{"z":0.75,"k":41440}]}]}/*END*/;
  var PK = window.PK, MK = window.MK, GW = PK.GW;
  D.sheet = PK.sec.sheet(D.cu.A, D.cu.I, D.Es);
  D.run = function (over) { return PK.wall(Object.assign({ L: D.L, EI: D.sheet.EI, layers: D.layers, q: D.q, gwl: D.gwl, seep: true, dz: D.dz, stages: D.stages }, over || {})); };
  D.num = function (v, lo, hi, def) { v = +v; if (!isFinite(v)) return def; return Math.min(hi, Math.max(lo, v)); };
  D.bot = []; (function () { var t = 0; D.layers.forEach(function (l) { t += l.h; D.bot.push(t); }); })();
  D.layerAt = function (z) { for (var i = 0; i < D.layers.length; i++) if (z < D.bot[i] - 1e-9) return i; return D.layers.length - 1; };
  D.short = ['1 San lấp', '2 Bùn sét', '3 Sét dẻo cứng', '4 Cát mịn'];
  /* bao nội lực và chuyển vị qua mọi giai đoạn */
  D.env = function (res) {
    var M = 0, Mn = 0, w = 0, ok = true, zm = 0, zw = 0;
    res.forEach(function (r) { ok = ok && r.ok; if (r.Mmax > M) { M = r.Mmax; zm = r.z[r.M.indexOf(r.Mmax)]; } Mn = Math.min(Mn, r.Mmin); if (r.wmax > w) { w = r.wmax; zw = r.z[r.w.indexOf(r.wmax)]; } });
    var fin = res[res.length - 1];
    return { M: M, Mn: Mn, w: w, ok: ok, zM: zm, zw: zw, N: fin.N.map(function (n) { return n.N; }) };
  };
  /* áp lực lên tường tại độ sâu z (kN/m²): sau tường pa, trước tường pp (z > H), kèm nước. mode 'A' = hữu hiệu c', φ' mọi lớp; 'B' = lớp có su dùng tổng ứng suất, φ = 0 */
  D.press = function (o, z, L) {
    var H = o.H, q = o.q === undefined ? D.q : o.q, g0 = o.gwl === undefined ? D.gwl : o.gwl, hb = Math.max(0, L - g0), hf = Math.max(0, L - H);
    var toe = hb > 0 && hf > 0 ? 2 * GW * hb * hf / (hb + hf) : 0, l = D.layers[PK.stress(D.layers, g0, z, 0).layer], und = o.mode === 'B' && l.su;
    var ub = hb ? toe * Math.max(0, z - g0) / hb : 0, svb = PK.stress(D.layers, g0, z, q).sv, pa, pp = 0;
    pa = und ? PK.pa(svb, l.su, 0) : PK.pa(Math.max(0, svb - ub), l.c, l.phi) + ub;
    if (z > H) {
      var uf = hf ? toe * (z - H) / hf : 0, svf = PK.stress(D.layers, H, z, 0).sv - PK.stress(D.layers, H, H, 0).sv;
      pp = und ? PK.pp(svf, l.su, 0) : PK.pp(Math.max(0, svf - uf), l.c, l.phi) + uf;
    }
    return { pa: pa, pp: pp };
  };
  /* mô men quanh điểm zs (null = chân cừ, kiểu công xôn): Md do áp lực sau tường, Mp do áp lực trước tường; fs = Mp / Md */
  D.mom = function (o, L) {
    var zs = o.zs === null || o.zs === undefined ? L : o.zs, dz = 0.05, Md = 0, Mp = 0;
    for (var z = dz / 2; z < L; z += dz) { var p = D.press(o, z, L); Md += p.pa * (z - zs) * dz; Mp += p.pp * (z - zs) * dz; }
    return { Md: Md, Mp: Mp, fs: Math.abs(Md) > 1e-9 ? Mp / Md : Infinity };
  };
  /* chiều sâu ngàm d nhỏ nhất để Mp / Md >= Fp; null nếu cần d > 30 m */
  D.solve = function (o, Fp) {
    var lo = o.H + 0.05, hi = o.H + 30, i;
    if (D.mom(o, hi).fs < Fp) return null;
    for (i = 0; i < 50; i++) { var mid = (lo + hi) / 2; if (D.mom(o, mid).fs >= Fp) hi = mid; else lo = mid; }
    return hi - o.H;
  };
  /* đẩy trồi: Fs = Nc su / (σv tại đáy hố, kể cả q); su của lớp ở đáy hố */
  D.heave = function (o) {
    var H = o.H, q = o.q === undefined ? D.q : o.q, Nc = o.Nc || 5.7, l = D.layers[D.layerAt(H)], sv = PK.stress(D.layers, o.gwl === undefined ? D.gwl : o.gwl, H, q).sv;
    return { sv: sv, su: l.su || null, Nc: Nc, Fs: l.su ? Nc * l.su / sv : null, layer: D.layerAt(H) };
  };
  /* Mặt cắt: cừ tại x0, đất bên trái, hố bên phải. o = { x0, y0, s, xL, xR, zmax, H, L, gwl, struts: [z], q: bool, defl: {z[], w[] (m), sc (px/mm)}, names: bool } */
  D.section = function (K, o) {
    var C = K.C(), s = o.s, wp = 7, xa = o.x0 - wp / 2, xb = o.x0 + wp / 2, top = 0, i;
    D.layers.forEach(function (l, k) {
      var t = top, b = k === D.layers.length - 1 ? o.zmax : Math.min(o.zmax, top + l.h); top += l.h; if (t >= o.zmax) return;
      K.el('rect', { x: o.xL, y: o.y0 + t * s, width: xa - o.xL, height: (b - t) * s, fill: PK.col(C, k), stroke: C.border });
      var t2 = Math.max(t, o.H); if (b > t2) K.el('rect', { x: xb, y: o.y0 + t2 * s, width: o.xR - xb, height: (b - t2) * s, fill: PK.col(C, k), stroke: C.border });
      if (o.names && b - t >= 1.2) K.text(o.xL + 6, o.y0 + (t + (b - t) * (k === 1 ? 0.55 : 0.5)) * s + 6, D.short[k], { 'font-size': 18, fill: C.text });
    });
    K.line(o.xL, o.y0, xa, o.y0, { 'stroke-width': 2 }); K.line(xb, o.y0, o.xR, o.y0, { 'stroke-width': 2 });
    if (o.gwl < o.zmax) PK.water(K, o.xL, xa, o.y0 + o.gwl * s, { xt: o.xL + 150 });
    K.el('rect', { x: xa, y: o.y0, width: wp, height: o.L * s, fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
    (o.struts || []).forEach(function (z) { K.line(xb, o.y0 + z * s, o.xR, o.y0 + z * s, { stroke: C.orange, 'stroke-width': 6 }); K.el('rect', { x: xb - 1, y: o.y0 + z * s - 6, width: 8, height: 12, fill: C.orange }); });
    if (o.q) { var qa = xa - 100, qb = xa - 6; for (i = 0; i <= 4; i++) K.arrow(qa + (qb - qa) * i / 4, o.y0 - 30, qa + (qb - qa) * i / 4, o.y0 - 3, C.red, 2); K.line(qa, o.y0 - 30, qb, o.y0 - 30, { stroke: C.red, 'stroke-width': 2 }); K.text((qa + qb) / 2, o.y0 - 38, 'q', { 'text-anchor': 'middle', 'font-size': 18, fill: C.red }); }
    if (o.defl) { var P = o.defl.z.map(function (z, j) { return [o.x0 + o.defl.sc * o.defl.w[j] * 1000, o.y0 + z * s]; }); K.poly(P, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 }); }
  };
})();
