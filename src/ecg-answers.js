/* ecg-answers.js : الإجابات النموذجية لمحاكاة ECOS تُحسب من معاملات التخطيط (بدون AI)
 * ecgBase و morph منسوختان من ecg-page.js : إن غيّرت شكل الموجات هناك فغيّره هنا أيضاً.
 * الناتج: 12 إجابة بنفس ترتيب SIM_ECG_ITEMS.
 */
const LEADS = ["I", "II", "III", "aVR", "aVL", "aVF", "V1", "V2", "V3", "V4", "V5", "V6"];

function ecgBase(L, ax) {
  const i = LEADS.indexOf(L);
  if (i < 6) {
    const ang = [0, 60, 120, -150, -30, 90][i], rd = Math.PI / 180;
    const fq = Math.cos((ax - ang) * rd), ft = Math.cos((45 + (ax - 60) * 0.5 - ang) * rd);
    return {
      q: fq > 0.35 ? -0.12 * fq : 0,
      r: fq > 0 ? 1.1 * fq + 0.1 * (1 - fq) : 0.1 * (1 + fq),
      s: fq >= 0 ? -0.18 * (1 - fq) : 1.1 * fq,
      t: 0.35 * ft, st: 0,
    };
  }
  const j = i - 6;
  return {
    q: [0, 0, 0, 0, -0.08, -0.1][j], r: [0.25, 0.5, 0.9, 1.4, 1.5, 1.2][j],
    s: [-1.1, -1.3, -0.9, -0.45, -0.2, -0.08][j], t: [-0.05, 0.25, 0.45, 0.55, 0.45, 0.35][j], st: 0,
  };
}

const has = (list, L) => Array.isArray(list) && list.includes(L);
const axisOf = (P) => (P.bbb === "lafb" || P.bbb === "bifasc" ? -50 : P.bbb === "lpfb" ? 110 : P.axis);

function morph(L, P) {
  const i = LEADS.indexOf(L), bb = P.bbb;
  let src = L, inv = false;
  if (P.wire === "lara" || P.wire === "dext") {
    const mp = { I: "I", II: "III", III: "II", aVR: "aVL", aVL: "aVR", aVF: "aVF" };
    if (mp[L]) src = mp[L];
    if (L === "I") inv = true;
    if (P.wire === "dext" && i > 5) src = LEADS[17 - i];
  }
  const m = ecgBase(src, axisOf(P));
  if (inv) for (const k in m) m[k] = -m[k];
  const A = (s) => s.split(" ").includes(L);
  if (bb === "lbbb") {
    if (A("I aVL V5 V6")) { m.q = 0; m.s = 0; m.st = -0.12; m.t = -0.3; }
    else if (A("V1 V2 V3")) { m.st = 0.25; m.t = 0.35; }
  }
  if (bb === "rbbb" || bb === "bifasc") {
    if (A("V1 V2")) { m.st = -0.05; m.t = -0.3; }
    else if (L === "V3") m.t = -0.15;
  }
  if (P.hyp === "lvh") {
    if (A("I aVL V5 V6")) { m.r *= 1.7; m.st = -0.1; m.t = -0.3; }
    else if (A("V1 V2 V3")) m.s *= 1.8;
  } else if (P.hyp === "rvh") {
    if (L === "V1") { m.r = 1.3; m.s = -0.2; m.st = -0.1; m.t = -0.35; }
    else if (L === "V2") { m.r = 0.9; m.t = -0.25; }
    else if (A("V5 V6")) m.s = -0.8;
  }
  Object.assign(m, P.ov?.[L] || {});
  return m;
}

// قيم كل اشتقاق كما تُرسم فعلاً (ST و T بالميليمتر)
function leadValues(P) {
  const sp = P.stmm / 10, out = {};
  for (const L of LEADS) {
    const m = morph(L, P);
    const inDn = has(P.sd, L), inDp = has(P.dp, L), inHr = has(P.hr, L);
    const up = has(P.st, L) ? sp : has(P.sl, L) ? 0.4 * sp : inDn ? -0.5 * sp : inDp ? -sp : 0;
    if (has(P.ti, L)) m.t = -(Math.abs(m.t) + 0.12);
    if (up > 0) m.t += 0.5 * up;
    if ((inDn || inDp) && !inHr) m.t -= 0.1;
    if (inHr) { m.r = m.r * 2.2 + 0.2; m.s *= 0.4; }
    out[L] = { ...m, st: (up + m.st + P.stg / 10) * 10, t: (m.t * P.tsc) / 100 * 10 };
  }
  return out;
}

