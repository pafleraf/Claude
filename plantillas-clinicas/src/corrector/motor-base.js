function A(e, t = `es`) {
  let n = e.toLowerCase().match(/[a-zàèéíòóúïüçñá·]+/g) || [];
  if (n.length < 2) return t;
  let r = 0,
    i = 0;
  for (let e2 of n) k.has(e2) && (r += 1.5), ee.has(e2) && (i += 1.5);
  return (
    (r += 3 * (e.match(/[àèòçï·]|\b[ldsnm]'[a-zàèéíòóúh]|\b(?:ny|lloc|això|però|amb)\b/gi) || []).length),
    (i += 3 * (e.match(/[ñ]|\b(?:ción|sión|amiento|imiento|según|también|después)\b/gi) || []).length),
    r > i ? `ca` : i > r ? `es` : t
  );
}
function j(e, t) {
  return !e || !t
    ? t
    : e === e.toUpperCase() && e.length > 1
      ? t.toUpperCase()
      : e[0] === e[0].toUpperCase() && e.slice(1) === e.slice(1).toLowerCase()
        ? t.charAt(0).toUpperCase() + t.slice(1)
        : t;
}
var M = (e) =>
  e
    .normalize(`NFD`)
    .replace(/[\u0300-\u036f]/g, ``)
    .toLowerCase();
function N(e) {
  return M(e)
    .replace(/·/g, ``)
    .replace(/^h+/g, ``)
    .replace(/([aeiou])h([aeiou])/g, `$1$2`)
    .replace(/v/g, `b`)
    .replace(/z/g, `s`)
    .replace(/c([ei])/g, `s$1`)
    .replace(/qu([ei])/g, `k$1`)
    .replace(/c([aou])/g, `k$1`)
    .replace(/j([ei])/g, `g$1`)
    .replace(/gu([ei])/g, `g$1`)
    .replace(/ll/g, `y`)
    .replace(/ny/g, `ñ`)
    .replace(/ss/g, `s`)
    .replace(/(.)\1+/g, `$1`);
}
function te(e, t) {
  let n = e.length,
    r = t.length;
  if (Math.abs(n - r) > 2) return 99;
  let i = Array.from({ length: n + 1 }, () => Array(r + 1).fill(0));
  for (let e2 = 0; e2 <= n; e2++) i[e2][0] = e2;
  for (let e2 = 0; e2 <= r; e2++) i[0][e2] = e2;
  for (let a = 1; a <= n; a++)
    for (let n2 = 1; n2 <= r; n2++) {
      let r2 = e[a - 1] === t[n2 - 1] ? 0 : 1;
      (i[a][n2] = Math.min(i[a - 1][n2] + 1, i[a][n2 - 1] + 1, i[a - 1][n2 - 1] + r2)),
        a > 1 &&
          n2 > 1 &&
          e[a - 1] === t[n2 - 2] &&
          e[a - 2] === t[n2 - 1] &&
          (i[a][n2] = Math.min(i[a][n2], i[a - 2][n2 - 2] + 1));
    }
  return i[n][r];
}
var ne = Array.from(/* @__PURE__ */ new Set([...D, ...Object.values(T).map((e) => e[0])])),
  re = Array.from(/* @__PURE__ */ new Set([...O, ...Object.values(E).map((e) => e[0])])),
  ie = /* @__PURE__ */ new Map();
for (let e of ne) {
  let t = M(e);
  t !== e.toLowerCase() && !ie.has(t) && ie.set(t, e);
}
var ae = /* @__PURE__ */ new Map();
for (let e of re) {
  let t = M(e).replace(/·/g, ``);
  t !== e.toLowerCase() && !ae.has(t) && ae.set(t, e);
}
function oe(e, t) {
  let n = e.toLowerCase();
  if (x.has(n.replace(/[-./]/g, ``))) return true;
  let r = t === `ca` ? w : C;
  for (let e2 of S) if (n.startsWith(e2) && n.length >= e2.length + 3) return true;
  for (let e2 of r) if (n.endsWith(e2) && n.length >= e2.length + 3) return true;
  return false;
}
function se(e) {
  let t = e.toLowerCase();
  if (
    t.length < 4 ||
    /[áéíóúü]/.test(t) ||
    /^(?:ncia|ncio|scia|mbio|mpio|lpio|rpio|brio|drio|frio|grio|prio|trio|vrio)$/.test(t.slice(-4))
  )
    return null;
  if (/^[a-zñ]{2,}(?:cion|sion)$/.test(t)) {
    let n2 = e.replace(/(ci|si)on$/i, (t2, n3) => n3 + (e.endsWith(`ON`) ? `ÓN` : `ón`));
    return [n2, `Las palabras agudas terminadas en «-${t.slice(-4)}» llevan tilde: «${n2}».`];
  }
  if (
    t.match(
      /^([a-zñ]{2,})(logia|patia|ectomia|ostomia|tomia|grafia|metria|cefalia|megalia|trofia|plejia)(s?)$/,
    )
  ) {
    let t2 = e.replace(/ia(s?)$/i, (t3, n2) => (e === e.toUpperCase() ? `ÍA` : `ía`) + n2);
    return [t2, `Hiato médico con vocal cerrada tónica: se escribe «${t2}».`];
  }
  if (t.match(/^([a-zñ]{2,})isim([oa]s?)$/)) {
    let t2 = e.replace(/isim([oa]s?)$/i, (t3, n2) => (e === e.toUpperCase() ? `ÍSIM` : `ísim`) + n2);
    return [t2, `Los superlativos en «-ísimo/a» son esdrújulos y siempre llevan tilde: «${t2}».`];
  }
  let n = t.match(
    /^([a-zñ]{3,})(geno|gena|genos|genas|ologo|ologa|ologos|ologas|metro|metros|fago|faga|lisis)$/,
  );
  if (n) {
    let r = n[2],
      i = r;
    if (
      (r.startsWith(`gen`)
        ? (i = `gén` + r.slice(3))
        : r.startsWith(`olog`)
          ? (i = `ólog` + r.slice(4))
          : r.startsWith(`metr`)
            ? (i = `ímetr` + r.slice(4))
            : r.startsWith(`fag`)
              ? (i = `ófag` + r.slice(3))
              : r === `lisis` && (i = `lisis`),
      i !== r && !t.endsWith(`imetro`) && !t.endsWith(`imetros`))
    ) {
      let t2 = n[1] + i;
      if (r.startsWith(`olog`) || r.startsWith(`gen`)) {
        let n2 = j(e, t2);
        return [n2, `Término esdrújulo que requiere tilde: «${n2}».`];
      }
    }
  }
  if (t.endsWith(`mente`) && t.length > 7) {
    let n2 = t.slice(0, -5),
      r = T[n2]?.[0] || ie.get(n2);
    if (r && /[áéíóú]/.test(r)) {
      let t2 = j(e, r + `mente`);
      return [t2, `Los adverbios en «-mente» conservan la tilde del adjetivo original («${r}» → «${t2}»).`];
    }
  }
  return null;
}
function ce(e) {
  let t = e.toLowerCase();
  if (t.length < 4 || /[àèéíòóúïü]/.test(t)) return null;
  if (/^[a-zç·]{2,}(?:cio|sio)$/.test(t)) {
    let n = e.replace(/(ci|si)o$/i, (t2, n2) => n2 + (e.endsWith(`O`) ? `Ó` : `ó`));
    return [n, `En català els mots aguts acabats en «-${t.slice(-3)}» porten accent tancat: «${n}».`];
  }
  if (/^[a-zç·]{2,}enci(a|es)$/.test(t)) {
    let t2 = e.replace(/enci(a|es)$/i, (e2, t3) => `ènci` + t3);
    return [t2, `En català els mots acabats en «-ència/-ències» porten accent obert: «${j(e, t2)}».`];
  }
  if (/^[a-zç·]{2,}anci(a|es)$/.test(t)) {
    let t2 = e.replace(/anci(a|es)$/i, (e2, t3) => `ànci` + t3);
    return [t2, `En català els mots acabats en «-ància/-àncies» porten accent obert: «${j(e, t2)}».`];
  }
  if (/^[a-zç·]{2,}ologic(a|s|ques)?$/.test(t)) {
    let t2 = e.replace(/ologic/i, `ològic`);
    return [j(e, t2), `Falta accent obert en el sufix «-ològic»: «${j(e, t2)}».`];
  }
  return null;
}
function le(e, t) {
  let n = e.toLowerCase(),
    r = t === `ca` ? re : ne,
    i = N(n),
    a = [];
  for (let t2 of r) {
    let r2 = t2.toLowerCase();
    if (Math.abs(r2.length - n.length) > 2) continue;
    let o = te(M(n), M(r2));
    if (o <= 2) {
      let s = o - (N(r2) === i ? 0.6 : 0) - (r2[0] === n[0] ? 0.2 : 0);
      a.push({ w: j(e, t2), score: s });
    }
  }
  return a.sort((e2, t2) => e2.score - t2.score), a.slice(0, 4).map((e2) => e2.w);
}
var qvDrug = null,
  qvDrugIx = null;
