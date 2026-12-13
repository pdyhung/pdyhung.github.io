/* Hoạt hình ch08_ap_luc_dat: áp lực đất EH, LS, EV, VS (chương 8, số liệu cầu ví dụ) */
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

GeoAnim.register('ch08_ap_luc_dat', {
  bbox: [-9, 9.5, 8.5, -1],
  build: function (S, K) {
    var H = 7.5, gs = 18, phi = 30, ka = Math.pow(Math.tan(Math.PI / 4 - phi * Math.PI / 360), 2);
    var q = heq(H), p0 = ka * gs * H, EH = 0.5 * ka * gs * H * H, LS = ka * gs * q * H, sc = 0.1, xw = -0.6;
    var soil = S.polygon(box(0, 0, 8, H), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5, dash: 6 });
    var wall = S.polygon(box(xw, 0, 0, H), { color: K.white, fill: K.white, fillOpacity: 0.3 });
    var ground = S.polyline([[0, H], [8, H]], { color: K.grey, width: 3 });
    var lSoil = S.tex([4, 4.2], '\\gamma = 18\\ \\text{kN/m}^3,\\ \\varphi = 30^\\circ,\\ H = ' + S.fmt(H, 1) + '\\ \\text{m}', { color: K.orange, size: 0.85 });
    var lKa = S.tex([4, 2.8], 'k_a = \\tan^2\\!\\left(45^\\circ - \\tfrac{\\varphi}{2}\\right) = ' + S.fmt(ka, 3), { color: K.yellow, size: 0.9 });
    var h = S.value(0);
    var tri = S.polygon(function () { var v = h.s.v; return [[xw, H], [xw, H - v], [xw - sc * ka * gs * v, H - v]]; }, { color: K.red, fill: K.red, fillOpacity: 0.25, width: 2.5 });
    var lP = S.tex(function () { return [xw - sc * ka * gs * h.s.v - 0.2, H - h.s.v]; }, '', { color: K.red, size: 0.8, anchor: 'right' });
    var lTri = S.tex([-5.2, 7.2], 'p = k_a\\,\\gamma\\,z', { color: K.red, size: 0.9 });
    var lBase = S.tex([-5.2, -0.5], 'p = ' + S.fmt(p0, 1) + '\\ \\text{kPa}', { color: K.red, size: 0.85, anchor: 'right' });
    var aEH = S.arrow([xw, H / 3], [xw - 3.6, H / 3], { color: K.yellow, width: 4 });
    var lEH = S.tex([xw - 3.9, H / 3 - 0.55], 'EH = ' + S.fmt(EH, 1) + '\\ \\text{kN/m}', { color: K.yellow, size: 0.85, anchor: 'right' });
    var lEHz = S.tex([4, 1.2], '\\text{đặt ở } H/3 = ' + S.fmt(H / 3, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.8 });
    var sur = S.polygon(box(0, H, 6, H + q), { color: K.purple, fill: K.purple, fillOpacity: 0.35, width: 2 });
    var lSur = S.tex([3, H + q + 0.55], 'h_{eq} = ' + S.fmt(q, 1) + '\\ \\text{m (xe cộ đổi ra lớp đất)}', { color: K.purple, size: 0.8 });
    var rect = S.polygon(box(xw - sc * ka * gs * q, 0, xw, H), { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2 });
    var aLS = S.arrow([xw, H * 0.62], [xw - 3.6, H * 0.62], { color: K.purple, width: 4 });
    var lLS = S.tex([xw - 3.9, H * 0.62 + 0.55], 'LS = ' + S.fmt(LS, 1) + '\\ \\text{kN/m}', { color: K.purple, size: 0.85, anchor: 'right' });
    var lLSz = S.tex([4, 0.2], '\\text{đặt ở } H/2 = ' + S.fmt(H / 2, 2) + '\\ \\text{m}', { color: K.purple, size: 0.8 });
    var ev = [2, 4, 6].map(function (x) { return S.arrow([x, 6.6], [x, 5.2], { color: K.green, width: 3 }); });
    var vs = [2, 4, 6].map(function (x) { return S.arrow([x, H + q + 1.7], [x, H + q + 0.4], { color: K.purple, width: 3 }); });
    var lEV = S.tex([7.3, 5.9], 'EV', { color: K.green, size: 0.9 });
    var lVS = S.tex([7.3, H + q + 1.0], 'VS', { color: K.purple, size: 0.9 });
    S.step('Đất đắp sau mố cao $H = ' + S.fmt(H, 1) + '$ m, nặng $\\gamma = 18$ kN/m³, góc ma sát $\\varphi = 30^\\circ$. Đất luôn <b>đẩy ngang</b> vào tường.',
      [S.create(wall), S.fadeIn(soil, { delay: 0.5 }), S.create(ground, { delay: 0.5 }), S.write(lSoil, { delay: 1 })]);
    S.step('Hệ số áp lực đất chủ động Rankine: $k_a = \\tan^2(45^\\circ - \\varphi/2) = ' + S.fmt(ka, 3) + '$, tức đất đẩy bằng khoảng một phần ba áp lực nước cùng độ sâu.',
      [S.write(lKa)]);
    S.step('Áp lực đất tăng <b>tuyến tính</b> theo độ sâu: $p = k_a \\gamma z$ — bằng 0 ở mặt đất, đến đáy là $' + S.fmt(p0, 1) + '$ kPa.',
      [S.fadeOut(lKa), S.show(tri), S.set(h, { v: H, dur: 3.5, ease: 'linear' }), S.write(lTri, { delay: 0.5 }), S.write(lBase, { delay: 3.3 })]);
    S.step('Hợp lực là diện tích tam giác: $EH = \\tfrac12 k_a \\gamma H^2 = ' + S.fmt(EH, 1) + '$ kN/m, đặt ở $H/3$ kể từ đáy, vì trọng tâm tam giác nằm thấp.',
      [S.fadeOut(lTri), S.create(aEH), S.write(lEH, { delay: 0.5 }), S.write(lEHz, { delay: 0.8 })]);
    S.step('Xe chạy trên đường đầu cầu được đổi thành một lớp đất dày $h_{eq} = ' + S.fmt(q, 1) + '$ m (với $H > 6$ m) đặt phía trên.',
      [S.fadeOut(lEHz), S.fadeIn(sur, { shift: [0, 0.8] }), S.write(lSur, { delay: 0.6 })]);
    S.step('Lớp đất đó gây áp lực <b>đều</b> $k_a \\gamma h_{eq} = ' + S.fmt(ka * gs * q, 1) + '$ kPa trên cả chiều cao: $LS = k_a \\gamma h_{eq} H = ' + S.fmt(LS, 1) + '$ kN/m, đặt ở $H/2$.',
      [S.fadeOut(lSur), S.fadeIn(rect), S.create(aLS, { delay: 0.5 }), S.write(lLS, { delay: 1 }), S.write(lLSz, { delay: 1.2 })]);
    S.step('Trên gót bệ còn có tải <b>đứng</b>: $EV$ là trọng lượng đất đắp, $VS$ là phần tải xe chất thêm — hai tải này làm tăng ổn định chống lật.',
      [S.fadeOut([lLSz, rect]), S.lag(S.create(ev), 0.2), S.write(lEV, { delay: 0.6 }), S.lag(S.create(vs), 0.2, 0.8), S.write(lVS, { delay: 1.4 })]);
    S.step('<b>Tóm lại:</b> bốn thành phần — $EH = ' + S.fmt(EH, 1) + '$ và $LS = ' + S.fmt(LS, 1) + '$ kN/m đẩy ngang; $EV$, $VS$ đè đứng lên gót bệ.',
      [S.indicate([aEH, aLS], { dur: 1.2 })], { wait: 1.5 });
  }
});
})();
