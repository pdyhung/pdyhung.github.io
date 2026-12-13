/* Hoạt hình ch08_tuong_than: kiểm toán dải tường thân (chương 8, số liệu cầu ví dụ) */
(function () {
function heq(H) { return H <= 1.5 ? 1.2 : H <= 3 ? 1.2 - 0.3 * (H - 1.5) / 1.5 : H <= 6 ? 0.9 - 0.3 * (H - 3) / 3 : 0.6; }
  function kcoef(phi, mode) { var r = phi * Math.PI / 180; return mode === 'ko' ? 1 - Math.sin(r) : Math.pow(Math.tan(Math.PI / 4 - r / 2), 2); }
  function model(p) {
    var k = kcoef(p.phi, p.mode), H = p.hb + p.Hth + p.Hd, xr = p.toe + 0.55, heel = p.Bb - p.toe - p.tw;
    var W = { foot: p.Bb * p.hb * p.gc, thanx: p.tw * p.Hth * p.gc, du: p.tdu * p.Hd * p.gc };
    var xThan = p.toe + p.tw / 2, xDu = p.toe + p.tw - p.tdu / 2;
    var zBR = p.hb + p.Hth + p.Hd + 1.8;
    var S = {};
    function earth(He, y0) {
      var q = heq(He), eh = 0.5 * k * p.gs * He * He, ls = k * p.gs * q * He;
      return [{ id: 'EH', name: 'Áp lực đất ngang EH', t: 'H', v: eh, z: He / 3 }, { id: 'LS', name: 'Hoạt tải chất thêm LS', t: 'H', v: ls, z: He / 2 }];
    }
    S.C = { name: 'C-C: chân tường đỉnh', xc: xDu, y0: p.hb + p.Hth, loads: [{ id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu }].concat(earth(p.Hd)) };
    S.B = { name: 'B-B: chân tường thân', xc: xThan, y0: p.hb, loads: [
      { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr }].concat(earth(p.Hth + p.Hd), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR - p.hb }]) };
    S.A = { name: 'A-A: đáy bệ', xc: p.Bb / 2, y0: 0, loads: [
      { id: 'DC', name: 'Bệ mố', t: 'V', v: W.foot, x: p.Bb / 2 }, { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr },
      { id: 'EV', name: 'Đất đắp trên gót bệ EV', t: 'V', v: heel * (H - p.hb) * p.gs, x: p.toe + p.tw + heel / 2 },
      { id: 'VS', name: 'Tải chất thêm đứng VS', t: 'V', v: heel * heq(H) * p.gs, x: p.toe + p.tw + heel / 2 }].concat(earth(H), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR }]) };
    return { k: k, H: H, S: S, W: W, heel: heel, xr: xr };
  }
  var GAM = {
    CD1min: { DC: 0.9, DW: 0.65, EH: 1.5, EV: 1, LL: 0, LS: 1.75, VS: 0, BR: 1.75 },
    CD1: { DC: 1.25, DW: 1.5, EH: 1.5, EV: 1.35, LL: 1.75, LS: 1.75, VS: 1.75, BR: 1.75 },
    SD1: { DC: 1, DW: 1, EH: 1, EV: 1, LL: 1, LS: 1, VS: 1, BR: 1 }
  };
  function combine(sec, g) {
    var N = 0, Hh = 0, M = 0, rows = [];
    sec.loads.forEach(function (l) {
      var f = g[l.id], fv = f * l.v;
      if (l.t === 'V') { N += fv; M += fv * (sec.xc - l.x); rows.push([l.name, l.id, l.v, f, fv, l.x, fv * (sec.xc - l.x)]); }
      else { Hh += fv; M += fv * l.z; rows.push([l.name, l.id, l.v, f, fv, l.z, fv * l.z]); }
    });
    return { N: N, H: Hh, M: M, rows: rows };
  }

  /* Bệ mố: phản lực hai hàng cọc (xf, xb tính từ mép trước bệ) và nội lực tại D-D (mép trước tường thân), E-E (mép sau tường thân), trên 1 m bề rộng. M > 0: thớ dưới chịu kéo */
  function be(p, g) {
    var m = model(p), c = combine(m.S.A, g), xc = p.Bb / 2, df = xc - p.xf, db = xc - p.xb;
    var Rb = (c.N * df - c.M) / (df - db), Rf = c.N - Rb;
    var xE = p.toe + p.tw, heel = p.Bb - xE, Hh = m.H - p.hb;
    var Wt = p.toe * p.hb * p.gc, Wh = heel * p.hb * p.gc, We = heel * Hh * p.gs, Vs = heel * heq(m.H) * p.gs;
    var MD = 0, VD = -g.DC * Wt, ME = 0, VE = 0, R = [[p.xf, Rf], [p.xb, Rb]];
    MD = -g.DC * Wt * p.toe / 2;
    R.forEach(function (r) { if (r[0] < p.toe) { MD += r[1] * (p.toe - r[0]); VD += r[1]; } });
    ME = -(g.DC * Wh + g.EV * We + g.VS * Vs) * heel / 2; VE = -(g.DC * Wh + g.EV * We + g.VS * Vs);
    R.forEach(function (r) { if (r[0] > xE) { ME += r[1] * (r[0] - xE); VE += r[1]; } });
    return { N: c.N, H: c.H, M: c.M, Rf: Rf, Rb: Rb, MD: MD, VD: VD, ME: ME, VE: VE, Wt: Wt, Wh: Wh, We: We, Vs: Vs };
  }


