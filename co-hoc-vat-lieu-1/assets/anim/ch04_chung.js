/* ch04_chung.js — Phần dựng dùng chung cho hoạt hình chương 4. */
(function () {
  'use strict';
  var D = Math.PI / 180, A = window.CH04A = {};
  /* Khối phân tố tâm c, cạnh 2a, xoay th() độ, ứng suất s (hệ x, y). Trả {box, sig, tau} là mảng đối tượng. */
  A.phanTo = function (S, K, c, a, th, s) {
    var r = function () { return VL.rot(s, th()); };
    var P = function (u, v) { var t = th() * D; return [c[0] + a * (u * Math.cos(t) - v * Math.sin(t)), c[1] + a * (u * Math.sin(t) + v * Math.cos(t))]; };
    var box = S.polygon(function () { return [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)]; }, { color: K.white, fill: K.grey, fillOpacity: 0.18 });
    var sig = [], tau = [];
    [['x', 1, 0], ['x', -1, 0], ['y', 0, 1], ['y', 0, -1]].forEach(function (q) {
      var k = q[0], u = q[1], v = q[2];
      var dau = function (xa) { return function () { var trong = r()[k] >= 0 ? !xa : xa, d = trong ? 1.15 : 1.95; return P(u * d, v * d); }; };
      sig.push(S.arrow(dau(false), dau(true), { color: K.blue, width: 5, visible: function () { return Math.abs(r()[k]) > 0.5; } }));
    });
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) {
      var u = q[0], v = q[1], dir = u ? u : v;
      var dau = function (e) { return function () { var g = (r().xy >= 0 ? 1 : -1) * dir * e * 0.75; return u ? P(u * 1.09, g) : P(g, v * 1.09); }; };
      tau.push(S.arrow(dau(-1), dau(1), { color: K.orange, width: 5, visible: function () { return Math.abs(r().xy) > 0.5; } }));
    });
    return { box: box, sig: sig, tau: tau, P: P, r: r };
  };
})();