const mm = (x) => String(Math.round(Math.abs(x) * 2) / 2).replace(".", ",");
const range = (v, leads, k) => {
  const a = leads.map((L) => Math.abs(v[L][k]));
  const lo = mm(Math.min(...a)), hi = mm(Math.max(...a));
  return lo === hi ? `${lo} mm` : `${lo}–${hi} mm`;
};
const list = (a) => a.join(", ");

export function ecgAnswers(P, dx = "") {
  P = { rhythm: "sinus", block: "none", bbb: "none", hyp: "none", wire: "none", ect: "none", sts: "convex",
        rate: 75, pr: 160, pinc: 60, ratio: 4, vrate: 38, qrs: 90, axis: 60, stmm: 2, stg: 0, tsc: 100, tw: 100,
        psc: 100, usc: 0, wpw: 0, paced: 0, qtadd: 0, prd: 0, j: 0, ...P };
  const v = leadValues(P);
  const rh = P.rhythm, bl = P.block, n = Math.max(2, Math.round(P.ratio));
  const sinus = ["sinus", "sinarr", "sarrest"].includes(rh);
  const chaos = ["vf", "asys", "torsades"].includes(rh);
  const noP = P.psc <= 10;
  const Q = Math.round(Math.max(P.qrs, P.bbb === "lbbb" ? 130 : ["rbbb", "bifasc"].includes(P.bbb) ? 125 : 0, P.wpw > 0 ? 110 : 0));
  const rate = Math.round(
    rh === "flutter" ? 300 / n : bl === "complete" ? P.vrate : ["mobitz1", "mobitz2"].includes(bl) ? (P.rate * (n - 1)) / n : P.rate
  );
  const ectopy = { pvc: "extrasystoles ventriculaires (QRS larges prématurés sans P)", pac: "extrasystoles auriculaires (P’ prématurée)",
                   bigem: "bigéminisme ventriculaire (1 ESV sur 2)", trigem: "trigéminisme ventriculaire (1 ESV sur 3)" }[P.ect];

  // 1-2
  const a1 = `ECG 12 dérivations, identifiant ${P.id || "non précisé"}, daté du ${P.date || "non précisé"}.`;
  const a2 = "Étalonnage standard : vitesse 25 mm/s, amplitude 10 mm = 1 mV.";

  // 3 rythme
  const rhythmText = {
    afib: "Non sinusal : fibrillation atriale (pas d’onde P, trémulation de la ligne de base, RR irréguliers).",
    flutter: `Non sinusal : flutter auriculaire, ondes F en dents de scie à 300/min, conduction ${n}:1.`,
    svt: "Non sinusal : tachycardie supraventriculaire, ondes P non visibles, QRS réguliers.",
    junc: "Non sinusal : rythme jonctionnel, P’ rétrograde négative après le QRS.",
    vt: "Non sinusal : tachycardie ventriculaire, QRS larges réguliers, pas d’onde P visible.",
    torsades: "Non sinusal : torsades de pointes, amplitude et axe des QRS variables autour de la ligne de base.",
    vf: "Non sinusal : fibrillation ventriculaire, oscillations anarchiques sans P, QRS ni T identifiables.",
    asys: "Pas d’activité électrique organisée : asystolie (à confirmer : dérivations et gain).",
  }[rh];
  let a3 = rhythmText;
  if (sinus) {
    a3 = noP ? "Ondes P quasi invisibles : origine sinusale non affirmable sur ce tracé."
      : bl === "complete" ? "Activité atriale sinusale, mais dissociée des QRS (échappement ventriculaire)."
      : "Sinusal : P positive en DI, DII, aVF, négative en aVR, de même morphologie" +
        (bl.startsWith("mobitz") ? ", certaines P non suivies de QRS." : ", chaque P suivie d’un QRS à PR constant.");
    if (P.wire !== "none") a3 = "P négative en DI (inhabituel pour un rythme sinusal) : évoquer " +
      (P.wire === "dext" ? "une dextrocardie." : "une inversion des électrodes des bras.");
  }
  if (P.paced) a3 = "Rythme électro-entraîné : spike de stimulation avant chaque QRS large.";

  // 4 régularité
  let a4 = "Régulier : intervalles RR constants.";
  if (chaos) a4 = rh === "asys" ? "Non applicable (pas de QRS)." : "Irrégulier, pas d’intervalle RR mesurable.";
  else if (rh === "afib") a4 = "Totalement irrégulier : intervalles RR inégaux.";
  else if (rh === "sinarr") a4 = "Irrégulier : RR variant progressivement (arythmie sinusale respiratoire).";
  else if (rh === "sarrest") a4 = "Irrégulier : longue pause sans P ni QRS (arrêt sinusal).";
  else if (bl === "mobitz1" || (bl === "mobitz2" && n > 2)) a4 = "Irrégulier : pauses dues aux ondes P bloquées.";
  else if (ectopy) a4 = `Irrégulier : ${ectopy}.`;

  // 5 fréquence
  const squares = String(Math.round((300 / rate) * 10) / 10).replace(".", ",");
  let a5;
  if (chaos) a5 = rh === "asys" ? "FC = 0 (aucun QRS)." : "FC non mesurable (activité non organisée).";
  else if (a4.startsWith("Régulier")) a5 = `RR ≈ ${squares} grands carreaux (${Math.round(60000 / rate)} ms) : FC = 300 / ${squares} ≈ ${rate} bpm.`;
  else a5 = `Rythme irrégulier : nombre de QRS sur la bande de 10 s × 6 ≈ ${rate} bpm.`;
  if (bl === "complete") a5 += ` Fréquence atriale ≈ ${P.rate}/min.`;

  // 6 PR
  let a6;
  if (!sinus || noP) a6 = rh === "junc" ? "PR non mesurable : P’ située après le QRS." : "PR non mesurable (pas d’onde P exploitable).";
  else if (bl === "complete") a6 = `Dissociation auriculo-ventriculaire complète (BAV 3) : P à ${P.rate}/min, QRS à ${P.vrate}/min.`;
  else if (bl === "mobitz1") a6 = `PR s’allonge progressivement depuis ${P.pr} ms (+${P.pinc} ms) puis P bloquée (Mobitz 1, ${n}:${n - 1}).`;
  else if (bl === "mobitz2") a6 = `PR constant à ${P.pr} ms avec P bloquées, conduction ${n}:${n - 1} (${n === 2 ? "BAV 2:1" : "Mobitz 2"}).`;
  else a6 = `PR = ${P.pr} ms : ${P.pr > 200 ? "allongé (BAV 1er degré)" : P.pr < 120 ? "court (préexcitation)" : "normal (120–200 ms)"}.`;
  if (P.prd) a6 += ` Sous-décalage du PR de ${mm(P.prd)} mm (sus-décalage en aVR).`;

  // 7 axe
  let ax = axisOf(P);
  if (P.wire !== "none") ax = 180 - ax;
  ax = ((((ax + 180) % 360) + 360) % 360) - 180;
  const axName = ax >= -30 && ax <= 90 ? "normal" : ax < -30 && ax >= -90 ? "dévié à gauche" : ax > 90 ? "dévié à droite" : "extrême";
  const a7 = chaos ? "Axe non évaluable." : `Axe du QRS ≈ ${ax > 0 ? "+" : ""}${Math.round(ax)}° : ${axName} (d’après DI et aVF).`;

  // 8 durée
  const wide = Q >= 120 || rh === "vt" || P.paced;
  const a8 = chaos ? "Durée du QRS non évaluable." : `QRS = ${Q} ms : ${wide ? "large (≥ 120 ms)" : Q >= 110 ? "à la limite supérieure" : "fin (< 120 ms)"}.`;

  // 9 morphologie
  const morpho = [];
  if (P.q?.length) morpho.push(`ondes Q pathologiques / aspect QS en ${list(P.q)}`);
  if (P.bbb === "lbbb") morpho.push("BBG : R large crochetée en DI, aVL, V5-V6 ; QS/rS en V1-V3");
  if (P.bbb === "rbbb" || P.bbb === "bifasc") morpho.push("BBD : rsR’ en V1-V2, S large en DI, V5-V6");
  if (P.bbb === "lafb" || P.bbb === "bifasc") morpho.push("hémibloc antérieur gauche (déviation axiale gauche)");
  if (P.bbb === "lpfb") morpho.push("hémibloc postérieur gauche (déviation axiale droite)");
  if (P.wpw > 0) morpho.push("onde delta (empâtement initial du QRS)");
  if (P.hyp === "lvh") {
    const sok = Math.round((Math.abs(v.V1.s) + Math.max(v.V5.r, v.V6.r)) * 10);
    const cor = Math.round((v.aVL.r + Math.abs(v.V3.s)) * 10);
    morpho.push(`HVG : Sokolow ≈ ${sok} mm (> 35), Cornell ≈ ${cor} mm`);
  }
  if (P.hyp === "rvh") morpho.push("HVD : grande R en V1, S profonde en V5-V6");
  if (v.I.s <= -0.3 && v.III.q <= -0.2 && has(P.ti, "III")) morpho.push("aspect S1Q3T3");
  if (P.hr?.length) morpho.push(`grandes ondes R en ${list(P.hr)}`);
  if (P.j) morpho.push(P.j >= 3 ? `onde J d’Osborn (≈ ${mm(P.j)} mm)` : `empâtement du point J (≈ ${mm(P.j)} mm)`);
  const a9 = chaos ? "Morphologie des QRS non analysable."
    : morpho.length ? morpho.join(" ; ") + "."
    : "Pas d’onde Q de nécrose, morphologie du QRS normale, progression normale de R en précordiales.";

  // 10 ST et T
  const ups = LEADS.filter((L) => v[L].st >= 0.5), downs = LEADS.filter((L) => v[L].st <= -0.5);
  const tall = LEADS.filter((L) => v[L].t >= 7.5 || (P.tsc >= 180 && v[L].t >= 5));
  const neg = LEADS.filter((L) => L !== "aVR" && L !== "V1" && v[L].t <= -1);
  const deWinter = /winter/i.test(dx);
  const shape = { convex: "convexe", concave: "concave", scoop: "en cupule" }[P.sts];
  const rep = [];
  if (ups.length) rep.push(`sus-décalage ST ${shape} de ${range(v, ups, "st")} en ${list(ups)}`);
  if (downs.length) rep.push(`sous-décalage ST ${deWinter ? "ascendant au point J" : P.sts === "scoop" ? "en cupule" : ""} de ${range(v, downs, "st")} en ${list(downs)}`);
  if (tall.length) rep.push(`T amples ${P.tw <= 70 ? "pointues à base étroite" : "symétriques"} (jusqu’à ${mm(Math.max(...tall.map((L) => v[L].t)))} mm) en ${list(tall)}`);
  if (neg.length) rep.push(`T négatives en ${list(neg)}`);
  if (P.tsc <= 60) rep.push("ondes T aplaties");
  if (P.usc) rep.push("onde U visible");
  if (P.qtadd >= 40) rep.push("QT allongé");
  if (P.qtadd <= -40) rep.push("QT raccourci");
  const a10 = chaos ? "Repolarisation non analysable."
    : rep.length ? rep.join(" ; ").replace(/ {2,}/g, " ") + "." : "ST isoélectrique, ondes T normales, pas d’anomalie de repolarisation.";

  // 11 miroir
  const elev = (P.st || []).filter((L) => v[L].st >= 0.5);
  const peric = P.sts === "concave" && elev.length >= 6;
  let a11 = "Pas d’image en miroir.";
  if (chaos) a11 = "Non évaluable.";
  else if (peric) a11 = "Pas de vrai miroir (sus-décalage diffus) ; seul aVR est inversé, ce qui plaide pour une péricardite.";
  else if (elev.length && downs.length) a11 = `Miroir présent : sous-décalage ST en ${list(downs)}, opposé au sus-décalage en ${list(elev)}.`;
  else if (/post/i.test(dx)) a11 = `Sous-décalage ST et grandes R en ${list(downs)} = miroir d’un infarctus postérieur.`;
  else if (deWinter) a11 = v.aVR.st >= 0.5 ? `Pas de miroir inférieur ; sus-décalage de ${mm(v.aVR.st)} mm en aVR.`
    : "Pas de miroir ni de sus-décalage net en aVR.";
  if (/inf[ée]rieur/i.test(dx)) a11 += " Enregistrer V3R-V4R (ventricule droit) et V7-V9.";
  if (/post/i.test(dx)) a11 += " Confirmer par V7-V9.";

  // 12 conclusion
  const extra = [
    [/de winter/i, "équivalent STEMI : occlusion aiguë de l’IVA proximale, coronarographie en urgence."],
    [/wellens/i, "sténose critique de l’IVA proximale : pas d’épreuve d’effort, coronarographie rapide."],
    [/nstemi/i, "SCA sans sus-décalage : troponine, traitement antithrombotique, stratification du risque."],
    [/stemi|post[ée]rieur/i, "SCA avec occlusion coronaire : reperfusion en urgence."],
    [/hyper k/i, "urgence : ionogramme, protection myocardique par calcium si signes ECG."],
    [/^(tv|fv|asystolie|torsades)$/i, "urgence vitale : vérifier le pouls et appliquer l’algorithme de réanimation."],
    [/bav3|mobitz 2/i, "bloc à haut risque : stimulation cardiaque à discuter en urgence."],
  ].find(([re]) => re.test(dx));
  const a12 = `Conclusion : ${dx || "à préciser"}${chaos ? "" : ` à ${rate} bpm`}${extra ? " — " + extra[1] : "."}`;

  return [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12];
}