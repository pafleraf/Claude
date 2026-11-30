function qvDrugs() {
  if (!qvDrug) {
    qvDrug = new Set(
      __incluirTexto("datos/farmacos-aemps.txt")
        .split(/\s+/)
        .filter(Boolean)
        .map((e) => M(e)),
    );
    qvDrugIx = /* @__PURE__ */ new Map();
    for (let e of qvDrug) {
      let t = e.slice(0, 2);
      (qvDrugIx.get(t) || qvDrugIx.set(t, []).get(t)).push(e);
    }
  }
  return qvDrug;
}
