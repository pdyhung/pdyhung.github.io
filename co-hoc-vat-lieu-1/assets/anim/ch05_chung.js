/* ch05_chung.js — Phần dùng chung cho các hoạt hình chương 5: khối phân tố và vòng tròn Mohr. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  window.CH05A = {
    /* th: hàm trả góc (độ). Trả về {box, sig, tau, all} */
    phanTo: function (S, K, c, a, th, s) {
      var G = function () { return VL.shape.phanTo(c, a, th(), s, { L: a * 0.85 }); };
      var box = S.polygon(function () { return G().box[0].slice(0, 4); }, { color: K.white, width: 3, fill: K.grey, fillOpacity: 0.15 });
      var mk = function (key, color) {
        var n = G()[key].length, L = [], i;
        for (i = 0; i < n; i++) (function (i) { L.push(S.path(function () { return G()[key][i] || [c, c]; }, { color: color, width: 4 })); })(i);
        return L;
      };
      var sig = mk('sig', K.blue), tau = mk('tau', K.orange);
      return { box: box, sig: sig, tau: tau, all: [box].concat(sig, tau) };
    },
    /* Vòng tròn Mohr: σ → O[0] + kσ, τ → O[1] − kτ. o: {s, k, O, x0, x1 (mút trục σ), h (nửa trục τ)} */
    he: function (S, K, o) {
      var p = VL.chinh(o.s), X = function (a) { return o.O[0] + o.k * a; }, Y = function (t) { return o.O[1] - o.k * t; };
      var P = function (th) { var r = VL.rot(o.s, th); return [X(r.x), Y(r.xy)]; };
      var truc = [S.arrow([o.x0, o.O[1]], [o.x1, o.O[1]], { color: K.grey, width: 2 }), S.arrow([o.O[0], o.O[1] + o.h], [o.O[0], o.O[1] - o.h], { color: K.grey, width: 2 })];
      var ten = [S.tex([o.x1 + 0.3, o.O[1]], '\\sigma', { color: K.grey }), S.tex([o.O[0] + 0.35, o.O[1] - o.h + 0.1], '\\tau', { color: K.grey })];
      return { p: p, X: X, Y: Y, P: P, C: [X(p.C), o.O[1]], r: o.k * p.R, truc: truc.concat(ten) };
    }
  };
})();