const L = 32.4, Bw = 11, NL = 2, IM = 0.33;
const Rt = 145 + 145 * (L - 4.3) / L + 35 * (L - 8.6) / L, R2 = 110 + 110 * (L - 1.2) / L, Rl = 9.3 * L / 2;
const R1 = Math.max(Rt, R2) * (1 + IM) + Rl, Rpl = 3 * 1 * 2 * L / 2;
const qdc = 13.84 * 5 + 0.2 * 11 * 24.5 + 4 + 12, qdw = 0.075 * 10 * 22.5;
const BR1 = Math.max(0.25 * 325, 0.25 * 220, 0.05 * (325 + 9.3 * L), 0.05 * (220 + 9.3 * L));
const P = { Bb: 5.5, hb: 1.5, toe: 1.5, tw: 1.6, Hth: 4, tdu: 0.5, Hd: 2, gs: 18, phi: 30, gc: 24.5, mode: 'ka', xf: 1, xb: 4.5,
  Ndc: qdc * L / 2 / Bw, Ndw: qdw * L / 2 / Bw, Nll: (NL * R1 + Rpl) / Bw, Hbr: NL * BR1 / Bw };
const MD0 = model(P), SA = MD0.S.A, SB = MD0.S.B, SCc = MD0.S.C;
const cmb = function (s, g) { return combine(MD0.S[s], GAM[g]); };
const BA = be(P, GAM.CD1), BAm = be(P, GAM.CD1min), BAs = be(P, GAM.SD1);
function flex(Mu, h, cov, dia, s, fc, fy, Vu) {
  const b = 1000, d = h - cov - dia / 2, As = Math.PI * dia * dia / 4 * b / s, a = As * fy / (0.85 * fc * b);
  const b1 = Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)), c = a / b1, et = 0.003 * (d / c - 1);
  const phi = Math.max(0.75, Math.min(0.9, 0.75 + 0.15 * (et - 0.002) / 0.003)), Mn = As * fy * (d - a / 2) / 1e6, Mr = phi * Mn;
  const fr = 0.63 * Math.sqrt(fc), Mcr = fr * b * h * h / 6 / 1e6, Mneed = Math.min(1.2 * Mcr, 1.33 * Mu);
  const dv = Math.max(0.9 * d, 0.72 * h, d - a / 2), Vc = 0.083 * 2 * Math.sqrt(fc) * b * dv / 1000, Vr = 0.9 * Vc;
  return { d: d, As: As, a: a, c: c, b1: b1, et: et, phi: phi, Mn: Mn, Mr: Mr, fr: fr, Mcr: Mcr, Mneed: Mneed, dv: dv, Vr: Vr, Mu: Mu, Vu: Vu };
}
const wl = 3.0, zw = P.Hth + P.Hd, pEH = MD0.k * P.gs * zw, pLS = MD0.k * P.gs * heq(zw);
const MuW = (1.5 * pEH + 1.75 * pLS) * wl * wl / 2, VuW = (1.5 * pEH + 1.75 * pLS) * wl;
const FB = flex(cmb('B', 'CD1').M, 1600, 75, 22, 200, 30, 400, cmb('B', 'CD1').H);
const FW = flex(MuW, 500, 60, 20, 150, 30, 400, VuW);
const FD = flex(BA.MD, 1500, 100, 25, 300, 30, 400, BA.VD);
const FE = flex(-BAm.ME, 1500, 75, 16, 200, 30, 400, -BAm.VE);

