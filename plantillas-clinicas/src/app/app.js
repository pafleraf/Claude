function mR() {
  let e = (0, v.useRef)(false),
    [t, n] = (0, v.useState)(null),
    [r, i] = (0, v.useState)(UL),
    [a, o] = (0, v.useState)(`es`),
    s = (0, v.useRef)({ reset: () => {}, simulate: () => {}, goCompose: () => {} });
  return (
    (0, v.useEffect)(() => {
      if (e.current) return;
      e.current = true;
      let t2 = [
          {
            id: `s1`,
            title: `Consulta general`,
            cat: `Ambulatorio`,
            text: `MOTIVO DE CONSULTA:

ENFERMEDAD ACTUAL:

ANTECEDENTES PERSONALES:

MEDICACIÓN HABITUAL:

ALERGIAS:

EXPLORACIÓN FÍSICA:

PRUEBAS COMPLEMENTARIAS:

JUICIO CLÍNICO:

PLAN:
`,
          },
          {
            id: `s2`,
            title: `Evolución (SOAP)`,
            cat: `Seguimiento`,
            text: `S (Subjetivo):

O (Objetivo):

A (Valoración):

P (Plan):
`,
          },
          {
            id: `s3`,
            title: `Informe de alta y revisión farmacológica`,
            cat: `Hospitalización`,
            text: `DIAGNÓSTICO PRINCIPAL:
___

RESUMEN EVOLUTIVO Y PRUEBAS COMPLEMENTARIAS:
Paciente que ingresó por ___ con adecuada respuesta terapéutica.

TRATAMIENTO AL ALTA:
- ___

RECOMENDACIONES Y CONTROL:
Revisión en consultas externas en ___ semanas.
`,
          },
        ],
        r2 = `Sin categoría`,
        a2 = (e2, t3) => e2.localeCompare(t3, `es`),
        c = (e2, t3) => (e2.o ?? 1e9) - (t3.o ?? 1e9) || a2(e2.title, t3.title),
        l = KL,
        u = aR.slice(),
        d = {},
        f = [
          `plantillas`,
          `plantillas_rec`,
          `plantillas_auto`,
          `plantillas_lb`,
          `plantillas_snz`,
          `plantillas_colors`,
          `plantillas_sb`,
          `plantillas_lt`,
          `plantillas_notes`,
          `plantillas_ncolors`,
          `plantillas_dirauto`,
          `plantillas_draft`,
          `plantillas_meds`,
          `plantillas_med_pos`,
          `plantillas_user_seed_v42`,
          `plantillas_lt_stats`,
          `plantillas_changelog`,
          `plantillas_last_ver`,
          `plantillas_lang`,
        ],
        p = null,
        m = () => {},
        h = false,
        g = () =>
          new Promise((e2) => {
            try {
              let t3 = indexedDB.open(`plantillas_db`, 2);
              (t3.onupgradeneeded = () => {
                let e3 = t3.result;
                e3.objectStoreNames.contains(`kv`) || e3.createObjectStore(`kv`),
                  e3.objectStoreNames.contains(`img`) || e3.createObjectStore(`img`);
              }),
                (t3.onsuccess = () => {
                  (t3.result.onversionchange = () => t3.result.close()), e2(t3.result);
                }),
                (t3.onerror = () => e2(null)),
                (t3.onblocked = () => {
                  (h = true), setTimeout(() => e2(null), 6e3);
                });
            } catch {
              e2(null);
            }
          }),
        _ = (e2, t3) =>
          new Promise((n2) => {
            if (!p) return n2(null);
            try {
              let r3 = p.transaction(`img`, e2),
                i2 = t3(r3.objectStore(`img`));
              (r3.oncomplete = () => n2(i2 && i2.result !== void 0 ? i2.result : true)),
                (r3.onabort = r3.onerror = () => n2(null));
            } catch {
              n2(null);
            }
          }),
        v2 = (e2, t3) => _(`readwrite`, (n2) => n2.put(t3, e2)),
        y2 = (e2) => _(`readonly`, (t3) => t3.get(e2)),
        b2 = (e2) => _(`readwrite`, (t3) => t3.delete(e2)),
        x = (e2) =>
          new Promise((t3) => {
            try {
              let n2 = e2.transaction(`kv`, `readonly`),
                r3 = n2.objectStore(`kv`);
              if (typeof r3.getAllKeys == `function` && typeof r3.getAll == `function`) {
                let e3 = r3.getAllKeys(),
                  i2 = r3.getAll();
                (n2.oncomplete = () => {
                  let n3 = {},
                    r4 = e3.result || [],
                    a3 = i2.result || [];
                  for (let e4 = 0; e4 < r4.length; e4++) n3[String(r4[e4])] = a3[e4];
                  t3(n3);
                }),
                  (n2.onerror = () => t3(null));
              } else {
                let e3 = {},
                  n3 = r3.openCursor();
                (n3.onsuccess = () => {
                  let r4 = n3.result;
                  r4 ? ((e3[String(r4.key)] = r4.value), r4.continue()) : t3(e3);
                }),
                  (n3.onerror = () => t3(null));
              }
            } catch {
              t3(null);
            }
          }),
        S = {
          g: (e2) => (e2 in d ? d[e2] : null),
          s: (e2, t3) => {
            if (((d[e2] = t3), p))
              try {
                let n2 = p.transaction(`kv`, `readwrite`),
                  r3 = n2.objectStore(`kv`);
                return (
                  t3 == null ? r3.delete(e2) : r3.put(t3, e2),
                  // El guardado termina después: si falla (p. ej. disco lleno), avisar sea cual sea el dato
                  // (notas, papelera, colores, fármacos…), no solo las plantillas.
                  (n2.onabort = n2.onerror =
                    () => {
                      m(e2);
                    }),
                  true
                );
              } catch {
                return false;
              }
            try {
              return localStorage.setItem(e2, JSON.stringify(t3)), true;
            } catch {
              return false;
            }
          },
        };
      async function C() {
        p = await g();
        let e2 = p ? await x(p) : null;
        p && !e2 && (p = null), e2 && Object.assign(d, e2);
        let t3 = !p || !(`plantillas` in d);
        if (
          (t3 &&
            f.forEach((e3) => {
              if (!(e3 in d))
                try {
                  let t4 = localStorage.getItem(e3);
                  t4 !== null && (d[e3] = JSON.parse(t4));
                } catch {}
            }),
          p && t3 && f.some((e3) => d[e3] != null))
        )
          try {
            let e3 = p.transaction(`kv`, `readwrite`),
              t4 = e3.objectStore(`kv`);
            f.forEach((e4) => {
              d[e4] != null && t4.put(d[e4], e4);
            }),
              (e3.oncomplete = () =>
                f.forEach((e4) => {
                  try {
                    localStorage.removeItem(e4);
                  } catch {}
                })),
              (e3.onabort = () => {
                p = null;
              });
          } catch {}
        try {
          navigator.storage && navigator.storage.persist && navigator.storage.persist();
        } catch {}
      }
      (async () => {
        await C();
        let e2 = document.getElementById(`app`);
        if (!p && h && e2) {
          e2.innerHTML = `<div class="note"><b>No se pudo abrir la base de datos.</b> Hay otra pestaña con una versión antigua de esta página abierta. Ciérrala y recarga esta página.</div>`;
          return;
        }
        m = () =>
          W(
            `No se pudo guardar en la base de datos del navegador (¿disco lleno?). Tus últimos cambios podrían perderse: descarga un respaldo ahora.`,
            0,
            9e3,
          );
        let f2 = (e3) =>
            String(e3).replace(
              /[&<>"]/g,
              (e4) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e4] || e4,
            ),
          g2 = 0,
          w = () => Date.now().toString(36) + (g2++).toString(36) + Math.random().toString(36).slice(2, 5),
          T = (e3) => (/^[\w-]+$/.test(e3) ? String(e3) : null),
          E = S.g(`plantillas`) || t2.map((e3) => ({ ...e3 })),
          // Plantillas en la papelera: se guardan aparte para que el resto de la app solo vea las activas.
          papeleraPlantillas = S.g(`plantillas_papelera`) || [],
          verPapeleraPlantillas = false,
          plantillaEnPapelera = null,
          // Fechas cambiadas con el calendario, por plantilla: { idPlantilla: { númeroDeFecha: "texto" } }.
          // Van por id para que, al ir Atrás/Adelante en el navegador, cada plantilla conserve solo las suyas.
          fechasPorPlantilla = {},
          fechasDe = (id) => fechasPorPlantilla[id] || (fechasPorPlantilla[id] = {}),
          D = S.g(`plantillas_rec`) || [],
          O = S.g(`plantillas_auto`) || [],
          k = S.g(`plantillas_meds`) || u.slice(),
          ee = JL(S.g(`plantillas_changelog`));
        S.s(`plantillas_changelog`, ee), S.g(`plantillas_last_ver`) !== l && S.s(`plantillas_last_ver`, l);
        let j = () => {
            S.s(`plantillas_changelog`, ee), Ne();
          },
          M = S.g(`plantillas_lang`);
        if (M !== `es` && M !== `ca`)
          try {
            let e3 = localStorage.getItem(`lang`);
            (e3 === `es` || e3 === `ca`) && (M = e3);
          } catch {}
        let N = M === `ca` ? `ca` : `es`;
        S.s(`plantillas_lang`, N);
        try {
          localStorage.setItem(`lang`, N);
        } catch {}
        (document.documentElement.lang = N), o(N);
        let te = ``,
          ne = ``,
          re = S.g(`plantillas_med_pos`) === null || !!S.g(`plantillas_med_pos`),
          ie = false,
          ae = `primary`,
          ce = [`plantillas`, `notas`, `redactar`, `calculadoras`],
          le = S.g(`plantillas_start_block`),
          de = ce.includes(le) ? le : `plantillas`,
          P = null,
          F = `list`,
          fe = ``,
          pe = ``,
          me = ``,
          I = ``,
          L = false,
          he,
          ge = false,
          _e = null,
          ve = false,
          ye = `plantillas_draft`;
        E.forEach((e3) => {
          T(e3.id) || (e3.id = w());
        });
        let R = S.g(`plantillas_colors`) || {},
          be = null,
          z = S.g(`plantillas_notes`) || [],
          B = null,
          xe = `all`,
          Se = ``,
          Ce = null,
          we = null,
          Te = null,
          Ee = false,
          De = null,
          Oe = S.g(`plantillas_ncolors`) || {},
          ke = {},
          Ae = [],
          je = (e3) => e3.charAt(0).toUpperCase() + e3.slice(1);
        z.forEach((e3) => {
          T(e3.id) || (e3.id = w()),
            (e3.tags = Array.isArray(e3.tags) ? e3.tags : []),
            typeof e3.cat != `string` && (e3.cat = e3.tags.length ? je(String(e3.tags[0])) : ``);
        });
        let Me = typeof BroadcastChannel < `u` ? new BroadcastChannel(`plantillas_sync`) : null,
          Ne = () => {
            try {
              Me && Me.postMessage(1);
            } catch {}
            Sr();
          },
          Pe = () => {
            S.s(`plantillas_meds`, k), Ne();
          },
          Fe = () => {
            S.s(`plantillas_colors`, R), Ne();
          },
          Ie = /^#[0-9a-f]{6}$/i,
          Ve = () => {
            let e3 = getComputedStyle(document.documentElement).getPropertyValue(`--ac`).trim();
            return Ie.test(e3) ? e3 : `#4f46e5`;
          },
          V = document.createElement(`input`);
        (V.type = `color`),
          (V.id = `ccp`),
          V.setAttribute(`aria-hidden`, `true`),
          (V.tabIndex = -1),
          (V.style.cssText = `position:fixed;opacity:0;width:1px;height:1px;pointer-events:none;left:0;top:0`),
          document.body.appendChild(V),
          V.addEventListener(`change`, () => {
            be != null && De && (De.ponerColor(be, V.value), Ci());
          });
        let He = () => {
            let e3 = (e4) => {
                let t4 = document.getElementById(e4);
                return t4 ? t4.value : ``;
              },
              t3 = document.getElementById(`x`);
            return { id: P, t: e3(`t`), c: e3(`c`), x: t3 ? t3.innerHTML : `` };
          },
          Ue,
          We = () => {
            if ((setTimeout(wt, 0), F === `notes`))
              document.getElementById(`x`) && (Vn(), (Jt.hidden = true), qt());
            else if (F === `comp`) {
              let e3 = document.getElementById(`x`);
              e3 && ((Tt = e3.innerHTML), (Jt.hidden = true), qt());
            } else
              F === `edit` &&
                document.getElementById(`x`) &&
                ((ge = true),
                (Jt.hidden = true),
                qt(),
                clearTimeout(Ue),
                (Ue = setTimeout(() => {
                  ge && F === `edit` && document.getElementById(`x`) && S.s(ye, He());
                }, 300)));
          },
          Ge = [],
          Ke = /* @__PURE__ */ new Set(),
          H = () => E.find((e3) => e3.id === P),
          qe = () => {
            S.s(`plantillas`, E) && S.s(`plantillas_papelera`, papeleraPlantillas)
              ? Ne()
              : W(
                  `No se pudo guardar en este navegador (almacenamiento lleno o bloqueado). Descarga un respaldo ahora.`,
                  0,
                  9e3,
                );
          },
          U = () => {
            let e3 = JSON.stringify({ t: E, c: R, p: papeleraPlantillas });
            Ge[Ge.length - 1] !== e3 && (Ge.push(e3), Ge.length > 20 && Ge.shift());
          },
          Je = () => {
            let e3 = /* @__PURE__ */ new Date();
            return (
              e3.getFullYear() +
              `-` +
              String(e3.getMonth() + 1).padStart(2, `0`) +
              `-` +
              String(e3.getDate()).padStart(2, `0`)
            );
          },
          Ye = (e3) =>
            (e3 || ``)
              .split(`/`)
              .map((e4) => e4.trim())
              .filter(Boolean)
              .join(` / `),
          Xe = (e3) => Ye(e3.cat) || r2,
          Ze = (e3, t3) => {
            let n2 = Xe(e3);
            return n2 === t3 || n2.startsWith(t3 + ` / `);
          },
          Qe = (e3) => e3.split(` / `)[0],
          $e = () => [...new Set(E.map(Xe))].sort(a2),
          et = () =>
            JSON.stringify(
              {
                app: `plantillas-clinicas`,
                version: l,
                exportado: /* @__PURE__ */ new Date().toISOString(),
                plantillas: E,
                papelera_plantillas: papeleraPlantillas,
                colores: R,
                notas: z,
                colores_notas: Oe,
                medicamentos: k,
                idioma_interfaz: N,
                corrector_config: K,
                estadisticas_corrector: q,
                calculadora_activa: gn,
                calculadoras: sn,
                bloque_inicio: de,
                historial_versiones: ee,
              },
              null,
              1,
            );
        if (
          (S.g(`plantillas_lb`) ?? S.s(`plantillas_lb`, Date.now()),
          E.length && !O.some((e3) => e3.d === Je()))
        ) {
          for (
            O.push({
              d: Je(),
              n: E.length,
              t: JSON.parse(JSON.stringify(E)),
              nt: JSON.parse(JSON.stringify(S.g(`plantillas_notes`) || [])),
            });
            O.length > 7;

          )
            O.shift();
          if (!S.s(`plantillas_auto`, O)) {
            for (; O.length > 2; ) O.shift();
            S.s(`plantillas_auto`, O);
          }
        }
        function tt(e3) {
          (D = [e3, ...D.filter((t3) => t3 !== e3)].slice(0, 8)), S.s(`plantillas_rec`, D);
        }
        function W(e3, t3, n2) {
          let r3 = document.getElementById(`toast`);
          if (!r3) return;
          let i2 = ZL(e3, N),
            a3 = ZL(`Deshacer`, N);
          (r3.innerHTML = f2(i2) + (t3 ? ` <button data-a="undo">${f2(a3)}</button>` : ``)),
            (r3.className = `on` + (t3 ? ` act` : ``)),
            clearTimeout(he),
            (he = setTimeout(() => r3.classList.remove(`on`), n2 || (t3 ? 6e3 : 1800)));
        }
        function nt(e3, t3, n2 = `application/json`) {
          let r3 = URL.createObjectURL(new Blob([t3], { type: n2 })),
            i2 = document.createElement(`a`);
          (i2.href = r3),
            (i2.download = e3),
            document.body.appendChild(i2),
            i2.click(),
            i2.remove(),
            setTimeout(() => URL.revokeObjectURL(r3), 4e3);
        }
        async function rt(e3) {
          try {
            await navigator.clipboard.writeText(e3);
          } catch {
            let t3 = document.createElement(`textarea`);
            (t3.value = e3), document.body.appendChild(t3), t3.select();
            try {
              document.execCommand(`copy`);
            } catch {}
            t3.remove();
          }
          W(`Copiado`);
        }
        let it = /* @__PURE__ */ new Set([
            `B`,
            `STRONG`,
            `I`,
            `EM`,
            `U`,
            `UL`,
            `OL`,
            `LI`,
            `BR`,
            `DIV`,
            `P`,
            `TABLE`,
            `THEAD`,
            `TBODY`,
            `TR`,
            `TH`,
            `TD`,
          ]),
          at = /^(UL|OL|LI|TABLE|THEAD|TBODY|TR|TD|TH|DIV|P|H[1-6]|PRE|BLOCKQUOTE|SECTION|ARTICLE)$/;
        function ot(e3) {
          let t3 = ``;
          return (
            e3.childNodes.forEach((n2) => {
              if (n2.nodeType === 3) {
                if (
                  !(n2.nodeValue || ``).trim() &&
                  (/^(UL|OL|TABLE|THEAD|TBODY|TR)$/.test(e3.nodeName) ||
                    at.test(n2.previousSibling?.nodeName || ``) ||
                    at.test(n2.nextSibling?.nodeName || ``))
                )
                  return;
                t3 += f2(n2.nodeValue);
                return;
              }
              if (n2.nodeType !== 1) return;
              let r3 = n2,
                i2 = r3.nodeName;
              if (/^(SCRIPT|STYLE|HEAD|META|TITLE|LINK)$/.test(i2)) return;
              if (i2 === `BR`) {
                t3 += `<br>`;
                return;
              }
              if (i2 === `IMG`) {
                let e4 = r3.getAttribute(`data-img`);
                if (e4 && /^[\w-]+$/.test(e4)) {
                  let n3 =
                      parseInt(r3.getAttribute(`data-w`) || r3.getAttribute(`width`) || `0`, 10) ||
                      (() => {
                        let e5 = /width:\s*(\d+(?:\.\d+)?)px/i.exec(r3.getAttribute(`style`) || ``);
                        return e5 ? Math.round(parseFloat(e5[1])) : 0;
                      })(),
                    i3 =
                      parseInt(r3.getAttribute(`data-h`) || r3.getAttribute(`height`) || `0`, 10) ||
                      (() => {
                        let e5 = /height:\s*(\d+(?:\.\d+)?)px/i.exec(r3.getAttribute(`style`) || ``);
                        return e5 ? Math.round(parseFloat(e5[1])) : 0;
                      })(),
                    a4 = n3 > 24 ? ` data-w="${n3}"` : ``,
                    o2 = i3 > 24 ? ` data-h="${i3}"` : ``,
                    s2 = n3 > 24 ? ` style="width:${n3}px${i3 > 24 ? `;height:${i3}px` : ``}"` : ``;
                  t3 += `<img data-img="${e4}"${a4}${o2}${s2} alt="">`;
                }
                return;
              }
              let a3 = ot(r3);
              if (/^(H[1-6]|PRE|BLOCKQUOTE|SECTION|ARTICLE)$/.test(i2))
                t3 += `<div>` + (/^H/.test(i2) ? `<b>` + a3 + `</b>` : a3) + `</div>`;
              else if (it.has(i2)) {
                let e4 = { STRONG: `b`, EM: `i`, P: `div` }[i2] || i2.toLowerCase(),
                  n3 = ``;
                if (e4 === `b`) {
                  let e5 = r3.getAttribute(`data-med-slot`),
                    t4 = r3.getAttribute(`data-med-kind`),
                    i3 = r3.getAttribute(`data-med-route`),
                    a4 = r3.getAttribute(`data-route-cat`);
                  (e5 === `1` || e5 === `2`) && (n3 += ` data-med-slot="${e5}"`),
                    (t4 === `plus` || t4 === `label`) && (n3 += ` data-med-kind="${t4}"`),
                    i3 && /^(sc|vo|iv|other)$/.test(i3) && (n3 += ` data-med-route="${i3}"`),
                    a4 && (n3 += ` data-route-cat="${f2(a4)}"`);
                }
                t3 += `<` + e4 + n3 + `>` + a3 + `</` + e4 + `>`;
              } else {
                if (i2 === `SPAN`) {
                  let e4 = r3.getAttribute(`style`) || ``;
                  /font-weight:\s*(bold|[6-9]00)/i.test(e4) && (a3 = `<b>` + a3 + `</b>`),
                    /font-style:\s*italic/i.test(e4) && (a3 = `<i>` + a3 + `</i>`),
                    /text-decoration:\s*underline/i.test(e4) && (a3 = `<u>` + a3 + `</u>`);
                }
                t3 += a3;
              }
            }),
            t3
          );
        }
        let st = (e3) => ot(new DOMParser().parseFromString(e3 || ``, `text/html`).body),
          ct = (e3) => (e3.fmt === `html` ? st(e3.text) : f2(e3.text).replace(/\n/g, `<br>`)),
          lt = (e3) =>
            e3.fmt === `html`
              ? st(e3.text)
                  .replace(/<\/(?:div|p|li|tr|td|th)>|<br>/g, ` `)
                  .replace(/<[^>]*>/g, ``)
              : e3.text;
        function ut(e3) {
          if (e3.fmt !== `html`) return e3.text;
          let t3 = document.createElement(`div`);
          (t3.style.cssText = `position:absolute;left:-9999px;white-space:pre-wrap`),
            (t3.innerHTML = st(e3.text)),
            document.body.appendChild(t3);
          try {
            return (
              t3.querySelectorAll(`li`).forEach((e4) => {
                let n2 = 0,
                  r3 = e4.parentElement;
                for (; r3 && r3 !== t3; ) /^(UL|OL)$/.test(r3.nodeName) && n2++, (r3 = r3.parentElement);
                let i2 = e4.parentElement,
                  a3 =
                    i2 && i2.nodeName === `OL`
                      ? [...i2.children].filter((e5) => e5.nodeName === `LI`).indexOf(e4) + 1 + `. `
                      : `• `;
                e4.insertBefore(document.createTextNode(`	`.repeat(Math.max(0, n2 - 1)) + a3), e4.firstChild);
              }),
              t3.querySelectorAll(`table`).forEach((e4) => {
                let t4 = [];
                e4.querySelectorAll(`tr`).forEach((e5) => {
                  let n3 = [];
                  e5
                    .querySelectorAll(`th, td`)
                    .forEach((e6) => n3.push(e6.innerText.trim().replace(/\s*\n\s*/g, ` `))),
                    t4.push(n3.join(`	`));
                });
                let n2 = document.createTextNode(
                  `
` +
                    t4.join(`
`) +
                    `
`,
                );
                e4.parentNode?.replaceChild(n2, e4);
              }),
              t3.innerText.replace(/\s+$/, ``)
            );
          } finally {
            t3.remove();
          }
        }
        async function dt(e3) {
          let t3 = `<div style="white-space:pre-wrap;tab-size:4">` + ct(e3) + `</div>`,
            n2 = ut(e3);
          try {
            await navigator.clipboard.write([
              new ClipboardItem({
                "text/html": new Blob([t3], { type: `text/html` }),
                "text/plain": new Blob([n2], { type: `text/plain` }),
              }),
            ]),
              W(`Copiado con formato`);
          } catch {
            await rt(n2);
          }
        }
        document.addEventListener(`mousedown`, (e3) => {
          e3.target?.closest(
            `[data-a="fmt"],[data-a="tab"],[data-a="tbl"],[data-a="fld"],[data-a="medfld"],[data-a="nimg"],[data-a="nprint"]`,
          ) && e3.preventDefault();
        }),
          document.addEventListener(`keydown`, (e3) => {
            let t3 = e3.target;
            if (
              e3.key !== `Tab` ||
              e3.ctrlKey ||
              e3.altKey ||
              e3.metaKey ||
              !t3?.closest ||
              !t3.closest(`#x`)
            )
              return;
            if (ve) {
              ve = false;
              return;
            }
            e3.preventDefault();
            let n2 = getSelection(),
              r3 = n2?.anchorNode,
              i2 = r3 && (r3.nodeType === 1 ? r3 : r3.parentElement),
              a3 = i2 && i2.closest(`li`),
              o2 = i2 && i2.closest(`td,th`);
            if (o2) {
              let t4 = o2.closest(`table`);
              if (t4) {
                let r4 = [...t4.querySelectorAll(`th,td`)],
                  i3 = r4[r4.indexOf(o2) + (e3.shiftKey ? -1 : 1)];
                if (i3 && n2) {
                  let e4 = document.createRange();
                  e4.selectNodeContents(i3), e4.collapse(false), n2.removeAllRanges(), n2.addRange(e4);
                }
              }
            } else
              e3.shiftKey
                ? document.execCommand(`outdent`)
                : a3
                  ? document.execCommand(`indent`)
                  : document.execCommand(`insertText`, false, `	`);
          }),
          document.addEventListener(`paste`, (e3) => {
            let t3 = e3.target;
            if (!t3?.closest || !t3.closest(`#x`)) return;
            if (F === `notes` && e3.clipboardData) {
              let t4 = [...(e3.clipboardData.files || [])].filter((e4) => /^image\//.test(e4.type));
              if (t4.length) {
                e3.preventDefault(), ir(t4);
                return;
              }
            }
            e3.preventDefault();
            let n2 = e3.clipboardData?.getData(`text/html`) || ``,
              r3 = n2 ? st(n2.replace(/\s*\n\s*/g, ` `)) : ``;
            r3.trim()
              ? document.execCommand(`insertHTML`, false, r3)
              : document.execCommand(`insertText`, false, e3.clipboardData?.getData(`text/plain`) || ``);
          });
        function ft(e3, t3, n2, i2) {
          let a3 = On(),
            o2 = a3 ? z : E,
            s2 = a3 ? kn : Xe,
            l2 = a3 ? An : c,
            u2 = o2.find((t4) => t4.id === e3);
          if (!u2) return;
          let d2 = t3 ? o2.find((e4) => e4.id === t3) : null;
          if (t3 && (!d2 || d2 === u2)) return;
          a3 ? Ln() : U();
          let f3 = d2 ? s2(d2) : i2 || r2,
            p2 = o2.filter((e4) => s2(e4) === f3 && e4 !== u2).sort(l2);
          p2.splice(d2 ? p2.indexOf(d2) + +!!n2 : p2.length, 0, u2),
            (u2.cat = f3 === r2 ? `` : f3),
            p2.forEach((e4, t4) => (e4.o = t4 * 10)),
            a3 ? rn() : qe();
        }
        let pt = null,
          mt = (e3) => {
            let t3 = e3.target?.closest && e3.target.closest(`#side .rw`),
              n2 = t3 && t3.querySelector(`.gr`) ? t3 : null;
            return {
              rr: n2,
              s: n2 ? null : e3.target?.closest && e3.target.closest(`#side summary[data-dp]`),
            };
          },
          ht = () =>
            document.querySelectorAll(`.dt,.db,.dg`).forEach((e3) => e3.classList.remove(`dt`, `db`, `dg`));
        document.addEventListener(`dragstart`, (e3) => {
          if (G) {
            e3.preventDefault();
            return;
          }
          let t3 = e3.target,
            n2 = t3?.closest && t3.closest(`.gr`);
          if (!n2) return;
          let r3 = n2.closest(`.rw`);
          r3 &&
            ((pt = r3.querySelector(`.it`)?.dataset.id || null),
            e3.dataTransfer &&
              pt &&
              ((e3.dataTransfer.effectAllowed = `move`),
              e3.dataTransfer.setData(`text/plain`, pt),
              e3.dataTransfer.setDragImage(r3, 10, 10)),
            setTimeout(() => r3.classList.add(`dg`), 0));
        }),
          document.addEventListener(`dragover`, (e3) => {
            if (!pt) return;
            let { rr: t3, s: n2 } = mt(e3);
            if (t3 || n2) {
              if (
                (e3.preventDefault(),
                document.querySelectorAll(`.dt,.db`).forEach((e4) => e4.classList.remove(`dt`, `db`)),
                t3)
              ) {
                let n3 = t3.getBoundingClientRect();
                t3.classList.add(e3.clientY > n3.top + n3.height / 2 ? `db` : `dt`);
              } else n2 && n2.classList.add(`dt`);
            }
          }),
          document.addEventListener(`drop`, (e3) => {
            if (!pt) return;
            let { rr: t3, s: n2 } = mt(e3);
            if (!t3 && !n2) return;
            e3.preventDefault(), Bn();
            let r3 = pt;
            if (((pt = null), ht(), t3)) {
              let n3 = t3.getBoundingClientRect(),
                i2 = t3.querySelector(`.it`);
              i2?.dataset.id && ft(r3, i2.dataset.id, e3.clientY > n3.top + n3.height / 2);
            } else n2 && ft(r3, null, false, n2.dataset.dp);
            Ci();
          }),
          document.addEventListener(`dragend`, () => {
            (pt = null), ht();
          });
        let G = null,
          gt = () => {
            if (G) {
              if (G.sc) {
                let e3 = document.getElementById(`sidebody`);
                e3 && (e3.scrollTop += G.sc);
              }
              requestAnimationFrame(gt);
            }
          };
        document.addEventListener(
          `pointerdown`,
          (e3) => {
            if (e3.pointerType === `mouse` || !e3.isPrimary) return;
            let t3 = e3.target,
              n2 = t3?.closest && t3.closest(`#side .gr`);
            if (!n2) return;
            e3.preventDefault(), (n2.draggable = false);
            let r3 = n2.closest(`.rw`);
            if (r3) {
              G = {
                id: r3.querySelector(`.it`)?.dataset.id,
                row: r3,
                g: n2,
                pid: e3.pointerId,
                x: e3.clientX,
                y: e3.clientY,
                mv: false,
                ghost: null,
                tgt: null,
                sc: 0,
              };
              try {
                n2.setPointerCapture(e3.pointerId);
              } catch {}
            }
          },
          { passive: false },
        ),
          document.addEventListener(
            `pointermove`,
            (e3) => {
              if (!G || e3.pointerId !== G.pid) return;
              if ((e3.preventDefault(), !G.mv)) {
                if (Math.hypot(e3.clientX - G.x, e3.clientY - G.y) < 6) return;
                (G.mv = true), G.row.classList.add(`dg`);
                let t4 = G.row.cloneNode(true),
                  n3 = G.row.getBoundingClientRect();
                t4.removeAttribute(`class`),
                  (t4.className = `rw`),
                  (t4.style.cssText =
                    `position:fixed;left:` +
                    n3.left +
                    `px;top:` +
                    n3.top +
                    `px;width:` +
                    n3.width +
                    `px;pointer-events:none;z-index:1000;background:var(--sf);box-shadow:0 4px 14px rgba(0,0,0,.28);border-radius:8px;transform:translate3d(0,0,0);will-change:transform`),
                  document.body.appendChild(t4),
                  (G.ghost = t4),
                  requestAnimationFrame(gt);
              }
              (G.ghost.style.transform = `translate3d(0,${e3.clientY - G.y}px,0)`),
                document.querySelectorAll(`.dt,.db`).forEach((e4) => e4.classList.remove(`dt`, `db`)),
                (G.tgt = null);
              let t3 = document.elementFromPoint(e3.clientX, e3.clientY);
              if (t3) {
                let n3 = mt({ target: t3 });
                if (n3.rr && n3.rr !== G.row) {
                  let t4 = n3.rr.getBoundingClientRect(),
                    r3 = e3.clientY > t4.top + t4.height / 2;
                  n3.rr.classList.add(r3 ? `db` : `dt`),
                    (G.tgt = { tid: n3.rr.querySelector(`.it`).dataset.id, after: r3 });
                } else n3.s && (n3.s.classList.add(`dt`), (G.tgt = { dp: n3.s.dataset.dp }));
              }
              let n2 = document.getElementById(`sidebody`)?.getBoundingClientRect();
              n2 && (G.sc = e3.clientY < n2.top + 50 ? -8 : e3.clientY > n2.bottom - 50 ? 8 : 0);
            },
            { passive: false },
          );
        let _t = (e3) => {
          if (!G || e3.pointerId !== G.pid) return;
          Bn();
          let t3 = G;
          (G = null),
            t3.ghost && t3.ghost.remove(),
            (t3.g.draggable = true),
            ht(),
            t3.mv &&
              e3.type === `pointerup` &&
              t3.tgt &&
              (t3.tgt.tid ? ft(t3.id, t3.tgt.tid, t3.tgt.after) : ft(t3.id, null, false, t3.tgt.dp), Ci());
        };
        document.addEventListener(`pointerup`, _t), document.addEventListener(`pointercancel`, _t);
        let vt = {
            undo: `<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>`,
            redo: `<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>`,
            bold: `<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>`,
            italic: `<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>`,
            underline: `<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>`,
            eraser: `<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>`,
            ul: `<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>`,
            ol: `<line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>`,
            table: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>`,
            addrow: `<rect x="3" y="3" width="18" height="11" rx="2"/><path d="M3 8.5h18"/><path d="M12 17v5"/><path d="M9.5 19.5h5"/>`,
            delrow: `<rect x="3" y="3" width="18" height="11" rx="2"/><path d="M3 8.5h18"/><path d="M9.5 19.5h5"/>`,
            addcol: `<rect x="3" y="3" width="11" height="18" rx="2"/><path d="M8.5 3v18"/><path d="M17 12h5"/><path d="M19.5 9.5v5"/>`,
            delcol: `<rect x="3" y="3" width="11" height="18" rx="2"/><path d="M8.5 3v18"/><path d="M17 12h5"/>`,
            deltbl: `<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,
            tab: `<path d="M3 12h14"/><path d="m13 8 4 4-4 4"/><path d="M21 5v14"/>`,
            field: `<rect x="3" y="8" width="18" height="8" rx="2" stroke-dasharray="3 2.5"/>`,
            star: `<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>`,
            image: `<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>`,
            print: `<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>`,
          },
          yt = (e3, t3, n2, r3) =>
            `<button class="tbn" data-a="${e3}"${t3 ? ` data-c="${t3}"` : ``} title="${r3}" aria-label="${r3}"><svg viewBox="0 0 24 24" aria-hidden="true">${vt[n2]}</svg></button>`,
          bt = `<span class="sep"></span>`,
          xt = (e3 = ``, t3 = false) =>
            `<div class="etb" role="toolbar" aria-label="Formato del texto">` +
            yt(`fmt`, `undo`, `undo`, `Deshacer (Ctrl+Z)`) +
            yt(`fmt`, `redo`, `redo`, `Rehacer (Ctrl+Y)`) +
            bt +
            yt(`fmt`, `bold`, `bold`, `Negrita (Ctrl+B)`) +
            yt(`fmt`, `italic`, `italic`, `Cursiva (Ctrl+I)`) +
            yt(`fmt`, `underline`, `underline`, `Subrayado (Ctrl+U)`) +
            yt(`fmt`, `removeFormat`, `eraser`, `Quitar formato`) +
            bt +
            yt(`fmt`, `insertUnorderedList`, `ul`, `Lista con viñetas`) +
            yt(`fmt`, `insertOrderedList`, `ol`, `Lista numerada`) +
            bt +
            (t3
              ? yt(`nimg`, ``, `image`, `Insertar imagen (también puedes pegar o arrastrar imágenes)`) + bt
              : ``) +
            yt(`tbl`, `ins`, `table`, `Insertar tabla`) +
            `<span class="tblops">` +
            yt(`tbl`, `addrow`, `addrow`, `Añadir fila`) +
            yt(`tbl`, `delrow`, `delrow`, `Eliminar fila`) +
            yt(`tbl`, `addcol`, `addcol`, `Añadir columna`) +
            yt(`tbl`, `delcol`, `delcol`, `Eliminar columna`) +
            yt(`tbl`, `deltbl`, `deltbl`, `Eliminar tabla`) +
            `</span>` +
            (t3
              ? `<span class="sep"></span><button class="tbn tbn-a4" data-a="nprint" title="Imprimir nota adaptada a 1 página DIN A4 vertical (Ctrl+P)" aria-label="Imprimir nota adaptada a 1 página DIN A4 vertical (Ctrl+P)"><svg viewBox="0 0 24 24" aria-hidden="true">${vt.print}</svg><span class="tbn-lbl">Imprimir A4</span></button><button class="tbn tbn-medfld" data-a="medfld" title="Insertar marcador de fármaco (+++)" aria-label="Insertar marcador de fármaco (+++)"><span class="tbn-lbl">+Fármaco (+++)</span></button>`
              : bt +
                yt(`tab`, ``, `tab`, `Insertar tabulación`) +
                yt(`fld`, ``, `field`, `Insertar campo para rellenar (___)`) +
                `<button class="tbn tbn-medfld" data-a="medfld" title="Insertar marcador de fármaco (+++)" aria-label="Insertar marcador de fármaco (+++)"><span class="tbn-lbl">+Fármaco (+++)</span></button>`) +
            (e3 ? `<span class="grow"></span>` + e3 : ``) +
            `</div>`,
          St = () =>
            `<button id="ltst" class="ltst" data-a="ltset" title="Configurar el corrector"></button>`,
          Ct = [`bold`, `italic`, `underline`, `insertUnorderedList`, `insertOrderedList`];
        function wt() {
          let e3 = document.querySelector(`.etb`);
          if (!e3) return;
          let t3 = getSelection()?.anchorNode,
            n2 = t3 && (t3.nodeType === 1 ? t3 : t3.parentElement),
            r3 = !!(n2 && n2.closest && n2.closest(`#x`));
          e3.classList.toggle(`in-table`, r3 && !!n2?.closest(`td,th`)),
            e3.querySelectorAll(`[data-a="fmt"]`).forEach((e4) => {
              let t4 = e4,
                n3 = t4.dataset.c || ``;
              if (!Ct.includes(n3)) return;
              let i2 = false;
              if (r3)
                try {
                  i2 = document.queryCommandState(n3);
                } catch {}
              t4.classList.toggle(`on`, i2), t4.setAttribute(`aria-pressed`, String(i2));
            });
        }
        document.addEventListener(`selectionchange`, wt);
        {
          let e3 = document.querySelector(`.top`);
          if (e3) {
            let t3 = () => document.documentElement.style.setProperty(`--hh`, e3.offsetHeight + `px`);
            t3(), addEventListener(`resize`, t3), window.ResizeObserver && new ResizeObserver(t3).observe(e3);
          }
        }
        let Tt = ``,
          Et,
          Dt = 0,
          Ot = null,
          kt = null,
          At = [],
          jt = 0,
          K = Object.assign(
            { mode: `clientside`, url: ``, lang: N, picky: true, dic: [] },
            S.g(`plantillas_lt`) || {},
          ),
          Mt = /* @__PURE__ */ new Set(),
          Nt = () => {
            S.s(`plantillas_lt`, K), Ne();
          };
        (!K.cfg || K.cfg < 4 || K.lang !== N) &&
          ((K.cfg = 4), (K.mode = `clientside`), (K.picky = true), (K.lang = N), S.s(`plantillas_lt`, K));
        let q = Object.assign({ ...UL }, S.g(`plantillas_lt_stats`) || {}),
          Pt = () => {
            S.s(`plantillas_lt_stats`, q), i({ ...q }), Ne();
          };
        i({ ...q }),
          (s.current = {
            reset: () => {
              (q = {
                s: 0,
                g: 0,
                t: 0,
                checks: 0,
                totalLocalMs: 0,
                savedSeconds: 0,
                lastUpdated: Date.now(),
              }),
                Pt(),
                W(`Estadísticas del corrector restablecidas a cero`);
            },
            simulate: () => {
              (q = {
                s: (q.s || 0) + 7,
                g: (q.g || 0) + 4,
                t: (q.t || 0) + 2,
                checks: (q.checks || 0) + 5,
                totalLocalMs: +((q.totalLocalMs || 0) + 6.4).toFixed(2),
                savedSeconds: +((q.savedSeconds || 0) + 54.6 + 2.25).toFixed(1),
                lastUpdated: Date.now(),
              }),
                Pt(),
                W(`Simulado lote clínico (+13 correcciones · +56,9 s ahorrados)`);
            },
            goCompose: () => {
              (F = `comp`), Ci();
            },
          });
        let Ft = window.Highlight !== void 0 && typeof CSS < `u` && !!CSS.highlights,
          It = (e3 = K.mode, t3 = K.url) =>
            e3 === `local`
              ? `http://localhost:8081/v2`
              : e3 === `public`
                ? `https://api.languagetool.org/v2`
                : e3 === `custom` && (t3 || ``).trim()
                  ? t3
                      .trim()
                      .replace(/\/+$/, ``)
                      .replace(/(\/v2)?$/, `/v2`)
                  : ``,
          Lt = () => {
            Ft && [`s`, `g`, `t`].forEach((e3) => CSS.highlights.delete(`lt-` + e3));
          };
        function Rt(e3) {
          let t3 = [],
            n2 = ``,
            r3 = () => {
              n2 &&
                !n2.endsWith(`
`) &&
                (n2 += `
`);
            },
            i2 = /^(DIV|P|LI|TR|TD|TH|UL|OL|TABLE|H[1-6]|PRE|BLOCKQUOTE)$/;
          return (
            (function e4(a3) {
              for (let o2 of Array.from(a3.childNodes))
                if (o2.nodeType === 3) t3.push({ n: o2, s: n2.length }), (n2 += o2.nodeValue || ``);
                else if (o2.nodeType === 1) {
                  if (o2.nodeName === `BR`)
                    n2 += `
`;
                  else {
                    let t4 = i2.test(o2.nodeName);
                    t4 && r3(), e4(o2), t4 && r3();
                  }
                }
            })(e3),
            { text: n2, map: t3 }
          );
        }
        function zt(e3) {
          let t3 = [],
            n2 = 0,
            r3 = null,
            i2 = N === `ca` ? `ca` : `es`;
          return (
            e3
              .split(
                `
`,
              )
              .forEach((e4) => {
                let a3 = A(e4, i2);
                (i2 = a3),
                  (!r3 || r3.lg !== a3 || r3.t.length + e4.length > 15e3) &&
                    ((r3 = { lg: a3, o: n2, t: `` }), t3.push(r3)),
                  (r3.t +=
                    e4 +
                    `
`),
                  (n2 += e4.length + 1);
              }),
            t3
          );
        }
        function Bt(e3, t3, n2) {
          let r3 = n2 ? t3 - 1 : t3,
            i2 = 0,
            a3 = e3.length - 1,
            o2 = -1;
          for (; i2 <= a3; ) {
            let t4 = (i2 + a3) >> 1;
            e3[t4].s <= r3 ? ((o2 = t4), (i2 = t4 + 1)) : (a3 = t4 - 1);
          }
          if (o2 < 0) return null;
          let s2 = e3[o2],
            c2 = (s2.n.nodeValue || ``).length;
          if (r3 >= s2.s + c2) {
            if (n2) return { n: s2.n, o: c2 };
            let t4 = e3[o2 + 1];
            return t4 ? { n: t4.n, o: 0 } : null;
          }
          return { n: s2.n, o: t3 - s2.s };
        }
        function Vt(e3, t3) {
          let n2 = document.getElementById(`ltst`);
          if (!n2) return;
          let r3 = e3 || (K.mode === `off` ? `off` : `idle`);
          n2.className = `ltst ` + r3;
          let i2 =
              K.mode === `clientside`
                ? ` · Local (${jt.toFixed(1)} ms)`
                : K.mode === `local`
                  ? ` · Localhost`
                  : ``,
            a3 = {
              off: `Corrector desactivado`,
              idle: `Corrector listo` + i2,
              busy: `Revisando…`,
              err: `Sin conexión con el servidor`,
              ok: t3 ? t3 + (t3 === 1 ? ` aviso` : ` avisos`) + i2 : `✓ Sin avisos` + i2,
            };
          n2.textContent = ZL(a3[r3] || a3.idle, N);
        }
        function Ht() {
          let e3 = document.getElementById(`ltsum`);
          if (!e3) return;
          let t3 = { s: 0, g: 0, t: 0 };
          At.forEach((e4) => t3[e4.k]++);
          let n2 = At.filter((e4) => e4.sg && e4.sg.length > 0 && !e4.r.collapsed).length;
          (e3.innerHTML = At.length
            ? `<details open><summary>${t3.s} ortografía · ${t3.g} gramática y concordancia · ${t3.t} estilo (${jt.toFixed(1)} ms en local)</summary><div style="margin:8px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${n2 > 0 ? `<button class="pr" data-a="ltfixall">✓ Aplicar ${n2} ${n2 === 1 ? `corrección sugerida` : `correcciones sugeridas`}</button>` : ``}<span class="mu">Haz clic en cualquier aviso para saltar a la palabra o corregirla individualmente:</span></div>` +
              At.slice(0, 100)
                .map(
                  (e4, t4) =>
                    `<button class="gh ltit" data-a="ltgo" data-i="${t4}"><span class="lt-tag-${e4.k}">${{ s: `Ortografía`, g: `Gramática`, t: `Estilo` }[e4.k]}</span> · <b>${f2(e4.w)}</b> ${e4.sg?.[0] ? `→ <b style="color:var(--ok)">${f2(e4.sg[0])}</b> · ` : ``}<span class="mu">${f2(e4.msg)}</span></button>`,
                )
                .join(``) +
              `</details>`
            : ``),
            eR(e3, N),
            Vt(K.mode === `off` ? `off` : `ok`, At.length);
        }
        let qvLc = { m: /* @__PURE__ */ new Map(), sg: `` },
          qvLrnC = null,
          qvLrnT = 0;
        function qvLrn() {
          let e3 = Date.now();
          if (qvLrnC && e3 - qvLrnT < 3e4) return qvLrnC;
          let t3 = {},
            n2 = (e4) => {
              new Set(
                String(e4 || ``)
                  .replace(/<[^>]*>/g, ` `)
                  .replace(/&[a-z]+;/gi, ` `)
                  .toLowerCase()
                  .match(/[a-záàèéíòóúïüçñ·]{4,}/g) || [],
              ).forEach((e5) => (t3[e5] = (t3[e5] || 0) + 1));
            };
          try {
            (E || []).forEach((e4) => n2(e4.text)), (z || []).forEach((e4) => n2(e4.html));
          } catch {}
          return (qvLrnC = new Set(Object.keys(t3).filter((e4) => t3[e4] >= 2))), (qvLrnT = e3), qvLrnC;
        }
        function qvDicSt() {
          let e3 = globalThis.qvSp;
          return e3
            ? `castellano ${e3.ready(`es`) ? `✓` : `(se carga al revisar)`} · catalán ${e3.ready(`ca`) ? `✓` : `(se carga al escribir en catalán)`}`
            : `no disponibles`;
        }
        function Ut(e3, t3, n2) {
          let qI = new Set(K.ign || []),
            qL = qvLrn(),
            r3 = new Set((K.dic || []).map((e4) => e4.toLowerCase())),
            i2 = (e4) => {
              let t4 = e4.rule && e4.rule.issueType;
              return t4 === `misspelling`
                ? `s`
                : /^(style|register|terminology|locale-violation|inconsistency|uncategorized|non-conformance)$/.test(
                      t4,
                    )
                  ? `t`
                  : `g`;
            };
          (At = []),
            e3.forEach((e4) => {
              let a3 = t3.substr(e4.offset, e4.length),
                o2 = i2(e4);
              let qk = (e4.rule && e4.rule.id) + `|` + a3.toLowerCase();
              if (
                (o2 === `s` && r3.has(a3.toLowerCase())) ||
                Mt.has(qk) ||
                qI.has(qk) ||
                (e4.rule &&
                  /^CLIENT_(?:EDIT_DISTANCE|DICCIONARIO)$/.test(e4.rule.id) &&
                  qL.has(a3.toLowerCase()))
              )
                return;
              let s2 = Bt(n2, e4.offset, false),
                c2 = Bt(n2, e4.offset + e4.length, true);
              if (!s2 || !c2) return;
              let l2 = document.createRange();
              try {
                l2.setStart(s2.n, s2.o), l2.setEnd(c2.n, c2.o);
              } catch {
                return;
              }
              At.push({
                r: l2,
                k: o2,
                w: a3,
                msg: e4.message || e4.shortMessage || ``,
                sg: (e4.replacements || []).slice(0, 5).map((e5) => e5.value),
                id: e4.rule && e4.rule.id,
              });
            }),
            Wt(),
            Ht();
        }
        function Wt() {
          if (!Ft) return;
          let e3 = window.Highlight;
          [`s`, `g`, `t`].forEach((t3) => {
            let n2 = At.filter((e4) => e4.k === t3 && !e4.r.collapsed).map((e4) => e4.r);
            n2.length ? CSS.highlights.set(`lt-` + t3, new e3(...n2)) : CSS.highlights.delete(`lt-` + t3);
          });
        }
        let Gt = () => {
          let e3 = document.getElementById(`x`);
          return e3
            ? F === `comp` || F === `edit` || (F === `notes` && e3.getAttribute(`contenteditable`) === `true`)
            : false;
        };
        async function Kt(e3) {
          let t3 = document.getElementById(`x`);
          if (!t3 || !Gt()) return;
          if (K.mode === `off` || (!It() && K.mode !== `clientside`)) {
            Lt(), (At = []), Ht();
            return;
          }
          let { text: n2, map: r3 } = Rt(t3);
          if (!n2.trim()) {
            Lt(), (At = []), Ht();
            return;
          }
          let i2 =
            n2 +
            `|` +
            K.lang +
            `|` +
            K.mode +
            `|` +
            K.picky +
            `|` +
            (K.dic || []).join(`,`) +
            `|` +
            (K.ign || []).length +
            `|` +
            (K.lasa !== false);
          if (!e3 && kt === i2) return;
          let a3 = ++Dt;
          Ot && Ot.abort(), (Ot = new AbortController()), Vt(`busy`);
          let o2 = performance.now();
          try {
            let e4 = [];
            if (K.mode === `clientside`) {
              let qS = globalThis.qvSp,
                qG = [
                  K.picky,
                  (K.dic || []).join(`,`),
                  k.length,
                  K.lasa !== false,
                  qS ? `` + qS.ready(`es`) + qS.ready(`ca`) : ``,
                ].join(`|`),
                qW = /* @__PURE__ */ new Set();
              (globalThis.qvLasa = K.lasa !== false),
                qvLc.sg !== qG && (qvLc.m.clear(), (qvLc.sg = qG)),
                qS && ((qS.budget = 20), (qS.pending = false));
              for (let t4 of zt(n2)) {
                qS && !qS.ready(t4.lg) && qS.load(t4.lg);
                let qo = 0;
                for (let qx of t4.t.split(`
`)) {
                  if (qx.trim()) {
                    let qk =
                        t4.lg +
                        `
` +
                        qx,
                      qv = qvLc.m.get(qk);
                    if (!qv) {
                      let qp = qS ? qS.pending : false;
                      qS && (qS.pending = false), (qv = ue(qx, t4.lg, K.picky, K.dic || [], k));
                      let qi = qS && qS.pending;
                      qS && (qS.pending = qp || qi),
                        qi || (qvLc.m.size > 3e3 && qvLc.m.clear(), qvLc.m.set(qk, qv));
                    }
                    let qb = t4.o + qo;
                    qv.forEach((n3) => {
                      if (n3.rule && n3.rule.id === `CLIENT_FARMACO_LASA`) {
                        let e5 = qx.substr(n3.offset, n3.length).toLowerCase();
                        if (qW.has(e5)) return;
                        qW.add(e5);
                      }
                      e4.push({ ...n3, offset: n3.offset + qb });
                    });
                  }
                  qo += qx.length + 1;
                }
              }
              qS && qS.pending && setTimeout(() => Kt(true), 60);
              (jt = Math.max(0.2, performance.now() - o2)),
                (q.checks = (q.checks || 0) + 1),
                (q.totalLocalMs = +((q.totalLocalMs || 0) + jt).toFixed(2)),
                (q.savedSeconds = +((q.savedSeconds || 0) + 0.45).toFixed(1)),
                (q.lastUpdated = Date.now()),
                Pt();
            } else {
              for (let t4 of zt(n2)) {
                let n3 = new URLSearchParams({
                  text: t4.t,
                  language: t4.lg === `ca` ? `ca` : `es`,
                  enabledOnly: `false`,
                });
                K.picky && n3.set(`level`, `picky`);
                let r4 = await fetch(It() + `/check`, { method: `POST`, body: n3, signal: Ot.signal });
                if (!r4.ok) throw Error(`HTTP ` + r4.status);
                ((await r4.json()).matches || []).forEach((n4) =>
                  e4.push({ ...n4, offset: n4.offset + t4.o }),
                );
              }
              jt = performance.now() - o2;
            }
            if (a3 !== Dt || !Gt() || Rt(t3).text !== n2) return;
            (kt = i2), Ut(e4, n2, r3);
          } catch (e4) {
            if (e4 && e4.name === `AbortError`) return;
            Vt(`err`);
          }
        }
        globalThis.qvSp &&
          (globalThis.qvSp.onload(() => {
            (kt = null), Gt() && Kt(true);
            let e3 = document.getElementById(`qvdicst`);
            e3 && ((e3.textContent = qvDicSt()), eR(e3, N));
          }),
          setTimeout(() => globalThis.qvSp.load(N === `ca` ? `ca` : `es`), 1500));
        let qt = () => {
            clearTimeout(Et),
              (Et = setTimeout(() => Kt(), K.mode === `public` ? 1800 : K.mode === `clientside` ? 120 : 700));
          },
          Jt = document.createElement(`div`);
        (Jt.className = `ltpop`),
          (Jt.hidden = true),
          document.body.appendChild(Jt),
          Jt.addEventListener(`mousedown`, (e3) => e3.preventDefault());
        function Yt(e3) {
          let t3 = At[e3];
          if (!t3 || t3.r.collapsed) {
            Jt.hidden = true;
            return;
          }
          let n2 = t3.r.getBoundingClientRect();
          (Jt.innerHTML =
            `<div><b>${{ s: `Ortografía`, g: `Gramática y concordancia`, t: `Estilo clínico` }[t3.k]}</b> · <span class="mu">${f2(t3.w)}</span></div><div style="margin-top:4px">${f2(t3.msg)}</div>` +
            (t3.sg.length
              ? `<div class="sg">${t3.sg.map((t4, n3) => `<button class="pr" data-a="ltfix" data-i="${e3}" data-j="${n3}">${f2(t4) || `(quitar)`}</button>`).join(``)}</div>`
              : ``) +
            `<div class="sg"><button data-a="ltign" data-i="${e3}">Ignorar</button>${t3.k === `s` ? `<button data-a="ltdic" data-i="${e3}">Añadir al diccionario</button>` : ``}</div>`),
            (Jt.hidden = false),
            eR(Jt, N),
            (Jt.style.left = Math.max(8, Math.min(innerWidth - Jt.offsetWidth - 8, n2.left)) + `px`),
            (Jt.style.top = Math.max(8, Math.min(innerHeight - Jt.offsetHeight - 8, n2.bottom + 6)) + `px`);
        }
        function Xt() {
          let e3 = getSelection();
          if (!e3 || !e3.rangeCount || !e3.isCollapsed) {
            Jt.hidden = true;
            return;
          }
          let t3 = e3.getRangeAt(0),
            n2 = At.findIndex(
              (e4) => !e4.r.collapsed && e4.r.comparePoint(t3.startContainer, t3.startOffset) === 0,
            );
          n2 >= 0 ? Yt(n2) : (Jt.hidden = true);
        }
        let Zt = () => {
          let e3 = (e4, t3) =>
            `<label class="rd"><input type="radio" name="ltm" value="${e4}"${K.mode === e4 ? ` checked` : ``}> ${t3}</label>`;
          return (
            `<h3>Motor de corrección ortográfica, gramatical y clínica (Opción por defecto)</h3><p class="mu">El motor híbrido 100% local está configurado como la opción por defecto en toda la aplicación (Redactar, Plantillas y Notas) para garantizar privacidad total y velocidad instantánea.</p>` +
            e3(
              `clientside`,
              `<b>✓ Motor híbrido 100% Local en el navegador (Client-Side v${l} · OPCIÓN POR DEFECTO)</b> <span class="mu">(predeterminado · privacidad clínica total · 0 ms latencia de red · diccionarios completos de castellano y catalán, términos médicos, fármacos AEMPS, reglas clínicas, unidades, siglas, concordancia y estilo clínico)</span>`,
            ) +
            `<details style="margin:8px 0 10px"${K.mode === `clientside` ? `` : ` open`}><summary>Opciones alternativas de servidor externo o desactivación</summary><div style="padding-top:6px">` +
            e3(
              `local`,
              `Servidor local <code>http://localhost:8081</code> <span class="mu">(el texto no sale de este equipo; requiere tener LanguageTool instalado y en marcha)</span>`,
            ) +
            e3(
              `custom`,
              `Servidor institucional propio <input id="lturl" placeholder="https://languagetool.mi-hospital.es" value="${f2(K.url || ``)}">`,
            ) +
            e3(
              `public`,
              `Servicio público externo de LanguageTool <span class="mu">(envía el texto a languagetool.org; no recomendado con datos sensibles de pacientes)</span>`,
            ) +
            e3(`off`, `Desactivado`) +
            `</div></details><label class="rd" style="margin-top:10px"><input type="checkbox" id="ltlasa"${K.lasa !== false ? ` checked` : ``}> Avisar de fármacos con nombres parecidos (lista ISMP) y de pautas de riesgo (metotrexato diario)</label><label class="rd" style="margin-top:10px"><input type="checkbox" id="ltpk"${K.picky ? ` checked` : ``}> Revisión estricta por defecto (espacios múltiples, tipografía clínica y estilo formal)</label>
          <label style="margin-top:10px">Diccionario médico personal (una palabra, sigla o epónimo por línea)</label><textarea id="ltdic" aria-label="${N === `ca` ? `Diccionari mèdic personal` : `Diccionario médico personal`}" style="min-height:90px">${f2(
            (K.dic || []).join(`
`),
          )}</textarea><p class="mu" style="margin:6px 0 0">Vocabulario aprendido de tus plantillas y notas: <b>${qvLrn().size}</b> palabras (no se marcan como erratas) · Avisos ignorados: <b>${(K.ign || []).length}</b><br>Diccionarios completos: <span id="qvdicst">${qvDicSt()}</span>${(K.ign || []).length ? ` <button class="gh" data-a="ltignclr" style="padding:2px 8px">Volver a mostrarlos</button>` : ``}</p>
          <div class="bar" style="margin-top:14px"><button class="pr" data-a="ltsave">Guardar ajustes del corrector</button><button data-a="ltdefault">Restablecer opción por defecto (100% Local)</button><button data-a="lttest">Verificar rendimiento del motor</button></div><p id="ltmsg" class="mu" style="margin-top:8px"></p>
          <div class="spc" style="margin-top:14px">
            <b>Banco de pruebas interactivo del motor local (ES / CA)</b>
            <p class="mu" style="margin:4px 0 8px">Carga un texto clínico con errores frecuentes de acentuación, concordancia, transposiciones y catalán médico en «Redactar» para verificar el corrector local:</p>
            <div class="bar">
              <button data-a="ltdemo" data-c="es">Probar caso clínico en Castellano</button>
              <button data-a="ltdemo" data-c="ca">Provar cas clínic en Català</button>
            </div>
          </div>`
          );
        };
        function Qt() {
          let e3 = (e4) => document.getElementById(e4);
          return {
            mode: document.querySelector(`#ltcard input[name="ltm"]:checked`)?.value || `clientside`,
            url: e3(`lturl`)?.value || ``,
            picky: !!e3(`ltpk`)?.checked,
            lasa: !!e3(`ltlasa`)?.checked,
            dic: (e3(`ltdic`)?.value || ``)
              .split(
                `
`,
              )
              .map((e4) => e4.trim())
              .filter(Boolean),
          };
        }
        async function $t() {
          let e3 = Qt(),
            t3 = It(e3.mode, e3.url),
            n2 = document.getElementById(`ltmsg`);
          if (!n2) return;
          if (e3.mode === `clientside`) {
            let qS = globalThis.qvSp;
            n2.textContent = `Cargando diccionarios…`;
            qS && (await qS.load(`es`), await qS.load(`ca`), (qS.budget = 1e9));
            let t4 = performance.now(),
              qvBanco = [
                [`es`, `El paciente presento dolor toracico.`, `El paciente presentó dolor torácico.`],
                [
                  `es`,
                  `Antecedentes personal de hipertension arterial y la edema maleolar.`,
                  `Antecedentes personales de hipertensión arterial y el edema maleolar.`,
                ],
                [`es`, `Se objetivo mejoria clinica.`, `Se objetivó mejoría clínica.`],
                [
                  `es`,
                  `Paciente con H.T.A. y DM2. Glucosa 110 mg/dl. Metformina 850mg c/12h.`,
                  `Paciente con HTA y DM2. Glucosa 110 mg/dL. Metformina 850 mg c/12 h.`,
                ],
                [`es`, `TA 130/80mmhg. Na 140 mmol/l.`, `TA 130/80 mmHg. Na 140 mmol/L.`],
                [`es`, `TA 130/80 mmHg, FC 72 lpm, SatO2 97 %.`, null],
                [`es`, `Fecha de ingreso: 12/03. Al inicio del tratamiento se pautó prednisona.`, null],
                [`es`, `El objetivo del tratamiento es el control de la HTA y la DM2.`, null],
                [`es`, `Presenta tos de 3 días de evolución sin fiebre.`, null],
                [`es`, `Exploración física: buen estado general, eupneico en reposo.`, null],
                [`ca`, `Antecedents de fibril.lació auricular.`, `Antecedents de fibril·lació auricular.`],
                [`ca`, `Informe de el servei de cardiologia.`, `Informe del servei de cardiologia.`],
                [`ca`, `Resultat de la analítica normal.`, `Resultat de l'analítica normal.`],
                [`ca`, `Pacient amb hipertensió arterial i diabetis mellitus tipus 2.`, null],
                [`ca`, `Bon estat general, eupneic en repòs.`, null],
                [`es`, `Dolor en la mano izquierdo.`, `Dolor en la mano izquierda.`],
                [
                  `es`,
                  `Las pruebas complementarios son normales.`,
                  `Las pruebas complementarias son normales.`,
                ],
                [
                  `es`,
                  `Paciente con nigún antecedente de interés.`,
                  `Paciente con ningún antecedente de interés.`,
                ],
                [`es`, `Visita de enfermeria telefonica.`, `Visita de enfermería telefónica.`],
                [`es`, `Bronquiectsias en lóbulo inferior.`, `Bronquiectasias en lóbulo inferior.`],
                [`es`, `Informo al paciente y confirmo la próxima visita.`, null],
                [`es`, `Se recuerda que el inicio del tratamiento queda condicionado.`, null],
                [`es`, `Vigilancia durante al menos una hora.`, null],
                [`es`, `Paciente con sepsis y mala perfusión periférica.`, null],
                [`es`, `El agua fría y el área afectada.`, null],
                [
                  `ca`,
                  `Pacient amb dolor toracic i tractamnet habitual.`,
                  `Pacient amb dolor toràcic i tractament habitual.`,
                ],
                [
                  `es`,
                  `Inicia metotrexto 15 mg semanal y hidroxicloroqina 200 mg.`,
                  `Inicia metotrexato 15 mg semanal y hidroxicloroquina 200 mg.`,
                ],
                [
                  `es`,
                  `Refiere dolor de barriga y dolor de cabeza con falta de aire.`,
                  `Refiere dolor abdominal y cefalea con disnea.`,
                ],
                [`ca`, `Té mal de panxa i pressió alta.`, `Té dolor abdominal i hipertensió arterial.`],
                [`es`, `Adalimumab 40 mg c/14 días, leflunomida 20 mg y upadacitinib.`, null],
                [`es`, `Metotrexato 15 mg semanal subcutáneo, ácido fólico al día siguiente.`, null],
              ],
              r4 = 0,
              i2 = [];
            for (let [e4, t5, n3] of qvBanco) {
              let a3 = t5;
              ue(t5, e4, true, [], [])
                .filter((e5) => e5.replacements && e5.replacements.length)
                .sort((e5, t6) => t6.offset - e5.offset)
                .forEach((e5) => {
                  a3 = a3.slice(0, e5.offset) + e5.replacements[0].value + a3.slice(e5.offset + e5.length);
                });
              a3 === (n3 ?? t5) ? r4++ : i2.push({ t: t5, n: n3 ?? t5, a: a3 });
            }
            qS && (qS.budget = 20);
            n2.innerHTML =
              `${i2.length ? `⚠` : `✓`} Motor 100% Local: <b>${r4} de ${qvBanco.length}</b> casos del banco de pruebas superados (${(performance.now() - t4).toFixed(1)} ms · 0 bytes enviados por red).` +
              i2
                .map(
                  (e4) =>
                    `<br>✗ «${f2(e4.t)}»<br>&nbsp;&nbsp;esperado: «${f2(e4.n)}»<br>&nbsp;&nbsp;obtenido: «${f2(e4.a)}»`,
                )
                .join(``);
            return;
          }
          if (!t3) {
            n2.textContent = `Elige un modo o servidor para probar la conexión.`;
            return;
          }
          n2.textContent = `Probando conexión…`;
          let r3 = performance.now();
          try {
            let e4 = await fetch(t3 + `/check`, {
              method: `POST`,
              body: new URLSearchParams({ text: `Hola`, language: `es` }),
            });
            if (!e4.ok) throw Error(`HTTP ` + e4.status);
            await e4.json(),
              (n2.textContent = `Conexión correcta (` + Math.round(performance.now() - r3) + ` ms).`);
          } catch {
            n2.textContent =
              `No se pudo conectar con ` +
              t3 +
              `. Usa el Motor 100% Local (Client-Side) para no depender de servidores externos.`;
          }
        }
        function en() {
          let e3 = Qt(),
            t3 = document.getElementById(`ltmsg`);
          e3.mode === `custom` && !e3.url.trim()
            ? t3 && (t3.textContent = `Escribe la dirección del servidor.`)
            : (e3.mode !== `public` ||
                K.mode === `public` ||
                confirm(
                  `El servicio público envía el texto que escribas a languagetool.org. No lo uses con datos de pacientes. ¿Activarlo de todos modos?`,
                )) &&
              (Object.assign(K, e3),
              (K.cfg = 4),
              Nt(),
              (kt = null),
              W(`Ajustes del corrector guardados`),
              Ci());
        }
        function tn(e3, t3) {
          let n2 = +(t3.dataset.i || 0),
            r3 = At[n2];
          if (e3 === `ltfix` && r3 && !r3.r.collapsed) {
            document.getElementById(`x`)?.focus();
            let e4 = getSelection();
            if (e4) {
              e4.removeAllRanges(),
                e4.addRange(r3.r.cloneRange()),
                document.execCommand(`insertText`, false, r3.sg[+(t3.dataset.j || 0)]);
              let n3 = r3.k === `s` || r3.k === `g` || r3.k === `t` ? r3.k : `s`;
              (q[n3] = (q[n3] || 0) + 1),
                (q.savedSeconds = +((q.savedSeconds || 0) + 4.2).toFixed(1)),
                (q.lastUpdated = Date.now()),
                Pt();
            }
            Jt.hidden = true;
          } else if (e3 === `ltfixall`) {
            let e4 = document.getElementById(`x`);
            if (!e4) return;
            e4.focus();
            let t4 = getSelection(),
              n3 = At.filter((e5) => e5.sg && e5.sg.length > 0 && !e5.r.collapsed).reverse(),
              r4 = 0;
            for (let e5 of n3)
              try {
                if (t4) {
                  t4.removeAllRanges(),
                    t4.addRange(e5.r.cloneRange()),
                    document.execCommand(`insertText`, false, e5.sg[0]);
                  let n4 = e5.k === `s` || e5.k === `g` || e5.k === `t` ? e5.k : `s`;
                  (q[n4] = (q[n4] || 0) + 1), r4++;
                }
              } catch {}
            r4 > 0 &&
              ((q.savedSeconds = +((q.savedSeconds || 0) + r4 * 4.2).toFixed(1)),
              (q.lastUpdated = Date.now()),
              Pt()),
              (Jt.hidden = true),
              W(`Aplicadas ${r4} correcciones automáticas`),
              Kt(true);
          } else if (e3 === `ltign` && r3)
            Mt.add(r3.id + `|` + r3.w.toLowerCase()),
              (K.ign || (K.ign = [])).includes(r3.id + `|` + r3.w.toLowerCase()) ||
                (K.ign.push(r3.id + `|` + r3.w.toLowerCase()), Nt()),
              At.splice(n2, 1),
              Wt(),
              Ht(),
              (Jt.hidden = true);
          else if (e3 === `ltdic` && r3) {
            let e4 = r3.w.trim();
            e4 && !K.dic.some((t4) => t4.toLowerCase() === e4.toLowerCase()) && K.dic.push(e4),
              Nt(),
              (At = At.filter((t4) => t4.k !== `s` || t4.w.toLowerCase() !== e4.toLowerCase())),
              Wt(),
              Ht(),
              (Jt.hidden = true),
              W(`Añadida al diccionario médico personal: ` + e4);
          } else if (e3 === `ltgo` && r3 && !r3.r.collapsed) {
            let e4 = getSelection();
            document.getElementById(`x`)?.focus(),
              e4 && (e4.removeAllRanges(), e4.addRange(r3.r.cloneRange()), e4.collapseToStart());
            let t4 = r3.r.startContainer.parentElement;
            t4 && t4.scrollIntoView({ block: `center` }), Yt(n2);
          } else if (e3 === `ltdemo`) {
            let e4 = t3.dataset.c === `ca` ? `ca` : `es`;
            (K.mode = `clientside`),
              (K.lang = `auto`),
              Nt(),
              (Tt =
                e4 === `ca`
                  ? `<div><b>MOTIU DE CONSULTA I EVOLUCIÓ (CATALÀ):</b></div><div>El pacient acudeix a l'urgència per dispnea i dolor toràcic. Antecedents de hipertensio arterial, diabetis i fibril.lació auricular. Refereix que té que prendre medicacio habitual pero no s'ha donat compte de la pauta.</div><div><br></div><div><b>EXPLORACIÓ I PROVES:</b></div><div>Bon estat general, eupneic en repòs. Auscultació cardiopulmonar amb tons rítmics. A la analitica destaca hemograma normal sense signos de infeccio aguda, amb tamany hepatic conservat a la ecografia.</div>`
                  : `<div><b>MOTIVO DE CONSULTA Y EVOLUCIÓN (CASTELLANO):</b></div><div>El paciene varón de 68 anos acudio a urgencias por dolor toracico opresivo y disnea de esfuerzo. Antecedentes personal de hipertension arterial, diabetis mellitus tipo 2 y cardiopatia isquemica. Ha echo tratamiento con analgesicos en domicilio sin mejoria.</div><div><br></div><div><b>EXPLORACIÓN Y PRUEBAS COMPLEMENTARIAS:</b></div><div>Exploracion fisica: consciente y orientado, eupneico. Auscultacion cardiopulmonar con tonos ritmicos sin soplos. En la area abdominal no se palpan megalias. Pruebas complementaria: analitica, bioquimica, hemograma y radiografia de torax sin hallazgos patologicos agudos. Se pauto evolucion y control por cardiologia.</div>`),
              (F = `comp`),
              Ci(),
              W(
                e4 === `ca`
                  ? `Cas clínic de prova en català carregat a Redactar`
                  : `Caso clínico de prueba en castellano cargado en Redactar`,
              );
          } else
            e3 === `lcheck`
              ? Kt(true)
              : e3 === `ltset`
                ? ((F = `cfg`), (yn = `ltcard`), (mr = `ltcard`), Ci())
                : e3 === `ltdefault`
                  ? ((K.mode = `clientside`),
                    (K.picky = true),
                    (K.lang = `auto`),
                    (K.cfg = 4),
                    Nt(),
                    (kt = null),
                    W(`Activado Motor 100% Local como opción por defecto`),
                    Ci())
                  : e3 === `ltsave`
                    ? en()
                    : e3 === `lttest`
                      ? $t()
                      : e3 === `ccopy`
                        ? dt({ fmt: `html`, text: st(document.getElementById(`x`)?.innerHTML || ``) })
                        : e3 === `ccopyp` &&
                          rt(ut({ fmt: `html`, text: st(document.getElementById(`x`)?.innerHTML || ``) }));
        }
        document.addEventListener(`change`, (e3) => {
          let t3 = e3.target;
          t3 &&
            (t3.id === `medsel` || t3.id === `medselComp`
              ? (te = t3.value)
              : t3.id === `dauto` && ((dr = t3.checked), S.s(`plantillas_dirauto`, dr), dr && Sr()));
        }),
          document.addEventListener(
            `click`,
            (e3) => {
              let t3 = e3.target;
              Gt() && t3?.closest && (t3.closest(`#x`) ? Xt() : t3.closest(`.ltpop`) || (Jt.hidden = true));
            },
            true,
          ),
          document.addEventListener(`keydown`, (e3) => {
            let t3 = e3.target;
            if ((e3.key === `Escape` && (Jt.hidden = true), t3?.id === `nt` && e3.key === `Enter`)) {
              e3.preventDefault();
              let t4 = document.getElementById(`x`);
              t4 && t4.focus();
            } else
              Gt() &&
                (e3.ctrlKey || e3.metaKey) &&
                e3.key === `.` &&
                t3?.closest &&
                t3.closest(`#x`) &&
                (e3.preventDefault(), Xt());
          });
        function nn() {
          let e3 = document.getElementById(`x`);
          if (!e3) return;
          let t3 = getSelection();
          if (!t3) return;
          let n2 = t3.rangeCount && e3.contains(t3.anchorNode) ? t3.getRangeAt(0) : null,
            r3 = [],
            i2 = document.createTreeWalker(e3, NodeFilter.SHOW_TEXT);
          for (let e4; (e4 = i2.nextNode()); ) {
            let t4 = /_{3,}|\+{3,}/g,
              n3;
            for (; (n3 = t4.exec(e4.nodeValue || ``)); ) {
              let t5 = document.createRange();
              t5.setStart(e4, n3.index), t5.setEnd(e4, n3.index + n3[0].length), r3.push(t5);
            }
          }
          if (!r3.length) {
            W(`No hay campos ___ en esta plantilla`);
            return;
          }
          let a3 =
            (n2 && r3.find((e4) => e4.compareBoundaryPoints(Range.START_TO_START, n2) >= +!n2.collapsed)) ||
            r3[0];
          t3.removeAllRanges(), t3.addRange(a3);
        }
        let rn = () => {
            S.s(`plantillas_notes`, z)
              ? Ne()
              : W(`No se pudo guardar la nota en este navegador. Descarga un respaldo ahora.`, 0, 9e3);
          },
          an = [
            {
              id: `fiq-phq9-icaf`,
              title: `Calculadora FIQ, PHQ-9 e ICAF`,
              shortTitle: `FIQ, PHQ-9 e ICAF`,
              cat: `Reumatología y Salud Mental`,
              color: `#0d9488`,
              subtitle: `Cuestionario de Impacto de la Fibromialgia (FIQ), Cribado Depresivo (PHQ-9) e Índice Combinado de Afectación en Fibromialgia (ICAF) con exportación PDF y nota clínica bilingüe (ES / CA).`,
              badges: [`FIQ`, `PHQ-9`, `ICAF`, `PDF`, `ES / CA`],
              builtIn: true,
            },
          ],
          on = S.g(`plantillas_calcs_custom`),
          sn = Array.isArray(on) ? on.filter((e3) => e3 && typeof e3.id == `string` && e3.title) : [],
          cn = [],
          ln = {};
        function un() {
          let e3 = /* @__PURE__ */ new Map();
          sn.forEach((t4) => {
            t4 && t4.id && e3.set(t4.id, t4);
          });
          let t3 = [];
          an.forEach((n2) => {
            let r3 = e3.get(n2.id);
            r3
              ? (t3.push({ ...n2, ...r3, builtIn: true }), e3.delete(n2.id))
              : t3.push({ ...n2, builtIn: true });
          }),
            e3.forEach((e4) => {
              t3.push({
                ...e4,
                color: e4.color || `#0d9488`,
                badges: Array.isArray(e4.badges) && e4.badges.length ? e4.badges : [`WebApp`, `HTML`],
                builtIn: false,
              });
            }),
            (cn = t3);
        }
        un();
        function dn() {
          S.s(`plantillas_calcs_custom`, sn), un(), Ne(), Sr();
        }
        let fn = `<script>(function(){
if(window.__calcBridge)return;window.__calcBridge=1;
var P=window.parent;
function tx(el){return((el&&el.textContent)||"").replace(/^[\\s·•-]+/,"").trim()}
function es(v){return v.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function note(){
var el=document.getElementById("note")||document.querySelector("[data-calc-note], #calc-note, #nota, #resultado, #resumen, #output, .calc-note, .note-output");
var h=el&&el.innerHTML?el.innerHTML.trim():"";
if(!h){var ta=document.querySelector("textarea");if(ta&&ta.value.trim())h=es(ta.value.trim()).replace(/\\n/g,"<br>")}
if(!h){var sel="";try{sel=String(document.getSelection()||"").trim()}catch(e){}if(sel)h=es(sel).replace(/\\n/g,"<br>")}
return h}
window.addEventListener("message",function(e){
if(e.source!==P||!e.data||typeof e.data!=="object"||window.__calcNoteProtocol)return;
var d=e.data;
if(d.type==="GET_NOTE"){
var dt=document.getElementById("dt"),sc=[],L=[["tF","FIQ"],["tP","PHQ-9"],["tI","ICAF"]];
for(var i=0;i<L.length;i++){var v=tx(document.getElementById(L[i][0]));if(v)sc.push(L[i][1]+" "+v)}
P.postMessage({type:"NOTE",id:d.id,html:note(),date:dt&&dt.value?String(dt.value):"",scores:sc},"*");
}else if(d.type==="RESET"){
var b=document.getElementById("qcnew")||document.querySelector("[data-calc-reset]");
if(b&&b.click)b.click();
P.postMessage({type:"RESET_DONE",id:d.id,ok:!!b},"*");
}});
})();<\/script>`;
        function pn(e3) {
          let t3 = /<head(\s[^>]*)?>/i;
          if (t3.test(e3)) return e3.replace(t3, (e4) => e4 + fn);
          let n2 = /<html(\s[^>]*)?>/i;
          if (n2.test(e3)) return e3.replace(n2, (e4) => e4 + fn);
          let r3 = /^\s*<!doctype[^>]*>/i;
          return r3.test(e3) ? e3.replace(r3, (e4) => e4 + fn) : fn + e3;
        }
        function mn(e3) {
          return e3.htmlContent && e3.htmlContent.trim() ? e3.htmlContent : pR[e3.id] || ``;
        }
        function hn(e3) {
          let t3 = mn(e3);
          if (!t3) return `about:blank`;
          let n2 = `${Number(e3.updatedAt) || 1}:${e3.htmlContent ? `u` : `b`}`,
            r3 = ln[e3.id];
          if (r3 && r3.ver === n2) return r3.url;
          if (r3?.url)
            try {
              URL.revokeObjectURL(r3.url);
            } catch {}
          let i2 = new Blob([pn(t3)], { type: `text/html;charset=utf-8` }),
            a3 = URL.createObjectURL(i2);
          return (ln[e3.id] = { ver: n2, url: a3 }), a3;
        }
        let gn = cn[0]?.id || `fiq-phq9-icaf`,
          _n = ``,
          vn = () => F === `calc`,
          yn = `medcard`,
          bn = ``,
          xn = () => F === `cfg` || F === `backup`,
          Sn = () => [
            {
              id: `medcard`,
              cat: `Motor Lingüístico y Vademécum`,
              color: `#4f46e5`,
              title: `💊 Medicamentos asociados (${k.length})`,
              sub: `Selector rápido de fármacos biológicos y sintéticos`,
            },
            {
              id: `startcard`,
              cat: `Motor Lingüístico y Vademécum`,
              color: `#4f46e5`,
              title: `🚀 Bloque de inicio`,
              sub: `Apartado que se carga por defecto al abrir (Plantillas, Notas, Redactar o Calculadoras)`,
            },
            {
              id: `ltcard`,
              cat: `Motor Lingüístico y Vademécum`,
              color: `#4f46e5`,
              title: `🛡️ Corrector 100% Local`,
              sub: `Motor híbrido ES/CA, diccionario médico y banco de pruebas`,
            },
            {
              id: `dircard`,
              cat: `Portabilidad y Almacenamiento`,
              color: `#059669`,
              title: `💾 Carpeta de datos y respaldos`,
              sub: `Respaldo JSON, carpeta local y copias automáticas`,
            },
            {
              id: `statscard`,
              cat: `Analítica y Control de Versiones`,
              color: `#2f6fe4`,
              title: `📊 Estadísticas del corrector`,
              sub: `Correcciones y tiempo ahorrado`,
            },
            {
              id: `vercard`,
              cat: `Analítica y Control de Versiones`,
              color: `#2f6fe4`,
              title: `🕓 Historial de versiones (v${l})`,
              sub: `Registro constante y persistente (${ee.length} versiones)`,
            },
          ],
          Cn = () => (F === `comp` ? `comp` : On() ? `notes` : vn() ? `calc` : xn() ? `cfg` : `tpl`),
          wn = (e3) => /data-img="/.test(e3 || ``),
          Tn = (e3) => Vr({ fmt: `html`, text: e3.html || `` }),
          En = (e3) => {
            let t3 = new Date(e3),
              n2 = /* @__PURE__ */ new Date(),
              r3 = new Date(n2);
            r3.setDate(r3.getDate() - 1);
            let i2 = t3.toLocaleTimeString(`es`, { hour: `2-digit`, minute: `2-digit` }),
              a3 = (e4, t4) => e4.toDateString() === t4.toDateString();
            return a3(t3, n2)
              ? `hoy, ` + i2
              : a3(t3, r3)
                ? `ayer, ` + i2
                : t3.toLocaleDateString(`es`, {
                    day: `numeric`,
                    month: `short`,
                    year: t3.getFullYear() === n2.getFullYear() ? void 0 : `numeric`,
                  }) +
                  `, ` +
                  i2;
          };
        function Dn() {
          let e3 = Br(Se).split(/\s+/).filter(Boolean);
          return z
            .filter((t3) => {
              if (xe === `trash`) return !!t3.tr;
              if (t3.tr) return false;
              if (!e3.length) return true;
              let n2 = Br(t3.title || ``),
                r3 = Br(kn(t3)),
                i2 = Tn(t3).n;
              return e3.every((e4) => n2.includes(e4) || r3.includes(e4) || i2.includes(e4));
            })
            .sort(xe === `trash` ? (e4, t3) => t3.tr - e4.tr : An);
        }
        let On = () => F === `notes` || F === `nren` || F === `ncdel`,
          kn = (e3) => Ye(e3.cat) || r2,
          An = (e3, t3) =>
            (e3.o ?? 1e9) - (t3.o ?? 1e9) || a2(e3.title || `￿`, t3.title || `￿`) || t3.c - e3.c,
          jn = (e3, t3) => {
            let n2 = kn(e3);
            return n2 === t3 || n2.startsWith(t3 + ` / `);
          },
          Mn = () => [...new Set(z.filter((e3) => !e3.tr).map(kn))].filter((e3) => e3 !== r2).sort(a2),
          Fn = () => {
            S.s(`plantillas_ncolors`, Oe), Ne();
          },
          Ln = () => {
            let e3 = JSON.stringify({ n: z, nc: Oe });
            Ae[Ae.length - 1] !== e3 && (Ae.push(e3), Ae.length > 20 && Ae.shift());
          },
          Rn = () => {
            let e3 = z.filter((e4) => !e4.tr).sort((e4, t3) => t3.u - e4.u);
            return e3.length ? e3[0].id : null;
          };
        // Fila de una plantilla en la barra lateral.
        function filaPlantilla(plantilla, organizando) {
          const titulos = {
            "✎": `Editar`,
            "🗑": `Mover a la papelera`,
            "★": `Quitar de favoritas`,
            "☆": `Marcar como favorita`,
          };
          const boton = (accion, icono) =>
            `<button class="ic" title="${titulos[icono]}" aria-label="${titulos[icono]}" data-a="${accion}" data-id="${f2(plantilla.id)}">${icono}</button>`;
          return `<div class="rw${plantilla.id === P && (F === `view` || F === `edit`) ? ` on` : ``}">${organizando ? `<span class="gr" draggable="true" title="Arrastrar para mover" aria-hidden="true">⠿</span>` : ``}<button class="it" data-a="open" data-id="${plantilla.id}">${f2(plantilla.title)}</button>${organizando ? `<span class="ctl">${boton(`edt`, `✎`)}${boton(`del2`, `🗑`)}</span>` : ``}${boton(`fav`, plantilla.fav ? `★` : `☆`)}</div>`;
        }
        // Fila de una nota en la barra lateral.
        function filaNota(nota, organizando) {
          const titulos = {
            "🗑": `Mover a la papelera`,
            "★": `Quitar de favoritas`,
            "☆": `Marcar como favorita`,
          };
          const boton = (accion, icono) =>
            `<button class="ic" title="${titulos[icono]}" aria-label="${titulos[icono]}" data-a="${accion}" data-id="${f2(nota.id)}">${icono}</button>`;
          return `<div class="rw${nota.id === B ? ` on` : ``}">${organizando ? `<span class="gr" draggable="true" title="Arrastrar para mover" aria-hidden="true">⠿</span>` : ``}<button class="it" data-a="nopen" data-id="${nota.id}">${f2(nota.title) || `Sin título`}</button>${organizando ? `<span class="ctl">${boton(`ntrash`, `🗑`)}</span>` : ``}${boton(`npin`, nota.pin ? `★` : `☆`)}</div>`;
        }
        const TEXTOS_PLANTILLAS = {
          deTodas: `todas las plantillas`,
          unidad: `plantilla`,
          borrar: `Mover también las plantillas a la papelera`,
        };
        const TEXTOS_NOTAS = {
          deTodas: `todas las notas`,
          unidad: `nota`,
          borrar: `Mover también las notas a la papelera`,
        };
        // ── Organizador común de categorías (src/organizador/organizador.js) ──
        const organizadorPlantillas = crearOrganizador({
          colores: () => R,
          guardarColores: Fe,
          copiaDeshacer: () => U(),
          categoriaDe: Xe,
          sinCategoria: r2,
          ordenar: c,
          comparar: a2,
          escapar: f2,
          claveAbierta: (ruta) => ruta,
          estaAbierta: (clave) => !Ke.has(clave),
          acciones: { color: `catcol`, quitarColor: `catcolx`, renombrar: `catren`, eliminar: `catdel` },
          fila: (plantilla, organizando) => filaPlantilla(plantilla, organizando),
        });
        const organizadorNotas = crearOrganizador({
          colores: () => Oe,
          guardarColores: Fn,
          copiaDeshacer: Ln,
          categoriaDe: kn,
          sinCategoria: r2,
          ordenar: An,
          comparar: a2,
          escapar: f2,
          claveAbierta: (ruta) => `n:` + ruta,
          estaAbierta: (clave) => !!Se || !Ke.has(clave),
          acciones: { color: `ncatcol`, quitarColor: `ncatcolx`, renombrar: `ncatren`, eliminar: `ncatdel` },
          fila: (nota, organizando) => filaNota(nota, organizando),
        });
        function zn() {
          let e3 = z.find((e4) => e4.id === B),
            t3 = document.getElementById(`x`),
            n2 = document.getElementById(`nt`);
          if (!e3 || !t3 || !n2 || e3.tr || F !== `notes`) return;
          let r3 = st(t3.innerHTML),
            i2 = n2.value.trim();
          if (r3 === e3.html && i2 === e3.title) return;
          (e3.html = r3), (e3.title = i2), (e3.u = Date.now()), rn();
          let a3 = document.getElementById(`nstat`);
          a3 && (a3.textContent = `Creada ` + En(e3.c) + ` · Guardada ` + En(e3.u)), mi();
        }
        let Bn = () => {
            Ce && (clearTimeout(Ce), (Ce = null), zn());
          },
          Vn = () => {
            clearTimeout(Ce),
              (Ce = setTimeout(() => {
                (Ce = null), zn();
              }, 700));
            let e3 = document.getElementById(`nstat`);
            e3 && (e3.textContent = `Guardando…`);
          },
          Hn = (e3) => !e3.title && !Tn(e3).s && !wn(e3.html);
        function Un(e3) {
          Bn();
          let t3 = z.find((e4) => e4.id === B);
          t3 && t3.id !== e3 && !t3.tr && Hn(t3) && ((z = z.filter((e4) => e4 !== t3)), rn()), (B = e3);
        }
        function Wn() {
          let e3 = document.getElementById(`sidebody`);
          if (!e3) return;
          let t3 = Dn(),
            n2 = z.filter((e4) => e4.tr).length,
            s2 = filaNota;
          if (xe === `trash`) {
            e3.innerHTML =
              `<div class="sbtop"><div class="sh"><b>Papelera</b><span class="mu">${n2}</span></div><div class="bar"><button data-a="nfil" data-c="all">← Notas</button>${n2 ? `<button class="dg" data-a="nempty">Vaciar</button>` : ``}</div></div>` +
              (t3
                .map(
                  (e4) =>
                    `<div class="rw${e4.id === B ? ` on` : ``}"><button class="it" data-a="nopen" data-id="${e4.id}">${f2(e4.title) || `Sin título`}</button></div>`,
                )
                .join(``) || `<p class="mu" style="margin:16px 6px">La papelera está vacía.</p>`);
            return;
          }
          let d2 = t3.filter((e4) => e4.pin).sort(An);
          e3.innerHTML =
            `<div class="sbtop"><div class="sh"><b>Todas las notas</b><span class="mu">${z.filter((e4) => !e4.tr).length}</span></div><div class="bar"><button class="pr" data-a="nnew">+ Nueva nota</button><button data-a="norg">${Ee ? `Listo` : `Organizar`}</button></div></div>` +
            (d2.length ? `<div class="sx">★ Favoritas</div>` + d2.map((e4) => s2(e4, false)).join(``) : ``) +
            (organizadorNotas.pintarArbol(t3, Ee) ||
              `<p class="mu" style="margin:16px 6px">${Se ? `Ninguna nota coincide con la búsqueda.` : `Todavía no hay notas.`}</p>`) +
            (n2
              ? `<div class="bar" style="margin:14px 4px 4px"><button class="gh" data-a="nfil" data-c="trash">🗑 Papelera (${n2})</button></div>`
              : ``);
        }
        let Gn = (e3, t3, n2, r3) =>
          `<button class="hb${r3 ? ` on` : ``}" data-a="${e3}" title="${n2}" aria-label="${n2}"${r3 === void 0 ? `` : ` aria-pressed="${!!r3}"`}><svg viewBox="0 0 24 24" aria-hidden="true">${vt[t3]}</svg></button>`;
        function Kn(e3) {
          let t3 = z.find((e4) => e4.id === B);
          if (!t3) {
            e3.innerHTML = `<div class="empty"><h2>Notas clínicas</h2><p class="mu">Captura apuntes clínicos, protocolos e imágenes organizados por categorías, igual que las plantillas. Todo se almacena localmente en tu navegador.</p><div class="bar" style="justify-content:center"><button class="pr" data-a="nnew">+ Nueva nota</button></div></div>`;
            return;
          }
          let n2 = !!t3.tr;
          if (
            ((e3.innerHTML =
              (n2
                ? `<div class="note"><b>Esta nota está en la papelera.</b><div class="bar" style="margin-top:6px"><button class="pr" data-a="nrest">Restaurar</button><button class="dg" data-a="nkill">Eliminar definitivamente</button></div></div>`
                : ``) +
              `<div class="nhead"><span id="nstat">Creada ${En(t3.c)} · Guardada ${En(t3.u)}</span><span class="grow"></span>${
                n2
                  ? `<span class="mu">${f2(kn(t3))}</span>`
                  : `<input id="ncat" class="ncat" list="ncl" placeholder="Categoría (usa / para subcategorías)" value="${f2(t3.cat || ``)}" aria-label="Categoría de la nota" autocomplete="off"><datalist id="ncl">${Mn()
                      .map((e4) => `<option value="${f2(e4)}">`)
                      .join(``)}</datalist>`
              }${n2 ? `` : Gn(`npin`, `star`, t3.pin ? `Quitar de favoritas` : `Marcar como favorita`, t3.pin) + Gn(`ntrash`, `deltbl`, `Mover a la papelera`)}</div>
          <input id="nt" class="ntitle" placeholder="Título" value="${f2(t3.title)}"${n2 ? ` readonly` : ``} maxlength="200" aria-label="Título de la nota">
          
          <div class="editor flat">${n2 ? `` : xt(St(), true)}<div id="x" class="ed"${n2 ? `` : ` contenteditable="true"`} spellcheck="false" lang="${K.lang === `ca` ? `ca` : `es`}" role="textbox" aria-multiline="true" aria-label="Contenido de la nota" data-ph="Escribe aquí…">${st(t3.html)}</div></div>${n2 ? `` : `${pistaEditorFarmacos()}`}<div id="ltsum"></div>`),
            qn(e3),
            n2 || (Vt(), setTimeout(() => Kt(), 25)),
            Te)
          ) {
            let e4 = document.getElementById(Te);
            e4 && e4.focus(), (Te = null);
          }
        }
        async function qn(e3) {
          await Promise.all(
            [...e3.querySelectorAll(`img[data-img]`)].map(async (e4) => {
              let t3 = e4;
              t3.draggable = false;
              let n2 = parseInt(t3.dataset.w || `0`, 10),
                r3 = parseInt(t3.dataset.h || `0`, 10);
              n2 > 24 && ((t3.style.width = n2 + `px`), (t3.style.height = r3 > 24 ? r3 + `px` : `auto`));
              let i2 = t3.dataset.img || ``;
              if (ke[i2]) {
                t3.src = ke[i2];
                return;
              }
              let a3 = await y2(i2);
              a3 && a3.blob
                ? ((ke[i2] = URL.createObjectURL(a3.blob)), (t3.src = ke[i2]))
                : (t3.alt = `Imagen no disponible`);
            }),
          );
        }
        let J = null,
          Jn = null,
          Yn = document.getElementById(`img-resizer`);
        Yn ||
          ((Yn = document.createElement(`div`)),
          (Yn.id = `img-resizer`),
          (Yn.hidden = true),
          document.body.appendChild(Yn)),
          (Yn.innerHTML = `
        <div class="img-rh img-rh-nw" data-corner="nw" title="Arrastra desde cualquier esquina para cambiar el tamaño (Shift = libre)"></div>
        <div class="img-rh img-rh-ne" data-corner="ne" title="Arrastra desde cualquier esquina para cambiar el tamaño (Shift = libre)"></div>
        <div class="img-rh img-rh-sw" data-corner="sw" title="Arrastra desde cualquier esquina para cambiar el tamaño (Shift = libre)"></div>
        <div class="img-rh img-rh-se" data-corner="se" title="Arrastra desde cualquier esquina para cambiar el tamaño (Shift = libre)"></div>
        <div class="img-rz-bar">
          <span class="img-rz-dim" id="img-rz-dim">0 × 0 px</span>
          <button type="button" class="img-rz-btn" data-rz="25" title="Ajustar al 25% del ancho del editor">25%</button>
          <button type="button" class="img-rz-btn" data-rz="50" title="Ajustar al 50% del ancho del editor">50%</button>
          <button type="button" class="img-rz-btn" data-rz="75" title="Ajustar al 75% del ancho del editor">75%</button>
          <button type="button" class="img-rz-btn" data-rz="100" title="Ajustar al 100% del ancho del editor">100%</button>
          <button type="button" class="img-rz-btn" data-rz="orig" title="Restablecer tamaño original de la imagen">↺</button>
          <button type="button" class="img-rz-btn dg" data-rz="del" title="Eliminar imagen seleccionada (Supr)">🗑</button>
        </div>
      `);
        function Xn() {
          document
            .querySelectorAll(`.ed img.img-selected`)
            .forEach((e3) => e3.classList.remove(`img-selected`)),
            (J = null),
            Yn && ((Yn.hidden = true), Yn.classList.remove(`is-dragging`));
        }
        function Zn() {
          if (
            !J ||
            !Yn ||
            !document.body.contains(J) ||
            F !== `notes` ||
            !J.closest(`#x[contenteditable="true"]`)
          ) {
            Xn();
            return;
          }
          let e3 = J.getBoundingClientRect();
          if (e3.width < 4 || e3.height < 4 || e3.bottom < 0 || e3.top > window.innerHeight) {
            Yn.hidden = true;
            return;
          }
          (Yn.hidden = false),
            (Yn.style.left = Math.round(e3.left) + `px`),
            (Yn.style.top = Math.round(e3.top) + `px`),
            (Yn.style.width = Math.round(e3.width) + `px`),
            (Yn.style.height = Math.round(e3.height) + `px`);
          let t3 = document.getElementById(`img-rz-dim`);
          t3 && (t3.textContent = `${Math.round(e3.width)} × ${Math.round(e3.height)} px`);
        }
        function Qn(e3) {
          document
            .querySelectorAll(`.ed img.img-selected`)
            .forEach((e4) => e4.classList.remove(`img-selected`)),
            (J = e3),
            J && Yn
              ? (J.classList.add(`img-selected`),
                eR(Yn, N),
                Zn(),
                J.complete || J.addEventListener(`load`, Zn, { once: true }))
              : Yn && (Yn.hidden = true);
        }
        Yn.addEventListener(`pointerdown`, (e3) => {
          let t3 = e3.target,
            n2 = t3?.closest(`.img-rh`);
          if (n2 && J && Yn) {
            e3.preventDefault(), e3.stopPropagation();
            let t4 = n2.dataset.corner || `se`,
              r4 = J.getBoundingClientRect(),
              i2 = J.closest(`#x`),
              a3 = Math.max(120, i2 ? i2.clientWidth - 8 : window.innerWidth - 60),
              o2 =
                J.naturalWidth && J.naturalHeight
                  ? J.naturalWidth / J.naturalHeight
                  : r4.width / Math.max(1, r4.height);
            (Jn = {
              corner: t4,
              startX: e3.clientX,
              startY: e3.clientY,
              startW: r4.width,
              startH: r4.height,
              aspect: o2 || 1,
              maxW: a3,
            }),
              Yn.classList.add(`is-dragging`),
              n2.classList.add(`active-corner`);
            try {
              n2.setPointerCapture(e3.pointerId);
            } catch {}
            return;
          }
          let r3 = t3?.closest(`[data-rz]`);
          if (r3 && J) {
            e3.preventDefault(), e3.stopPropagation();
            let t4 = r3.dataset.rz || ``;
            if (t4 === `del`) {
              let e4 = J;
              Xn(), e4.remove(), Vn(), W(`Imagen eliminada`);
              return;
            }
            if (t4 === `orig`) {
              J.removeAttribute(`data-w`),
                J.removeAttribute(`data-h`),
                (J.style.width = ``),
                (J.style.height = ``),
                Zn(),
                Vn();
              return;
            }
            let n3 = parseInt(t4, 10);
            if (n3 > 0) {
              let e4 = J.closest(`#x`),
                t5 = Math.max(160, e4 ? e4.clientWidth - 8 : 680),
                r4 = J.getBoundingClientRect(),
                i2 =
                  J.naturalWidth && J.naturalHeight
                    ? J.naturalWidth / J.naturalHeight
                    : r4.width / Math.max(1, r4.height),
                a3 = Math.round(Math.max(48, (t5 * n3) / 100)),
                o2 = Math.round(Math.max(36, a3 / (i2 || 1)));
              (J.style.width = a3 + `px`),
                (J.style.height = o2 + `px`),
                J.setAttribute(`data-w`, String(a3)),
                J.setAttribute(`data-h`, String(o2)),
                Zn(),
                Vn();
            }
          }
        }),
          document.addEventListener(`pointermove`, (e3) => {
            if (!Jn || !J) return;
            e3.preventDefault();
            let t3 = (Jn.corner.includes(`e`) ? 1 : -1) * (e3.clientX - Jn.startX),
              n2 = (Jn.corner.includes(`s`) ? 1 : -1) * (e3.clientY - Jn.startY),
              r3,
              i2;
            if (e3.shiftKey)
              (r3 = Math.round(Math.min(Jn.maxW, Math.max(48, Jn.startW + t3)))),
                (i2 = Math.round(Math.max(36, Jn.startH + n2)));
            else {
              let e4 = Math.abs(t3) >= Math.abs(n2 * Jn.aspect) ? t3 : n2 * Jn.aspect;
              (r3 = Math.round(Math.min(Jn.maxW, Math.max(48, Jn.startW + e4)))),
                (i2 = Math.round(Math.max(36, r3 / Jn.aspect)));
            }
            (J.style.width = r3 + `px`),
              (J.style.height = i2 + `px`),
              J.setAttribute(`data-w`, String(r3)),
              J.setAttribute(`data-h`, String(i2)),
              Zn();
          });
        let $n = () => {
          Jn &&
            ((Jn = null),
            Yn &&
              (Yn.classList.remove(`is-dragging`),
              Yn.querySelectorAll(`.img-rh.active-corner`).forEach((e3) =>
                e3.classList.remove(`active-corner`),
              )),
            Zn(),
            Vn());
        };
        document.addEventListener(`pointerup`, $n),
          document.addEventListener(`pointercancel`, $n),
          document.addEventListener(
            `pointerdown`,
            (e3) => {
              if (F !== `notes`) {
                J && Xn();
                return;
              }
              let t3 = e3.target;
              if (!t3 || t3.closest(`#img-resizer`)) return;
              let n2 = t3.closest(`#x[contenteditable="true"] img[data-img]`);
              n2 ? Qn(n2) : J && Xn();
            },
            true,
          ),
          document.addEventListener(`keydown`, (e3) => {
            if (J && !Jn && F === `notes` && (e3.key === `Delete` || e3.key === `Backspace`)) {
              e3.preventDefault();
              let t3 = J;
              Xn(), t3.remove(), Vn(), W(`Imagen eliminada`);
            } else J && e3.key === `Escape` && Xn();
          }),
          window.addEventListener(
            `scroll`,
            () => {
              J && Zn();
            },
            true,
          ),
          window.addEventListener(`resize`, () => {
            J && Zn();
          });
        let er = document.getElementById(`a4-print-stage`);
        er ||
          ((er = document.createElement(`div`)),
          (er.id = `a4-print-stage`),
          (er.innerHTML = `<div id="a4-print-sheet"></div>`),
          document.body.appendChild(er));
        function tr() {
          if ((Bn(), Xn(), !er)) return 1;
          let e3 = document.getElementById(`a4-print-sheet`);
          if (!e3) return 1;
          let t3 = z.find((e4) => e4.id === B),
            n2 = document.getElementById(`nt`),
            r3 = document.getElementById(`ncat`),
            i2 = document.getElementById(`x`),
            a3 = (n2 ? n2.value : t3?.title || ``).trim(),
            o2 = (r3 ? r3.value : t3?.cat || ``).trim(),
            s2 = i2 ? i2.innerHTML : t3 ? st(t3.html) : ``,
            c2 =
              a3 || o2
                ? `<div class="a4-head">${a3 ? `<h1 class="a4-title">${f2(a3)}</h1>` : `<span></span>`}${o2 ? `<span class="a4-cat">${f2(o2)}</span>` : ``}</div>`
                : ``;
          if (
            ((e3.style.transform = ``),
            (e3.style.transformOrigin = ``),
            (e3.style.width = `100%`),
            (e3.innerHTML = `${c2}<div class="a4-body">${s2}</div>`),
            i2)
          ) {
            let t4 = i2.querySelectorAll(`img[data-img]`);
            e3.querySelectorAll(`img[data-img]`).forEach((e4, n3) => {
              let r4 = t4[n3],
                i3 = e4.dataset.img || ``;
              r4 && r4.src ? (e4.src = r4.src) : ke[i3] && (e4.src = ke[i3]);
              let a4 = parseInt(e4.dataset.w || r4?.dataset.w || `0`, 10),
                o3 = parseInt(e4.dataset.h || r4?.dataset.h || `0`, 10);
              a4 > 24 && ((e4.style.width = a4 + `px`), (e4.style.height = o3 > 24 ? o3 + `px` : `auto`));
            });
          }
          er.classList.add(`measuring`);
          let l2 = Math.max(718, e3.scrollWidth),
            u2 = Math.max(1, e3.scrollHeight),
            d2 = Math.min(1, 718 / l2, 1036 / u2);
          return (
            d2 < 0.995 &&
              ((e3.style.transform = `scale(${d2.toFixed(4)})`),
              (e3.style.transformOrigin = `top left`),
              (e3.style.width = `${(100 / d2).toFixed(2)}%`)),
            er.classList.remove(`measuring`),
            document.body.classList.add(`printing-a4`),
            d2
          );
        }
        function nr() {
          tr(),
            W(`Preparando impresión en 1 página DIN A4 vertical…`),
            setTimeout(() => {
              window.print();
            }, 60);
        }
        window.addEventListener(`beforeprint`, () => {
          F === `notes` && !document.body.classList.contains(`printing-a4`) && tr();
        }),
          window.addEventListener(`afterprint`, () => {
            document.body.classList.remove(`printing-a4`);
          }),
          document.addEventListener(`keydown`, (e3) => {
            (e3.ctrlKey || e3.metaKey) &&
              e3.key.toLowerCase() === `p` &&
              F === `notes` &&
              (e3.preventDefault(), nr());
          });
        async function rr(e3) {
          let t3 = await createImageBitmap(e3, { imageOrientation: `from-image` }),
            n2 = Math.min(1, 1600 / Math.max(t3.width, t3.height)),
            r3 = Math.round(t3.width * n2),
            i2 = Math.round(t3.height * n2),
            a3 = document.createElement(`canvas`);
          (a3.width = r3),
            (a3.height = i2),
            a3.getContext(`2d`)?.drawImage(t3, 0, 0, r3, i2),
            t3.close && t3.close();
          let o2 = a3.toDataURL(`image/webp`).startsWith(`data:image/webp`) ? `image/webp` : `image/jpeg`;
          return { blob: await new Promise((e4) => a3.toBlob(e4, o2, 0.85)), w: r3, h: i2 };
        }
        async function ir(e3) {
          if (!p) {
            W(`Las imágenes necesitan que el navegador permita IndexedDB.`);
            return;
          }
          let t3 = document.getElementById(`x`);
          if (!t3 || t3.getAttribute(`contenteditable`) !== `true`) return;
          let n2 = [...e3].filter((e4) => /^image\//.test(e4.type) && e4.size < 4e7);
          if (!n2.length) {
            W(`Solo se pueden insertar imágenes.`);
            return;
          }
          let r3 = ``,
            i2 = ``;
          for (let e4 of n2)
            try {
              let t4 = await rr(e4);
              if (!t4.blob) continue;
              let n3 = w();
              (i2 = n3),
                await v2(n3, { blob: t4.blob, w: t4.w, h: t4.h, ts: Date.now() }),
                (ke[n3] = URL.createObjectURL(t4.blob)),
                (r3 += `<img data-img="${n3}" src="${ke[n3]}" draggable="false" alt="">`);
            } catch {
              W(`No se pudo procesar una imagen`);
            }
          if (!r3) return;
          t3.focus();
          let a3 = getSelection();
          if (
            (a3 &&
              (we && t3.contains(we.startContainer)
                ? (a3.removeAllRanges(), a3.addRange(we))
                : (a3.selectAllChildren(t3), a3.collapseToEnd())),
            (we = null),
            document.execCommand(`insertHTML`, false, r3),
            Vn(),
            i2)
          ) {
            let e4 = t3.querySelector(`img[data-img="${i2}"]`);
            e4 && ((e4.draggable = false), setTimeout(() => Qn(e4), 30));
          }
        }
        async function ar() {
          if (!p) return;
          let e3 = await _(`readonly`, (e4) => e4.getAllKeys());
          if (!Array.isArray(e3)) return;
          let t3 = /* @__PURE__ */ new Set();
          z.forEach((e4) => (e4.html || ``).replace(/data-img="([\w-]+)"/g, (e5, n2) => (t3.add(n2), ``)));
          for (let n2 of e3) t3.has(String(n2)) || (await b2(String(n2)));
        }
        let or = (e3) =>
          new Promise((t3) => {
            let n2 = new FileReader();
            (n2.onload = () => t3(String(n2.result))), n2.readAsDataURL(e3);
          });
        async function sr() {
          let e3 = JSON.parse(et()),
            t3 = /* @__PURE__ */ new Set(),
            n2 = {};
          z.forEach((e4) => (e4.html || ``).replace(/data-img="([\w-]+)"/g, (e5, n3) => (t3.add(n3), ``)));
          for (let e4 of t3) {
            let t4 = await y2(e4);
            t4 && t4.blob && (n2[e4] = { w: t4.w, h: t4.h, data: await or(t4.blob) });
          }
          return Object.keys(n2).length && (e3.imagenes = n2), JSON.stringify(e3);
        }
        async function cr(e3) {
          if (p) {
            for (let t3 of Object.keys(e3)) {
              let n2 = e3[t3];
              if (T(t3) && n2 && typeof n2.data == `string` && /^data:image\//.test(n2.data))
                try {
                  let e4 = await (await fetch(n2.data)).blob();
                  await v2(t3, { blob: e4, w: +n2.w || 0, h: +n2.h || 0, ts: Date.now() }), delete ke[t3];
                } catch {}
            }
            Ci();
          }
        }
        let lr = typeof window.showDirectoryPicker == `function`,
          ur = (lr && p && S.g(`plantillas_dir`)) || null,
          dr = !!S.g(`plantillas_dirauto`),
          fr = null,
          pr = ``,
          mr = null,
          hr = (e3) =>
            e3 < 1024
              ? e3 + ` B`
              : e3 < 1048576
                ? (e3 / 1024).toLocaleString(`es`, { maximumFractionDigits: 1 }) + ` KB`
                : e3 < 1073741824
                  ? (e3 / 1048576).toLocaleString(`es`, { maximumFractionDigits: 1 }) + ` MB`
                  : (e3 / 1073741824).toLocaleString(`es`, { maximumFractionDigits: 2 }) + ` GB`,
          gr = () => {
            let e3 = document.getElementById(`dst`);
            e3 && (e3.textContent = pr);
          };
        async function _r(e3) {
          if (!ur) return false;
          let t3 = { mode: `readwrite` };
          try {
            if (
              (await ur.queryPermission(t3)) === `granted` ||
              (e3 && (await ur.requestPermission(t3)) === `granted`)
            )
              return true;
          } catch {}
          return false;
        }
        function vr() {
          let e3 = navigator.userAgent || ``,
            t3 = !!(
              (navigator.userAgentData && navigator.userAgentData.mobile) ||
              /Android|iPhone|iPad|iPod|Mobile/i.test(e3)
            ),
            n2 = window.top !== window,
            r3 = `Detalles técnicos: protocolo ${location.protocol}, contexto seguro: ${window.isSecureContext ? `sí` : `no`}, dentro de otra página: ${n2 ? `sí` : `no`}, móvil o tablet: ${t3 ? `sí` : `no`}.`,
            i2;
          return (
            (i2 = window.isSecureContext
              ? t3
                ? `El navegador en móvil o tablet no permite elegir carpetas directamente. Usa un ordenador o exporta el archivo de respaldo.`
                : n2
                  ? `La página está ejecutándose en una vista previa incrustada y el navegador bloquea el selector de carpetas locales por seguridad. Usa Exportar respaldo JSON.`
                  : `El navegador actual no ofrece la File System Access API. Usa Exportar respaldo JSON.`
              : `La página está abierta por http:// en una dirección que el navegador no considera segura. Ábrela como archivo local, desde localhost o por https://.`),
            { why: i2, det: r3 }
          );
        }
        async function yr() {
          try {
            let e3 = { id: `plantillas`, mode: `readwrite` };
            try {
              e3.startIn = `documents`;
            } catch {}
            let t3 = await window.showDirectoryPicker(e3);
            (ur = t3), p && S.s(`plantillas_dir`, t3), (pr = `Carpeta conectada.`), Ci();
          } catch (e3) {
            if (e3 && e3.name === `AbortError`) return;
            W(
              e3 && e3.name === `SecurityError`
                ? `El navegador no deja elegir carpetas desde una página incrustada. Exporta un respaldo JSON.`
                : `No se pudo abrir la carpeta (` + ((e3 && e3.name) || `error`) + `).`,
              0,
              9e3,
            );
          }
        }
        async function br(e3) {
          if (ur) {
            if (!(await _r(!e3)))
              (pr = `Carpeta desconectada: pulsa Exportar para darle permiso de nuevo.`),
                gr(),
                e3 || W(`Sin permiso para escribir en la carpeta`);
            else
              try {
                let t3 = /* @__PURE__ */ new Set(),
                  n2 = {};
                z.forEach((e4) =>
                  (e4.html || ``).replace(/data-img="([\w-]+)"/g, (e5, n3) => (t3.add(n3), ``)),
                );
                let r3 = null;
                t3.size && p && (r3 = await ur.getDirectoryHandle(`imagenes`, { create: true }));
                let i2 = /* @__PURE__ */ new Set();
                if (r3) for await (let [e4] of r3.entries()) i2.add(e4);
                for (let e4 of t3) {
                  let t4 = await y2(e4);
                  if (!t4 || !t4.blob) continue;
                  let a4 =
                    e4 +
                    `.` +
                    (/webp/.test(t4.blob.type) ? `webp` : /png/.test(t4.blob.type) ? `png` : `jpg`);
                  if (((n2[e4] = { f: a4, w: t4.w, h: t4.h, t: t4.blob.type }), !i2.has(a4))) {
                    let e5 = await (await r3.getFileHandle(a4, { create: true })).createWritable();
                    await e5.write(t4.blob), await e5.close();
                  }
                }
                let a3 = JSON.parse(et());
                a3.carpeta_imagenes = n2;
                let o2 = await (
                  await ur.getFileHandle(`plantillas-clinicas.json`, { create: true })
                ).createWritable();
                await o2.write(JSON.stringify(a3)),
                  await o2.close(),
                  S.s(`plantillas_lb`, Date.now()),
                  (pr = `Última exportación: ` + En(Date.now()) + `.`),
                  gr(),
                  e3 || W(`Exportado a la carpeta`),
                  Cr();
              } catch (t3) {
                (pr = `No se pudo escribir en la carpeta (` + ((t3 && t3.name) || `error`) + `).`),
                  gr(),
                  e3 || W(`No se pudo exportar a la carpeta`);
              }
          }
        }
        async function xr() {
          if (!(await _r(true))) {
            W(`Sin permiso para leer la carpeta`);
            return;
          }
          let e3;
          try {
            e3 = await (await (await ur.getFileHandle(`plantillas-clinicas.json`)).getFile()).text();
          } catch {
            W(`Todavía no hay ningún respaldo en esta carpeta`);
            return;
          }
          try {
            let t3 = JSON.parse(e3),
              n2 = wi(e3);
            if (t3.carpeta_imagenes && p) {
              let e4 = null;
              try {
                e4 = await ur.getDirectoryHandle(`imagenes`);
              } catch {}
              if (e4)
                for (let n3 of Object.keys(t3.carpeta_imagenes)) {
                  if (!T(n3)) continue;
                  let r3 = await y2(n3);
                  if (r3 && r3.blob) continue;
                  let i2 = t3.carpeta_imagenes[n3];
                  try {
                    let t4 = await (await e4.getFileHandle(i2.f)).getFile();
                    await v2(n3, {
                      blob: t4.slice(0, t4.size, i2.t || t4.type),
                      w: +i2.w || 0,
                      h: +i2.h || 0,
                      ts: Date.now(),
                    }),
                      delete ke[n3];
                  } catch {}
                }
            }
            (F = `cfg`), Ci(), W(`Importado de la carpeta: ` + n2, 1);
          } catch {
            W(`El archivo de la carpeta no es un respaldo válido`);
          }
        }
        function Sr() {
          dr && ur && (clearTimeout(fr), (fr = setTimeout(() => br(true), 4e3)));
        }
        async function Cr() {
          let e3 = document.getElementById(`spc`);
          if (!e3) return;
          let t3 = new Blob([et()]).size,
            n2 = 0,
            r3 = 0;
          p &&
            (await new Promise((e4) => {
              try {
                let t4 = p.transaction(`img`).objectStore(`img`).openCursor();
                (t4.onsuccess = () => {
                  let i3 = t4.result;
                  i3
                    ? ((n2 += i3.value && i3.value.blob ? i3.value.blob.size : 0), r3++, i3.continue())
                    : e4();
                }),
                  (t4.onerror = () => e4());
              } catch {
                e4();
              }
            }));
          let i2 = null;
          try {
            i2 = await navigator.storage.estimate();
          } catch {}
          let a3 = null;
          if (ur && (await _r(false)))
            try {
              a3 = 0;
              for await (let [e4, t4] of ur.entries())
                if (t4.kind === `file`) a3 += (await t4.getFile()).size;
                else if (e4 === `imagenes`)
                  for await (let [, e5] of t4.entries())
                    e5.kind === `file` && (a3 += (await e5.getFile()).size);
            } catch {
              a3 = null;
            }
          document.getElementById(`spc`) &&
            (e3.innerHTML =
              `<b>Espacio local ocupado</b><br>En este navegador: <b>${hr(t3 + n2)}</b> (texto de plantillas y notas ${hr(t3)} · ${r3} ${r3 === 1 ? `imagen` : `imágenes`}, ${hr(n2)})` +
              (i2 && i2.quota
                ? `<br>Cuota local del navegador: ${hr(i2.usage || 0)} de ${hr(i2.quota)}.`
                : ``) +
              (ur
                ? `<br>En la carpeta «${f2(ur.name)}»: <b>${a3 === null ? `sin permiso para leerla ahora` : hr(a3)}</b>`
                : ``) +
              // Aviso de privacidad: en Chrome, todas las páginas abiertas desde el disco (file://)
              // comparten el mismo almacenamiento, así que otro HTML local podría leer estos datos.
              (location.protocol === `file:`
                ? `<br><span class="mu">🔒 La app está abierta desde un archivo del ordenador. En Chrome, otras páginas HTML que abras desde el disco comparten este almacenamiento y podrían leer tus datos: usa un perfil de Chrome solo para esta app y no abras archivos HTML de origen desconocido en él.</span>`
                : ``)),
            eR(e3, N);
        }
        function wr() {
          let e3 = ee[0],
            t3 = ee
              .slice(1)
              .map(
                (e4) =>
                  `<li><b>v${f2(e4.version)}</b> <span class="mu">(${f2(e4.date)})</span> — ${f2(e4.title)}</li>`,
              )
              .join(``);
          return `
          <details class="ver-hist-details" id="vermaster">
            <summary class="ver-compact-sum">
              <div class="ver-compact-main">
                <span class="ver-compact-lbl">Historial de versiones</span>
                <span class="ver-pill on">v${f2(e3 ? e3.version : l)}</span>
                ${e3?.date ? `<span class="ver-date">${f2(e3.date)}</span>` : ``}
                <span class="ver-compact-title">${f2(e3 ? e3.title : ``)}</span>
              </div>
              <span class="ver-hist-tag" title="Desplegar historial de versiones anteriores">Historial</span>
            </summary>
            <ul class="ver-text-list">
              ${t3}
            </ul>
          </details>
        `;
        }
        function Tr(e3) {
          let t3 = O.map(
            (e4, t4) =>
              `<div class="row" style="align-items:center"><span style="flex:1">${f2(e4.d)} · ${f2(e4.n)} plantillas</span><button data-a="rest" data-i="${t4}">Restaurar</button></div>`,
          )
            .reverse()
            .join(``);
          if (
            ((e3.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px"><h2 class="sec" style="margin:0">Configuración</h2><span class="ver-pill on" title="Versión activa y persistente">Versión activa: v${f2(l)}</span></div>
        <div class="chips" style="margin:0 0 16px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="chip${yn === `medcard` ? ` on` : ``}" data-a="scrollto" data-target="medcard" style="font-weight:600">💊 Medicamentos (${k.length})</button>
          <button class="chip${yn === `startcard` ? ` on` : ``}" data-a="scrollto" data-target="startcard">🚀 Bloque de inicio</button>
          <button class="chip${yn === `ltcard` ? ` on` : ``}" data-a="scrollto" data-target="ltcard">Corrector 100% Local</button>
          <button class="chip${yn === `dircard` ? ` on` : ``}" data-a="scrollto" data-target="dircard">Carpeta de datos y respaldos</button>
          <button class="chip${yn === `statscard` ? ` on` : ``}" data-a="scrollto" data-target="statscard">📊 Estadísticas del corrector</button>
          <button class="chip${yn === `vercard` ? ` on` : ``}" data-a="scrollto" data-target="vercard">🕓 Historial (v${f2(l)})</button>
        </div>
        <section class="cfgc" id="medcard">
          <h3>Medicamentos asociados (${k.length})</h3>
          <p class="mu">Lista de medicamentos para el selector dinámico de Plantillas, Redactar y Notas. Cada fármaco se inserta tal y como lo escribas aquí. Si quieres tener una pauta opcional, escríbela tras una barra: <code>FÁRMACO (MARCA®) vía | posología</code>.</p>
          <textarea id="medlist" aria-label="${N === `ca` ? `Llista de medicaments` : `Lista de medicamentos`}" style="min-height:180px;font-family:inherit;font-size:13px;line-height:1.5">${f2(
            k.join(`
`),
          )}</textarea>
          <div class="bar" style="margin-top:12px">
            <button class="pr" data-a="medsave">Guardar medicamentos</button>
            <button data-a="medreset">Restablecer lista predeterminada</button>
            <button class="or" data-a="restoredb">Restaurar base clínica Reumatología (plantillas, notas, imágenes y fármacos)</button>
          </div>
        </section>
        <section class="cfgc" id="startcard">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">🚀 Bloque de inicio al abrir la aplicación</h3>
            <span class="lt-badge" style="color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,var(--sf))">${de === `notas` ? `📝 Notas` : de === `redactar` ? `✎ Redactar` : de === `calculadoras` ? `🧮 Calculadoras` : `📋 Plantillas`}</span>
          </div>
          <p class="mu" style="margin:4px 0 0">Elige en qué bloque debe cargarse la aplicación por defecto al abrirla. Por defecto está seleccionada la opción Plantillas.</p>
          <div class="start-block-grid" role="radiogroup" aria-label="Bloque de inicio al abrir la aplicación">
            <button type="button" class="start-block-opt${de === `plantillas` ? ` on` : ``}" data-a="setstart" data-c="plantillas" role="radio" aria-checked="${de === `plantillas`}">
              <div class="start-block-opt-top">
                <b>📋 Plantillas</b>
                <span class="lt-badge" style="color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--sf))">Por defecto</span>
              </div>
              <span class="desc">Carga el catálogo de plantillas clínicas al iniciar.</span>
            </button>
            <button type="button" class="start-block-opt${de === `notas` ? ` on` : ``}" data-a="setstart" data-c="notas" role="radio" aria-checked="${de === `notas`}">
              <div class="start-block-opt-top">
                <b>📝 Notas</b>
              </div>
              <span class="desc">Abre directamente el cuaderno de notas clínicas y protocolos.</span>
            </button>
            <button type="button" class="start-block-opt${de === `redactar` ? ` on` : ``}" data-a="setstart" data-c="redactar" role="radio" aria-checked="${de === `redactar`}">
              <div class="start-block-opt-top">
                <b>✎ Redactar</b>
              </div>
              <span class="desc">Inicia en el editor libre con el corrector médico 100% local.</span>
            </button>
            <button type="button" class="start-block-opt${de === `calculadoras` ? ` on` : ``}" data-a="setstart" data-c="calculadoras" role="radio" aria-checked="${de === `calculadoras`}">
              <div class="start-block-opt-top">
                <b>🧮 Calculadoras</b>
              </div>
              <span class="desc">Abre directamente el apartado de escalas y calculadoras clínicas.</span>
            </button>
          </div>
        </section>
        <section class="cfgc" id="ltcard">${Zt()}</section>
        <section class="cfgc" id="dircard">
        <h3>Importar y exportar archivo de respaldo (JSON)</h3>
        <p class="mu">Elige una carpeta (por ejemplo, dentro de tu Google Drive o tu OneDrive del ordenador). El respaldo con tus plantillas, notas, imágenes y fármacos se exporta a esa carpeta y se importa desde esa misma carpeta. La carpeta queda guardada hasta que elijas otra.</p>
        ${
          lr && p
            ? (ur
                ? `<div class="fldr"><b>Carpeta: ${f2(ur.name)}</b></div><p id="dst" class="mu" style="margin:2px 0 10px">${f2(pr)}</p>`
                : `<p class="mu">Todavía no has elegido carpeta: al pulsar Exportar o Importar se te pedirá que elijas una.</p>`) +
              `<div class="bar"><button class="pr" data-a="dexp">⬆ Exportar a la carpeta</button><button data-a="dimp">⬇ Importar de la carpeta</button><button data-a="dpick">${ur ? `Cambiar carpeta` : `Elegir carpeta…`}</button></div>` +
              (ur
                ? `<label class="rd" style="margin-top:12px"><input type="checkbox" id="dauto"${dr ? ` checked` : ``}> Exportar automáticamente a la carpeta unos segundos después de cada cambio</label>`
                : ``)
            : (() => {
                let e4 = lr
                  ? { why: `La carpeta necesita que el navegador permita IndexedDB.`, det: `` }
                  : vr();
                return `<div class="note"><b>Ahora mismo no se puede elegir una carpeta directamente.</b><br>${e4.why}${e4.det ? `<br><span class="mu">${e4.det}</span>` : ``}</div><div class="bar" style="margin-top:8px"><button class="pr" data-a="dlb">⬇ Exportar respaldo JSON</button><button data-a="impTop">⬆ Importar de un archivo</button></div>`;
              })()
        }
        <div id="spc" class="spc mu">Calculando el espacio…</div>
        <details><summary>Archivo, texto JSON y copias automáticas</summary>
        <p class="mu">Copia este texto (sin imágenes) o descárgalo como archivo JSON (incluye las imágenes de las notas). Para restaurar, pega aquí un respaldo (o elige un archivo) y pulsa Importar.</p><textarea id="bk" style="min-height:24vh">${f2(et())}</textarea><div class="bar" style="margin-top:12px"><button class="pr" data-a="cpbk">Copiar respaldo</button><button class="or" data-a="dlb">Descargar archivo JSON</button><button data-a="imp">Importar</button></div><label>Cargar desde archivo</label><input type="file" id="fi" accept=".json,.txt"><h3>Copias automáticas (una por día)</h3>${t3 || `<p class="mu">Aún no hay.</p>`}</details></section>
        <section class="cfgc" id="statscard" style="padding:10px 14px"></section>
        <section class="cfgc ver-compact-card" id="vercard">${wr()}</section>`),
            ur &&
              !pr &&
              _r(false).then((e4) => {
                (pr = e4 ? `Conectada.` : `El navegador te pedirá permiso al exportar o importar.`), gr();
              }),
            Cr(),
            n(document.getElementById(`statscard`)),
            mr)
          ) {
            let e4 = document.getElementById(mr);
            e4 && e4.scrollIntoView({ block: `start` }), (mr = null);
          }
        }
        function Er() {
          let e3 = Cn();
          document.querySelectorAll(`.rail2 [data-a="sec"]`).forEach((t4) => {
            let n2 = t4,
              r3 = n2.dataset.c === e3;
            n2.classList.toggle(`on`, r3),
              r3 ? n2.setAttribute(`aria-current`, `page`) : n2.removeAttribute(`aria-current`);
          }),
            document.body.classList.toggle(`pane-none`, F === `comp`);
          let t3 = document.getElementById(`ptitle`);
          t3 &&
            (t3.textContent =
              e3 === `notes`
                ? `Notas`
                : e3 === `calc`
                  ? `Calculadoras`
                  : e3 === `cfg`
                    ? `Configuración`
                    : `Plantillas`);
        }
        let Dr = document.createElement(`input`);
        (Dr.type = `file`),
          (Dr.accept = `image/*`),
          (Dr.multiple = true),
          (Dr.hidden = true),
          document.body.appendChild(Dr),
          Dr.addEventListener(`change`, () => {
            Dr.files && ir(Dr.files), (Dr.value = ``);
          }),
          document.addEventListener(
            `dragover`,
            (e3) => {
              let t3 = e3.target;
              F === `notes` &&
                t3?.closest &&
                t3.closest(`#x`) &&
                e3.dataTransfer &&
                [...e3.dataTransfer.types].includes(`Files`) &&
                e3.preventDefault();
            },
            true,
          ),
          document.addEventListener(
            `drop`,
            (e3) => {
              let t3 = e3.target;
              if (
                F !== `notes` ||
                !t3?.closest ||
                !t3.closest(`#x`) ||
                !e3.dataTransfer ||
                !e3.dataTransfer.files.length
              )
                return;
              e3.preventDefault();
              let n2 = document.caretRangeFromPoint
                ? document.caretRangeFromPoint(e3.clientX, e3.clientY)
                : null;
              n2 && (we = n2), ir(e3.dataTransfer.files);
            },
            true,
          ),
          document.addEventListener(`change`, (e3) => {
            let t3 = e3.target;
            if (t3?.id !== `ncat`) return;
            let n2 = z.find((e4) => e4.id === B);
            if (!n2 || n2.tr) return;
            Bn();
            let r3 = Lr(t3.value, Mn());
            r3 !== (n2.cat || ``) && ((n2.cat = r3), rn(), Ci());
          }),
          addEventListener(`pagehide`, Bn),
          document.addEventListener(`visibilitychange`, () => {
            document.hidden && Bn();
          });
        let Or = () => innerWidth >= 860;
        function kr() {
          let e3 = document.body.classList,
            t3 = String(Or() ? !e3.contains(`sb-off`) : e3.contains(`nav`));
          document.querySelectorAll(`[data-a="menu"]`).forEach((e4) => e4.setAttribute(`aria-expanded`, t3));
        }
        function Ar() {
          let e3 = document.body.classList;
          Or() ? S.s(`plantillas_sb`, +!!e3.toggle(`sb-off`)) : e3.toggle(`nav`), kr();
        }
        function jr() {
          try {
            let e3 = location.hash.slice(1);
            if (F === `notes` && B) e3 !== `n=` + B && history.pushState(null, ``, `#n=` + B);
            else if (F === `calc` && gn) e3 !== `c=` + gn && history.pushState(null, ``, `#c=` + gn);
            else if (F === `view` && P) e3 !== `t=` + P && history.pushState(null, ``, `#t=` + P);
            else if (F === `comp`) e3 !== `comp` && history.pushState(null, ``, `#comp`);
            else if (F === `cfg`) {
              let t3 = `cfg=` + (yn || `medcard`);
              e3 !== t3 && history.pushState(null, ``, `#` + t3);
            } else F === `list` && e3 && history.replaceState(null, ``, location.pathname + location.search);
          } catch {}
        }
        function Mr() {
          de === `notas`
            ? ((F = `notes`), z.some((e3) => e3.id === B) || Un(Rn()))
            : de === `redactar`
              ? (F = `comp`)
              : de === `calculadoras`
                ? ((F = `calc`), cn.some((e3) => e3.id === gn) || (gn = cn[0]?.id || `fiq-phq9-icaf`))
                : (F = `list`);
        }
        function Nr(e3 = false) {
          let t3 = location.hash.slice(1),
            n2 = /^t=([\w-]+)$/.exec(t3),
            r3 = /^n=([\w-]+)$/.exec(t3),
            i2 = /^c=([\w-]+)$/.exec(t3),
            a3 = /^cfg(?:=([\w-]+))?$/.exec(t3);
          r3 && z.some((e4) => e4.id === r3[1])
            ? ((B = r3[1]), (F = `notes`))
            : i2 && cn.some((e4) => e4.id === i2[1])
              ? ((gn = i2[1]), (F = `calc`))
              : n2 && E.some((e4) => e4.id === n2[1])
                ? ((P = n2[1]), (F = `view`))
                : t3 === `comp`
                  ? (F = `comp`)
                  : a3
                    ? ((F = `cfg`),
                      a3[1] && Sn().some((e4) => e4.id === a3[1]) && ((yn = a3[1]), (mr = a3[1])))
                    : e3 && !t3
                      ? Mr()
                      : (F === `view` ||
                          F === `edit` ||
                          F === `notes` ||
                          F === `calc` ||
                          F === `comp` ||
                          F === `cfg`) &&
                        (F = `list`);
        }
        window.addEventListener(`popstate`, () => {
          if ((Bn(), ge)) {
            if (!confirm(`Tienes cambios sin guardar. ¿Descartarlos?`)) return;
            (ge = false), S.s(ye, null);
          }
          Nr(), Ci();
        }),
          window.addEventListener(`beforeunload`, (e3) => {
            Bn(),
              (ge || Tt.replace(/<[^>]*>|&nbsp;|\s/g, ``)) && (e3.preventDefault(), (e3.returnValue = ``));
          }),
          document.addEventListener(`input`, (e3) => {
            let t3 = e3.target;
            t3?.closest && t3.closest(`#t,#c,#x,#nt`) && We();
          }),
          document.addEventListener(`keydown`, (e3) => {
            let t3 = e3.target,
              n2 = (e4) => t3 && t3.closest && t3.closest(e4);
            if (e3.key === `/` && !e3.ctrlKey && !e3.metaKey && !n2(`input,textarea,[contenteditable]`)) {
              let t4 = document.getElementById(`gq`);
              t4 && !t4.disabled && (e3.preventDefault(), t4.focus());
            } else if (t3 && t3.id === `gq`) {
              let n3 = t3;
              if (e3.key === `Enter` && (On() || vn() || xn())) {
                let e4 = document.querySelector(`#sidebody .rw .it`);
                e4 && e4.click();
                return;
              }
              if (e3.key === `Enter`) {
                Di();
                let e4 = document.querySelector(`#list .card`);
                e4 && e4.click();
              } else if (e3.key === `Escape`) {
                if ((clearTimeout(Ti), (n3.value = ``), On())) (Se = ``), mi();
                else if (vn()) (_n = ``), mi();
                else if (xn()) (bn = ``), mi();
                else if (((fe = ``), (Ei = 60), F === `list`)) {
                  let e4 = document.getElementById(`list`);
                  e4 && (e4.innerHTML = Gr());
                }
                n3.blur();
              }
            } else if ((e3.ctrlKey || e3.metaKey) && e3.key.toLowerCase() === `s` && F === `edit`) {
              e3.preventDefault();
              let t4 = document.querySelector(`#app [data-a="save"]`);
              t4 && t4.click();
            } else
              n2(`#x`) &&
                (e3.key === `F2` ? (e3.preventDefault(), nn()) : e3.key === `Escape` && (ve = true));
          });
        let Pr = (e3) =>
          `<button class="card"${organizadorPlantillas.estiloColor(Xe(e3))} data-a="open" data-id="${e3.id}"><b>${f2(e3.title)}</b></button>`;
        function Fr() {
          pe && !E.some((e4) => Ze(e4, pe)) && (pe = ``);
          let e3 = (e4, t4, n2) =>
              `<button class="chip${n2 ? ` on` : ``}"${organizadorPlantillas.estiloColor(e4)} aria-pressed="${n2 ? `true` : `false`}" data-a="chip" data-c="${f2(e4)}">${f2(t4)}</button>`,
            t3 =
              e3(``, `Todas`, !pe) +
              [...new Set($e().map(Qe))].map((t4) => e3(t4, t4, !!(pe && Qe(pe) === t4))).join(``);
          if (pe) {
            let n2 = Qe(pe),
              r3 = $e().filter((e4) => e4.startsWith(n2 + ` / `));
            r3.length &&
              (t3 +=
                `</div><div class="chips">` +
                e3(n2, `Todo ` + n2, pe === n2) +
                r3.map((t4) => e3(t4, t4.slice(n2.length + 3), pe === t4)).join(``));
          }
          return t3;
        }
        let Ir = (e3) =>
            e3
              .normalize(`NFD`)
              .replace(/[\u0300-\u036f]/g, ``)
              .toLowerCase(),
          Lr = (e3, t3) => {
            let n2 = Ye(e3);
            if (!n2) return n2;
            let r3 = /* @__PURE__ */ new Set();
            (t3 || $e()).forEach((e4) => {
              let t4 = e4.split(` / `);
              t4.forEach((e5, n3) => r3.add(t4.slice(0, n3 + 1).join(` / `)));
            });
            let i2 = [];
            return (
              n2.split(` / `).forEach((e4) => {
                let t4 = (i2.length ? i2.join(` / `) + ` / ` : ``) + e4,
                  n3 = [...r3].find((e5) => Ir(e5) === Ir(t4));
                i2.push(n3 ? n3.split(` / `).pop() : e4);
              }),
              i2.join(` / `)
            );
          },
          Rr = /* @__PURE__ */ new Map(),
          zr = /* @__PURE__ */ new Map(),
          Br = (e3) => {
            let t3 = zr.get(e3);
            return t3 === void 0 && ((t3 = Ir(e3)), zr.size > 3e3 && zr.clear(), zr.set(e3, t3)), t3;
          };
        function Vr(e3) {
          let t3 = (e3.fmt || ``) + `|` + e3.text,
            n2 = Rr.get(t3);
          if (!n2) {
            let r3 = lt(e3);
            e3.fmt === `html` &&
              (r3 = r3
                .replace(/&nbsp;/g, ` `)
                .replace(/&lt;/g, `<`)
                .replace(/&gt;/g, `>`)
                .replace(/&quot;/g, `"`)
                .replace(/&amp;/g, `&`)),
              (r3 = r3.replace(/\s+/g, ` `).trim()),
              (n2 = { s: r3, ...Hr(r3) }),
              Rr.size > 800 && Rr.clear(),
              Rr.set(t3, n2);
          }
          return n2;
        }
        function Hr(e3) {
          let t3 = ``,
            n2 = [];
          for (let r3 = 0; r3 < e3.length; r3++) {
            let i2 = e3[r3];
            if (i2 < ``) (t3 += i2.toLowerCase()), n2.push(r3);
            else for (let e4 of Ir(i2)) (t3 += e4), n2.push(r3);
          }
          return { n: t3, ix: n2 };
        }
        function Ur(e3, t3) {
          let { n: n2, ix: r3 } = Hr(e3),
            i2 = [];
          t3.forEach((e4) => {
            let t4 = n2.indexOf(e4);
            for (; t4 >= 0; )
              i2.push([r3[t4], r3[t4 + e4.length - 1] + 1]), (t4 = n2.indexOf(e4, t4 + e4.length));
          }),
            i2.sort((e4, t4) => e4[0] - t4[0]);
          let a3 = [];
          i2.forEach((e4) => {
            let t4 = a3[a3.length - 1];
            t4 && e4[0] <= t4[1] ? (t4[1] = Math.max(t4[1], e4[1])) : a3.push([e4[0], e4[1]]);
          });
          let o2 = ``,
            s2 = 0;
          return (
            a3.forEach(([t4, n3]) => {
              (o2 += f2(e3.slice(s2, t4)) + `<mark>` + f2(e3.slice(t4, n3)) + `</mark>`), (s2 = n3);
            }),
            o2 + f2(e3.slice(s2))
          );
        }
        function Wr(e3, t3) {
          let { s: n2, n: r3, ix: i2 } = e3,
            a3 = -1;
          if (
            (t3.forEach((e4) => {
              let t4 = r3.indexOf(e4);
              t4 >= 0 && (a3 < 0 || t4 < a3) && (a3 = t4);
            }),
            a3 < 0)
          )
            return ``;
          let o2 = i2[a3],
            s2 = Math.max(0, o2 - 40),
            c2 = Math.min(n2.length, o2 + 100);
          return (s2 ? `…` : ``) + Ur(n2.slice(s2, c2), t3) + (c2 < n2.length ? `…` : ``);
        }
        function Gr() {
          let e3 = fe.trim();
          if (e3) {
            let t4 = Ir(e3).split(/\s+/).filter(Boolean),
              n3 = [];
            return (
              E.forEach((e4) => {
                if (pe && !Ze(e4, pe)) return;
                let r4 = Br(e4.title),
                  i3 = Br(Xe(e4)),
                  a3 = Vr(e4).n;
                t4.every((e5) => r4.includes(e5) || i3.includes(e5) || a3.includes(e5)) &&
                  n3.push({
                    t: e4,
                    sc: t4.every((e5) => r4.includes(e5))
                      ? 0
                      : t4.every((e5) => r4.includes(e5) || i3.includes(e5))
                        ? 1
                        : 2,
                  });
              }),
              n3.sort((e4, t5) => e4.sc - t5.sc || c(e4.t, t5.t)),
              `<p class="mu">${n3.length} resultado${n3.length === 1 ? `` : `s`} para «${f2(e3)}»${pe ? ` en «` + f2(pe) + `»` : ``}</p><div class="grid-cards">` +
                n3
                  .slice(0, Ei)
                  .map(({ t: e4 }) => {
                    let n4 = Wr(Vr(e4), t4);
                    return `<button class="card"${organizadorPlantillas.estiloColor(Xe(e4))} data-a="open" data-id="${e4.id}"><div><b>${Ur(e4.title, t4)}</b><span class="mu">${Ur(Xe(e4), t4)}</span></div>${n4 ? `<span class="snip">${n4}</span>` : ``}</button>`;
                  })
                  .join(``) +
                `</div>` +
                (n3.length > Ei
                  ? `<div class="row" style="margin-top:12px"><button data-a="more">Mostrar ${Math.min(200, n3.length - Ei)} más</button></div>`
                  : ``)
            );
          }
          let t3 = ``,
            n2 = E.filter((e4) => e4.fav).sort(c),
            r3 = D.map((e4) => E.find((t4) => t4.id === e4))
              .filter((e4) => e4 && !e4.fav)
              .slice(0, 5);
          pe ||
            (n2.length &&
              (t3 += `<h3>★ Favoritas</h3><div class="grid-cards">` + n2.map(Pr).join(``) + `</div>`),
            r3.length &&
              (t3 += `<h3>Recientes</h3><div class="grid-cards">` + r3.map(Pr).join(``) + `</div>`));
          let i2 = E.filter((e4) => !pe || Ze(e4, pe));
          if (!i2.length) return t3 + `<p class="mu">No hay plantillas que coincidan.</p>`;
          let o2 = {};
          return (
            i2.forEach((e4) => {
              (o2[Xe(e4)] = o2[Xe(e4)] || []).push(e4);
            }),
            t3 +
              Object.keys(o2)
                .sort(a2)
                .map(
                  (e4) =>
                    `<h3${organizadorPlantillas.estiloColor(e4)}><span class="cat-swatch"></span>${f2(e4)}</h3><div class="grid-cards">` +
                    o2[e4].sort(c).map(Pr).join(``) +
                    `</div>`,
                )
                .join(``)
          );
        }
        function Kr() {
          let e3 = S.g(ye);
          return !e3 || !e3.x
            ? ``
            : `<div class="note">Tienes un borrador sin guardar${e3.t ? ` de «` + f2(e3.t) + `»` : ``}.<div class="bar"><button class="or" data-a="drrec">Recuperar</button><button data-a="drdel">Descartar</button></div></div>`;
        }
        function qr() {
          let e3 = S.g(`plantillas_lb`) || Date.now(),
            t3 = Math.floor((Date.now() - e3) / 864e5);
          return !E.length || t3 < 7 || Date.now() < (S.g(`plantillas_snz`) || 0)
            ? ``
            : `<div class="note">Hace ${t3} días de tu última copia de seguridad.<div class="bar"><button class="or" data-a="cpbk">Copiar respaldo</button><button data-a="snz">Más tarde</button></div></div>`;
        }
        let Jr = document.getElementById(`calc-modal`);
        Jr ||
          ((Jr = document.createElement(`div`)),
          (Jr.id = `calc-modal`),
          (Jr.hidden = true),
          document.body.appendChild(Jr));
        let Yr = document.getElementById(`calc-file-inp`);
        Yr ||
          ((Yr = document.createElement(`input`)),
          (Yr.type = `file`),
          (Yr.id = `calc-file-inp`),
          (Yr.accept = `.html,.htm,text/html`),
          (Yr.hidden = true),
          document.body.appendChild(Yr));
        let Y = {
          open: false,
          mode: `new`,
          targetId: gn,
          title: ``,
          cat: `Reumatología y Salud Mental`,
          subtitle: ``,
          badgesStr: `WebApp, HTML`,
          htmlContent: ``,
          fileName: ``,
          fileSize: 0,
        };
        function Xr(e3, t3) {
          let n2 = new DOMParser().parseFromString(e3 || ``, `text/html`),
            r3 = null,
            i2 = n2.querySelector(`meta[name="plantillas-calc-meta"]`)?.getAttribute(`content`);
          if (i2)
            try {
              r3 = JSON.parse(i2);
            } catch {}
          let a3 =
              r3?.title ||
              n2.querySelector(`title`)?.textContent?.trim() ||
              n2.querySelector(`h1`)?.textContent?.trim() ||
              t3.replace(/\.(html?|txt)$/i, ``).replace(/[_-]+/g, ` `),
            o2 =
              r3?.subtitle ||
              n2.querySelector(`meta[name="description"]`)?.getAttribute(`content`)?.trim() ||
              `Calculadora clínica integrada como WebApp HTML autónoma.`,
            s2 =
              r3?.cat ||
              n2.querySelector(`meta[name="calc-category"]`)?.getAttribute(`content`)?.trim() ||
              `Reumatología y Salud Mental`,
            c2 =
              Array.isArray(r3?.badges) && r3.badges.length
                ? r3.badges
                : (n2.querySelector(`meta[name="keywords"]`)?.getAttribute(`content`) || ``)
                    .split(`,`)
                    .map((e4) => e4.trim())
                    .filter(Boolean);
          return {
            id: typeof r3?.id == `string` ? r3.id : ``,
            title: String(a3 || `Nueva Calculadora Clínica`).trim(),
            cat: Ye(String(s2 || `Reumatología y Salud Mental`)) || `Reumatología y Salud Mental`,
            subtitle: String(o2).trim(),
            badges: c2.length ? c2 : [`WebApp`, `HTML`],
          };
        }
        function Zr(e3, t3) {
          let n2 = JSON.stringify({
              id: t3.id,
              title: t3.title,
              shortTitle: t3.shortTitle || t3.title,
              cat: t3.cat,
              subtitle: t3.subtitle,
              badges: t3.badges,
              exportedAt: /* @__PURE__ */ new Date().toISOString(),
            }),
            r3 = `<meta name="plantillas-calc-meta" content="${f2(n2)}">`;
          return /<meta\s+name=["']plantillas-calc-meta["'][^>]*>/i.test(e3)
            ? e3.replace(/<meta\s+name=["']plantillas-calc-meta["'][^>]*>/i, r3)
            : /<head[^>]*>/i.test(e3)
              ? e3.replace(
                  /<head([^>]*)>/i,
                  `<head$1>
  ${r3}`,
                )
              : `<!doctype html>
<html><head>${r3}</head><body>${e3}</body></html>`;
        }
        async function Qr(e3) {
          let t3 = cn.find((t4) => t4.id === (e3 || gn)) || cn[0];
          if (t3)
            try {
              let e4 = mn(t3);
              if (!e4) throw Error(`EMPTY_HTML`);
              let n2 = Zr(e4, t3),
                r3 =
                  (t3.title || t3.id || `calculadora`)
                    .toLowerCase()
                    .normalize(`NFD`)
                    .replace(/[\u0300-\u036f]/g, ``)
                    .replace(/[^a-z0-9]+/g, `-`)
                    .replace(/^-+|-+$/g, ``) || `calculadora-webapp`;
              nt(`${r3}.html`, n2, `text/html;charset=utf-8`), W(`Descargado archivo autónomo ${r3}.html`);
            } catch {
              W(`No se pudo exportar el archivo HTML de la calculadora`);
            }
        }
        function $r() {
          if (!Jr) return;
          if (!Y.open) {
            Jr.hidden = true;
            return;
          }
          Jr.hidden = false;
          let e3 = [...new Set(cn.map((e4) => e4.cat))].sort(a2),
            t3 = cn
              .map(
                (e4) =>
                  `<option value="${f2(e4.id)}"${e4.id === Y.targetId ? ` selected` : ``}>${f2(e4.title)} (${f2(e4.cat)})</option>`,
              )
              .join(``),
            n2 = Y.htmlContent
              ? `<b>✓ ${f2(Y.fileName || `webapp.html`)}</b> <span class="mu">(${hr(Y.fileSize || new Blob([Y.htmlContent]).size)})</span>`
              : Y.mode === `update`
                ? `<span class="mu">Sin archivo .html nuevo seleccionado (se conservará el código HTML actual de la calculadora)</span>`
                : `<span class="mu">Selecciona un archivo .html autónomo para la nueva calculadora</span>`;
          (Jr.innerHTML = `
          <div class="calc-modal-card" role="dialog" aria-modal="true" aria-label="Integrar o actualizar calculadora WebApp (.html)">
            <div class="calc-modal-head">
              <div>
                <h3>🧩 Integrar o actualizar calculadora WebApp (.html)</h3>
                <p class="mu" style="margin:3px 0 0">Importa una nueva calculadora clínica desde un archivo .html autónomo o actualiza una existente en tu catálogo.</p>
              </div>
              <button type="button" class="ib" data-a="calcmodalclose" title="Cerrar ventana" aria-label="Cerrar ventana">✕</button>
            </div>

            <div>
              <label style="margin-top:0">¿Qué operación deseas realizar?</label>
              <div class="calc-mode-grid">
                <button type="button" class="calc-mode-opt${Y.mode === `new` ? ` on` : ``}" data-a="calcmode" data-c="new">
                  <b>＋ Añadir como calculadora nueva</b>
                  <span>Integra el archivo .html como una nueva escala o calculadora en el panel lateral.</span>
                </button>
                <button type="button" class="calc-mode-opt${Y.mode === `update` ? ` on` : ``}" data-a="calcmode" data-c="update">
                  <b>↻ Actualizar o editar calculadora existente</b>
                  <span>Reemplaza el archivo .html y/o modifica el título, categoría y etiquetas de una calculadora actual.</span>
                </button>
              </div>
            </div>

            ${
              Y.mode === `update`
                ? `<div>
                    <label style="margin-top:2px" for="cm-target">Calculadora a actualizar</label>
                    <select id="cm-target">${t3}</select>
                  </div>`
                : ``
            }

            <div>
              <label style="margin-top:2px">Archivo WebApp (.html)</label>
              <div class="calc-file-box">
                <div class="calc-file-meta">${n2}</div>
                <button type="button" data-a="calcpickfile">📂 Seleccionar archivo .html…</button>
              </div>
            </div>

            <div class="row" style="gap:10px;flex-wrap:wrap">
              <div style="flex:1.2;min-width:220px">
                <label style="margin-top:2px" for="cm-title">Título de la calculadora</label>
                <input id="cm-title" value="${f2(Y.title)}" placeholder="Ej.: Calculadora DAS28 / SDAI" />
              </div>
              <div style="flex:1;min-width:200px">
                <label style="margin-top:2px" for="cm-cat">Categoría clínica</label>
                <input id="cm-cat" list="cm-cat-list" value="${f2(Y.cat)}" placeholder="Ej.: Reumatología y Salud Mental" />
                <datalist id="cm-cat-list">
                  ${e3.map((e4) => `<option value="${f2(e4)}"></option>`).join(``)}
                </datalist>
              </div>
            </div>

            <div>
              <label style="margin-top:2px" for="cm-sub">Descripción breve / Subtítulo</label>
              <input id="cm-sub" value="${f2(Y.subtitle)}" placeholder="Descripción clínica de la escala o calculadora…" />
            </div>

            <div>
              <label style="margin-top:2px" for="cm-badges">Etiquetas / siglas (separadas por comas)</label>
              <input id="cm-badges" value="${f2(Y.badgesStr)}" placeholder="Ej.: DAS28, PCR, VSG, PDF" />
            </div>

            <div class="bar" style="justify-content:flex-end;margin-top:4px">
              <button type="button" data-a="calcmodalclose">Cancelar</button>
              <button type="button" class="pr" data-a="calcsave">Guardar calculadora</button>
            </div>
          </div>
        `),
            eR(Jr, N);
        }
        function ei() {
          let e3 = document.getElementById(`cm-title`),
            t3 = document.getElementById(`cm-cat`),
            n2 = document.getElementById(`cm-sub`),
            r3 = document.getElementById(`cm-badges`);
          e3 && (Y.title = e3.value),
            t3 && (Y.cat = t3.value),
            n2 && (Y.subtitle = n2.value),
            r3 && (Y.badgesStr = r3.value);
        }
        function ti(e3, t3) {
          let n2 = t3 || gn || cn[0]?.id || `fiq-phq9-icaf`,
            r3 = cn.find((e4) => e4.id === n2) || cn[0];
          (Y =
            e3 === `update` && r3
              ? {
                  open: true,
                  mode: `update`,
                  targetId: r3.id,
                  title: r3.title,
                  cat: r3.cat,
                  subtitle: r3.subtitle,
                  badgesStr: (r3.badges || []).join(`, `),
                  htmlContent: ``,
                  fileName: ``,
                  fileSize: 0,
                }
              : {
                  open: true,
                  mode: `new`,
                  targetId: n2,
                  title: ``,
                  cat: r3?.cat || `Reumatología y Salud Mental`,
                  subtitle: ``,
                  badgesStr: `WebApp, HTML`,
                  htmlContent: ``,
                  fileName: ``,
                  fileSize: 0,
                }),
            $r();
        }
        Yr.addEventListener(`change`, () => {
          let e3 = Yr?.files?.[0];
          if (!e3) return;
          let t3 = new FileReader();
          (t3.onload = () => {
            let n2 = String(t3.result || ``),
              r3 = Xr(n2, e3.name);
            ei(), (Y.htmlContent = n2), (Y.fileName = e3.name), (Y.fileSize = e3.size);
            let i2 = r3.id ? cn.find((e4) => e4.id === r3.id) : null;
            Y.open || (i2 && ((Y.mode = `update`), (Y.targetId = i2.id)), (Y.open = true)),
              (Y.mode !== `new` && Y.title.trim()) ||
                ((Y.title = r3.title),
                (Y.cat = r3.cat),
                (Y.subtitle = r3.subtitle),
                (Y.badgesStr = r3.badges.join(`, `))),
              $r();
          }),
            t3.readAsText(e3),
            (Yr.value = ``);
        }),
          Jr.addEventListener(`change`, (e3) => {
            let t3 = e3.target;
            if (t3?.id === `cm-target`) {
              let e4 = cn.find((e5) => e5.id === t3.value);
              e4 &&
                ((Y.targetId = e4.id),
                Y.htmlContent ||
                  ((Y.title = e4.title),
                  (Y.cat = e4.cat),
                  (Y.subtitle = e4.subtitle),
                  (Y.badgesStr = (e4.badges || []).join(`, `))),
                $r());
            }
          }),
          Jr.addEventListener(`click`, (e3) => {
            e3.target === Jr && ((Y.open = false), $r());
          });
        function ni() {
          let e3 = document.getElementById(`sidebody`);
          if (!e3) return;
          let t3 = Br(_n).split(/\s+/).filter(Boolean),
            n2 = cn.filter((e4) => {
              if (!t3.length) return true;
              let n3 = Br(e4.title + ` ` + e4.cat + ` ` + e4.subtitle + ` ` + e4.badges.join(` `));
              return t3.every((e5) => n3.includes(e5));
            }),
            r3 = {};
          n2.forEach((e4) => {
            (r3[e4.cat] = r3[e4.cat] || []).push(e4);
          });
          let i2 = Object.keys(r3)
            .sort(a2)
            .map((e4) => {
              let t4 = r3[e4],
                n3 = t4[0]?.color || `#0d9488`;
              return `<details data-k="calc:${f2(e4)}" open><summary style="--cc:${n3}"><span><span class="cat-swatch"></span>${f2(e4)} <span class="mu">${t4.length}</span></span></summary>${t4.map((e5) => `<div class="rw calc-rw${e5.id === gn ? ` on` : ``}"><button class="it" data-a="copen" data-id="${f2(e5.id)}"><span class="nt1">${f2(e5.title)}</span><span class="nsb">${f2(e5.badges.join(` · `))}</span></button></div>`).join(``)}</details>`;
            })
            .join(``);
          e3.innerHTML =
            `<div class="sbtop"><div class="sh"><b>Escalas y calculadoras</b><span class="mu">${cn.length}</span></div><div class="bar"><button class="pr" data-a="calcimp" title="Importar una calculadora clínica desde un archivo .html autónomo (WebApp)">+ Importar HTML</button></div></div>` +
            (i2 ||
              `<p class="mu" style="margin:16px 6px">Ninguna calculadora coincide con «${f2(_n)}».</p>`) +
            `<div class="calc-side-note"><b>WebApps clínicas (.html)</b><br>Puedes importar nuevas calculadoras en formato .html autónomo, actualizar las existentes o exportarlas con un clic. Se guardan junto con el resto de datos en los respaldos JSON.</div>`;
        }
        let ri = 0;
        function ii() {
          return document.getElementById(`calc-frame`);
        }
        function ai(e3, t3, n2, r3 = 1200) {
          return new Promise((i2) => {
            let a3 = e3.contentWindow;
            if (!a3) {
              i2(null);
              return;
            }
            let o2 = `c${Date.now().toString(36)}_${++ri}`,
              s2 = false,
              c2 = 0,
              l2 = (e4) => {
                s2 || ((s2 = true), window.removeEventListener(`message`, u2), clearTimeout(c2), i2(e4));
              },
              u2 = (t4) => {
                if (!e3.isConnected || t4.source !== e3.contentWindow) return;
                let r4 = t4.data;
                r4 && typeof r4 == `object` && r4.type === n2 && r4.id === o2 && l2(r4);
              };
            window.addEventListener(`message`, u2), (c2 = window.setTimeout(() => l2(null), r3));
            try {
              a3.postMessage({ ...t3, id: o2 }, `*`);
            } catch {
              l2(null);
            }
          });
        }
        let oi = (e3) =>
          String(e3 ?? ``)
            .replace(/[\u0000-\u001f\u007f<>]/g, ` `)
            .replace(/^[\s·•-]+/, ``)
            .replace(/\s+/g, ` `)
            .trim()
            .slice(0, 80);
        function si(e3) {
          if (!e3 || typeof e3 != `object`) return null;
          let t3 = typeof e3.html == `string` ? e3.html.slice(0, 5e5) : ``;
          return {
            html: t3.trim() ? st(t3) : ``,
            date: oi(typeof e3.date == `string` ? e3.date : ``).slice(0, 40),
            scores: Array.isArray(e3.scores)
              ? e3.scores
                  .filter((e4) => typeof e4 == `string`)
                  .slice(0, 12)
                  .map(oi)
                  .filter(Boolean)
              : [],
          };
        }
        async function ci() {
          let e3 = ii(),
            t3 = cn.find((e4) => e4.id === gn) || cn[0];
          if (!e3) return null;
          let n2 = si(await ai(e3, { type: `GET_NOTE` }, `NOTE`));
          if (!n2 || !n2.html.replace(/<[^>]*>|&nbsp;|\s/g, ``)) return null;
          let r3 = n2.date || Je(),
            i2 = n2.scores.length ? ` · ${n2.scores.join(` · `)}` : ``,
            a3 =
              t3?.id === `fiq-phq9-icaf`
                ? `Escalas FIQ / PHQ-9 / ICAF (${r3})${i2}`
                : `${t3?.title || `Calculadora clínica`} (${r3})${i2}`;
          return { html: n2.html, title: a3, cat: t3?.cat || `Escalas / Reumatología` };
        }
        async function li() {
          let e3 = ii();
          if (!e3) return;
          let t3 = await ai(e3, { type: `RESET` }, `RESET_DONE`);
          (t3 && t3.ok === true) || (e3.isConnected && (e3.src = e3.src));
        }
        function ui(e3) {
          let t3 = ii();
          if (t3?.contentWindow)
            try {
              t3.contentWindow.postMessage({ type: `SET_LANG`, lang: e3 }, `*`);
            } catch {}
        }
        function di(e3, t3 = false) {
          (N = e3 === `ca` ? `ca` : `es`), S.s(`plantillas_lang`, N);
          try {
            localStorage.setItem(`lang`, N);
          } catch {}
          if (
            ((K.lang = N),
            S.s(`plantillas_lt`, K),
            (kt = null),
            (document.documentElement.lang = N),
            (document.title = (N === `ca` ? `Plantilles clíniques · v` : `Plantillas clínicas · v`) + l),
            o(N),
            document.querySelectorAll(`.lang-switch [data-a="uilang"]`).forEach((e4) => {
              let t4 = e4,
                n2 = t4.dataset.c === N;
              t4.classList.toggle(`on`, n2), t4.setAttribute(`aria-pressed`, String(n2));
            }),
            ui(N),
            Ne(),
            Ci(),
            Gt())
          ) {
            let e4 = document.getElementById(`x`);
            e4 && (e4.lang = N), Kt(true);
          }
          t3 &&
            W(N === `ca` ? `Idioma de tota l'aplicació: Català` : `Idioma de toda la aplicación: Castellano`);
        }
        function fi(e3) {
          let t3 = cn.find((e4) => e4.id === gn) || cn[0];
          if (!t3) return;
          try {
            localStorage.setItem(`lang`, N);
          } catch {}
          let n2 = String(t3.updatedAt || 0),
            r3 = e3.querySelector(`#calc-frame`);
          if (r3 && r3.dataset.cid === t3.id && r3.dataset.cver === n2) {
            ui(N);
            return;
          }
          let i2 = hn(t3),
            a3 = !t3.builtIn,
            o2 = !!t3.builtIn && !!t3.htmlContent,
            s2 = a3
              ? `<span class="ver-custom-badge">WEBAPP IMPORTADA</span>`
              : o2
                ? `<span class="ver-now-badge">ACTUALIZADA</span>`
                : ``;
          e3.innerHTML = `
          <div class="calc-wrap">
            <div class="calc-head">
              <div class="calc-head-info">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <h2 style="margin:0;font-size:17px">${f2(t3.title)}</h2>
                  <span class="lt-badge" style="color:#0d9488;background:color-mix(in srgb,#0d9488 12%,var(--sf))">${f2(t3.cat)}</span>
                  ${s2}
                </div>
                <p class="mu" style="margin:2px 0 0;font-size:12.5px">${f2(t3.subtitle)}</p>
              </div>
              <div class="bar" style="margin:0">
                <button class="pr" data-a="calc2comp" title="Enviar la nota generada por la calculadora al editor Redactar para revisarla con el corrector local">✎ Pasar a Redactar</button>
                <button data-a="calc2note" title="Guardar directamente el resultado actual como una nueva nota en el apartado Notas">📝 Guardar en Notas</button>
                <button data-a="calc2tpl" title="Crear una plantilla reutilizable en Mis plantillas a partir del texto generado">＋ Crear Plantilla</button>
                <button class="or" data-a="calccopy" title="Copiar la nota clínica generada por la calculadora al portapapeles">📋 Copiar nota</button>
                <button data-a="calcnew" title="Reiniciar todos los campos para un paciente nuevo">🔄 Paciente nuevo</button>
                <button data-a="calcupd" title="Actualizar el archivo .html de esta calculadora o editar su título, categoría y etiquetas">↻ Actualizar / Editar</button>
                <button data-a="calcexp" title="Exportar esta calculadora como un archivo WebApp .html autónomo">⬇ Exportar HTML</button>
                ${o2 ? `<button class="gh" data-a="calcreset" title="Restaurar la versión original integrada de esta calculadora">↺ Restaurar original</button>` : a3 ? `<button class="gh" data-a="calcdel" title="Eliminar esta calculadora del catálogo">🗑 Eliminar</button>` : ``}
              </div>
            </div>
            <iframe
              id="calc-frame"
              class="calc-iframe"
              data-cid="${f2(t3.id)}"
              data-cver="${f2(n2)}"
              src="${f2(i2)}"
              sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads"
              allow="clipboard-write"
              referrerpolicy="no-referrer"
              title="${f2(t3.title)}"
            ></iframe>
          </div>
        `;
          let c2 = e3.querySelector(`#calc-frame`);
          c2 && c2.addEventListener(`load`, () => ui(N));
        }
        function pi() {
          let e3 = document.getElementById(`sidebody`);
          if (!e3) return;
          let t3 = Sn(),
            n2 = Br(bn).split(/\s+/).filter(Boolean),
            r3 = t3.filter((e4) => {
              if (!n2.length) return true;
              let t4 = Br(e4.title + ` ` + e4.cat + ` ` + e4.sub);
              return n2.every((e5) => t4.includes(e5));
            }),
            i2 = {};
          r3.forEach((e4) => {
            (i2[e4.cat] = i2[e4.cat] || []).push(e4);
          });
          let a3 = Object.keys(i2)
            .map((e4) => {
              let t4 = i2[e4],
                n3 = t4[0]?.color || `#4f46e5`;
              return `<details data-k="cfg:${f2(e4)}" open><summary style="--cc:${n3}"><span><span class="cat-swatch"></span>${f2(e4)} <span class="mu">${t4.length}</span></span></summary>${t4.map((e5) => `<div class="rw calc-rw${e5.id === yn ? ` on` : ``}"><button class="it" data-a="scrollto" data-target="${f2(e5.id)}"><span class="nt1">${f2(e5.title)}</span><span class="nsb">${f2(e5.sub)}</span></button></div>`).join(``)}</details>`;
            })
            .join(``);
          e3.innerHTML =
            `<div class="sbtop"><div class="sh"><b>Apartados de ajustes</b><span class="mu">${t3.length}</span></div></div>` +
            (a3 || `<p class="mu" style="margin:16px 6px">Ningún apartado coincide con «${f2(bn)}».</p>`) +
            `<div class="calc-side-note"><b>Salto rápido</b><br>Selecciona cualquier categoría de este panel para desplazarte directamente a su tarjeta de configuración.</div>`;
        }
        function mi() {
          if (On()) {
            Wn(), eR(document.getElementById(`side`), N), ji();
            return;
          }
          if (vn()) {
            ni(), eR(document.getElementById(`side`), N), ji();
            return;
          }
          if (xn()) {
            pi(), eR(document.getElementById(`side`), N), ji();
            return;
          }
          if (verPapeleraPlantillas) {
            // Barra lateral en modo papelera (como la de Notas).
            const lateral = document.getElementById(`sidebody`);
            const n = papeleraPlantillas.length;
            lateral &&
              (lateral.innerHTML =
                `<div class="sbtop"><div class="sh"><b>Papelera</b><span class="mu">${n}</span></div><div class="bar"><button data-a="tpapsalir">← Plantillas</button>${n ? `<button class="dg" data-a="tpapvaciar">Vaciar</button>` : ``}</div></div>` +
                ([...papeleraPlantillas]
                  .sort((x, y) => y.tr - x.tr)
                  .map(
                    (t) =>
                      `<div class="rw${F === `tpap` && t.id === plantillaEnPapelera ? ` on` : ``}"><button class="it" data-a="tpapver" data-id="${f2(t.id)}">${f2(t.title)}</button><span class="ctl"><button class="ic" title="Restaurar" aria-label="Restaurar" data-a="tpaprest" data-id="${f2(t.id)}">↺</button></span></div>`,
                  )
                  .join(``) || `<p class="mu" style="margin:16px 6px">La papelera está vacía.</p>`));
            eR(document.getElementById(`side`), N), ji();
            return;
          }
          let l2 = E.filter((e4) => e4.fav).sort(c),
            u2 = document.getElementById(`sidebody`);
          u2 &&
            (u2.innerHTML =
              `<div class="sbtop"><div class="sh"><b>Todas las plantillas</b><span class="mu">${E.length}</span></div><div class="bar"><button class="pr" data-a="new">+ Nueva</button><button data-a="org">${L ? `Listo` : `Organizar`}</button></div></div>` +
              (l2.length
                ? `<div class="sx">★ Favoritas</div>` + l2.map((e4) => filaPlantilla(e4, false)).join(``)
                : ``) +
              (organizadorPlantillas.pintarArbol(E, L) || `<p class="mu">Aún no hay plantillas.</p>`) +
              (papeleraPlantillas.length
                ? `<div class="bar" style="margin:14px 4px 4px"><button class="gh" data-a="tpap">🗑 Papelera (${papeleraPlantillas.length})</button></div>`
                : ``)),
            eR(document.getElementById(`side`), N),
            ji();
        }
        document.addEventListener(
          `toggle`,
          (e3) => {
            let t3 = e3.target;
            t3?.dataset &&
              t3.dataset.k !== void 0 &&
              (t3.open ? Ke.delete(t3.dataset.k) : Ke.add(t3.dataset.k));
          },
          true,
        );
        function hi(e3) {
          if (!e3) return ``;
          let t3 = cR(e3);
          return re ? t3.fullTextWithPosology : t3.baseText;
        }
        function gi(e3, t3 = false) {
          if (!e3)
            return {
              html: ``,
              tObj: e3,
              slots: {
                hasPrimarySlot: false,
                hasPreviousSlot: false,
                isSwitchTemplate: false,
                detectedSlotsCount: 0,
                plusCount: 0,
                labelCount: 0,
              },
              injectedCount: 0,
              isSw: false,
            };
          let n2 = ct(e3),
            r3 = uR(e3.title || ``, e3.cat || ``, n2),
            i2 = r3.hasPreviousSlot || ie,
            a3 = fR(n2, hi(te), i2 ? hi(ne) : ``, { forPreview: t3, isSwitch: i2, lang: N }),
            fechas = marcarFechas(a3.html, fechasDe(e3.id), t3, dR, N),
            o2 = { ...e3, fmt: `html`, text: fechas.html };
          return {
            html: fechas.html,
            tObj: o2,
            slots: r3,
            injectedCount: a3.injectedCount,
            isSw: i2,
            fechas: fechas.total,
          };
        }
        // ── Fármacos ─────────────────────────────────────────────────────────────
        // Selector único de fármacos (src/farmacos/selector.js), igual en Plantillas, Redactar y Notas.
        const selectorFarmacos = crearSelectorFarmacos({
          catalogo: () => k,
          analizar: cR,
          textoAInsertar: hi,
          idioma: () => N,
          editor: () => {
            const x = document.getElementById(`x`);
            return (F === `notes` || F === `comp`) && x && x.isContentEditable ? x : null;
          },
          posologia: {
            disponible: () => k.some((linea) => /\|/.test(linea)),
            activa: () => re,
            alternar: () => {
              re = !re;
              S.s(`plantillas_med_pos`, re);
            },
          },
          escapar: dR,
        });
        // Calendario mínimo para cambiar las fechas de una plantilla (src/fechas/fechas.js).
        const calendarioFechas = crearCalendario({ idioma: () => N });
        // Línea de ayuda bajo los editores de Notas y Redactar.
        function pistaEditorFarmacos() {
          return `<p class="mu hint qvm-hint">${N === `ca` ? `💉 Fàrmacs: escriu <b>+++</b>, <b>//</b> o <b>Fàrmac:</b> (o Ctrl+M) i tria del catàleg · clic sobre un +++ per omplir-lo` : `💉 Fármacos: escribe <b>+++</b>, <b>//</b> o <b>Fármaco:</b> (o Ctrl+M) y elige del catálogo · clic sobre un +++ para rellenarlo`}</p>`;
        }
        // Línea de ayuda sobre la vista de una plantilla con huecos de fármaco.
        function pistaHuecosFarmacos(huecos, fechas = 0) {
          const partes = [];
          huecos.hasPrimarySlot &&
            partes.push(`<span>💉 Pulsa un hueco del texto para elegir el fármaco.</span>`);
          fechas && partes.push(`<span>📅 Pulsa una fecha subrayada para cambiarla.</span>`);
          if (!partes.length) return ``;
          return `<p class="mu hint qvm-hint" id="med-hint">${partes.join(` · `)}${te || ne ? ` <button type="button" class="gh lnk" data-a="medclear">✕ Quitar fármacos</button>` : ``}</p>`;
        }
        // Vuelve a dibujar la vista de la plantilla tras elegir o quitar un fármaco.
        function xi() {
          if (F !== `view`) return;
          const plantilla = H();
          if (!plantilla) return;
          const vista = gi(plantilla, true);
          const previa = document.getElementById(`tpl-rt-preview`);
          if (previa) previa.innerHTML = vista.html;
          const pista = document.getElementById(`med-hint`);
          if (pista) {
            pista.outerHTML = pistaHuecosFarmacos(vista.slots, vista.fechas);
            eR(document.getElementById(`med-hint`), N);
          }
        }
        async function Si(e3 = false) {
          try {
            let t3 = wi(rR);
            (k = Array.from(/* @__PURE__ */ new Set([...k, ...aR]))),
              Pe(),
              S.s(`plantillas_user_seed_v42`, 1),
              e3 || (Ci(), W(`Base de datos clínica restaurada (${t3})`));
          } catch (t3) {
            console.error(t3), e3 || W(`No se pudo cargar la base de datos clínica integrada`);
          }
        }
        function Ci() {
          F === `view` && !H() && (F = `list`),
            F === `edit` && ge && !_e && document.getElementById(`x`) && (_e = He()),
            F === `comp` &&
              document.getElementById(`x`) &&
              (Tt = document.getElementById(`x`)?.innerHTML || ``),
            [`comp`, `edit`, `notes`].includes(F) || ((Jt.hidden = true), (At = []), Lt()),
            Xn(),
            F !== `cfg` && F !== `backup` && n(null),
            F !== `edit` && (ge = false),
            jr(),
            Er(),
            mi();
          let e3 = document.getElementById(`undo`);
          e3 && (e3.style.display = (On() ? Ae.length : Ge.length) ? `` : `none`);
          let t3 = document.getElementById(`gq`);
          if (t3) {
            t3.disabled = F === `edit`;
            let e4 = On() ? Se : vn() ? _n : xn() ? bn : fe;
            t3.value !== e4 && (t3.value = e4),
              (t3.placeholder = On()
                ? `Buscar en notas…`
                : vn()
                  ? `Buscar calculadora…`
                  : xn()
                    ? `Buscar en configuración…`
                    : `Buscar en nombres y contenido…`);
          }
          let i2 = document.getElementById(`app`);
          if (i2) {
            if ((i2.classList.toggle(`app-calc`, F === `calc`), F === `list`))
              i2.innerHTML = `<h2 class="sec">Mis plantillas</h2>${Kr()}${qr()}<div class="row"><button class="pr" data-a="new">+ Nueva</button><button data-a="comp">✎ Ir a Redactar (Corrector Local)</button></div><div class="chips">${Fr()}</div>${pe && pe !== r2 ? `<button class="gh" data-a="ren">Renombrar categoría «${f2(pe)}»</button>` : ``}<div id="list">${Gr()}</div><p class="mu">Guarda solo plantillas en blanco, nunca datos de pacientes.</p><button class="gh" data-a="backup">Configuración, corrector local y respaldo</button>`;
            else if (F === `view`) {
              let e4 = H();
              if (!e4) return;
              let t4 = gi(e4, true);
              i2.innerHTML = `
            <div class="row" style="align-items:center;justify-content:space-between">
              <button class="gh" data-a="back">← Volver</button>
              <span class="mu"${organizadorPlantillas.estiloColor(Xe(e4))}><span class="cat-swatch"></span>${f2(Xe(e4))}</span>
            </div>
            ${Kr()}<h2>${f2(e4.title)}</h2>
            ${pistaHuecosFarmacos(t4.slots, t4.fechas)}
            <div class="rt" id="tpl-rt-preview">${t4.html}</div>
            <div class="bar sticky-bar" style="align-items:center">
              <button class="or" data-a="copy">Copiar</button>
              <button data-a="copyp">Solo texto</button>
              <button class="pr" data-a="use">✎ Usar en Redactar</button>
              ${
                t4.slots.hasPrimarySlot
                  ? `<span class="sep" style="height:20px;background:var(--bd);width:1px;margin:0 4px;flex:none"></span>
                     <button data-a="copymed" title="Copiar medicamento al portapapeles">📋 Copiar fármaco</button>`
                  : ``
              }
              <span class="sep" style="height:20px;background:var(--bd);width:1px;margin:0 4px;flex:none"></span>
              <button data-a="fav">${e4.fav ? `★` : `☆`} Favorita</button>
              <button data-a="edit">Editar</button>
              <button data-a="dup">Duplicar</button>
              <button class="dg" data-a="del">Eliminar</button>
            </div>
          `;
            } else if (F === `tpap`) {
              const plantilla = papeleraPlantillas.find((x) => x.id === plantillaEnPapelera);
              if (!plantilla) {
                F = `list`;
                return Ci();
              }
              i2.innerHTML = `<div class="row" style="align-items:center;justify-content:space-between"><button class="gh" data-a="tpapsalir">← Volver</button><span class="mu"${organizadorPlantillas.estiloColor(Xe(plantilla))}><span class="cat-swatch"></span>${f2(Xe(plantilla))}</span></div><div class="note"><b>Esta plantilla está en la papelera.</b><div class="bar" style="margin-top:6px"><button class="pr" data-a="tpaprest">Restaurar</button><button class="dg" data-a="tpapkill">Eliminar definitivamente</button></div></div><h2>${f2(plantilla.title)}</h2><div class="rt">${ct(plantilla)}</div>`;
            } else if (F === `notes`) Kn(i2);
            else if (F === `calc`) fi(i2);
            else if (F === `nren`)
              i2.innerHTML = organizadorNotas.pantallaRenombrar(me, TEXTOS_NOTAS, {
                guardar: `nrensave`,
                volver: `nback`,
              });
            else if (F === `ncdel`) {
              let e4 = z.filter((e5) => !e5.tr && jn(e5, I)).length;
              i2.innerHTML = organizadorNotas.pantallaEliminar(I, e4, TEXTOS_NOTAS, {
                mover: `ncatmove`,
                borrar: `ncatkill`,
                volver: `nback`,
              });
            } else if (F === `comp`)
              (i2.innerHTML = `<div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2 style="margin:0 0 6px">Redactar con corrector médico local</h2><span class="mu">Privacidad 100% en memoria · Castellano y Català</span></div>
            <p class="mu" style="margin-top:0">Pega o carga una plantilla, edítala y cópiala a la historia clínica. El texto vive exclusivamente en la memoria RAM de esta pestaña y se borra al cerrar.${K.mode === `public` ? ` Actualmente usa el servicio público de LanguageTool (<button class="gh lnk" data-a="ltset">cambiar a motor 100% Local</button>).` : K.mode === `clientside` ? ` <b>Motor híbrido 100% Local (Client-Side v${l})</b> activo: análisis morfológico, prosódico, concordancia y terminología clínica sin enviar ningún dato por red (<button class="gh lnk" data-a="ltset">ajustes y banco de pruebas</button>).` : ``}</p>
            ${K.mode === `off` ? `<div class="note">El corrector está desactivado. Activa el motor 100% Local para revisar castellano y catalán sin conexión.<div class="bar"><button class="or" data-a="ltset">Configurar corrector</button></div></div>` : ``}
            <div class="editor">${xt(St())}<div id="x" class="ed" contenteditable="true" spellcheck="false" lang="${K.lang === `ca` ? `ca` : `es`}" role="textbox" aria-multiline="true" aria-label="Texto a redactar" data-ph="Escribe o pega aquí el texto clínico a revisar (o carga un caso de prueba con los botones inferiores)…">${st(Tt)}</div></div>${pistaEditorFarmacos()}<p class="mu hint">F2 salta al siguiente campo ___ · Clic sobre palabra subrayada o Ctrl+. abre las sugerencias · Esc y luego Tab sale del editor</p>
            <div id="ltsum"></div>
            <div class="bar sticky-bar" style="align-items:center">
              <button class="or" data-a="ccopy">Copiar con formato</button>
              <button data-a="ccopyp">Solo texto</button>
              <button data-a="medabrir" title="Elegir un fármaco del catálogo y escribirlo en el cursor (Ctrl+M)">💉 Fármaco</button>
              <button data-a="lcheck">✓ Revisar ahora</button>
              <button data-a="ltdemo" data-c="es" title="Cargar ejemplo clínico en castellano para probar el corrector">Ejemplo ES</button>
              <button data-a="ltdemo" data-c="ca" title="Carregar exemple clínic en català per provar el corrector">Exemple CA</button>
              <button class="dg" data-a="cclear">Limpiar</button>
            </div>`),
                Vt(),
                setTimeout(() => Kt(), 25);
            else if (F === `ren`)
              i2.innerHTML = organizadorPlantillas.pantallaRenombrar(me, TEXTOS_PLANTILLAS, {
                guardar: `rensave`,
                volver: `back`,
              });
            else if (F === `catdel`) {
              let e4 = E.filter((e5) => Ze(e5, I)).length;
              i2.innerHTML = organizadorPlantillas.pantallaEliminar(I, e4, TEXTOS_PLANTILLAS, {
                mover: `catmove`,
                borrar: `catkill`,
                volver: `back`,
              });
            } else if (F === `edit`) {
              let e4 = H() || { title: ``, cat: pe === r2 ? `` : pe, text: `` },
                t4 = _e;
              (_e = null), (ge = !!t4);
              let n2 = t4 ? { ...e4, title: t4.t, cat: t4.c } : e4;
              (i2.innerHTML = `<button class="gh" data-a="cancel">← Cancelar</button><label>Título</label><input id="t" value="${f2(n2.title)}"><label>Categoría (usa / para subcategorías, p. ej. Urgencias / Trauma)</label><input id="c" list="cl" placeholder="Elige una o escribe una nueva" value="${f2(Ye(n2.cat))}"><datalist id="cl">${$e()
                .filter((e5) => e5 !== r2)
                .map((e5) => `<option value="${f2(e5)}">`)
                .join(
                  ``,
                )}</datalist><label>Texto de la plantilla</label><div class="editor">${xt(St())}<div id="x" class="ed" contenteditable="true" spellcheck="false" lang="${K.lang === `ca` ? `ca` : `es`}" role="textbox" aria-multiline="true" aria-label="Contenido de la plantilla">${t4 ? st(t4.x) : ct(n2)}</div></div><p class="mu hint">Ctrl+S guarda · F2 salta al siguiente campo ___ · Clic sobre palabra subrayada o Ctrl+. abre las sugerencias del corrector local · Esc y luego Tab sale del editor</p><div id="ltsum"></div><div class="bar" style="margin-top:12px"><button class="pr" data-a="save">Guardar</button><button data-a="cancel">Cancelar</button></div>`),
                Vt(),
                setTimeout(() => Kt(), 25);
            } else Tr(i2);
            eR(document.body, N);
          }
        }
        function wi(e3) {
          let t3 = JSON.parse(e3),
            n2 = t3,
            r3 = t3 && t3.colores;
          if ((t3 && Array.isArray(t3.plantillas) && (t3 = t3.plantillas), !Array.isArray(t3)))
            throw Error(`Formato inválido`);
          let i2 = t3.filter((e4) => e4 && e4.title && typeof e4.text == `string`),
            s2 =
              n2 &&
              ((Array.isArray(n2.notas) && n2.notas.length) ||
                (Array.isArray(n2.medicamentos) && n2.medicamentos.length) ||
                (n2.corrector_config && typeof n2.corrector_config == `object`) ||
                (n2.estadisticas_corrector && typeof n2.estadisticas_corrector == `object`) ||
                (Array.isArray(n2.historial_versiones) && n2.historial_versiones.length));
          if (!i2.length && !s2) throw Error(`Sin datos válidos`);
          U();
          let c2 = 0,
            l2 = 0;
          i2.forEach((e4) => {
            let t4 = T(e4.id) || w(),
              n3 = E.findIndex((e5) => e5.id === t4),
              r4 = {
                id: t4,
                title: String(e4.title),
                cat: String(e4.cat || ``),
                text: e4.text,
                fmt: e4.fmt === `html` ? `html` : void 0,
                fav: !!e4.fav,
                o: typeof e4.o == `number` ? e4.o : void 0,
              };
            n3 >= 0 ? ((E[n3] = r4), l2++) : (E.push(r4), c2++);
            // Si esa plantilla estaba en la papelera, la versión importada (activa) la sustituye.
            papeleraPlantillas = papeleraPlantillas.filter((x) => x.id !== t4);
          }),
            n2 &&
              Array.isArray(n2.papelera_plantillas) &&
              n2.papelera_plantillas.forEach((p) => {
                if (!p || !p.title || typeof p.text != `string`) return;
                const id = T(p.id) || w();
                if (E.some((x) => x.id === id) || papeleraPlantillas.some((x) => x.id === id)) return;
                papeleraPlantillas.push({
                  id,
                  title: String(p.title),
                  cat: String(p.cat || ``),
                  text: p.text,
                  fmt: p.fmt === `html` ? `html` : void 0,
                  fav: !!p.fav,
                  tr: +p.tr || Date.now(),
                });
              }),
            r3 &&
              typeof r3 == `object` &&
              (Object.keys(r3).forEach((e4) => {
                Ie.test(r3[e4]) && (R[e4] = r3[e4]);
              }),
              Fe());
          let u2 = 0;
          if (
            (n2 &&
              Array.isArray(n2.notas) &&
              (n2.notas.forEach((e4) => {
                if (!e4 || typeof e4.html != `string`) return;
                let t4 = T(e4.id) || w(),
                  n3 = z.findIndex((e5) => e5.id === t4),
                  r4 = {
                    id: t4,
                    title: String(e4.title || ``),
                    html: st(e4.html),
                    tags: (Array.isArray(e4.tags) ? e4.tags : [])
                      .map((e5) => String(e5).slice(0, 30))
                      .filter(Boolean),
                    cat: Ye(
                      typeof e4.cat == `string`
                        ? e4.cat
                        : Array.isArray(e4.tags) && e4.tags[0]
                          ? je(String(e4.tags[0]))
                          : ``,
                    ),
                    pin: !!e4.pin,
                    c: +e4.c || Date.now(),
                    u: +e4.u || Date.now(),
                    tr: +e4.tr || 0,
                  };
                n3 >= 0 ? (z[n3].u || 0) <= r4.u && (z[n3] = r4) : z.push(r4), u2++;
              }),
              rn()),
            n2 &&
              n2.colores_notas &&
              typeof n2.colores_notas == `object` &&
              (Object.keys(n2.colores_notas).forEach((e4) => {
                Ie.test(n2.colores_notas[e4]) && (Oe[e4] = n2.colores_notas[e4]);
              }),
              Fn()),
            n2 && n2.imagenes && typeof n2.imagenes == `object` && cr(n2.imagenes),
            n2 &&
              Array.isArray(n2.medicamentos) &&
              ((k = n2.medicamentos.map((e4) => String(e4).trim()).filter(Boolean)), Pe()),
            n2 && n2.corrector_config && typeof n2.corrector_config == `object`)
          ) {
            let e4 = n2.corrector_config;
            // Seguridad: una copia de seguridad nunca puede activar un corrector que envíe el texto
            // fuera del ordenador (servidor público o propio) ni cambiar su dirección. Solo se aceptan
            // los modos locales; los de red se configuran a mano en Configuración.
            const modoLocal = e4.mode === `clientside` || e4.mode === `off`;
            if (typeof e4.mode == `string` && !modoLocal && e4.mode !== K.mode)
              setTimeout(
                () =>
                  W(
                    `La copia pedía usar un corrector en red; por seguridad se mantiene el corrector actual.`,
                    0,
                    9e3,
                  ),
                1500,
              );
            if (
              (modoLocal && (K.mode = e4.mode),
              typeof e4.lang == `string` && (K.lang = e4.lang),
              typeof e4.picky == `boolean` && (K.picky = e4.picky),
              Array.isArray(e4.dic))
            ) {
              let t4 = /* @__PURE__ */ new Set([
                ...(Array.isArray(K.dic) ? K.dic : []),
                ...e4.dic.map((e5) => String(e5).trim()).filter(Boolean),
              ]);
              K.dic = Array.from(t4).sort(a2);
            }
            Nt();
          }
          if (n2 && n2.estadisticas_corrector && typeof n2.estadisticas_corrector == `object`) {
            let e4 = n2.estadisticas_corrector;
            (q = {
              s: typeof e4.s == `number` ? e4.s : q.s,
              g: typeof e4.g == `number` ? e4.g : q.g,
              t: typeof e4.t == `number` ? e4.t : q.t,
              checks: typeof e4.checks == `number` ? e4.checks : q.checks,
              totalLocalMs: typeof e4.totalLocalMs == `number` ? e4.totalLocalMs : q.totalLocalMs,
              savedSeconds: typeof e4.savedSeconds == `number` ? e4.savedSeconds : q.savedSeconds,
              lastUpdated: Date.now(),
            }),
              Pt();
          }
          if (n2 && Array.isArray(n2.calculadoras)) {
            let e4 = /* @__PURE__ */ new Map();
            sn.forEach((t4) => {
              t4 && t4.id && e4.set(t4.id, t4);
            }),
              n2.calculadoras.forEach((t4) => {
                if (!t4 || typeof t4.id != `string` || !t4.title) return;
                let n3 = e4.get(t4.id);
                (!n3 || (Number(t4.updatedAt) || 0) >= (Number(n3.updatedAt) || 0)) &&
                  e4.set(t4.id, {
                    id: String(t4.id),
                    title: String(t4.title).trim(),
                    shortTitle: String(t4.shortTitle || t4.title).trim(),
                    cat: Ye(String(t4.cat || `Reumatología y Salud Mental`)) || `Reumatología y Salud Mental`,
                    color: typeof t4.color == `string` ? t4.color : `#0d9488`,
                    subtitle: String(t4.subtitle || ``).trim(),
                    badges: Array.isArray(t4.badges)
                      ? t4.badges.map((e5) => String(e5).trim()).filter(Boolean)
                      : [`WebApp`, `HTML`],
                    htmlContent: typeof t4.htmlContent == `string` ? t4.htmlContent : n3?.htmlContent,
                    updatedAt: Number(t4.updatedAt) || Date.now(),
                  });
              }),
              (sn = Array.from(e4.values())),
              S.s(`plantillas_calcs_custom`, sn),
              un();
          }
          if (
            (n2 &&
              typeof n2.calculadora_activa == `string` &&
              cn.some((e4) => e4.id === n2.calculadora_activa) &&
              (gn = n2.calculadora_activa),
            n2 &&
              typeof n2.bloque_inicio == `string` &&
              ce.includes(n2.bloque_inicio) &&
              ((de = n2.bloque_inicio), S.s(`plantillas_start_block`, de)),
            n2 && (n2.idioma_interfaz === `es` || n2.idioma_interfaz === `ca`))
          ) {
            (N = n2.idioma_interfaz), S.s(`plantillas_lang`, N);
            try {
              localStorage.setItem(`lang`, N);
            } catch {}
            o(N);
          }
          return (
            n2 && Array.isArray(n2.historial_versiones) && ((ee = JL(n2.historial_versiones)), j()),
            qe(),
            (F = `list`),
            c2 + ` nuevas, ` + l2 + ` actualizadas` + (u2 ? ` · ` + u2 + ` notas` : ``)
          );
        }
        let Ti,
          Ei = 60,
          Di = () => {
            if ((clearTimeout(Ti), F === `list`)) {
              let e3 = document.getElementById(`list`);
              e3 && (e3.innerHTML = Gr());
            } else (F = `list`), Ci();
          },
          Oi = (e3) => {
            On()
              ? ((Se = e3), mi())
              : vn()
                ? ((_n = e3), mi())
                : xn()
                  ? ((bn = e3), mi())
                  : ((fe = e3),
                    (Ei = 60),
                    clearTimeout(Ti),
                    E.length > 80 ? (Ti = setTimeout(Di, 90)) : Di());
          };
        document.addEventListener(`input`, (e3) => {
          let t3 = e3.target;
          t3?.id === `gq` && Oi(t3.value);
        }),
          document.addEventListener(`search`, (e3) => {
            let t3 = e3.target;
            t3?.id === `gq` && Oi(t3.value);
          }),
          document.addEventListener(`change`, (e3) => {
            let t3 = e3.target;
            if ((t3?.id === `fi` || t3?.id === `fiTop`) && t3.files?.[0]) {
              let e4 = t3.files[0],
                n2 = new FileReader();
              (n2.onload = () => {
                if (t3.id === `fiTop`)
                  try {
                    let e5 = wi(String(n2.result));
                    Ci(), W(`Importado: ` + e5, 1);
                  } catch {
                    W(`El archivo no es un respaldo válido`);
                  }
                else {
                  let e5 = document.getElementById(`bk`);
                  e5 && (e5.value = String(n2.result)), W(`Archivo cargado: pulsa Importar`);
                }
              }),
                n2.readAsText(e4),
                (t3.value = ``);
            }
          }),
          document.addEventListener(`click`, (e3) => {
            let t3 = e3.target?.closest(`[data-a]`);
            if (!t3) return;
            let n2 = t3.dataset.a || ``,
              i2 = t3.dataset.id || ``,
              a3 = t3.dataset.c || ``;
            if (
              (Bn(),
              ge &&
                F === `edit` &&
                ![
                  `save`,
                  `fmt`,
                  `tab`,
                  `tbl`,
                  `fld`,
                  `medfld`,
                  `menu`,
                  `closenav`,
                  `fav`,
                  `org`,
                  `mv`,
                  `dlb`,
                  `srch`,
                  `catcol`,
                  `catcolx`,
                  `uilang`,
                ].includes(n2))
            ) {
              if (!confirm(`Tienes cambios sin guardar. ¿Descartarlos?`)) return;
              (ge = false), S.s(ye, null);
            }
            if (n2 === `setstart`)
              (de = ce.includes(a3) ? a3 : `plantillas`),
                S.s(`plantillas_start_block`, de),
                Sr(),
                Ci(),
                W(
                  {
                    plantillas: `Bloque de inicio configurado: Plantillas`,
                    notas: `Bloque de inicio configurado: Notas`,
                    redactar: `Bloque de inicio configurado: Redactar`,
                    calculadoras: `Bloque de inicio configurado: Calculadoras`,
                  }[de],
                );
            else if (n2 === `uilang`) di(a3 === `ca` ? `ca` : `es`, true);
            else if (n2 === `menu`) Ar();
            else if (n2 === `srch`) {
              let e4 = document.getElementById(`gq`);
              e4 && !e4.disabled && e4.focus();
            } else if (n2 === `scrollto`) {
              let e4 = t3.dataset.target;
              if (e4) {
                if (((yn = e4), !xn())) {
                  (F = `cfg`), (mr = e4), Ci();
                  return;
                }
                jr(),
                  document.querySelectorAll(`#app .chips [data-a="scrollto"]`).forEach((t5) => {
                    t5.classList.toggle(`on`, t5.dataset.target === e4);
                  }),
                  document.querySelectorAll(`#sidebody .rw [data-a="scrollto"]`).forEach((t5) => {
                    t5.closest(`.rw`)?.classList.toggle(`on`, t5.dataset.target === e4);
                  });
                let t4 = document.getElementById(e4);
                if (t4) {
                  if (e4 === `vercard`) {
                    let e5 = document.getElementById(`vermaster`);
                    e5 && (e5.open = true);
                  }
                  t4.scrollIntoView({ behavior: `smooth`, block: `start` });
                }
              }
            } else if (n2 === `veropen`) (F = `cfg`), (yn = `vercard`), (mr = `vercard`), Ci();
            else if (n2 === `verexpand`) {
              let e4 = document.getElementById(`vermaster`);
              e4 && (e4.open = true),
                document.querySelectorAll(`#vercard details.ver-entry`).forEach((e5) => {
                  e5.open = true;
                });
            } else if (n2 === `vercollapse`)
              document.querySelectorAll(`#vercard details.ver-entry`).forEach((e4, t4) => {
                e4.open = t4 === 0;
              });
            else if (n2 === `veradd`) {
              let e4 = document.getElementById(`vernum`),
                t4 = document.getElementById(`vertitle`),
                n3 = document.getElementById(`vernotes`),
                r3 = (e4?.value || ``).trim().replace(/^v/i, ``),
                i3 = (t4?.value || ``).trim(),
                a4 = (n3?.value || ``)
                  .split(
                    `
`,
                  )
                  .map((e5) => e5.trim())
                  .filter(Boolean);
              if (!r3 || !i3) {
                W(`Indica el número de versión y el título del cambio`);
                return;
              }
              let o2 = (a4.length ? a4 : [i3]).map((e5) => ({ category: `Nuevo`, text: e5 }));
              (ee = JL([
                {
                  version: r3,
                  date: Je(),
                  title: i3,
                  tag: `Registro persistente`,
                  summary: a4.join(` · `) || i3,
                  changes: o2,
                  custom: true,
                },
                ...ee.filter((e5) => e5.version !== r3),
              ])),
                j(),
                W(`Versión v${r3} registrada en el historial persistente`),
                Ci();
            } else if (n2 === `verreset`)
              confirm(`¿Restaurar el historial oficial de versiones eliminando notas personalizadas?`) &&
                ((ee = JL([])), j(), W(`Historial oficial de versiones restaurado`), Ci());
            else if (n2 === `fechaabrir`) {
              // Clic en una fecha de la vista de plantilla: calendario para elegir otra.
              const numero = +t3.dataset.i,
                modelo = t3.dataset.orig,
                original = leerFecha(modelo),
                cambios = fechasDe(P);
              if (!original) return;
              calendarioFechas.abrir(t3, {
                original,
                actual: cambios[numero] ? leerFecha(cambios[numero]) : original,
                alElegir: (fecha) => {
                  const texto = escribirFechaComo(modelo, fecha);
                  texto === modelo ? delete cambios[numero] : (cambios[numero] = texto);
                  xi();
                },
                alRestaurar: () => {
                  delete cambios[numero];
                  xi();
                },
              });
            } else if (n2 === `medslotfocus`) {
              // Clic en un hueco 💉 (o en un fármaco ya puesto) de la vista de plantilla.
              const segundo = t3.dataset.slot === `prev`;
              selectorFarmacos.abrirEnHueco(t3, {
                titulo: segundo
                  ? N === `ca`
                    ? `2n fàrmac`
                    : `2.º fármaco`
                  : N === `ca`
                    ? `1r fàrmac`
                    : `1.er fármaco`,
                actual: segundo ? ne : te,
                alElegir: (linea) => {
                  segundo ? (ne = linea) : (te = linea);
                  xi();
                },
                alQuitar: () => {
                  segundo ? (ne = ``) : (te = ``);
                  xi();
                },
              });
            } else if (n2 === `medclear`) (te = ``), (ne = ``), (ae = `primary`), xi();
            else if (n2 === `medabrir`) selectorFarmacos.abrirEnCursor();
            else if (n2 === `restoredb`)
              confirm(
                `¿Cargar la base de datos clínica predeterminada de Reumatología (plantillas, notas con imágenes, colores y fármacos)?`,
              ) && Si(false);
            else if (n2 === `copymed`) {
              let e4 = ae === `prev` && ne ? ne : te || ne;
              if (!e4) {
                W(`Selecciona primero un fármaco en el selector dinámico`);
                return;
              }
              let t4 = hi(e4);
              rt(t4), W(`Fármaco copiado: ` + (t4.length > 36 ? t4.slice(0, 36) + `…` : t4));
            } else if (n2 === `medsave`) {
              let e4 = document.getElementById(`medlist`);
              e4 &&
                ((k = e4.value
                  .split(
                    `
`,
                  )
                  .map((e5) => e5.trim())
                  .filter(Boolean)),
                Pe(),
                W(`Lista guardada (` + k.length + ` medicamentos)`),
                Ci());
            } else if (n2 === `medreset`)
              confirm(
                `¿Restablecer la lista predeterminada de ${u.length} medicamentos biológicos, orales y osteometabólicos?`,
              ) && ((k = u.slice()), Pe(), W(`Lista predeterminada restablecida`), Ci());
            else if (n2 === `ltignclr`)
              (K.ign = []),
                Mt.clear(),
                Nt(),
                (kt = null),
                W(`Se volverán a mostrar los avisos ignorados`),
                Ci();
            else if (n2 === `dpick`) yr();
            else if (n2 === `dexp`)
              (ur ? Promise.resolve() : yr()).then(() => {
                ur && br(false);
              });
            else if (n2 === `dimp`)
              (ur ? Promise.resolve() : yr()).then(() => {
                ur && xr();
              });
            else if (n2 === `drm`)
              (ur = null),
                (dr = false),
                S.s(`plantillas_dir`, null),
                S.s(`plantillas_dirauto`, false),
                (pr = ``),
                Ci();
            else if (n2 === `nimg`) {
              let e4 = document.getElementById(`x`),
                t4 = getSelection();
              (we =
                e4 && t4 && t4.rangeCount && e4.contains(t4.anchorNode)
                  ? t4.getRangeAt(0).cloneRange()
                  : null),
                Dr.click();
            } else if (n2 === `nprint`) nr();
            else if (
              [
                `ltfix`,
                `ltfixall`,
                `ltign`,
                `ltdic`,
                `ltgo`,
                `ltdemo`,
                `ltset`,
                `ltdefault`,
                `ltsave`,
                `lttest`,
                `lcheck`,
                `ccopy`,
                `ccopyp`,
              ].includes(n2)
            )
              tn(n2, t3);
            else if (n2 === `fmt`) document.execCommand(a3, false, void 0);
            else if (n2 === `tab`) document.execCommand(`insertText`, false, `	`);
            else if (n2 === `fld`) document.execCommand(`insertText`, false, `___`);
            else if (n2 === `medfld`) {
              let e4 = document.getElementById(`x`);
              e4 && e4.focus(),
                document.execCommand(`insertText`, false, `+++`),
                We(),
                W(`Marcador de fármaco (+++) insertado`);
            } else if (n2 === `tbl`) {
              let e4 = window.getSelection();
              if (!e4 || !e4.rangeCount) return;
              let t4 = e4.anchorNode,
                n3 = t4 && (t4.nodeType === 1 ? t4 : t4.parentElement),
                r3 = n3 ? n3.closest(`td, th`) : null,
                i3 = r3 ? r3.closest(`tr`) : null,
                o2 = i3 ? i3.closest(`table`) : null;
              if (a3 === `ins`)
                document.execCommand(
                  `insertHTML`,
                  false,
                  `<table><thead><tr><th>Parámetro</th><th>Resultado / Valor</th></tr></thead><tbody><tr><td>Dato 1</td><td>Dato 2</td></tr></tbody></table><br>`,
                );
              else if (a3 === `addrow` && i3) {
                let e5 = i3.cloneNode(true);
                e5.querySelectorAll(`td, th`).forEach((e6) => (e6.innerHTML = `&nbsp;`)),
                  i3.parentNode?.insertBefore(e5, i3.nextSibling);
              } else if (a3 === `delrow` && i3) i3.remove();
              else if (a3 === `addcol` && o2) {
                let e5 = r3 ? r3.cellIndex : 0;
                o2.querySelectorAll(`tr`).forEach((t5) => {
                  let n4 = t5.parentNode?.nodeName === `THEAD` || t5.querySelector(`th`),
                    r4 = document.createElement(n4 ? `th` : `td`);
                  (r4.innerHTML = `&nbsp;`),
                    t5.children[e5] ? t5.insertBefore(r4, t5.children[e5].nextSibling) : t5.appendChild(r4);
                });
              } else if (a3 === `delcol` && r3 && o2) {
                let e5 = r3.cellIndex;
                o2.querySelectorAll(`tr`).forEach((t5) => {
                  t5.children[e5] && t5.children[e5].remove();
                }),
                  o2.querySelector(`td,th`) || o2.remove();
              } else a3 === `deltbl` && o2 ? o2.remove() : W(`Coloca el cursor dentro de una tabla`);
              We();
            } else if (n2 === `impTop`) document.getElementById(`fiTop`)?.click();
            else if (
              ([
                `org`,
                `norg`,
                `npin`,
                `ntrash`,
                `mv`,
                `fav`,
                `del2`,
                `undo`,
                `catcol`,
                `catcolx`,
                `ncatcol`,
                `ncatcolx`,
              ].includes(n2) || document.body.classList.remove(`nav`),
              n2 !== `closenav`)
            ) {
              if (
                ([
                  `catren`,
                  `catdel`,
                  `catcol`,
                  `catcolx`,
                  `ncatren`,
                  `ncatdel`,
                  `ncatcol`,
                  `ncatcolx`,
                  `mv`,
                  `edt`,
                  `del2`,
                  `fav`,
                ].includes(n2) && e3.preventDefault(),
                n2 === `open`)
              )
                (P = i2), (F = `view`), (ie = false), (ae = `primary`), delete fechasPorPlantilla[i2], tt(i2);
              else if (n2 === `back` || n2 === `cancel`) F = n2 === `cancel` && P && H() ? `view` : `list`;
              else if (n2 === `chip`) pe = a3;
              else if (n2 === `ren`) (me = pe), (F = `ren`);
              else if (n2 === `catcol` || n2 === `ncatcol`) {
                // Mismo selector de color para categorías de plantillas y de notas.
                (De = n2 === `catcol` ? organizadorPlantillas : organizadorNotas), (be = a3);
                let e4 = t3.getBoundingClientRect();
                (V.style.left = Math.max(0, e4.left) + `px`),
                  (V.style.top = e4.bottom + `px`),
                  (V.value = De.colorDe(a3) || Ve());
                try {
                  V.showPicker ? V.showPicker() : V.click();
                } catch {
                  V.click();
                }
                return;
              } else if (n2 === `catcolx`) organizadorPlantillas.quitarColor(a3);
              else if (n2 === `catren`) (me = a3), (F = `ren`);
              else if (n2 === `rensave`) {
                let e4 = document.getElementById(`rn`),
                  t4 = Ye(e4?.value || ``);
                if (!t4 || t4 === r2) {
                  W(`Escribe un nombre válido`);
                  return;
                }
                t4 !== me &&
                  (U(),
                  organizadorPlantillas.renombrar(E, me, t4),
                  pe && (pe === me || pe.startsWith(me + ` / `)) && (pe = t4 + pe.slice(me.length)),
                  qe(),
                  W(`Categoría renombrada`, 1)),
                  (F = `list`);
              } else if (n2 === `catdel`) (I = a3), (F = `catdel`);
              else if (n2 === `catmove`)
                U(),
                  organizadorPlantillas.vaciar(E, I),
                  qe(),
                  (F = `list`),
                  W(`Plantillas movidas a Sin categoría`, 1);
              else if (n2 === `catkill`)
                U(),
                  papeleraPlantillas.push(
                    ...E.filter((e4) => Ze(e4, I)).map((e4) => ({ ...e4, tr: Date.now() })),
                  ),
                  (E = E.filter((e4) => !Ze(e4, I))),
                  organizadorPlantillas.borrarColores(I),
                  qe(),
                  (F = `list`),
                  H() || (P = null),
                  W(`Plantillas movidas a la papelera`, 1);
              else if (n2 === `drrec`) {
                let e4 = S.g(ye);
                e4 &&
                  ((_e = e4), (P = e4.id && E.some((t4) => t4.id === e4.id) ? e4.id : null), (F = `edit`));
              } else if (n2 === `drdel`) S.s(ye, null);
              else if (n2 === `sec`) {
                let e4 = document.body.classList;
                if (a3 === Cn() && a3 !== `comp` && Or()) {
                  Ar();
                  return;
                }
                a3 === `comp`
                  ? (Un(B), (F = a3))
                  : (e4.contains(`sb-off`) && Or() && (e4.remove(`sb-off`), S.s(`plantillas_sb`, 0), kr()),
                    a3 === `notes`
                      ? ((F = `notes`), z.some((e5) => e5.id === B) || Un(Rn()))
                      : a3 === `calc`
                        ? ((F = `calc`), cn.some((e5) => e5.id === gn) || (gn = cn[0].id))
                        : a3 === `cfg`
                          ? (Un(B), (F = `cfg`))
                          : (F = `list`));
              } else if (n2 === `copen`) cn.some((e4) => e4.id === i2) && (gn = i2), (F = `calc`);
              else if (n2 === `calc2comp` || n2 === `calc2note` || n2 === `calc2tpl` || n2 === `calccopy`) {
                ci().then((e4) => {
                  if (!e4)
                    W(
                      n2 === `calc2comp`
                        ? `Completa algún cuestionario en la calculadora antes de pasar a Redactar`
                        : n2 === `calc2note`
                          ? `Completa algún cuestionario en la calculadora antes de guardar en Notas`
                          : n2 === `calc2tpl`
                            ? `Completa algún cuestionario en la calculadora antes de crear una plantilla`
                            : `Completa algún cuestionario antes de copiar la nota`,
                    );
                  else if (n2 === `calccopy`) dt({ fmt: `html`, text: e4.html });
                  else if (F === `calc`) {
                    if (n2 === `calc2comp`) {
                      if (
                        Tt.replace(/<[^>]*>|&nbsp;|\s/g, ``) &&
                        !confirm(`Ya hay texto en Redactar. ¿Reemplazarlo por la nota de la calculadora?`)
                      )
                        return;
                      (Tt = e4.html), (F = `comp`), W(`Nota de la calculadora enviada a Redactar`);
                    } else if (n2 === `calc2note`) {
                      Ln();
                      let t4 = Date.now(),
                        n3 = {
                          id: w(),
                          title: e4.title,
                          html: e4.html,
                          tags: [`escalas`, `reumatologia`],
                          cat: Lr(e4.cat, Mn()),
                          pin: false,
                          c: t4,
                          u: t4,
                          tr: 0,
                        };
                      z.push(n3),
                        rn(),
                        xe === `trash` && (xe = `all`),
                        Un(n3.id),
                        (F = `notes`),
                        W(`Resultado guardado en Notas`, 1);
                    } else
                      (P = null),
                        (_e = { id: null, t: e4.title, c: Lr(e4.cat), x: e4.html, ts: Date.now() }),
                        (F = `edit`),
                        W(`Plantilla preconfigurada desde la calculadora; pulsa Guardar para confirmar`);
                    Ci();
                  }
                });
                return;
              } else if (n2 === `calcnew`) {
                li();
                return;
              } else if (n2 === `calcimp`) {
                ti(`new`, gn), Yr?.click();
                return;
              } else if (n2 === `calcupd`) {
                ti(`update`, gn);
                return;
              } else if (n2 === `calcexp`) {
                Qr(gn);
                return;
              } else if (n2 === `calcpickfile`) {
                ei(), Yr?.click();
                return;
              } else if (n2 === `calcmodalclose`) {
                (Y.open = false), $r();
                return;
              } else if (n2 === `calcmode`) {
                ei();
                let e4 = a3 === `update` ? `update` : `new`;
                if (((Y.mode = e4), e4 === `update`)) {
                  let e5 = cn.find((e6) => e6.id === Y.targetId) || cn.find((e6) => e6.id === gn) || cn[0];
                  e5 &&
                    ((Y.targetId = e5.id),
                    Y.htmlContent ||
                      ((Y.title = e5.title),
                      (Y.cat = e5.cat),
                      (Y.subtitle = e5.subtitle),
                      (Y.badgesStr = (e5.badges || []).join(`, `))));
                }
                $r();
                return;
              } else if (n2 === `calcsave`) {
                ei();
                let e4 = Y.title.trim(),
                  t4 = Ye(Y.cat.trim()) || `Reumatología y Salud Mental`,
                  n3 = Y.subtitle.trim() || `Calculadora clínica integrada como WebApp HTML autónoma.`,
                  r3 = Y.badgesStr
                    .split(`,`)
                    .map((e5) => e5.trim())
                    .filter(Boolean);
                if (!e4) {
                  W(`Indica un título para la calculadora`);
                  return;
                }
                if (Y.mode === `new`) {
                  if (!Y.htmlContent.trim()) {
                    W(`Selecciona primero un archivo .html para crear la nueva calculadora`);
                    return;
                  }
                  let i3 = `calc-` + w(),
                    a4 = {
                      id: i3,
                      title: e4,
                      shortTitle: e4,
                      cat: t4,
                      color: `#0d9488`,
                      subtitle: n3,
                      badges: r3.length ? r3 : [`WebApp`, `HTML`],
                      htmlContent: Y.htmlContent,
                      builtIn: false,
                      updatedAt: Date.now(),
                    };
                  sn.push(a4),
                    dn(),
                    (gn = i3),
                    (F = `calc`),
                    (Y.open = false),
                    $r(),
                    Ci(),
                    W(`Nueva calculadora WebApp integrada correctamente`);
                  return;
                }
                {
                  let i3 = Y.targetId || gn,
                    a4 = cn.find((e5) => e5.id === i3) || cn[0];
                  if (!a4) return;
                  let o2 = sn.findIndex((e5) => e5.id === a4.id),
                    s2 = Y.htmlContent.trim() || (o2 >= 0 ? sn[o2].htmlContent : a4.htmlContent),
                    c2 = {
                      id: a4.id,
                      title: e4,
                      shortTitle: e4,
                      cat: t4,
                      color: a4.color || `#0d9488`,
                      subtitle: n3,
                      badges: r3.length ? r3 : a4.badges || [`WebApp`, `HTML`],
                      htmlContent: s2,
                      builtIn: a4.builtIn,
                      updatedAt: Date.now(),
                    };
                  o2 >= 0 ? (sn[o2] = c2) : sn.push(c2),
                    dn(),
                    (gn = a4.id),
                    (F = `calc`),
                    (Y.open = false),
                    $r();
                  let l2 = document.getElementById(`app`);
                  l2 && (l2.innerHTML = ``), Ci(), W(`Calculadora actualizada correctamente`);
                  return;
                }
              } else if (n2 === `calcdel`) {
                let e4 = cn.find((e5) => e5.id === gn);
                if (!e4 || e4.builtIn || !confirm(`¿Eliminar la calculadora «${e4.title}» del catálogo?`))
                  return;
                (sn = sn.filter((t4) => t4.id !== e4.id)),
                  dn(),
                  (gn = cn[0]?.id || `fiq-phq9-icaf`),
                  Ci(),
                  W(`Calculadora eliminada del catálogo`);
                return;
              } else if (n2 === `calcreset`) {
                let e4 = cn.find((e5) => e5.id === gn);
                if (
                  !e4 ||
                  !e4.builtIn ||
                  !confirm(`¿Restaurar la versión original de fábrica de «${e4.title}»?`)
                )
                  return;
                (sn = sn.filter((t5) => t5.id !== e4.id)), dn();
                let t4 = document.getElementById(`app`);
                t4 && (t4.innerHTML = ``), Ci(), W(`Versión original de la calculadora restaurada`);
                return;
              } else if (n2 === `nopen`) Un(i2), (F = `notes`);
              else if (n2 === `nnew`) {
                let e4 = Date.now(),
                  t4 = {
                    id: w(),
                    title: ``,
                    html: ``,
                    cat: (z.find((e5) => e5.id === B && !e5.tr) || {}).cat || ``,
                    pin: false,
                    c: e4,
                    u: e4,
                    tr: 0,
                  };
                z.push(t4), rn(), xe === `trash` && (xe = `all`), Un(t4.id), (F = `notes`), (Te = `nt`);
              } else if (n2 === `nfil`) (xe = a3), (F = `notes`);
              else if (n2 === `norg`) Ee = !Ee;
              else if (n2 === `npin`) {
                let e4 = z.find((e5) => e5.id === (i2 || B));
                e4 && ((e4.pin = !e4.pin), rn());
              } else if (n2 === `ntrash`) {
                let e4 = z.find((e5) => e5.id === (i2 || B));
                e4 && ((e4.tr = Date.now()), rn(), e4.id === B && (B = Rn()), W(`Nota movida a la papelera`));
              } else if (n2 === `nrest`) {
                let e4 = z.find((e5) => e5.id === B);
                e4 && ((e4.tr = 0), rn(), (xe = `all`), W(`Nota restaurada`));
              } else if (n2 === `nkill`) {
                if (!confirm(`¿Eliminar definitivamente esta nota y sus imágenes? No se puede deshacer.`))
                  return;
                (z = z.filter((e4) => e4.id !== B)), rn(), (B = Rn()), ar();
              } else if (n2 === `nempty`) {
                if (!confirm(`¿Vaciar la papelera? Se eliminarán definitivamente las notas que contiene.`))
                  return;
                (z = z.filter((e4) => !e4.tr)), rn(), (xe = `all`), (B = Rn()), ar();
              } else if (n2 === `ncatcolx`) organizadorNotas.quitarColor(a3);
              else if (n2 === `ncatren`) (me = a3), (F = `nren`);
              else if (n2 === `ncatdel`) (I = a3), (F = `ncdel`);
              else if (n2 === `nback`) F = `notes`;
              else if (n2 === `nrensave`) {
                let e4 = document.getElementById(`rn`),
                  t4 = Ye(e4?.value || ``);
                if (!t4 || t4 === r2) {
                  W(`Escribe un nombre válido`);
                  return;
                }
                t4 !== me &&
                  (Ln(), organizadorNotas.renombrar(z, me, t4), rn(), W(`Categoría renombrada`, 1)),
                  (F = `notes`);
              } else if (n2 === `ncatmove`)
                Ln(),
                  organizadorNotas.vaciar(z, I),
                  rn(),
                  (F = `notes`),
                  W(`Notas movidas a Sin categoría`, 1);
              else if (n2 === `ncatkill`) {
                Ln();
                let e4 = Date.now();
                z.forEach((t4) => {
                  !t4.tr && jn(t4, I) && (t4.tr = e4);
                }),
                  organizadorNotas.borrarColores(I),
                  rn(),
                  (F = `notes`),
                  z.some((e5) => e5.id === B && !e5.tr) || (B = Rn()),
                  W(`Notas movidas a la papelera`, 1);
              } else if (n2 === `comp`) F = `comp`;
              else if (n2 === `use`) {
                if (
                  Tt.replace(/<[^>]*>|&nbsp;|\s/g, ``) &&
                  !confirm(`Ya hay texto en Redactar. ¿Reemplazarlo por esta plantilla?`)
                )
                  return;
                let e4 = gi(H(), false);
                (Tt = st(ct(e4.tObj))), (F = `comp`);
              } else if (n2 === `cclear`) {
                if (!confirm(`¿Borrar todo el texto de Redactar?`)) return;
                let e4 = document.getElementById(`x`);
                e4 && (e4.innerHTML = ``), (Tt = ``), (At = []), Lt(), (Jt.hidden = true);
              } else if (n2 === `new`) (P = null), (F = `edit`);
              else if (n2 === `edit`) F = `edit`;
              else if (n2 === `edt`) (P = i2), (F = `edit`);
              else if (n2 === `copy`) {
                P && tt(P), dt(gi(H(), false).tObj);
                return;
              } else if (n2 === `copyp`) {
                P && tt(P), rt(ut(gi(H(), false).tObj));
                return;
              } else if (n2 === `fav`) {
                let e4 = E.find((e5) => e5.id === (i2 || P));
                e4 && ((e4.fav = !e4.fav), qe());
              } else if (n2 === `dup`) {
                U();
                let e4 = H();
                if (e4) {
                  let t4 = { ...e4, id: w(), title: e4.title + ` (copia)`, fav: false, o: void 0 };
                  E.push(t4), qe(), (P = t4.id), (F = `edit`);
                }
              } else if (n2 === `del` || n2 === `del2`) {
                let e4 = i2 || P,
                  plantilla = E.find((t4) => t4.id === e4);
                U(),
                  plantilla && papeleraPlantillas.push({ ...plantilla, tr: Date.now() }),
                  (E = E.filter((t4) => t4.id !== e4)),
                  qe(),
                  P === e4 && ((P = null), (F = `list`)),
                  W(`Plantilla movida a la papelera`, 1);
              } else if (n2 === `org`) L = !L;
              // ── Papelera de plantillas ──
              else if (n2 === `tpap`) verPapeleraPlantillas = true;
              else if (n2 === `tpapsalir`) (verPapeleraPlantillas = false), F === `tpap` && (F = `list`);
              else if (n2 === `tpapver`) (plantillaEnPapelera = i2), (F = `tpap`);
              else if (n2 === `tpaprest`) {
                const id = i2 || plantillaEnPapelera,
                  plantilla = papeleraPlantillas.find((x) => x.id === id);
                if (!plantilla) return;
                U();
                papeleraPlantillas = papeleraPlantillas.filter((x) => x !== plantilla);
                delete plantilla.tr;
                E.push(plantilla);
                qe();
                papeleraPlantillas.length || (verPapeleraPlantillas = false);
                F === `tpap` && ((P = plantilla.id), (F = `view`));
                W(`Plantilla restaurada`);
              } else if (n2 === `tpapkill`) {
                if (!confirm(`¿Eliminar definitivamente esta plantilla? No se puede deshacer.`)) return;
                const id = i2 || plantillaEnPapelera;
                papeleraPlantillas = papeleraPlantillas.filter((x) => x.id !== id);
                qe();
                papeleraPlantillas.length || (verPapeleraPlantillas = false);
                F === `tpap` && (F = `list`);
                W(`Plantilla eliminada`);
              } else if (n2 === `tpapvaciar`) {
                if (
                  !confirm(`¿Vaciar la papelera? Se eliminarán definitivamente las plantillas que contiene.`)
                )
                  return;
                papeleraPlantillas = [];
                qe();
                verPapeleraPlantillas = false;
                F === `tpap` && (F = `list`);
                W(`Papelera vaciada`);
              } else if (n2 === `more`) Ei += 200;
              else if (n2 === `undo`) {
                if (On()) {
                  if (!Ae.length) return;
                  let e4 = JSON.parse(Ae.pop());
                  (z = e4.n),
                    (Oe = e4.nc || {}),
                    Fn(),
                    rn(),
                    B && !z.some((e5) => e5.id === B) && (B = Rn()),
                    W(`Cambio deshecho`);
                } else {
                  if (!Ge.length) return;
                  let e4 = JSON.parse(Ge.pop());
                  Array.isArray(e4)
                    ? (E = e4)
                    : ((E = e4.t), (R = e4.c || {}), (papeleraPlantillas = e4.p || []), Fe()),
                    qe(),
                    P && !H() && ((P = null), (F = `list`)),
                    W(`Cambio deshecho`);
                }
              } else if (n2 === `save`) {
                let e4 = document.getElementById(`t`),
                  t4 = document.getElementById(`c`),
                  n3 = document.getElementById(`x`),
                  r3 = (e4?.value || ``).trim() || `Sin título`,
                  i3 = Lr(t4?.value || ``),
                  a4 = st(n3?.innerHTML || ``);
                U();
                let o2 = H();
                if (o2) Object.assign(o2, { title: r3, cat: i3, text: a4, fmt: `html` });
                else {
                  let e5 = { id: w(), title: r3, cat: i3, text: a4, fmt: `html` };
                  E.push(e5), (P = e5.id);
                }
                qe(), (ge = false), S.s(ye, null), (F = `view`), W(`Guardado`);
              } else if (n2 === `backup`) (F = `cfg`), (yn = `dircard`), (mr = `dircard`);
              else if (n2 === `cpbk`) rt(et()), S.s(`plantillas_lb`, Date.now());
              else if (n2 === `snz`) S.s(`plantillas_snz`, Date.now() + 2592e5);
              else if (n2 === `dlb`) {
                (async () => {
                  let e4 = await sr();
                  nt(`plantillas-` + Je() + `.json`, e4),
                    S.s(`plantillas_lb`, Date.now()),
                    W(`Descargando respaldo JSON…`);
                })();
                return;
              } else if (n2 === `rest`) {
                let e4 = O[+(t3.dataset.i || 0)];
                if (!e4) return;
                U(),
                  (E = e4.t ? JSON.parse(JSON.stringify(e4.t)) : JSON.parse(e4.j)),
                  qe(),
                  e4.nt && ((z = JSON.parse(JSON.stringify(e4.nt))), rn()),
                  (P = null),
                  (F = `list`),
                  W(`Copia restaurada`, 1);
              } else if (n2 === `imp`)
                try {
                  W(`Importado: ` + wi(document.getElementById(`bk`)?.value || ``), 1);
                } catch {
                  W(`Texto no válido`);
                  return;
                }
              Ci();
            }
          }),
          Me &&
            (Me.onmessage = async () => {
              if (!p) return;
              let e3 = await x(p);
              if (e3 && e3.plantillas) {
                if (
                  (e3.plantillas_meds && (k = e3.plantillas_meds),
                  e3.plantillas_changelog && (ee = JL(e3.plantillas_changelog)),
                  e3.plantillas_lang === `es` || e3.plantillas_lang === `ca`)
                ) {
                  N = e3.plantillas_lang;
                  try {
                    localStorage.setItem(`lang`, N);
                  } catch {}
                  (document.documentElement.lang = N), o(N), ui(N);
                }
                e3.plantillas_lt && typeof e3.plantillas_lt == `object` && Object.assign(K, e3.plantillas_lt),
                  e3.plantillas_lt_stats &&
                    typeof e3.plantillas_lt_stats == `object` &&
                    ((q = Object.assign({ ...UL }, e3.plantillas_lt_stats)), i({ ...q })),
                  Object.assign(d, e3),
                  (E = d.plantillas),
                  (papeleraPlantillas = d.plantillas_papelera || []),
                  (R = d.plantillas_colors || {}),
                  (D = d.plantillas_rec || D),
                  (O = d.plantillas_auto || O);
                {
                  Oe = d.plantillas_ncolors || {};
                  let e4 = F === `notes` && Ce ? z.find((e5) => e5.id === B) : null;
                  if (
                    ((z = d.plantillas_notes || []),
                    z.forEach((e5) => {
                      (e5.tags = Array.isArray(e5.tags) ? e5.tags : []),
                        typeof e5.cat != `string` && (e5.cat = ``);
                    }),
                    e4)
                  ) {
                    let t3 = z.findIndex((t4) => t4.id === e4.id);
                    t3 >= 0 ? (z[t3] = e4) : z.push(e4);
                  }
                }
                F === `edit` && ge
                  ? W(`Otra pestaña ha actualizado las plantillas; tu edición sigue sin guardar.`, 0, 6e3)
                  : F === `notes` &&
                      (Ce ||
                        (document.activeElement &&
                          document.activeElement.closest &&
                          document.activeElement.closest(`#x,#nt`)))
                    ? mi()
                    : Ci();
              }
            }),
          S.g(`plantillas_sb`) === 1 && document.body.classList.add(`sb-off`),
          kr(),
          addEventListener(`resize`, kr);
        let ki = document.getElementById(`sidebody`),
          Ai = document.querySelector(`#side #pane .sb-head`),
          ji = () => {
            ki && Ai && Ai.classList.toggle(`scrolled`, ki.scrollTop > 2);
          };
        ki && (ki.addEventListener(`scroll`, ji, { passive: true }), ji()),
          (document.title = `Plantillas clínicas · v` + l);
        let Mi = document.getElementById(`ver`);
        Mi && (Mi.textContent = `v` + l),
          S.g(`plantillas_user_seed_v42`) || (await Si(true)),
          Nr(true),
          Ci(),
          ji(),
          setTimeout(ar, 5e3);
      })().catch((e2) => console.error(e2));
    }, []),
    (0, $.jsxs)($.Fragment, {
      children: [
        (0, $.jsxs)(`div`, {
          className: `shell`,
          children: [
            (0, $.jsxs)(`aside`, {
              id: `side`,
              "aria-label": `Navegación`,
              children: [
                (0, $.jsxs)(`nav`, {
                  className: `rail2`,
                  "aria-label": `Secciones`,
                  children: [
                    (0, $.jsxs)(`svg`, {
                      className: `logo2`,
                      viewBox: `0 0 256 256`,
                      role: `img`,
                      "aria-label": `Plantillas clínicas v${KL}`,
                      children: [
                        (0, $.jsx)(`title`, { children: `Plantillas clínicas v${KL}` }),
                        (0, $.jsxs)(`defs`, {
                          children: [
                            (0, $.jsxs)(`linearGradient`, {
                              id: `lgbg2`,
                              x1: `0`,
                              y1: `0`,
                              x2: `1`,
                              y2: `1`,
                              children: [
                                (0, $.jsx)(`stop`, { offset: `0%`, stopColor: `#3730a3` }),
                                (0, $.jsx)(`stop`, { offset: `50%`, stopColor: `#4f46e5` }),
                                (0, $.jsx)(`stop`, { offset: `100%`, stopColor: `#0284c7` }),
                              ],
                            }),
                            (0, $.jsxs)(`linearGradient`, {
                              id: `docGrad2`,
                              x1: `0`,
                              y1: `0`,
                              x2: `0`,
                              y2: `1`,
                              children: [
                                (0, $.jsx)(`stop`, { offset: `0%`, stopColor: `#ffffff` }),
                                (0, $.jsx)(`stop`, { offset: `100%`, stopColor: `#f8fafc` }),
                              ],
                            }),
                            (0, $.jsxs)(`linearGradient`, {
                              id: `backGrad2`,
                              x1: `0`,
                              y1: `0`,
                              x2: `1`,
                              y2: `1`,
                              children: [
                                (0, $.jsx)(`stop`, { offset: `0%`, stopColor: `#818cf8` }),
                                (0, $.jsx)(`stop`, { offset: `100%`, stopColor: `#38bdf8` }),
                              ],
                            }),
                            (0, $.jsxs)(`linearGradient`, {
                              id: `crossGrad2`,
                              x1: `0`,
                              y1: `0`,
                              x2: `1`,
                              y2: `1`,
                              children: [
                                (0, $.jsx)(`stop`, { offset: `0%`, stopColor: `#06b6d4` }),
                                (0, $.jsx)(`stop`, { offset: `100%`, stopColor: `#059669` }),
                              ],
                            }),
                            (0, $.jsxs)(`linearGradient`, {
                              id: `clipGrad2`,
                              x1: `0`,
                              y1: `0`,
                              x2: `0`,
                              y2: `1`,
                              children: [
                                (0, $.jsx)(`stop`, { offset: `0%`, stopColor: `#e2e8f0` }),
                                (0, $.jsx)(`stop`, { offset: `50%`, stopColor: `#cbd5e1` }),
                                (0, $.jsx)(`stop`, { offset: `100%`, stopColor: `#94a3b8` }),
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsx)(`rect`, { width: `256`, height: `256`, rx: `56`, fill: `url(#lgbg2)` }),
                        (0, $.jsx)(`rect`, {
                          x: `2`,
                          y: `2`,
                          width: `252`,
                          height: `252`,
                          rx: `54`,
                          fill: `none`,
                          stroke: `#ffffff`,
                          strokeWidth: `2.5`,
                          strokeOpacity: `0.25`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `42`,
                          y: `44`,
                          width: `168`,
                          height: `174`,
                          rx: `18`,
                          fill: `url(#backGrad2)`,
                          opacity: `0.45`,
                          transform: `rotate(-6 128 131)`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `48`,
                          y: `40`,
                          width: `160`,
                          height: `182`,
                          rx: `18`,
                          fill: `url(#docGrad2)`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `66`,
                          y: `66`,
                          width: `38`,
                          height: `38`,
                          rx: `11`,
                          fill: `url(#crossGrad2)`,
                        }),
                        (0, $.jsx)(`path`, {
                          d: `M85 73.5v23M73.5 85h23`,
                          stroke: `#ffffff`,
                          strokeWidth: `4.5`,
                          strokeLinecap: `round`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `114`,
                          y: `73`,
                          width: `76`,
                          height: `8`,
                          rx: `4`,
                          fill: `#1e293b`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `114`,
                          y: `89`,
                          width: `50`,
                          height: `6`,
                          rx: `3`,
                          fill: `#64748b`,
                        }),
                        (0, $.jsx)(`circle`, { cx: `76`, cy: `126`, r: `5`, fill: `#4f46e5` }),
                        (0, $.jsx)(`rect`, {
                          x: `91`,
                          y: `122.5`,
                          width: `97`,
                          height: `7`,
                          rx: `3.5`,
                          fill: `#334155`,
                        }),
                        (0, $.jsx)(`circle`, { cx: `76`, cy: `148`, r: `5`, fill: `#0284c7` }),
                        (0, $.jsx)(`rect`, {
                          x: `91`,
                          y: `144.5`,
                          width: `82`,
                          height: `7`,
                          rx: `3.5`,
                          fill: `#475569`,
                        }),
                        (0, $.jsx)(`circle`, { cx: `76`, cy: `170`, r: `5`, fill: `#059669` }),
                        (0, $.jsx)(`rect`, {
                          x: `91`,
                          y: `166.5`,
                          width: `92`,
                          height: `7`,
                          rx: `3.5`,
                          fill: `#64748b`,
                        }),
                        (0, $.jsx)(`circle`, { cx: `76`, cy: `191`, r: `5`, fill: `#cbd5e1` }),
                        (0, $.jsx)(`rect`, {
                          x: `71`,
                          y: `191`,
                          width: `114`,
                          height: `5`,
                          rx: `2.5`,
                          fill: `#cbd5e1`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `88`,
                          y: `27`,
                          width: `80`,
                          height: `24`,
                          rx: `7`,
                          fill: `url(#clipGrad2)`,
                        }),
                        (0, $.jsx)(`rect`, {
                          x: `108`,
                          y: `23`,
                          width: `40`,
                          height: `8`,
                          rx: `4`,
                          fill: `#334155`,
                        }),
                        (0, $.jsx)(`circle`, { cx: `128`, cy: `38`, r: `3`, fill: `#1e293b` }),
                        (0, $.jsx)(`line`, {
                          x1: `94`,
                          y1: `47`,
                          x2: `162`,
                          y2: `47`,
                          stroke: `#ffffff`,
                          strokeWidth: `1.5`,
                          strokeOpacity: `0.5`,
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `sec`,
                      "data-c": `tpl`,
                      title: `Plantillas`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`rect`, { width: `8`, height: `4`, x: `8`, y: `2`, rx: `1` }),
                            (0, $.jsx)(`path`, {
                              d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,
                            }),
                            (0, $.jsx)(`path`, { d: `M12 11h4` }),
                            (0, $.jsx)(`path`, { d: `M12 16h4` }),
                            (0, $.jsx)(`path`, { d: `M8 11h.01` }),
                            (0, $.jsx)(`path`, { d: `M8 16h.01` }),
                          ],
                        }),
                        `Plantillas`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `sec`,
                      "data-c": `notes`,
                      title: `Notas`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`path`, {
                              d: `M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z`,
                            }),
                            (0, $.jsx)(`path`, { d: `M15 3v6h6` }),
                          ],
                        }),
                        `Notas`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `sec`,
                      "data-c": `comp`,
                      title: `Redactar con corrector local`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`path`, { d: `M12 20h9` }),
                            (0, $.jsx)(`path`, { d: `M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z` }),
                          ],
                        }),
                        `Redactar`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `sec`,
                      "data-c": `calc`,
                      title: `Calculadoras clínicas`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`rect`, { width: `16`, height: `20`, x: `4`, y: `2`, rx: `2` }),
                            (0, $.jsx)(`line`, { x1: `8`, x2: `16`, y1: `6`, y2: `6` }),
                            (0, $.jsx)(`line`, { x1: `16`, x2: `16`, y1: `14`, y2: `18` }),
                            (0, $.jsx)(`path`, { d: `M16 10h.01` }),
                            (0, $.jsx)(`path`, { d: `M12 10h.01` }),
                            (0, $.jsx)(`path`, { d: `M8 10h.01` }),
                            (0, $.jsx)(`path`, { d: `M12 14h.01` }),
                            (0, $.jsx)(`path`, { d: `M8 14h.01` }),
                            (0, $.jsx)(`path`, { d: `M12 18h.01` }),
                            (0, $.jsx)(`path`, { d: `M8 18h.01` }),
                          ],
                        }),
                        `Calculadoras`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `srch`,
                      title: `Buscar (/)`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`circle`, { cx: `11`, cy: `11`, r: `7` }),
                            (0, $.jsx)(`path`, { d: `m20 20-3.5-3.5` }),
                          ],
                        }),
                        `Buscar`,
                      ],
                    }),
                    (0, $.jsx)(`span`, { className: `grow` }),
                    (0, $.jsxs)(`button`, {
                      className: `ib2`,
                      "data-a": `sec`,
                      "data-c": `cfg`,
                      title: `Configuración`,
                      children: [
                        (0, $.jsxs)(`svg`, {
                          viewBox: `0 0 24 24`,
                          "aria-hidden": `true`,
                          children: [
                            (0, $.jsx)(`path`, { d: `M20 7h-9` }),
                            (0, $.jsx)(`path`, { d: `M14 17H5` }),
                            (0, $.jsx)(`circle`, { cx: `17`, cy: `17`, r: `3` }),
                            (0, $.jsx)(`circle`, { cx: `7`, cy: `7`, r: `3` }),
                          ],
                        }),
                        `Config.`,
                      ],
                    }),
                    (0, $.jsx)(`button`, {
                      type: `button`,
                      className: `ver ver-btn`,
                      id: `ver`,
                      "data-a": `veropen`,
                      title: `Ver historial de versiones y cambios en Configuración`,
                      children: `v${KL}`,
                    }),
                  ],
                }),
                (0, $.jsxs)(`div`, {
                  className: `pane2`,
                  id: `pane`,
                  children: [
                    (0, $.jsxs)(`div`, {
                      className: `sb-head`,
                      children: [
                        (0, $.jsx)(`b`, { id: `ptitle`, children: `Plantillas` }),
                        (0, $.jsx)(`button`, {
                          id: `menu`,
                          className: `ib`,
                          "data-a": `menu`,
                          title: `Ocultar el panel`,
                          "aria-controls": `pane`,
                          "aria-expanded": `true`,
                          children: `‹`,
                        }),
                      ],
                    }),
                    (0, $.jsx)(`div`, { id: `sidebody` }),
                  ],
                }),
              ],
            }),
            (0, $.jsxs)(`div`, {
              className: `main`,
              children: [
                (0, $.jsxs)(`header`, {
                  className: `top`,
                  children: [
                    (0, $.jsx)(`button`, {
                      id: `menu2`,
                      className: `ib`,
                      "data-a": `menu`,
                      title: `Mostrar el panel de plantillas`,
                      "aria-controls": `side`,
                      children: `☰`,
                    }),
                    (0, $.jsx)(`input`, {
                      id: `gq`,
                      type: `search`,
                      placeholder: `Buscar en nombres y contenido…`,
                      autoComplete: `off`,
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `acts`,
                      children: [
                        (0, $.jsxs)(`div`, {
                          className: `lang-switch`,
                          role: `group`,
                          "aria-label": `Idioma de toda la aplicación`,
                          children: [
                            (0, $.jsx)(`button`, {
                              type: `button`,
                              className: `lang-btn${a === `es` ? ` on` : ``}`,
                              "data-a": `uilang`,
                              "data-c": `es`,
                              "aria-pressed": a === `es`,
                              title: `Cambiar toda la interfaz a Castellano`,
                              children: `ES`,
                            }),
                            (0, $.jsx)(`button`, {
                              type: `button`,
                              className: `lang-btn${a === `ca` ? ` on` : ``}`,
                              "data-a": `uilang`,
                              "data-c": `ca`,
                              "aria-pressed": a === `ca`,
                              title: `Canviar tota la interfície a Català`,
                              children: `CA`,
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`button`, {
                          id: `undo`,
                          className: `gh`,
                          "data-a": `undo`,
                          style: { display: `none` },
                          children: [`↶`, (0, $.jsx)(`span`, { className: `lbl`, children: ` Deshacer` })],
                        }),
                      ],
                    }),
                    (0, $.jsx)(`input`, {
                      type: `file`,
                      id: `fiTop`,
                      accept: `.json,.txt`,
                      style: { display: `none` },
                    }),
                  ],
                }),
                (0, $.jsx)(`div`, { id: `app` }),
              ],
            }),
          ],
        }),
        (0, $.jsx)(`div`, { id: `bk0`, "data-a": `closenav` }),
        (0, $.jsx)(`div`, { id: `toast` }),
        t &&
          (0, y.createPortal)(
            (0, $.jsx)(GL, {
              stats: r,
              lang: a,
              onReset: () => s.current.reset(),
              onSimulateBatch: () => s.current.simulate(),
              onGoToCompose: () => s.current.goCompose(),
            }),
            t,
          ),
      ],
    })
  );
}
(0, b.createRoot)(document.getElementById(`root`)).render((0, $.jsx)(mR, {}));
