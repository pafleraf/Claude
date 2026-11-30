function iR(e) {
  let t = (e || ``).trim();
  return /subcut[aá]nea|subcut[aà]nia|pluma|jeringa|\bsc\b|\bs\.c\.\b|canakinumab|canakimumab|ilaris/i.test(t)
    ? {
        code: `sc`,
        category: `subcutánea`,
        shortLabel: `SC`,
        labelEs: `Subcutánea`,
        labelCa: `Subcutània`,
        badgeTextEs: `Subcutánea · SC`,
        badgeTextCa: `Subcutània · SC`,
        cssClass: `r-sc`,
        accentColor: `#0284c7`,
      }
    : /\bvo\b|\bv\.o\.\b|\boral\b|comprimido|c[aá]psula/i.test(t)
      ? {
          code: `vo`,
          category: `oral`,
          shortLabel: `VO`,
          labelEs: `Oral`,
          labelCa: `Oral`,
          badgeTextEs: `Oral · VO`,
          badgeTextCa: `Oral · VO`,
          cssClass: `r-vo`,
          accentColor: `#d97706`,
        }
      : /\biv\b|\bi\.v\.\b|intravenos[ao]|perfusi[oó]n|\bvial\b/i.test(t)
        ? {
            code: `iv`,
            category: `intravenosa`,
            shortLabel: `IV`,
            labelEs: `Intravenosa`,
            labelCa: `Intravenosa`,
            badgeTextEs: `Intravenosa · IV`,
            badgeTextCa: `Intravenosa · IV`,
            cssClass: `r-iv`,
            accentColor: `#7c3aed`,
          }
        : {
            code: `other`,
            category: `otra`,
            shortLabel: `HOSP`,
            labelEs: `Hospitalaria`,
            labelCa: `Hospitalària`,
            badgeTextEs: `Hospitalaria`,
            badgeTextCa: `Hospitalària`,
            cssClass: `r-other`,
            accentColor: `#059669`,
          };
}
var aR = __incluirTexto("datos/farmacos-predeterminados.txt")
    .split(/\r?\n/)
    .filter((linea) => linea.trim()),
  sR = (e) =>
    (e || ``)
      .normalize(`NFD`)
      .replace(/[\u0300-\u036f]/g, ``)
      .toLowerCase();
function cR(e) {
  let t = (e || ``).trim(),
    n = t.split(/\s*\|\s*/),
    r = n[0].trim(),
    i = n[1]?.trim() || ``,
    a = null;
  let o = /\(([^)]+)\)/.exec(r),
    s = o ? o[1].trim() : ``,
    c = (o ? r.slice(0, o.index).trim() : r) || r,
    l = iR(r),
    u = l.code,
    d = l.category,
    f = l.badgeTextEs,
    p = r
      .replace(c, ``)
      .replace(/\([^)]*\)/g, ``)
      .replace(/\b(?:subcut[aá]nea|subcut[aà]nia|oral|intravenos[ao]|sc|vo|iv)\b/gi, ``)
      .replace(/\s+/g, ` `)
      .trim(),
    m = p ? p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() : ``,
    h = i;
  let g = r,
    _ = h ? `${g} ${h}` : g;
  return {
    raw: t,
    baseText: g,
    activeIngredient: c,
    brand: s,
    presentation: m,
    route: u,
    routeCategory: d,
    routeLabel: f,
    routeInfo: l,
    posology: h,
    fullTextWithPosology: _,
    searchKey: sR(`${t} ${c} ${s} ${d} ${l.shortLabel} ${l.labelEs} ${l.labelCa} ${h}`),
  };
}
var lR =
  /(<b>\s*F[áa]rmaco(?:\s+(?:actual|previo))?\s*:[\s\u00a0\u202f]*)(?:([^<]*?)(<\/b>)|(<\/b>)([\s\u00a0\u202f]*(?:\+\+\+|[^<\n])*))?|(\bF[áa]rmaco(?:\s+(?:actual|previo))?\s*:[\s\u00a0\u202f]*)(?:<b>[^<]*<\/b>|\+\+\+)?|(<b>\s*\+\+\+\s*<\/b>|\+\+\+)/gi;
