function WL(e) {
  let t = Math.max(0, Math.round(e));
  if (t < 60) return `${e.toFixed(1).replace(`.`, `,`)} s`;
  let n = Math.floor(t / 60),
    r = t % 60;
  return n < 60 ? `${n} min ${r} s` : `${Math.floor(n / 60)} h ${n % 60} min`;
}
var GL = ({ stats: e, lang: t = `es`, onReset: n, onSimulateBatch: r, onGoToCompose: i }) => {
  let a = t === `ca`,
    o = e.s + e.g + e.t,
    c = [
      {
        key: `s`,
        name: a ? `Ortografia` : `Ortografía`,
        count: e.s,
        savedSec: +(e.s * 4.2).toFixed(1),
        color: `#e5484d`,
        badgeClass: `lt-tag-s`,
        desc: a
          ? `Accents prosòdics (-ció, hiats -logia/-patia), errades, transposicions i vademècum`
          : `Tildes prosódicas (-ción, hiatos -logía/-patía), erratas, transposiciones y vademécum`,
        pct: o > 0 ? Math.round((e.s / o) * 100) : 0,
      },
      {
        key: `g`,
        name: a ? `Gramàtica` : `Gramática`,
        count: e.g,
        savedSec: +(e.g * 4.2).toFixed(1),
        color: `#2f6fe4`,
        badgeClass: `lt-tag-g`,
        desc: a
          ? `Concordança de gènere/nombre, accents diacrítics, apostrofació i contraccions (ES/CA)`
          : `Concordancia de género/número, tildes diacríticas, apostrofación y contracciones (ES/CA)`,
        pct: o > 0 ? Math.round((e.g / o) * 100) : 0,
      },
      {
        key: `t`,
        name: a ? `Estil` : `Estilo`,
        count: e.t,
        savedSec: +(e.t * 4.2).toFixed(1),
        color: `#8e4ec6`,
        badgeClass: `lt-tag-t`,
        desc: a
          ? `Paraules duplicades, puntuació clínica, espais múltiples i barbarismes mèdics`
          : `Palabras duplicadas, puntuación clínica, espacios múltiples y barbarismos médicos`,
        pct: o > 0 ? Math.round((e.t / o) * 100) : 0,
      },
    ];
  return (0, $.jsxs)(`div`, {
    className: `lt-stats-mini`,
    style: { display: `flex`, alignItems: `center`, gap: `8px 12px`, flexWrap: `wrap`, fontSize: `13.5px` },
    children: [
      (0, $.jsx)(`b`, { children: a ? `📊 Corrector` : `📊 Corrector` }),
      (0, $.jsx)(`span`, {
        style: { flex: `1 1 auto` },
        children: `${o} ${a ? `correccions` : `correcciones`} · ${WL(e.savedSeconds)} ${a ? `estalviats` : `ahorrados`}`,
      }),
      (0, $.jsx)(`span`, { className: `mu`, children: c.map((e2) => `${e2.name} ${e2.count}`).join(` · `) }),
      (0, $.jsx)(`button`, {
        type: `button`,
        className: `gh`,
        style: { padding: `2px 8px` },
        onClick: n,
        title: a ? `Posar els comptadors a zero` : `Poner los contadores a cero`,
        children: `↺`,
      }),
    ],
  });
};