function box(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }

GeoAnim.register('ch08_tuong_than', {
  bbox: [-4, 9.5, 14, -1.5],
  build: function (S, K) {
    var cB = combine(MD0.S.B, GAM.CD1), Hs = P.Hth + P.Hd;
    var F = FB, hmm = 1600, cov = 75, dia = 22, sp = 200, sh = 0.0025, X0 = 7, Y1 = 8.3;
    var wall = S.polygon(box(0, 0, 1.2, Hs), { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var soil = S.polygon(box(1.2, 0, 3.6, Hs), { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 1.5, dash: 6 });
    var fix = S.polyline([[-0.4, 0], [1.6, 0]], { color: K.white, width: 4 });
    var pr = [1.5, 3, 4.5].map(function (y) { return S.arrow([3.2, y], [1.3, y], { color: K.red, width: 3 }); });
    var lMu = S.tex([-0.3, 0.9], 'M_u = ' + S.fmt(F.Mu, 1), { color: K.yellow, size: 0.85, anchor: 'right' });
    var lMu2 = S.tex([-0.3, 0.2], '\\text{kNm/m}', { color: K.yellow, size: 0.7, anchor: 'right' });
    var lStrip = S.tex([0.6, Hs + 0.5], '\\text{dải 1 m}', { color: K.green, size: 0.8 });
    var sec = S.polygon(box(X0, Y1 - hmm * sh, X0 + 3, Y1), { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var dY = Y1 - F.d * sh;
    var bars = [0, 1, 2, 3, 4].map(function (i) { return S.point([X0 + 0.4 + i * 0.55, dY], { color: K.blue, r: 7 }); });
    var dimD = S.arrow([X0 - 0.4, Y1], [X0 - 0.4, dY], { color: K.yellow, width: 2 });
    var lD = S.tex([X0 - 0.6, (Y1 + dY) / 2], 'd = ' + S.fmt(F.d, 0), { color: K.yellow, size: 0.8, anchor: 'right' });
    var lBar = S.tex([X0 + 3.2, dY], '\\phi ' + dia + '@' + sp, { color: K.blue, size: 0.85, anchor: 'left' });
    var lA = S.tex([X0 + 1.5, 9.1], 'a = \\dfrac{A_s f_y}{0{,}85 f\'_c b} = ' + S.fmt(F.a, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.8 });
    var lPhi = S.tex([X0 + 1.5, 2.55], 'c/d = ' + S.fmt(F.c / F.d, 3) + '\\ \\Rightarrow\\ \\varphi = ' + S.fmt(F.phi, 2), { color: K.teal, size: 0.85 });
    var mx = Math.max(F.Mu, F.Mr, F.Mneed), bh = 3.6 / mx, bx = X0 - 0.5;
    var bMu = S.polygon(box(bx, 0, bx + 1.1, F.Mu * bh), { color: K.red, fill: K.red, fillOpacity: 0.5 });
    var bMr = S.polygon(box(bx + 1.5, 0, bx + 2.6, F.Mr * bh), { color: K.green, fill: K.green, fillOpacity: 0.5 });
    var bMn = S.segment([bx - 0.2, F.Mneed * bh], [bx + 2.8, F.Mneed * bh], { color: K.yellow, width: 3, dash: 8 });
    var tMu = S.tex([bx + 0.55, -0.5], 'M_u', { color: K.red, size: 0.85 });
    var tMr = S.tex([bx + 2.05, -0.5], '\\varphi M_n', { color: K.green, size: 0.85 });
    var vx = X0 + 3.8, vh = 3.6 / Math.max(F.Vu, F.Vr);
    var bVu = S.polygon(box(vx, 0, vx + 1.0, F.Vu * vh), { color: K.red, fill: K.red, fillOpacity: 0.5 });
    var bVr = S.polygon(box(vx + 1.3, 0, vx + 2.3, F.Vr * vh), { color: K.green, fill: K.green, fillOpacity: 0.5 });
    var tVu = S.tex([vx + 0.5, -0.5], 'V_u', { color: K.red, size: 0.85 });
    var tVr = S.tex([vx + 1.8, -0.5], 'V_r', { color: K.green, size: 0.85 });
    var tM = S.tex([bx + 3.5, 5.0], '\\varphi M_n = ' + S.fmt(F.Mr, 0) + ' \\ge M_u = ' + S.fmt(F.Mu, 0), { color: K.green, size: 0.8 });
    var tMin = S.tex([bx + 1.3, 4.3], 'M_{\\min} = ' + S.fmt(F.Mneed, 0), { color: K.yellow, size: 0.8 });
    var tV = S.tex([vx + 1.15, 4.3], 'V_r = ' + S.fmt(F.Vr, 0) + ' \\ge V_u = ' + S.fmt(F.Vu, 0), { color: K.green, size: 0.8 });
    S.step('Tường thân được tính như <b>dải rộng 1 m</b> ngàm ở chân. Đất đẩy làm chân tường chịu mô men lớn nhất.',
      [S.create(wall), S.fadeIn(soil, { delay: 0.3 }), S.create(fix), S.lag(S.create(pr), 0.25, 0.8), S.write(lStrip, { delay: 0.5 })]);
    S.step('Nội lực lấy từ bảng tổ hợp tại B-B: $M_u = ' + S.fmt(F.Mu, 1) + '$ kNm/m và $V_u = ' + S.fmt(F.Vu, 1) + '$ kN/m.',
      [S.write([lMu, lMu2])]);
    S.step('Mặt cắt bê tông dày $h = 1600$ mm, thép $\\phi 22$ cách $200$ mm. Chiều cao hữu hiệu $d = ' + S.fmt(F.d, 0) + '$ mm.',
      [S.create(sec), S.lag(S.create(bars), 0.15, 0.6), S.create([dimD], { delay: 1.2 }), S.write([lD, lBar], { delay: 1.4 })]);
    S.step('Diện tích thép $A_s = ' + S.fmt(F.As, 0) + '$ mm²/m. Vùng nén chỉ sâu $a = ' + S.fmt(F.a, 1) + '$ mm — rất nhỏ so với $d$, nên thép chảy dẻo, $\\varphi = ' + S.fmt(F.phi, 2) + '$.',
      [S.write(lA), S.write(lPhi, { delay: 0.8 })]);
    S.step('So sánh: sức kháng uốn $\\varphi M_n = ' + S.fmt(F.Mr, 1) + '$ kNm/m <b>lớn hơn</b> $M_u = ' + S.fmt(F.Mu, 1) + '$ — đạt.',
      [S.fadeOut([lA, lPhi, sec, bars, dimD, lD, lBar]), S.fadeIn([bMu, bMr], { shift: [0, -0.6] }), S.write([tMu, tMr], { delay: 0.5 }), S.write(tM, { delay: 0.8 })]);
    S.step('Thép tối thiểu: sức kháng phải không nhỏ hơn $\\min(1{,}2M_{cr};\\,1{,}33M_u) = ' + S.fmt(F.Mneed, 1) + '$ kNm/m (đường vàng) — cũng đạt.',
      [S.create(bMn), S.write(tMin, { delay: 0.6 })]);
    S.step('Kiểm tra cắt: $V_r = ' + S.fmt(F.Vr, 0) + '$ kN/m > $V_u = ' + S.fmt(F.Vu, 0) + '$ kN/m. <b>Tường thân đủ uốn, thép tối thiểu và cắt.</b>',
      [S.fadeIn([bVu, bVr], { shift: [0, -0.6] }), S.write([tVu, tVr], { delay: 0.4 }), S.write(tV, { delay: 0.7 })], { wait: 1.2 });
  }
});
})();
