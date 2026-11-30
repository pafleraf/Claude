function qvDrugNear(e, t, n) {
  let r = M(e);
  if (r.length < 6 || qvDrugs().has(r) || qvMedW.has(e) || (t && t.check(e, n))) return null;
  let i = (qvDrugIx.get(r.slice(0, 2)) || [])
    .map((e2) => [e2, te(r, e2)])
    .filter(([e2, t2]) => t2 > 0 && t2 <= (r.length >= 9 ? 2 : 1))
    .sort((e2, t2) => e2[1] - t2[1])
    .slice(0, 3)
    .map((e2) => e2[0]);
  return i.length ? i : null;
}
var qvLasa = [
    [`prednisona`, `prednisolona`],
    [`metamizol`, `metimazol`],
    [`metamizol`, `tiamazol`],
    [`hidroxicloroquina`, `hidroxicarbamida`],
    [`hidralazina`, `hidroxizina`],
    [`dopamina`, `dobutamina`],
    [`efedrina`, `epinefrina`],
    [`lamotrigina`, `lamivudina`],
    [`risperidona`, `ropinirol`],
    [`tramadol`, `trazodona`],
    [`carbamazepina`, `oxcarbazepina`],
    [`vinblastina`, `vincristina`],
    [`ciclosporina`, `cicloserina`],
    [`cisplatino`, `carboplatino`],
    [`daunorubicina`, `doxorubicina`],
    [`quinina`, `quinidina`],
    [`sulfasalazina`, `sulfadiazina`],
    [`azatioprina`, `azacitidina`],
    [`infliximab`, `rituximab`],
    [`levetiracetam`, `levofloxacino`],
    [`morfina`, `hidromorfona`],
    [`nicardipino`, `nifedipino`],
    [`valaciclovir`, `valganciclovir`],
    [`clonazepam`, `lorazepam`],
    [`glipizida`, `glimepirida`],
    [`folínico`, `fólico`],
  ],
  qvLasaM = null;
