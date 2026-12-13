/* Hoạt hình ch08_to_hop_mat_cat: tổ hợp tải tại mặt cắt B-B (chương 8, số liệu cầu ví dụ) */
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

GeoAnim.register('ch08_to_hop_mat_cat', {
  bbox: [-5, 9.5, 13, -1.5],
  build: function (S, K) {
    var Hh = P.hb + P.Hth + P.Hd, sB = MD0.S.B;
    function sum(id) { var s = 0; sB.loads.forEach(function (l) { if (l.id === id) s += l.v; }); return s; }
    var ids = ['DC', 'DW', 'LL', 'EH', 'LS', 'BR'], base = {};
    ids.forEach(function (i) { base[i] = sum(i); });
    var cMax = combine(sB, GAM.CD1), cMin = combine(sB, GAM.CD1min);
    var soil = S.polygon(box(3.1, 1.5, 6.6, Hh), { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 1.5, dash: 6 });
    var foot = S.polygon(box(0, 0, P.Bb, P.hb), { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var stem = S.polygon(box(1.5, 1.5, 3.1, 5.5), { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var bw = S.polygon(box(2.6, 5.5, 3.1, Hh), { color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var gir = S.polygon(box(-4.5, 5.6, 2.5, 7.0), { color: K.white, fill: K.white, fillOpacity: 0.12 });
    var cuts = [['C', 5.5, 2.6, 3.1], ['B', 1.5, 1.5, 3.1], ['A', 0, 0, P.Bb]].map(function (c) { return S.segment([c[2] - 0.2, c[1]], [c[3] + 0.2, c[1]], { color: K.red, width: 4, dash: 6 }); });
    var cl = [S.tex([1.4, 4.9], 'C\\!-\\!C', { color: K.red, size: 0.9, anchor: 'right' }), S.tex([1.4, 2.1], 'B\\!-\\!B', { color: K.red, size: 0.9, anchor: 'right' }), S.tex([-0.6, 0], 'A\\!-\\!A', { color: K.red, size: 0.9, anchor: 'right' })];
    var cn = [S.text([3.9, 5.5], 'tường đỉnh', { color: K.red, anchor: 'left', size: 0.85 }), S.text([3.9, 3.2], 'tường thân', { color: K.red, anchor: 'left', size: 0.85 }), S.text([5.9, 0.4], 'bệ và cọc', { color: K.red, anchor: 'left', size: 0.85 })];
    var uu = '\\ \\text{kN/m}';
    var rows0 = [['DC', K.blue], ['DW', K.teal], ['LL', K.red], ['EH', K.orange], ['LS', K.purple], ['BR', K.yellow]];
    var tl = rows0.map(function (r, i) { return S.tex([7.3, 8.3 - i * 0.95], '\\text{' + r[0] + '} = ' + S.fmt(base[r[0]], 1) + uu, { color: r[1], size: 0.85, anchor: 'left' }); });
    var hdrL = S.text([7.3, 9.2], 'Tải tiêu chuẩn tại B-B', { color: K.muted, anchor: 'left', size: 0.85 });
    var gm = [['DC', 1.25, 0.9], ['DW', 1.5, 0.65], ['LL', 1.75, 0], ['EH', 1.5, 1.5], ['LS', 1.75, 1.75], ['BR', 1.75, 1.75]];
    var tg = gm.map(function (g, i) { return S.tex([11.9, 8.3 - i * 0.95], '\\gamma_{max} = ' + S.fmt(g[1], 2) + ',\\ \\gamma_{min} = ' + S.fmt(g[2], 2), { color: K.yellow, size: 0.7, anchor: 'right' }); });
    var rN = S.tex([7.3, 2.7], 'N = ' + S.fmt(cMax.N, 1) + uu, { color: K.green, size: 0.9, anchor: 'left' });
    var rH = S.tex([7.3, 1.7], 'H = ' + S.fmt(cMax.H, 1) + uu, { color: K.orange, size: 0.9, anchor: 'left' });
    var rM = S.tex([7.3, 0.7], 'M = ' + S.fmt(cMax.M, 1) + '\\ \\text{kNm/m}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var hMax = S.text([7.3, 3.7], 'Cường độ I, tải đứng lớn nhất', { color: K.muted, anchor: 'left', size: 0.85 });
    var qN = S.tex([7.3, -0.3], 'N_{min} = ' + S.fmt(cMin.N, 1) + ',\\ H = ' + S.fmt(cMin.H, 1), { color: K.green, size: 0.8, anchor: 'left' });
    var qM = S.tex([7.3, -1.1], 'M_{min} = ' + S.fmt(cMin.M, 1) + '\\ \\text{kNm/m}', { color: K.yellow, size: 0.8, anchor: 'left' });
    S.step('Mố gồm nhiều bộ phận, mỗi bộ phận cần một mặt cắt kiểm toán riêng. Đây là mố cầu ví dụ.',
      [S.fadeIn(soil), S.create([foot, stem, bw, gir], { delay: 0.3 })]);
    S.step('Ba mặt cắt: <b>C-C</b> (chân tường đỉnh), <b>B-B</b> (chân tường thân), <b>A-A</b> (đáy bệ, để tính cọc và ổn định).',
      [S.lag(S.create(cuts), 0.4), S.lag(S.write(cl), 0.4, 0.5), S.lag(S.write(cn), 0.4, 1)]);
    S.step('Tại B-B, ta cộng mọi tải phía trên mặt cắt: <b>đứng</b> (DC, DW, LL) và <b>ngang</b> (EH, LS, BR), tính trên 1 m bề rộng.',
      [S.write(hdrL), S.lag(S.write(tl), 0.25, 0.4)]);
    S.step('Mỗi tải nhân một hệ số. Tổ hợp <b>Cường độ I</b> có hai kiểu: hệ số lớn nhất $\\gamma_{max}$ và nhỏ nhất $\\gamma_{min}$ (hoạt tải bằng 0).',
      [S.lag(S.write(tg), 0.25)]);
    S.step('Với hệ số lớn nhất, tổng cộng được $N = ' + S.fmt(cMax.N, 1) + '$ kN/m, $H = ' + S.fmt(cMax.H, 1) + '$ kN/m và mô men $M = ' + S.fmt(cMax.M, 1) + '$ kNm/m.',
      [S.fadeOut([tl, hdrL, tg]), S.write(hMax), S.lag(S.write([rN, rH, rM]), 0.4, 0.4)]);
    S.step('Với hệ số nhỏ nhất (không hoạt tải), lực đứng giảm còn $N = ' + S.fmt(cMin.N, 1) + '$ kN/m trong khi lực ngang vẫn $H = ' + S.fmt(cMin.H, 1) + '$ kN/m.',
      [S.write([qN, qM]), S.indicate(qN, { delay: 0.6 })]);
    S.step('<b>Tóm lại:</b> cần xét cả hai tổ hợp, vì tải đứng nhỏ cộng lực ngang lớn là trường hợp bất lợi cho lật và trượt.',
      [S.indicate([rM, qM], { dur: 1.2 })], { wait: 1.5 });
  }
});
})();
