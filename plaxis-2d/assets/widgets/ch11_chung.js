/* ch11_chung.js — Hàm dùng chung cho các widget chương 11 (KHÔNG phải widget). Nạp sau mk, pk: widgets: ['mk', 'pk', 'ch11_chung', 'ch11_ten']
   CH11.da(el) → số liệu đồ án 1 do tools/src/ch11.js truyền qua thuộc tính data-da (in từ DA1, không gõ tay)
   CH11.run(d, t) → PK.wall cho mọi giai đoạn (t: bề dày tường, mặc định d.t); CH11.env(res) → bao M, Q qua các giai đoạn
   CH11.clamp(v, lo, hi); CH11.zAxis(K, C, x, y0, s, zmax, step) vẽ nhãn độ sâu */
(function () {
  'use strict';
  var CH = window.CH11 = {};
  CH.da = function (el) { var s = el.getAttribute('data-da'); if (!s) throw new Error('ch11: thiếu data-da'); return JSON.parse(s); };
  CH.run = function (d, t) {
    var sec = PK.sec.wall(t || d.t, d.Ec);
    var stages = d.stages.map(function (s) {
      return { name: s.n, exc: s.exc, struts: s.z.map(function (z) { var k = 0; d.struts.forEach(function (q) { if (q.z === z) k = q.k; }); return { z: z, k: k }; }) };
    });
    return PK.wall({ L: d.L, EI: sec.EI, layers: d.layers, q: d.q, gwl: d.gwl, seep: true, dz: d.dz, stages: stages });
  };
  CH.env = function (res) {
    var n = res[0].z.length, e = { z: res[0].z, Mmax: [], Mmin: [], Q: [] }, i;
    for (i = 0; i < n; i++) {
      var a = -1e12, b = 1e12, q = 0;
      res.forEach(function (r) { a = Math.max(a, r.M[i]); b = Math.min(b, r.M[i]); q = Math.max(q, Math.abs(r.Q[i])); });
      e.Mmax.push(a); e.Mmin.push(b); e.Q.push(q);
    }
    return e;
  };
  CH.clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  CH.zAxis = function (K, C, x, y0, s, zmax, step) {
    for (var z = 0; z <= zmax + 1e-9; z += step) K.text(x - 6, y0 + z * s + 6, MK.f(z, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
  };
  CH.nice = function (v, q) { return Math.max(q, Math.ceil(v / q - 1e-9) * q); };
})();