function qvLasaGet(e) {
  if (!qvLasaM) {
    qvLasaM = /* @__PURE__ */ new Map();
    for (let [e2, t] of qvLasa)
      (qvLasaM.get(M(e2)) || qvLasaM.set(M(e2), []).get(M(e2))).push(t),
        t !== `fólico` && (qvLasaM.get(M(t)) || qvLasaM.set(M(t), []).get(M(t))).push(e2);
  }
  return qvLasaM.get(M(e));
}
var qvColES = [
    [/\bdolor(?:es)? de (?:barriga|tripa|vientre)\b/gi, [`dolor abdominal`]],
    [/\bdolor(?:es)? de cabeza\b/gi, [`cefalea`]],
    [/\bataques? (?:al|de) coraz[oó]n\b/gi, [`infarto agudo de miocardio`]],
    [/\bfalta de aire\b/gi, [`disnea`]],
    [/\b(?:sensaci[oó]n de )?ahogo\b/gi, [`disnea`]],
    [/\btensi[oó]n (?:alta|elevada)\b/gi, [`hipertensión arterial`]],
    [/\btensi[oó]n baja\b/gi, [`hipotensión arterial`]],
    [/\baz[uú]car (?:alto|elevado)\b/gi, [`hiperglucemia`]],
    [/\baz[uú]car bajo\b/gi, [`hipoglucemia`]],
    [/\bganas de vomitar\b/gi, [`náuseas`]],
    [/\bpicor(?:es)?\b/gi, [`prurito`]],
    [/\bronchas\b/gi, [`habones`, `lesiones habonosas`]],
    [/\bsangre en (?:la )?orina\b/gi, [`hematuria`]],
    [/\bsangre en (?:las )?heces\b/gi, [`rectorragia`, `hematoquecia`]],
    [/\bheces negras\b/gi, [`melenas`]],
    [/\b(?:ardor|acidez) de est[oó]mago\b/gi, [`pirosis`]],
    [/\bdolor de garganta\b/gi, [`odinofagia`]],
    [/\bdolor al tragar\b/gi, [`odinofagia`]],
    [/\bdificultad para tragar\b/gi, [`disfagia`]],
    [/\b(?:p[eé]rdida|falta) de apetito\b/gi, [`hiporexia`, `anorexia`]],
    [/\bcansancio\b/gi, [`astenia`]],
    [/\bpiernas hinchadas\b/gi, [`edema en miembros inferiores`]],
    [/\bhinchaz[oó]n de (?:las )?piernas\b/gi, [`edema en miembros inferiores`]],
    [/\btobillos hinchados\b/gi, [`edema maleolar`]],
    [/\bdolor de o[ií]do\b/gi, [`otalgia`]],
    [/\bdolor de muelas\b/gi, [`odontalgia`]],
    [/\bsangrado (?:de|por la) nariz\b/gi, [`epistaxis`]],
    [/\bdolor de pecho\b/gi, [`dolor torácico`]],
    [/\bescozor al orinar\b/gi, [`disuria`]],
    [/\bderrame cerebral\b/gi, [`ictus`]],
    [/\bembolia cerebral\b/gi, [`ictus`]],
    [/\bdolor de espalda baja\b/gi, [`lumbalgia`]],
    [/\bdolor de huesos\b/gi, [`dolor óseo`]],
  ],
  qvColCA = [
    [/\bmal de (?:panxa|ventre)\b/gi, [`dolor abdominal`]],
    [/\bmal de cap\b/gi, [`cefalea`, `cefalàlgia`]],
    [/\bmal de coll\b/gi, [`odinofàgia`]],
    [/\bmal de pit\b/gi, [`dolor toràcic`]],
    [/\bfalta d'aire\b/gi, [`dispnea`]],
    [/\bpressi[oó] alta\b/gi, [`hipertensió arterial`]],
    [/\bsucre alt\b/gi, [`hiperglucèmia`]],
    [/\bcremor d'est[oó]mac\b/gi, [`pirosi`]],
    [/\bsang a l'orina\b/gi, [`hematúria`]],
    [/\bcansament\b/gi, [`astènia`]],
    [/\bcames inflades\b/gi, [`edema a les extremitats inferiors`]],
  ];
var qvMedS = null,
  qvMedW = new Set(
    `abatacept adalimumab adenopatía adenopatías afebril afebriles alopurinol anakinra angioedema angiografía anifrolumab antiagregante antiagregantes antibiograma antibioterapia anticoagulación anticoagulante anticoagulantes antidiabético antidiabéticos antiemético antiepiléptico antifúngico antihipertensivo antihipertensivos antinucleares antiviral antivirales apremilast arteritis artralgia artralgias artrocentesis artroplastia atelectasia autoinmune autoinmunes autoinmunidad azatioprina baricitinib belimumab bifosfonato bifosfonatos bimekizumab biosimilar biosimilares biosimilars bradipnea broncodilatador broncodilatadores broncoespasmo broncoscopia bronquiolitis bursitis calcifediol calórica calóricas candidiasis capilaroscopia capsulitis cardiología cardiopatía celecoxib celulitis certolizumab cervicalgia check ciatalgia ciclofosfamida ciclosporina citolisis citología citólisis coagulopatía colchicina colecalciferol colecistitis colelitiasis colestasis colestásico colonoscopia condrocalcinosis coprocultivo core corticoterapia coxalgia creatinina creatininas crioglobulinas crohn dactilitis deflazacort denosumab densitometría dermatomiositis desescalada dexametasona dexketoprofeno diabética diabético diclofenaco dislipemia dislipidemia diverticulitis dorsalgia dímero ecocardiografía ecocardiograma electromiografía electromiograma endocrinología enolismo entesitis eosinofilia epicondilitis epiescleritis epigastralgia ergometría eritematosa eritematoso eritrosedimentación escleritis esofagitis esomeprazol esplenomegalia espondilitis espondiloartritis espondiloartropatía esteatosis etanercept etoricoxib eupnea eupneica eupneico eutiroideo exfumador exfumadora extrasístoles fascitis febrícula febuxostat ferritina ferropenia ferropénica fibrilación fibrinógeno fibromialgia fibrosis filgotinib folato fólico gammagrafía gastroscopia ginecología glicada glomerulonefritis glucocorticoide glucocorticoides golimumab gonalgia guselkumab hematología hematoquecia hemiparesia hemocultivo hemocultivos hemograma hemogramas hepatoesplenomegalia hepatomegalia hepatopatía hepatotoxicidad hidroxicloroquina hipercalcemia hipercapnia hipercolesterolemia hiperglucemia hipernatremia hiperpotasemia hipertensa hipertenso hipertiroidismo hipertrigliceridemia hiperuricemia hipoalbuminemia hipocalcemia hipocomplementemia hipoestesia hipomagnesemia hiponatremia hipopotasemia hiporexia hipotensa hipotenso hipoventilación hipoxemia holter hormonoterapia ibuprofeno ictus ileítis infliximab ingurgitación inmunoglobulina inmunoglobulinas inmunosupresión inmunosupresor inmunosupresora inmunosupresores interconsulta intraarticular intraarticulares isoniazida ixekizumab leflunomida leucocitosis leucocituria linfadenopatía linfocitosis linfopenia list lumbalgia lumbociática lúpica lúpico macrocítica mantoux metamizol metastásico metatarsalgia metilprednisolona metotrexato micofenolato microcítica mielopatía mielotoxicidad miocardiopatía miositis monoartritis naproxeno nefrolitiasis nefrología nefropatía nefrotoxicidad neumología neumopatía neumotórax neuropatía neutrofilia neutropenia normocoloreada normocoloreado normocítica normohidratada normohidratado normotensa normotenso odinofagia oligoartritis omalgia omeprazol oncología oncológica oncológico onicomicosis ortopnea osteonecrosis osteopenia osteoporosis osteoporótica osteosíntesis otorrinolaringología oxigenoterapia pancitopenia pancreatitis pantoprazol perfusiones perfusión piuria plaquetopenia poliartralgias poliartritis polimialgia polimiositis polineuropatía posología prednisolona prednisona presíncope pretibial procalcitonina proctitis proteinuria psoriasis psoriásica psoriásico pulsioximetría pápula pápulas quantiferon queratosis radiculopatía raynaud reactante reactantes rectorragia reevaluación reevaluado reevaluar reumato reumatología reumatóloga reumatólogo risankizumab rituximab roncus sacroileítis sacroileïtis sacroilitis sarilumab secukinumab sepsis serología serologías serológico shock sibilancias sjögren subfebril sulfasalazina tacrolimus talalgia tapentadol taquipnea taquipneica taquipneico tendinitis tendinopatía tenosinovitis teriparatida tiroiditis tocilizumab tofacitinib tofácea tramadol transaminasa transaminasas transdérmico transferrina traumatología trombocitopenia trombocitosis trombopenia troponina troponinas upadacitinib uricemia urocultivo urología ustekinumab uveítis vacunal vacunales valvulopatía vasculitis vertebroplastia vitíligo xeroftalmia xerosis xerostomía`.split(
      ` `,
    ),
  );
function qvMedOk(e) {
  qvMedS || (qvMedS = new Set([...ne, ...re].map((e2) => e2.toLowerCase())));
  let t = [
    e,
    e.replace(/s$/, ``),
    e.replace(/es$/, ``),
    e.replace(/a(s?)$/, `o$1`),
    e.replace(/as$/, `o`),
    e.replace(/os$/, `o`),
  ];
  return (
    t.some((e2) => qvMedS.has(e2) || qvMedW.has(e2) || qvDrugs().has(M(e2))) ||
    /(?:mab|nib|tinib|prazol|pril|sart[aá]n|olol|statina|cilina|micina|ciclina|floxacino|azol|dipino|tript[aá]n|parina|gliptina|gliflozina|lukast|sona|solona|xab[aá]n|gatr[aá]n|vir|cept|kinra|tida|glutida|platino|taxel|rubicina|metasona|onida|asona|fenaco|profeno|oxicam|coxib|tidina|setr[oó]n|zepam|zolam|pina|tadina|triptilina|xetina|pramina|itis|osis|emia|algia|algias|patía|patías|logía|scopia|grafía|grama|tomía|plastia|cocos?|ásico|ásica)s?$/.test(
      e,
    )
  );
}
function ue(e, t, n, r = [], i = []) {
  let a = [],
    o = new Set(r.map((e2) => e2.toLowerCase().trim()));
  for (let e2 of i) (e2.toLowerCase().match(/[a-záàèéíòóúïüçñ·]{3,}/g) || []).forEach((e3) => o.add(e3));
  let s = (e2, t2, n2, r2, i2, o2 = `misspelling`) => {
      t2 <= 0 ||
        a.push({
          offset: e2,
          length: t2,
          message: n2,
          shortMessage: n2,
          rule: { id: i2, issueType: o2 },
          replacements: r2.map((e3) => ({ value: e3 })),
        });
    },
    c = /\b([a-záàèéíòóúïüçñA-ZÀÈÉÍÒÓÚÏÜÇÑ]+)(?:[^\S\r\n]+)\1\b/gi,
    l;
  for (; (l = c.exec(e)); ) {
    let e2 = l[1],
      t2 = e2.toLowerCase();
    [`ja`, `bla`, `tan`, `casi`, `lloc`].includes(t2) ||
      s(
        l.index,
        l[0].length,
        `Palabra repetida consecutivamente: «${e2}».`,
        [e2],
        `CLIENT_REPEATED_WORD`,
        `style`,
      );
  }
  let u = /([a-záàèéíòóúïüçñ0-9)%])([^\S\r\n]+)([,;:?.!])/gi,
    d;
  for (; (d = u.exec(e)); ) {
    let e2 = d[1],
      t2 = d[3];
    s(
      d.index + e2.length,
      d[0].length - e2.length,
      `Espacio innecesario antes del signo «${t2}».`,
      [t2],
      `CLIENT_SPACE_BEFORE_PUNCT`,
      `style`,
    );
  }
  let f = /(?:,,|;;|(?<!\.)\.\.(?!\.))/g,
    p;
  for (; (p = f.exec(e)); ) {
    let e2 = p[0][0];
    s(
      p.index,
      p[0].length,
      `Signo de puntuación duplicado «${p[0]}».`,
      [e2, p[0] === `..` ? `...` : e2],
      `CLIENT_DOUBLE_PUNCT`,
      `style`,
    );
  }
  if (n) {
    let t2 = /(?<=\S)[^\S\r\n\t]{2,}(?=\S)/g,
      n2;
    for (; (n2 = t2.exec(e)); )
      s(
        n2.index,
        n2[0].length,
        `Espacios en blanco múltiples consecutivos.`,
        [` `],
        `CLIENT_MULTIPLE_SPACES`,
        `style`,
      );
  }
  let m = /(?:[.!?])[^\S\r\n]+([a-zàèéíòóúïüçñ])/g,
    h,
    g =
      `dr.,dra.,sr.,sra.,prof.,ej.,p. ej.,etc.,vs.,nº.,núm.,mg.,mcg.,gr.,kg.,ml.,dl.,sc.,s.c.,iv.,i.v.,im.,i.m.,vo.,v.o.,sl.,inh.,art.,pág.,pag.,tel.,dña.,aprox.,máx.,mín.,fig.,cap.,vol.,izq.,dcho.,dcha.,bilat.,sem.,comp.,ac.,ag.,adm.,tto.,trat.,dx.,tx.,cód.,cod.,ref.,serv.,hosp.,ext.,int.`.split(
        `,`,
      );
  for (; (h = m.exec(e)); ) {
    let t2 = h[1],
      n2 = h.index + h[0].length - 1,
      r2 = e.slice(Math.max(0, h.index - 12), h.index + 1).toLowerCase();
    g.some((e2) => r2.endsWith(e2)) ||
      /\b[a-z]\.$/.test(r2) ||
      s(
        n2,
        1,
        `Las oraciones deben comenzar con mayúscula después de un punto.`,
        [t2.toUpperCase()],
        `CLIENT_UPPERCASE_AFTER_PERIOD`,
        `grammar`,
      );
  }
  let _ = t === `ca`;
  if (_) {
    let t2 = /\b([a-zàèéíòóúïüç]+l)[.-](l[a-zàèéíòóúïüç]+)\b/gi,
      n2;
    for (; (n2 = t2.exec(e)); ) {
      let e2 = `${n2[1]}·${n2[2]}`;
      s(
        n2.index,
        n2[0].length,
        `En català l'ela geminada s'escriu amb punt volat (l·l): «${e2}».`,
        [e2],
        `CLIENT_CA_ELA_PUNT_VOLAT`,
        `misspelling`,
      );
    }
    for (let [t3] of [
      [/\b(col)(labor[a-zàèéíòóúïüç]*)\b/gi, `col·$2`],
      [/\b(col)(lecci[a-zàèéíòóúïüç]*)\b/gi, `col·$2`],
      [/\b(intel)(ligen[a-zàèéíòóúïüç]*)\b/gi, `intel·$2`],
      [/\b(instal)(l[a-zàèéíòóúïüç]+)\b/gi, `instal·$2`],
      [/\b(al)(l[eè]rgi[a-zàèéíòóúïüç]*)\b/gi, `al·lèrgi`],
      [/\b(sol)(licit[a-zàèéíòóúïüç]*)\b/gi, `sol·$2`],
      [/\b(pali)(ati[a-zàèéíòóúïüç]*)\b/gi, `pal·li$2`],
      [/\b(fibril)(laci[a-zàèéíòóúïüç]*)\b/gi, `fibril·$2`],
      [/\b(oscil)(l[a-zàèéíòóúïüç]+)\b/gi, `oscil·$2`],
      [/\b(anul)(l[a-zàèéíòóúïüç]+)\b/gi, `anul·$2`],
      [/\b(excel)(len[a-zàèéíòóúïüç]*)\b/gi, `excel·$2`],
      [/\b(paral)(lel[a-zàèéíòóúïüç]*)\b/gi, `paral·$2`],
    ]) {
      let n3;
      for (; (n3 = t3.exec(e)); ) {
        let e2 = n3[0];
        if (!e2.includes(`·`)) {
          let t4 = e2.replace(/^(col|intel|instal|al|sol|pal|fibril|oscil|anul|excel|paral)l/i, `$1·l`);
          s(
            n3.index,
            e2.length,
            `En català s'escriu amb ela geminada (l·l): «${t4}».`,
            [j(e2, t4)],
            `CLIENT_CA_ELA_GEMINADA`,
            `misspelling`,
          );
        }
      }
    }
    let r2 = /\b(del|al|pel)\s+(l'[a-zàèéíòóúïüç·]+)\b/gi,
      i2;
    for (; (i2 = r2.exec(e)); ) {
      let e2 = i2[1].toLowerCase() === `del` ? `de` : i2[1].toLowerCase() === `al` ? `a` : `per`,
        t3 = `${j(i2[1], e2)} ${i2[2]}`;
      s(
        i2.index,
        i2[0].length,
        `No es contrau la preposició davant d'un article apostrofat: «${t3}».`,
        [t3],
        `CLIENT_CA_NO_CONTRACCIO_APOSTROF`,
        `grammar`,
      );
    }
    for (let [t3, n3, r3] of [
      [/\b(de)\s+(el)\b(?!\s+[aeiouàèéíòóúh])/gi, `del`, `Contracció obligatòria en català: «del».`],
      [/\b(de)\s+(els)\b/gi, `dels`, `Contracció obligatòria en català: «dels».`],
      [/\b(a)\s+(el)\b(?!\s+[aeiouàèéíòóúh])/gi, `al`, `Contracció obligatòria en català: «al».`],
      [/\b(a)\s+(els)\b/gi, `als`, `Contracció obligatòria en català: «als».`],
      [/\b(per)\s+(el)\b(?!\s+[aeiouàèéíòóúh])/gi, `pel`, `Contracció obligatòria en català: «pel».`],
      [/\b(per)\s+(els)\b/gi, `pels`, `Contracció obligatòria en català: «pels».`],
    ]) {
      let i3;
      for (; (i3 = t3.exec(e)); )
        s(i3.index, i3[0].length, r3, [j(i3[0], n3)], `CLIENT_CA_CONTRACCIO`, `grammar`);
    }
    let a2 = new Set(
        `unitat.unió.universitat.urgència.urgencia.infecció.infeccio.inflamació.inflamacio.insuficiència.insuficiencia.intervenció.intervencio.intolerància.isquèmia.isquemia.icterícia.ictericia.immunologia.immunitat.història.historia.hipertensió.hipertensio.hipotensió.hipotensio.hipoglucèmia.hiperglucèmia.hipotiroïdisme.hemodiàlisi.hematologia.hidratació.humitat`.split(
          `.`,
        ),
      ),
      o2 = /\bl'((?:h?[iu])[a-zàèéíòóúïüç·]+)\b/gi,
      c2;
    for (; (c2 = o2.exec(e)); ) {
      let e2 = c2[1].toLowerCase();
      if (a2.has(e2)) {
        let e3 = `${c2[0][0] === `L` ? `La` : `la`} ${c2[1]}`;
        s(
          c2.index,
          c2[0].length,
          `L'article femení «la» no s'apostrofa davant de «i/u/hi/hu» àtona: «${e3}».`,
          [e3],
          `CLIENT_CA_LA_NO_APOSTROF`,
          `grammar`,
        );
      }
    }
    let l2 = /\b(el|la|de)\s+([aeiouàèéíòóúh][a-zàèéíòóúïüç·]{2,})\b/gi,
      u2;
    for (; (u2 = l2.exec(e)); ) {
      let e2 = u2[1].toLowerCase(),
        t3 = u2[2],
        n3 = t3.toLowerCase();
      if (
        /^(?:iode|iogurt|hiena|uab|ue)\b/.test(n3) ||
        (e2 === `la` && /^h?[iu]/.test(n3) && !/^h?[íú]/.test(n3))
      )
        continue;
      let r3 = e2 === `de` ? `d'` : `l'`,
        i3 = `${u2[1][0] === u2[1][0].toUpperCase() ? r3.toUpperCase() : r3}${t3}`;
      s(
        u2.index,
        u2[0].length,
        `Cal apostrofar «${u2[1]}» davant de vocal o «h»: «${i3}».`,
        [i3],
        `CLIENT_CA_APOSTROF_OBLIGATORI`,
        `grammar`,
      );
    }
    for (let [t3, n3, r3] of [
      [
        /\b(tinc|tens|té|tenim|teniu|tenen|tenia|tenien)\s+que\b/gi,
        `cal / ha de`,
        `Perífrasi incorrecta en català («tenir que»): useu «haver de» o «caldre».`,
      ],
      [/\bhaver\s+de\s+de\b/gi, `haver de`, `Preposició «de» duplicada.`],
      [/\bdonar-se\s+compte\b/gi, `adonar-se`, `Cal usar el verb «adonar-se» en lloc de «donar-se compte».`],
      [
        /\bes\s+va\s+donar\s+compte\b/gi,
        `es va adonar`,
        `Cal usar «es va adonar» en lloc de «es va donar compte».`,
      ],
      [
        /\ba\s+nivell\s+de\b/gi,
        `en l'àmbit de`,
        `En estil clínic és preferible «en», «quant a» o «pel que fa a».`,
      ],
      [
        /\ben\s+base\s+a\b/gi,
        `d'acord amb`,
        `Locució desaconsellada: useu «d'acord amb», «segons» o «a partir de».`,
      ],
      [/\bdegut\s+a\s+que\b/gi, `perquè`, `Locució incorrecta: useu «perquè» o «ja que».`],
    ]) {
      let i3;
      for (; (i3 = t3.exec(e)); )
        s(i3.index, i3[0].length, r3, [j(i3[0], n3)], `CLIENT_CA_SINTAXI`, `grammar`);
    }
  }
  if (!_) {
    let t2 =
        /\b(la|una|alguna|ninguna)\s+(área|area|agua|alta|alma|arma|asma|águila|aguila|hambre|hacha|hada)\b/gi,
      n2;
    for (; (n2 = t2.exec(e)); ) {
      let e2 = n2[1].toLowerCase(),
        t3 = n2[2].toLowerCase() === `area` ? `área` : n2[2].toLowerCase() === `aguila` ? `águila` : n2[2],
        r3 = j(n2[1], { la: `el`, una: `un`, alguna: `algún`, ninguna: `ningún` }[e2] || `el`);
      s(
        n2.index,
        n2[0].length,
        `Ante sustantivo femenino que comienza por «a- / ha-» tónica se emplea la forma «${r3} ${t3}».`,
        [`${r3} ${t3}`],
        `CLIENT_ES_FEM_A_TONICA`,
        `grammar`,
      );
    }
    for (let [t3, n3, r3] of [
      [
        /\blos\s+paciente\b/gi,
        `los pacientes`,
        `Discordancia de número entre el artículo «los» y el sustantivo.`,
      ],
      [
        /\blas\s+paciente\b/gi,
        `las pacientes`,
        `Discordancia de número entre el artículo «las» y el sustantivo.`,
      ],
      [/\blos\s+síntoma\b/gi, `los síntomas`, `Discordancia de número: «los síntomas».`],
      [/\blos\s+sintoma\b/gi, `los síntomas`, `Discordancia de número y falta de tilde: «los síntomas».`],
      [
        /\bpruebas\s+complementaria\b/gi,
        `pruebas complementarias`,
        `Discordancia de número: «pruebas complementarias».`,
      ],
      [
        /\bprueba\s+complementarias\b/gi,
        `pruebas complementarias`,
        `Discordancia de número: «pruebas complementarias».`,
      ],
      [
        /\bantecedentes\s+personal\b/gi,
        `antecedentes personales`,
        `Discordancia de número: «antecedentes personales».`,
      ],
      [/\bexploración\s+físico\b/gi, `exploración física`, `Discordancia de género: «exploración física».`],
      [/\bjuicio\s+clínica\b/gi, `juicio clínico`, `Discordancia de género: «juicio clínico».`],
      [/\btensión\s+arteriales\b/gi, `tensión arterial`, `Discordancia de número: «tensión arterial».`],
      [/\bruidos\s+hidroaéreo\b/gi, `ruidos hidroaéreos`, `Discordancia de número: «ruidos hidroaéreos».`],
      [/\btonos\s+rítmico\b/gi, `tonos rítmicos`, `Discordancia de número: «tonos rítmicos».`],
      [/\bpupilas\s+isocórica\b/gi, `pupilas isocóricas`, `Discordancia de número: «pupilas isocóricas».`],
      [
        /\bextremidades\s+inferior\b/gi,
        `extremidades inferiores`,
        `Discordancia de número: «extremidades inferiores».`,
      ],
      [
        /\bextremidades\s+superior\b/gi,
        `extremidades superiores`,
        `Discordancia de número: «extremidades superiores».`,
      ],
      [/\bla\s+diagnóstico\b/gi, `el diagnóstico`, `Discordancia de género: «el diagnóstico».`],
      [/\bel\s+exploración\b/gi, `la exploración`, `Discordancia de género: «la exploración».`],
      [/\bla\s+síntoma\b/gi, `el síntoma`, `Discordancia de género: «el síntoma».`],
      [/\bla\s+síndrome\b/gi, `el síndrome`, `En castellano «síndrome» es masculino: «el síndrome».`],
      [/\bla\s+edema\b/gi, `el edema`, `En castellano «edema» es masculino: «el edema».`],
      [/\buna\s+edema\b/gi, `un edema`, `En castellano «edema» es masculino: «un edema».`],
      [/\bla\s+hematoma\b/gi, `el hematoma`, `En castellano «hematoma» es masculino: «el hematoma».`],
      [/\buna\s+hematoma\b/gi, `un hematoma`, `En castellano «hematoma» es masculino: «un hematoma».`],
    ]) {
      let i3;
      for (; (i3 = t3.exec(e)); )
        s(i3.index, i3[0].length, r3, [j(i3[0], n3)], `CLIENT_ES_CONCORDANCIA`, `grammar`);
    }
    for (let [t3, n3, r3] of [
      [
        /\b(cada\s+vez|mucho|poco|algo|nada|cuanto|tanto|sin)\s+mas\b/gi,
        `$1 más`,
        `El adverbio de cantidad «más» lleva tilde diacrítica.`,
      ],
      [
        /\bmas\s+(de|del|que|bien|tarde|temprano|frecuente|intenso|grave|leve|alto|bajo)\b/gi,
        `más $1`,
        `El adverbio de cantidad «más» lleva tilde diacrítica.`,
      ],
      [
        /\b(para|a|por|contra|ante|sobre|entre)\s+mi\b(?=[,.;:?!)\s]|$)/gi,
        `$1 mí`,
        `Tras preposición, el pronombre personal «mí» lleva tilde diacrítica.`,
      ],
      [/\b(para|a|por)\s+ti\b/gi, ``, ``],
      [
        /\baun\s+(no|así|asi|persiste|continúa|continua|presenta|mantiene|queda|quedan)\b/gi,
        `aún $1`,
        `Cuando «aún» equivale a «todavía», lleva tilde.`,
      ],
      [
        /\bno\s+se\s+(observa|objetiva|aprecia|palpa|palpan|ausculta|auscultan|detecta|evidencia|conoce|sabe|recuerda|precisa)\b/gi,
        ``,
        ``,
      ],
      [/\byo\s+no\s+se\b/gi, `yo no sé`, `Del verbo saber: «yo no sé» lleva tilde diacrítica.`],
      [
        /\b(espero|quiera|cuando|para)\s+que\s+le\s+de\b/gi,
        `$1 que le dé`,
        `Del verbo dar en subjuntivo («dé») lleva tilde diacrítica.`,
      ],
      [/\b(a\s+traves)\b/gi, `a través`, `Locución con tilde: «a través».`],
      [/\b(a\s+parte)\b(?!\s+de\s+los\s+bienes)/gi, `aparte`, `Se escribe en una sola palabra: «aparte».`],
      [
        /\b(sobretodo)\b/gi,
        `sobre todo`,
        `Con el significado de «especialmente» se escribe en dos palabras: «sobre todo».`,
      ],
      [
        /\b(osea)\b(?!\s*(?:trabecular|cortical|compacta|esponjosa|metastásica))/gi,
        `o sea`,
        `La locución explicativa se escribe en dos palabras («o sea»); si se refiere al hueso, lleva tilde («ósea»).`,
      ],
      [/\b(asique)\b/gi, `así que`, `Se escribe en dos palabras y con tilde: «así que».`],
      [/\b(ha\s+echo)\b/gi, `ha hecho`, `El participio del verbo hacer se escribe con «h»: «ha hecho».`],
      [/\b(a\s+hecho)\b/gi, `ha hecho`, `El verbo auxiliar haber se escribe con «h»: «ha hecho».`],
      [/\b(a\s+sido)\b/gi, `ha sido`, `El verbo auxiliar haber se escribe con «h»: «ha sido».`],
      [
        /\b(a\s+presentado)\b/gi,
        `ha presentado`,
        `El verbo auxiliar haber se escribe con «h»: «ha presentado».`,
      ],
      [/\b(a\s+acudido)\b/gi, `ha acudido`, `El verbo auxiliar haber se escribe con «h»: «ha acudido».`],
      [/\b(a\s+tenido)\b/gi, `ha tenido`, `El verbo auxiliar haber se escribe con «h»: «ha tenido».`],
      [/\b(a\s+mejorado)\b/gi, `ha mejorado`, `El verbo auxiliar haber se escribe con «h»: «ha mejorado».`],
      [/\b(de\s+echo)\b/gi, `de hecho`, `La locución adverbial se escribe con «h»: «de hecho».`],
      [/\b(va\s+a\s+a\s+ver|va\s+a\s+ver\s+que\s+hacer)\b/gi, `va a haber`, `Del verbo haber: «va a haber».`],
      [/\b(haber\s+si)\b/gi, `a ver si`, `La expresión de comprobación o expectativa se escribe «a ver si».`],
      [/\b(contra\s+mas|contra\s+más)\b/gi, `cuanto más`, `Construcción impropia: use «cuanto más».`],
      [
        /\b(en\s+base\s+a)\b/gi,
        `con base en`,
        `En redacción médica formal se recomienda «con base en», «a partir de» o «según».`,
      ],
      [
        /\b(a\s+nivel\s+de)\b/gi,
        `en`,
        `Si no indica jerarquía o altura literal, es preferible «en» o «en el ámbito de».`,
      ],
      [
        /\b(delante\s+mio|delante\s+mío)\b/gi,
        `delante de mí`,
        `Los adverbios de lugar no admiten posesivo pospuesto: «delante de mí».`,
      ],
      [/\b(detras\s+mio|detrás\s+mío)\b/gi, `detrás de mí`, `Use «detrás de mí» en lugar de «detrás mío».`],
      [/\b(encima\s+mio|encima\s+mío)\b/gi, `encima de mí`, `Use «encima de mí» en lugar de «encima mío».`],
      [
        /\b(en\s+relacion\s+a|en\s+relación\s+a)\b/gi,
        `en relación con`,
        `La locución correcta es «en relación con» o «con relación a».`,
      ],
      [
        /\b(de\s+acuerdo\s+a)\b/gi,
        `de acuerdo con`,
        `En español general y médico se prefiere «de acuerdo con».`,
      ],
    ]) {
      if (!n3) continue;
      let i3;
      for (; (i3 = t3.exec(e)); ) {
        let e2 = n3.includes(`$1`) ? i3[0].replace(t3, n3) : j(i3[0], n3);
        s(i3.index, i3[0].length, r3, [e2], `CLIENT_ES_DIACRITIC_PHRASE`, `grammar`);
      }
    }
    let r2 = /\b(tí|fé|dió|vió|fué|fuí|guión)\b/gi,
      i2,
      a2 = { tí: `ti`, fé: `fe`, dió: `dio`, vió: `vio`, fué: `fue`, fuí: `fui`, guión: `guion` };
    for (; (i2 = r2.exec(e)); ) {
      let e2 = i2[1].toLowerCase(),
        t3 = j(i2[1], a2[e2] || e2);
      s(
        i2.index,
        i2[0].length,
        ` Según la ortografía de la RAE, el monosílabo «${t3}» se escribe sin tilde.`,
        [t3],
        `CLIENT_ES_MONOSILABO_SIN_TILDE`,
        `misspelling`,
      );
    }
    let o2 = [
        [`presento`, `presentó`],
        [`refirio`, `refirió`],
        [`acudio`, `acudió`],
        [`solicito`, `solicitó`],
        [`indico`, `indicó`],
        [`pauto`, `pautó`],
        [`inicio`, `inició`],
        [`observo`, `observó`],
        [`confirmo`, `confirmó`],
        [`informo`, `informó`],
        [`valoro`, `valoró`],
        [`reviso`, `revisó`],
        [`administro`, `administró`],
        [`interrogo`, `interrogó`],
        [`evoluciono`, `evolucionó`],
        [`mejoro`, `mejoró`],
        [`empeoro`, `empeoró`],
        [`ingreso`, `ingresó`],
        [`fallecio`, `falleció`],
        [`debuto`, `debutó`],
        [`remitio`, `remitió`],
        [`cedio`, `cedió`],
        [`persistio`, `persistió`],
        [`tolero`, `toleró`],
        [`suspendio`, `suspendió`],
        [`realizo`, `realizó`],
        [`practico`, `practicó`],
        [`detecto`, `detectó`],
        [`objetivo`, `objetivó`],
        [`evidencio`, `evidenció`],
      ],
      c2 = /* @__PURE__ */ new Set([`inicio`, `ingreso`, `objetivo`, `practico`]);
    for (let [t3, n3] of o2) {
      let r3 = RegExp(`(?:\\b(el|al|del|un|su|este|previo|tras)\\s+)?\\b(${t3})\\b`, `gi`),
        i3;
      for (; (i3 = r3.exec(e)); ) {
        let r4 = (i3[1] || ``).toLowerCase(),
          a3 = i3[2];
        if (
          c2.has(t3) &&
          (r4 || !/(?:^|[^a-záéíóúñ])se\s+$/i.test(e.slice(Math.max(0, i3.index - 4), i3.index)))
        )
          continue;
        let o3 = e.slice(i3.index + i3[0].length, i3.index + i3[0].length + 6).toLowerCase();
        if (
          !c2.has(t3) &&
          !/(?:^|[^a-záéíóúñ])(?:se|paciente|pacientes|enfermo|enferma|él|ella|usuario|usuaria)(?:[^\S\r\n]+(?:le|les|lo|la|los|las|ya|no|también|nuevamente))?[^\S\r\n]+$/i.test(
            e.slice(Math.max(0, i3.index - 60), i3.index + i3[0].lastIndexOf(a3)),
          )
        )
          continue;
        (c2.has(t3) && /^\s+de\b/.test(o3)) ||
          s(
            i3.index + i3[0].lastIndexOf(a3),
            a3.length,
            `Verbo en pasado (pretérito perfecto simple) o forma aguda: «${j(a3, n3)}».`,
            [j(a3, n3)],
            `CLIENT_ES_PAST_VERB`,
            `grammar`,
          );
      }
    }
  }
  {
    let U = {
        mg: `mg`,
        mcg: `mcg`,
        µg: `µg`,
        g: `g`,
        kg: `kg`,
        ml: `ml`,
        dl: `dL`,
        l: `L`,
        ui: `UI`,
        mui: `mUI`,
        meq: `mEq`,
        mmol: `mmol`,
        mmhg: `mmHg`,
        cm: `cm`,
        mm: `mm`,
        h: `h`,
        min: `min`,
        lpm: `lpm`,
        rpm: `rpm`,
      },
      V =
        /(?<![\wÀ-ÿ.,])(\d+(?:[.,]\d+)?)(mg|mcg|µg|g|kg|ml|dl|l|ui|mui|meq|mmol|mmhg|cm|mm|h|min|lpm|rpm)(?![A-Za-zÀ-ÿµ0-9])/gi,
      m2;
    for (; (m2 = V.exec(e)); ) {
      let u2 = m2[2],
        k2 = u2.toLowerCase(),
        c2 = k2 === `ml` ? u2 : U[k2] || u2,
        r2 = `${m2[1]} ${c2}`;
      s(
        m2.index,
        m2[0].length,
        _
          ? `Cal separar la xifra de la unitat amb un espai: «${r2}».`
          : `Separa la cifra de la unidad con un espacio: «${r2}».`,
        [r2],
        `CLIENT_UNIDAD_ESPACIO`,
        `style`,
      );
    }
    let H = /(?<![\wÀ-ÿ])mm[^\S\r\n]?hg(?![\wÀ-ÿ])/gi;
    for (; (m2 = H.exec(e)); )
      m2[0] !== `mmHg` &&
        s(
          m2.index,
          m2[0].length,
          _ ? `Símbol correcte: «mmHg».` : `Símbolo correcto: «mmHg».`,
          [`mmHg`],
          `CLIENT_UNIDAD_SIMBOLO`,
          `style`,
        );
    let Lq = /(?<![\wÀ-ÿ])(mg|g|µg|mcg|ng|pg|mmol|mEq|UI|mUI|U)\/(dl|l)(?![\wÀ-ÿ])/g;
    for (; (m2 = Lq.exec(e)); ) {
      let r2 = `${m2[1]}/${m2[2] === `dl` ? `dL` : `L`}`;
      s(
        m2.index,
        m2[0].length,
        _
          ? `El símbol del litre s'escriu en majúscula: «${r2}».`
          : `El símbolo del litro se escribe en mayúscula: «${r2}».`,
        [r2],
        `CLIENT_UNIDAD_LITRO`,
        `style`,
      );
    }
    let G = new Set(
        `HTA DM DM1 DM2 EPOC ACV AVC IAM IC ICC IRC ERC FA TEP TVP ECG EKG RX TC TAC RM ECO AR LES EA AINE PCR VSG DLP SAHS ITU IRA HDL LDL TSH EII EM ELA HBP IVU SCA SDRA UCI MPOC`.split(
          ` `,
        ),
      ),
      P = /(?<![\wÀ-ÿ.])((?:[A-Z]\.)+[A-Z])(?![\wÀ-ÿ])/g;
    for (; (m2 = P.exec(e)); ) {
      let w2 = m2[1].replace(/\./g, ``);
      if (!G.has(w2)) continue;
      let L2 = m2[1].length;
      /^\.[^\S\r\n]*[a-zà-ÿ,;:)0-9]/.test(e.slice(m2.index + L2, m2.index + L2 + 3)) && L2++,
        s(
          m2.index,
          L2,
          _ ? `Les sigles s'escriuen sense punts: «${w2}».` : `Las siglas se escriben sin puntos: «${w2}».`,
          [w2],
          `CLIENT_SIGLA_PUNTOS`,
          `style`,
        );
    }
  }
  {
    for (let [n2, r2] of _ ? qvColCA : qvColES) {
      n2.lastIndex = 0;
      let i2;
      for (; (i2 = n2.exec(e)); )
        s(
          i2.index,
          i2[0].length,
          _ ? `Estil clínic: «${i2[0]}» → «${r2[0]}».` : `Estilo clínico: «${i2[0]}» → «${r2[0]}».`,
          r2.map((e2) => j(i2[0], e2)),
          `CLIENT_ESTILO_CLINICO`,
          `style`,
        );
    }
    if (globalThis.qvLasa !== false) {
      let n2 = /[a-záéíóúñ]{5,}/gi,
        r2;
      for (; (r2 = n2.exec(e)); ) {
        let e2 = qvLasaGet(r2[0]);
        e2 &&
          s(
            r2.index,
            r2[0].length,
            _
              ? `Revisar: «${r2[0]}» es confon fàcilment amb «${e2.join(`», «`)}» (llista ISMP). Comproveu el fàrmac.`
              : `Revisar: «${r2[0]}» se confunde con facilidad con «${e2.join(`», «`)}» (lista ISMP). Comprueba el fármaco.`,
            [],
            `CLIENT_FARMACO_LASA`,
            `style`,
          );
      }
      let i2 =
          /\bmetotrexat(?:o)?\b((?:[^\n.,;]|(?<=\d)[.,](?=\d)){0,60}?)\b(diari[oa]s?|diàri[oa]|cada d[ií]a|cada dia|c\/24\s?h|cada 24\s?h|cada 12\s?h|c\/12\s?h|cada 8\s?h|c\/8\s?h)/gi,
        a2;
      for (; (a2 = i2.exec(e)); ) {
        if (/setman|seman/i.test(a2[1])) continue;
        let e2 = a2.index + a2[0].length - a2[2].length;
        s(
          e2,
          a2[2].length,
          _
            ? `Revisar: el metotrexat se sol pautar un cop per setmana. Comproveu la freqüència.`
            : `Revisar: el metotrexato se pauta normalmente una vez por semana. Comprueba la frecuencia.`,
          [],
          `CLIENT_METOTREXATO_PAUTA`,
          `grammar`,
        );
      }
    }
  }
  let qT = e,
    qD,
    qS = globalThis.qvSp && globalThis.qvSp.ready(t) ? globalThis.qvSp : null;
  if (qS && !_) {
    let D2 = {
        el: `ms`,
        la: `fs`,
        los: `mp`,
        las: `fp`,
        un: `ms`,
        una: `fs`,
        unos: `mp`,
        unas: `fp`,
        del: `ms`,
        al: `ms`,
        este: `ms`,
        esta: `fs`,
        estos: `mp`,
        estas: `fp`,
        ese: `ms`,
        esa: `fs`,
        esos: `mp`,
        esas: `fp`,
        aquel: `ms`,
        aquella: `fs`,
        aquellos: `mp`,
        aquellas: `fp`,
      },
      F2 = { ms: `o`, fs: `a`, mp: `os`, fp: `as` },
      NQ =
        /^(?:menos|más|mas|muy|poco|poca|pocos|pocas|tanto|tanta|mismo|misma|mismos|mismas|otro|otra|otros|otras|resto|cual|que|cada|todo|toda|todos|todas)$/i,
      AQ =
        /^(?:uno|una|unos|unas|otro|otra|otros|otras|todo|toda|todos|todas|mucho|mucha|muchos|muchas|poco|poca|pocos|pocas|mismo|misma|mismos|mismas|cuanto|cuanta|alguno|alguna|algunos|algunas|ninguno|ninguna|tanto|tanta|tantos|tantas|primero|primera|segundo|segunda|tercero|tercera|cuarto|cuarta|medio|media|nuevo|nueva)$/i,
      W2 = [...qT.matchAll(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g)],
      sp = (e2, t2) => /^[^\S\r\n]+$/.test(qT.slice(e2.index + e2[0].length, t2.index)),
      gA = (e2) => {
        let t2 = e2.toLowerCase(),
          n2 = t2.match(/^(.{2,}?)(os|as|o|a)$/);
        if (
          !n2 ||
          AQ.test(t2) ||
          !qS.rootHas(n2[1] + `o`, `G`, `es`) ||
          !qS.check(t2, `es`) ||
          qS.isVerb(t2, `es`)
        )
          return null;
        return { b: n2[1], k: (n2[2][0] === `o` ? `m` : `f`) + (n2[2].length > 1 ? `p` : `s`) };
      };
    for (let e2 = 0; e2 + 2 < W2.length; e2++) {
      let t2 = W2[e2],
        n2 = D2[t2[0].toLowerCase()];
      if (!n2) continue;
      let r2 = W2[e2 + 1];
      if (
        !sp(t2, r2) ||
        r2[0].length < 3 ||
        NQ.test(r2[0]) ||
        r2[0][0] !== r2[0][0].toLowerCase() ||
        (/^(el|un|del|al)$/i.test(t2[0]) && /^h?[aá]/i.test(r2[0]))
      )
        continue;
      for (let i2 = e2 + 2; i2 <= e2 + 3 && i2 < W2.length; i2++) {
        let e3 = W2[i2];
        if (!sp(W2[i2 - 1], e3) || e3[0][0] !== e3[0][0].toLowerCase()) break;
        let a2 = gA(e3[0]);
        if (!a2) break;
        if (a2.k !== n2) {
          let r3 = a2.b + F2[n2];
          qS.check(r3, `es`) &&
            s(
              e3.index,
              e3[0].length,
              `Concordancia con «${t2[0]}»: «${j(e3[0], r3)}».`,
              [j(e3[0], r3)],
              `CLIENT_ES_CONCORDANCIA_GENERAL`,
              `grammar`,
            );
          break;
        }
      }
    }
  }
  let v = /[a-záàèéíòóúïüçñA-ZÀÈÉÍÒÓÚÏÜÇÑ·]{2,}/g,
    y,
    b = _ ? E : T,
    S = _ ? ae : ie;
  for (; (y = v.exec(e)); ) {
    let e2 = y[0],
      n2 = e2.toLowerCase(),
      r2 = y.index;
    if (o.has(n2) || x.has(n2.replace(/·/g, ``)) || (e2 === e2.toUpperCase() && e2.length <= 7)) continue;
    let i2 = b[n2];
    if (i2) {
      let [t2, a3] = i2;
      t2.toLowerCase() !== n2 &&
        s(
          r2,
          e2.length,
          a3 || `Corrección ortográfica: «${j(e2, t2)}».`,
          [j(e2, t2)],
          _ ? `CLIENT_CA_LEXICON` : `CLIENT_ES_LEXICON`,
          `misspelling`,
        );
      continue;
    }
    if (!/[áàèéíòóúïü]/.test(n2)) {
      let t2 = S.get(n2.replace(/·/g, ``));
      if (
        t2 &&
        t2.toLowerCase() !== n2 &&
        ![
          `esta`,
          `este`,
          `estos`,
          `estas`,
          `solo`,
          `como`,
          `cuando`,
          `donde`,
          `que`,
          `quien`,
          `cual`,
        ].includes(n2)
      ) {
        s(
          r2,
          e2.length,
          `Falta tilde o signo diacrítico: «${j(e2, t2)}».`,
          [j(e2, t2)],
          `CLIENT_MISSING_ACCENT`,
          `misspelling`,
        );
        continue;
      }
    }
    let a2 = _ ? ce(e2) : se(e2);
    if (a2) s(r2, e2.length, a2[1], [a2[0]], `CLIENT_PROSODY_RULE`, `misspelling`);
    else if ((qD = qvDrugNear(n2, qS, t)))
      s(
        r2,
        e2.length,
        _
          ? `Possible errada en el nom del fàrmac. Potser volíeu dir «${j(e2, qD[0])}»?`
          : `Posible errata en el nombre del fármaco. ¿Quisiste decir «${j(e2, qD[0])}»?`,
        qD.map((t2) => j(e2, t2)),
        `CLIENT_FARMACO`,
        `misspelling`,
      );
    else if (qS) {
      if (
        e2.length >= 4 &&
        !/\d/.test(e2) &&
        !oe(e2, t) &&
        !qvMedOk(n2) &&
        !(/mente$/.test(n2) && qS.check(n2.slice(0, -5), t)) &&
        !qS.check(e2, t) &&
        !(e2[0] !== n2[0] && !/(^|[.!?:;\n]\s*)$/.test(qT.slice(Math.max(0, r2 - 3), r2)))
      ) {
        let i3 = qS.sugg(n2, t);
        if (i3 && i3.length) {
          let a3 = M(i3[0]) === M(n2);
          (a3 || (n2.length >= 5 && !(!_ && /ck|sh|th|w|k/.test(n2)))) &&
            s(
              r2,
              e2.length,
              a3
                ? _
                  ? `Falta l'accent: «${j(e2, i3[0])}».`
                  : `Falta la tilde: «${j(e2, i3[0])}».`
                : _
                  ? `Paraula no trobada al diccionari. Potser volíeu dir «${j(e2, i3[0])}»?`
                  : `Palabra no encontrada en el diccionario. ¿Quisiste decir «${j(e2, i3[0])}»?`,
              (a3 ? i3.filter((e3) => M(e3) === n2 || M(e3) === M(n2)) : i3).map((t2) => j(e2, t2)),
              a3 ? `CLIENT_DICCIONARIO_TILDE` : `CLIENT_DICCIONARIO`,
              `misspelling`,
            );
        }
      }
    } else if (!oe(e2, t) && e2.length >= 5 && !/[áàèéíòóúïü·]/.test(n2)) {
      let i3 = le(e2, t);
      if (i3.length > 0) {
        let t2 = i3[0];
        te(M(n2), M(t2.toLowerCase())) === 1 &&
          M(t2.toLowerCase()) !== M(n2) &&
          t2.length >= 6 &&
          n2.slice(0, 3) === M(t2.toLowerCase()).slice(0, 3) &&
          !n2.endsWith(`s`) &&
          !(Math.abs(t2.length - e2.length) === 1 && t2.toLowerCase().endsWith(`s`)) &&
          !(t2.length === e2.length && /[oa]$/.test(n2) && /[oa]$/.test(t2.toLowerCase())) &&
          s(
            r2,
            e2.length,
            `Posible errata o transposición de letras. ¿Quisiste escribir «${t2}»?`,
            i3,
            `CLIENT_EDIT_DISTANCE`,
            `misspelling`,
          );
      }
    }
  }
  a.sort((e2, t2) => e2.offset - t2.offset || t2.length - e2.length);
  let C = [],
    w = -1;
  for (let e2 of a) e2.offset >= w && (C.push(e2), (w = e2.offset + e2.length));
  return C;
}
