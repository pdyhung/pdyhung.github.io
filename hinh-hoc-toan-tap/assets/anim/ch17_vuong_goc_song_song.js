/* Hoạt hình ch17 bài 3: dựng đường vuông góc và đường song song qua một điểm */
GeoAnim.register('ch17_vuong_goc_song_song', {
  bbox: [-8.5, 5.6, 8.5, -5.6],
  build: function (S, K) {
    var D = Math.PI / 180;
    function ang(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) / D; }
    function arcAt(cf, r, pf, hw, o) {
      return S.arc(cf, r, function () { return ang(cf(), pf()) - hw; }, function () { return ang(cf(), pf()) + hw; }, o);
    }
    var a = 8 * D, c = Math.cos(a), sn = Math.sin(a), D0 = [-0.5, -1.2];
    function F(s, t) { return [D0[0] + s * c - t * sn, D0[1] + s * sn + t * c]; }
    var sP = -1, tP = S.value(3), r = 4.4, r2 = S.value(4);
    function w() { return Math.sqrt(r * r - tP.s.v * tP.s.v); }
    function Pf() { return F(sP, tP.s.v); }
    var d = S.line(F(-8, 0), F(8, 0), { color: K.grey, width: 3 });
    var td = S.tex(F(7.2, -0.7), 'd', { color: K.grey });
    var P = S.point(Pf, { color: K.blue, label: 'P', labelDir: [-0.4, 0.3] });
    /* --- vuông góc --- */
    var Af = function () { return F(sP - w(), 0); }, Bf = function () { return F(sP + w(), 0); };
    function Qf() { var hh = Math.sqrt(r2.s.v * r2.s.v - w() * w()); return F(sP, -hh); }
    var A = S.point(Af, { color: K.orange, label: 'A', labelDir: [-0.2, -0.55] });
    var Bp = S.point(Bf, { color: K.orange, label: 'B', labelDir: [0.2, -0.55] });
    var arcP = S.arc(Pf, r, function () { return ang(Pf(), Af()) - 12; }, function () { return ang(Pf(), Bf()) + 12; }, { color: K.orange, width: 2.8 });
    var Q = S.point(Qf, { color: K.green, label: 'Q', labelDir: [0.4, -0.2] });
    var arcA = arcAt(Af, function () { return r2.s.v; }, Qf, 14, { color: K.teal, width: 2.8 });
    var arcB = arcAt(Bf, function () { return r2.s.v; }, Qf, 14, { color: K.teal, width: 2.8 });
    var PQ = S.line(P, Q, { color: K.yellow, width: 3.2 });
    var H = S.point(function () { return F(sP, 0); }, { color: K.yellow, label: 'H', labelDir: [0.45, 0.3] });
    var rt = S.angle(Bf, H, Pf, { right: true, r: 0.5, color: K.yellow });
    var eqPA = S.tex([-8, 4.7], 'PA = PB', { color: K.orange, anchor: 'left', size: 0.95 });
    var eqQA = S.tex([-8, 3.8], 'QA = QB', { color: K.teal, anchor: 'left', size: 0.95 });
    var eqPQ = S.tex([-8, 2.9], 'PQ \\perp d', { color: K.yellow, anchor: 'left', size: 1.15 });
    var sPA = S.segment(P, A, { color: K.orange, width: 2 }), sPB = S.segment(P, Bp, { color: K.orange, width: 2 }), sQA = S.segment(Q, A, { color: K.teal, width: 2 }), sQB = S.segment(Q, Bp, { color: K.teal, width: 2 });
    var ticksPA = S.ticks(P, A, 1, { color: K.orange }), ticksPB = S.ticks(P, Bp, 1, { color: K.orange });
    var ticksQA = S.ticks(Q, A, 2, { color: K.teal }), ticksQB = S.ticks(Q, Bp, 2, { color: K.teal });
    /* --- song song (hình thoi) --- */
    var A2 = S.point(function () { return F(sP + w(), 0); }, { color: K.orange, label: 'A', labelDir: [0, -0.55] });
    var B2 = S.point(function () { return F(sP + w() + r, 0); }, { color: K.orange, label: 'B', labelDir: [0, -0.55] });
    var Q2 = S.point(function () { return F(sP + r, tP.s.v); }, { color: K.green, label: 'Q', labelDir: [0.1, 0.5] });
    var a2f = function () { return F(sP + w(), 0); }, b2f = function () { return F(sP + w() + r, 0); }, q2f = function () { return F(sP + r, tP.s.v); };
    var c1 = S.arc(Pf, r, function () { return ang(Pf(), a2f()) - 10; }, function () { return ang(Pf(), q2f()) + 14; }, { color: K.orange, width: 2.8 });
    var c2 = arcAt(a2f, r, b2f, 14, { color: K.orange, width: 2.8 });
    var c3 = arcAt(b2f, r, q2f, 14, { color: K.orange, width: 2.8 });
    var sP1 = S.segment(P, A2, { color: K.purple, width: 2.5 }), sP2 = S.segment(A2, B2, { color: K.purple, width: 2.5 }), sP3 = S.segment(B2, Q2, { color: K.purple, width: 2.5 }), sP4 = S.segment(Q2, P, { color: K.purple, width: 2.5 });
    var rh = S.polygon([P, A2, B2, Q2], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2.5 });
    var PQ2 = S.line(P, Q2, { color: K.yellow, width: 3.2 });
    var tk = S.ticks(P, A2, 1, { color: K.purple }), tk2 = S.ticks(A2, B2, 1, { color: K.purple }), tk3 = S.ticks(B2, Q2, 1, { color: K.purple }), tk4 = S.ticks(P, Q2, 1, { color: K.purple });
    var eqR = S.tex([-8, 4.7], 'PA = AB = BQ = QP = r', { color: K.purple, anchor: 'left', size: 0.95 });
    var eqPar = S.tex([-8, 3.7], 'PQ \\parallel d', { color: K.yellow, anchor: 'left', size: 1.15 });
    var eqRh = S.tex([-8, 2.8], 'PABQ \\text{ là hình thoi}', { color: K.purple, anchor: 'left', size: 0.85 });
    var perpAll = [sPA, sPB, sQA, sQB, A, Bp, arcP, Q, arcA, arcB, PQ, H, rt, eqPA, eqQA, eqPQ, ticksPA, ticksPB, ticksQA, ticksQB];

    S.step('Cho đường thẳng $d$ và điểm $P$ nằm ngoài nó: dựng đường qua $P$ <b>vuông góc</b> với $d$. Vẽ cung tâm $P$ đủ lớn để cắt $d$ tại $A$, $B$; khi đó $PA = PB$.',
      [S.create(d, { dur: 1.2 }), S.write(td, { delay: 1 }), S.create(P, { delay: 1.2 }), S.create(arcP, { dur: 1.6, delay: 2 }), S.create([sPA, sPB], { delay: 3.6 }), S.lag([S.create(A, { delay: 3.2 }), S.create(Bp, { delay: 3.2 })], 0.3), S.create([ticksPA, ticksPB], { delay: 3.8 }), S.write(eqPA, { delay: 3.8 })]);
    S.step('Vẽ hai cung cùng bán kính, tâm $A$ và tâm $B$, cắt nhau tại $Q$ ở phía bên kia $d$. Khi đó $QA = QB$.',
      [S.create([arcA, arcB], { dur: 1.6 }), S.create(Q, { delay: 1.3 }), S.create([sQA, sQB], { delay: 1.5 }), S.create([ticksQA, ticksQB], { delay: 1.6 }), S.write(eqQA, { delay: 1.6 })]);
    S.step('$P$ và $Q$ đều cách đều $A$, $B$ nên cùng nằm trên trung trực của $AB$. Vậy $PQ \\perp d$.',
      [S.create(PQ, { dur: 1.2 }), S.create(H, { delay: 1 }), S.create(rt, { delay: 1.3 }), S.write(eqPQ, { delay: 1.5 }), S.indicate(PQ, { delay: 2.4 })]);
    S.step('Đổi bán kính $r_2$ của hai cung: $Q$ trượt dọc đường thẳng, nhưng $PQ$ vẫn vuông góc với $d$ như cũ.',
      [S.set(r2, { v: 6 }, { dur: 2.2 }), S.set(r2, { v: 3.7 }, { dur: 2.2, delay: 2.4 }), S.set(r2, { v: 4 }, { dur: 1, delay: 4.7 })], { wait: 0.5 });
    S.step('Bây giờ dựng đường <b>song song</b> với $d$ qua $P$. Ý tưởng: vẽ một hình thoi $PABQ$ có hai đỉnh $A$, $B$ nằm trên $d$.',
      [S.fadeOut(perpAll, { dur: 0.9 }), S.create(c1, { delay: 1, dur: 1.4 }), S.create(A2, { delay: 2 }), S.create(sP1, { delay: 2.2 }), S.create(tk, { delay: 2.6 })]);
    S.step('Giữ nguyên độ mở $r$: cung tâm $A$ cắt $d$ tại $B$, nên $AB = r$.',
      [S.create(c2, { dur: 1.4 }), S.create(B2, { delay: 1 }), S.create(sP2, { delay: 1.2 }), S.create(tk2, { delay: 1.6 })]);
    S.step('Cung tâm $B$ bán kính $r$ cắt cung tâm $P$ tại $Q$ (khác $A$).',
      [S.create(c3, { dur: 1.4 }), S.create(Q2, { delay: 1 }), S.create([sP3, sP4], { delay: 1.2 }), S.create([tk3, tk4], { delay: 1.6 })]);
    S.step('Bốn cạnh $PA = AB = BQ = QP = r$: $PABQ$ là hình thoi, hai cạnh đối $PQ$ và $AB$ song song. Vậy $PQ \\parallel d$.',
      [S.create(rh, { dur: 1 }), S.create(PQ2, { delay: 0.8 }), S.write(eqR, { delay: 0.8 }), S.write(eqRh, { delay: 1.4 }), S.write(eqPar, { delay: 1.8 }), S.indicate(PQ2, { delay: 2.6 })]);
    S.step('Kéo $P$ lên xuống: hình thoi biến dạng nhưng $PQ$ luôn song song với $d$.',
      [S.set(tP, { v: 3.9 }, { dur: 2 }), S.set(tP, { v: 1.8 }, { dur: 2.4, delay: 2.2 }), S.set(tP, { v: 3 }, { dur: 1.6, delay: 4.8 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> vuông góc = nối hai điểm cách đều hai đầu $AB$ (trung trực); song song = cạnh đối của hình thoi. Cả hai chỉ cần giữ độ mở compa.',
      [S.indicate(eqPar), S.indicate(rh, { delay: 0.5 })], { wait: 1.5 });
  }
});