function uR(e, t, n) {
  let r = (n || ``)
      .replace(
        /<(?:mark|b|span)\b[^>]*data-med-kind="(plus|label)"[^>]*>[\s\S]*?<\/(?:mark|b|span)>/gi,
        (e2, t2) => (String(t2).toLowerCase() === `plus` ? `+++` : ``),
      )
      .replace(/&nbsp;|[\u202f\u00a0]/g, ` `),
    i = 0,
    a = 0,
    o,
    s = new RegExp(lR.source, `gi`);
  for (; (o = s.exec(r)) !== null; ) o[7] ? i++ : a++;
  let c = i + a,
    l = c >= 1,
    u = c >= 2;
  return {
    hasPrimarySlot: l,
    hasPreviousSlot: u,
    isSwitchTemplate: u,
    detectedSlotsCount: c,
    plusCount: i,
    labelCount: a,
  };
}
var dR = (e) =>
  String(e).replace(/[&<>"]/g, (e2) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e2] || e2);
function fR(e, t, n, r = {}) {
  if (!e) return { html: ``, injectedCount: 0 };
  let { forPreview: i = false, lang: a = `es` } = r,
    o = e,
    s = 0,
    c = (e2, t2, n2) => {
      s++;
      let r2 = iR(e2),
        o2 = a === `ca` ? r2.badgeTextCa : r2.badgeTextEs;
      if (i) {
        let i2 = t2 === 2 ? `med-inj med-inj-prev` : `med-inj med-inj-cur`,
          s2 =
            t2 === 2
              ? a === `ca`
                ? `2n fàrmac (${o2}) · clic per canviar-lo`
                : `2.º fármaco (${o2}) · clic para cambiarlo`
              : a === `ca`
                ? `1r fàrmac (${o2}) · clic per canviar-lo`
                : `1.er fármaco (${o2}) · clic para cambiarlo`;
        return `<mark class="${i2}" data-a="medslotfocus" data-slot="${t2 === 2 ? `prev` : `primary`}" data-med-slot="${t2}" data-med-kind="${n2}" data-med-route="${r2.code}" data-route-cat="${r2.category}" title="${dR(s2)}">${dR(e2)} <span class="med-route-tag ${r2.cssClass} med-route-inline"><span class="med-route-dot"></span>${dR(o2)}</span></mark>`;
      }
      return `<b data-med-slot="${t2}" data-med-kind="${n2}" data-med-route="${r2.code}" data-route-cat="${r2.category}">${dR(e2)}</b>`;
    },
    l = (e2, t2) => {
      if (!i) return t2 === `plus` ? `+++` : ``;
      let n2 =
        e2 === 2
          ? a === `ca`
            ? `2n fàrmac: clic per triar-lo`
            : `2.º fármaco: clic para elegirlo`
          : a === `ca`
            ? `1r fàrmac: clic per triar-lo`
            : `1.er fármaco: clic para elegirlo`;
      return `<span class="${e2 === 2 ? `med-slot-ph med-slot-ph-prev` : `med-slot-ph`}" data-a="medslotfocus" data-slot="${e2 === 2 ? `prev` : `primary`}" data-med-kind="${t2}" title="${n2}" aria-label="${n2}">💉${e2 === 2 ? `2` : ``}</span>`;
    };
  o = o.replace(
    /<(?:mark|b|span)\b[^>]*data-med-kind="(plus|label)"[^>]*>[\s\S]*?<\/(?:mark|b|span)>/gi,
    (e2, t2) => (String(t2).toLowerCase() === `plus` ? `+++` : ``),
  );
  let u = 0;
  return (
    (o = o.replace(lR, (e2, r2, a2, o2, s2, d, f, p) => {
      let m = u++ === 0 ? 1 : 2,
        h = m === 1 ? t : n;
      return p === void 0
        ? r2 === void 0
          ? f === void 0
            ? e2
            : h
              ? `${f}${c(h, m, `label`)}`
              : i
                ? `${f}${l(m, `label`)}`
                : e2
          : h
            ? `${r2}</b> ${c(h, m, `label`)}`
            : ((a2 || ``) + (d || ``)).replace(/&nbsp;|\+\+\+/gi, ` `).trim()
              ? e2
              : i
                ? `${r2}${o2 || s2 || `</b>`} ${l(m, `label`)}`
                : e2
        : h
          ? c(h, m, `plus`)
          : i
            ? l(m, `plus`)
            : e2;
    })),
    { html: o, injectedCount: s }
  );
}
