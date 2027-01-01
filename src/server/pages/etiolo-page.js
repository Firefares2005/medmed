/* etiolo-page.js : إضافة «Salle de réanimation» (etiolo)
 * يصدّر: ETIO_CSS ، ETIO_HTML ، ETIO_JS
 * ملاحظة: لا تستعمل علامة الاقتباس المائلة ولا ${ داخل السلاسل أدناه.
 */

export const ETIO_CSS = String.raw`
#p-etio [hidden]{display:none!important}
#p-etio .etiapp{max-width:980px;margin:0 auto;padding:12px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr);grid-template-areas:"h" "mon" "room" "act" "lib" "info"}
#p-etio section{min-width:0}
#p-etio .etih{grid-area:h;display:flex;justify-content:space-between;align-items:center;gap:8px}
#p-etio .etih h2{margin:0;font-size:20px;line-height:1.3}
#p-etio small{opacity:.6}
#p-etio button{cursor:pointer;border-radius:10px;min-height:38px;touch-action:manipulation}
#p-etio button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#p-etio button.ok{background:#15803d;color:#fff;border-color:#15803d}
#p-etio button.no{background:#c0362c;color:#fff;border-color:#c0362c}
#p-etio .etimon{grid-area:mon;background:#0d1b2a;color:#e8f1f8;border-radius:18px;padding:12px;position:sticky;top:0;z-index:2}
#p-etio .etitop{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}
#p-etio #etiState{font-weight:700;font-size:11px;padding:2px 8px;border-radius:6px;background:#5b1a1a;color:#ffb4b4}
#p-etio #etiState.mid{background:#5b4a1a;color:#ffd98a}
#p-etio #etiState.good{background:#14532d;color:#9ff0bd}
#p-etio .etiwrap{position:relative;margin-top:6px}
#p-etio .etiwrap canvas{display:block;width:100%;height:240px;direction:ltr}
#p-etio .etilb{position:absolute;left:4px;font:700 10px system-ui;opacity:.75;pointer-events:none}
#p-etio .etitiles{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
#p-etio .etit{background:#13273b;border-radius:10px;padding:5px 6px;text-align:center;line-height:1.15;min-width:0}
#p-etio .etit i{display:block;font:700 10px system-ui}
#p-etio .etit b{display:block;font:700 18px system-ui;direction:ltr;white-space:nowrap}
#p-etio .etit u{display:block;text-decoration:none;font-size:9px;opacity:.6}
#p-etio .etit.al{background:#5b1a1a;animation:etiBl .8s infinite alternate}
#p-etio .etit.al b{color:#ff5a5a!important}
@keyframes etiBl{from{opacity:1}to{opacity:.5}}
#p-etio .etictl{display:flex;align-items:center;gap:10px;margin-top:8px}
#p-etio .etictl button{width:44px;height:44px;border-radius:50%;border:0;background:#7ee0b8;color:#0d1b2a;font-size:18px;padding:0}
#p-etio .etictl button#etiSnd{background:#1f3a52;color:#e8f1f8}
#p-etio .etictl span{font-size:11px;opacity:.7}
#p-etio .etiroom,#p-etio .etiact,#p-etio .etilib,#p-etio .etiinfo{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px}
#p-etio .etiroom{grid-area:room}
#p-etio .etiact{grid-area:act}
#p-etio .etilib{grid-area:lib}
#p-etio .etiinfo{grid-area:info}
#p-etio .etiroom svg{display:block;width:100%;max-width:360px;margin:6px auto}
#p-etio .etifl,#p-etio .etibed,#p-etio .etipt{stroke:var(--ink);stroke-width:2;fill:none;opacity:.5}
#p-etio .etipt{fill:var(--soft)}
#p-etio .ri{opacity:.18;transition:opacity .3s}
#p-etio .ri.on{opacity:1}
#p-etio .ri *{stroke:var(--ink);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#p-etio .ri text{stroke:none;fill:var(--ink);font:700 8px system-ui}
#p-etio .ri.on[data-k=o2] *{stroke:#3b82f6}
#p-etio .ri.on[data-k=fl] *{stroke:#0ea5e9}
#p-etio .ri.on[data-k=vp] *{stroke:#f59e0b}
#p-etio .ri.on[data-k=iv] *{stroke:#16a34a}
#p-etio .ri.on[data-k=sh] *{stroke:#eab308}
#p-etio .ri.on[data-k=cp] *{stroke:#e5484d}
#p-etio .ri.on[data-k=dr] *{stroke:#78716c}
#p-etio .ri.on[data-k=sp] *{stroke:#a855f7}
#p-etio .ri.on text{stroke:none}
#p-etio #etiHx{font-size:13px;line-height:1.6;margin-top:6px}
#p-etio .etih3{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.6;margin-bottom:8px}
#p-etio .etirx{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px}
#p-etio .etirx button,#p-etio #etiList button{font-size:13px;line-height:1.25;padding:6px}
#p-etio .etimeter{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:10px 0 6px}
#p-etio .etimeter i{display:block;height:100%;width:0;background:#16a34a;transition:width .4s}
#p-etio .etilog{display:flex;flex-direction:column;gap:4px;font-size:12.5px;line-height:1.5;min-height:60px}
#p-etio .etil{padding:6px 9px;border-radius:8px;border:1px solid var(--line)}
#p-etio .etil.ok{border-color:#15803d}
#p-etio .etil.wa{border-color:#c0362c;color:var(--no)}
#p-etio .etiseg{display:flex;flex-wrap:wrap;gap:4px}
#p-etio .etiseg button{font-size:12px;padding:4px 10px;min-height:32px}
#p-etio #etiList{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:10px 0}
#p-etio .etiinfo h3{margin:0 0 8px}
#p-etio .etiinfo dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 12px;font-size:13px;line-height:1.55}
#p-etio .etiinfo dt{opacity:.6}
#p-etio .etiinfo dd{margin:0}
#p-etio .etinote{margin-top:12px;font-size:11px;opacity:.6}
@media(min-width:720px){
  #p-etio .etiapp{grid-template-columns:1.25fr 1fr;grid-template-areas:"h h" "mon room" "act room" "lib info";align-items:start}
  #p-etio .etimon{position:static}
}
@media(max-height:600px){#p-etio .etimon{position:static}}
`;

export const ETIO_HTML = String.raw`
<div class="etiapp" dir="ltr" lang="fr">
  <header class="etih">
    <div><h2>Salle de réanimation</h2><small>Patients critiques · 56 situations · écouteurs conseillés 🎧</small></div>
    <button id="etiQuiz">Me tester</button>
  </header>
  <section class="etimon">
    <div class="etitop"><b id="etiTitle">—</b><span id="etiState"></span></div>
    <div class="etiwrap">
      <canvas id="etiCv"></canvas>
      <span class="etilb" style="top:2px;color:#7ee0b8">ECG II</span>
      <span class="etilb" style="top:62px;color:#5cc8ff">SpO₂</span>
      <span class="etilb" style="top:122px;color:#ff6b6b">ART</span>
      <span class="etilb" style="top:182px;color:#ffc857">CO₂</span>
    </div>
    <div class="etitiles" id="etiTiles"></div>
    <div class="etictl">
      <button id="etiPlay" aria-label="Pause">❚❚</button>
      <button id="etiSnd" aria-label="Son">🔇</button>
      <span>Bip QRS + alarmes (activer le son)</span>
    </div>
  </section>
  <section class="etiroom">
    <div class="etih3">Chambre 1 · Contexte</div>
    <svg id="etiRoom" viewBox="0 0 300 150" dir="ltr">
      <line class="etifl" x1="0" y1="140" x2="300" y2="140"/>
      <rect class="etibed" x="40" y="104" width="190" height="10" rx="3"/>
      <line class="etibed" x1="52" y1="114" x2="52" y2="140"/>
      <line class="etibed" x1="218" y1="114" x2="218" y2="140"/>
      <circle class="etipt" cx="68" cy="94" r="10"/>
      <rect class="etipt" x="80" y="92" width="136" height="12" rx="6"/>
      <line class="etibed" x1="262" y1="14" x2="262" y2="140"/>
      <g class="ri" data-k="o2"><path d="M62 98 Q40 122 18 112"/><circle cx="64" cy="96" r="6"/><text x="6" y="108">O₂</text></g>
      <g class="ri" data-k="iv"><rect x="8" y="34" width="48" height="36" rx="5"/><path d="M14 54 L22 54 L26 44 L32 60 L36 54 L50 54"/><path d="M56 54 Q72 58 70 88"/><text x="14" y="30">VENT</text></g>
      <g class="ri" data-k="fl"><rect x="252" y="20" width="20" height="30" rx="4"/><path d="M262 50 L262 62 Q262 96 206 99"/><text x="248" y="16">PERF</text></g>
      <g class="ri" data-k="vp"><rect x="268" y="66" width="28" height="22" rx="4"/><text x="272" y="80">NAD</text><path d="M268 80 Q240 92 210 100"/></g>
      <g class="ri" data-k="sh"><rect x="108" y="34" width="44" height="30" rx="4"/><path d="M114 50 L124 50 L128 42 L134 58 L138 50 L146 50"/><rect x="118" y="82" width="16" height="6"/><path d="M126 64 L126 82"/></g>
      <g class="ri" data-k="cp"><rect x="150" y="80" width="22" height="8" rx="3"/><path d="M161 56 L161 78 M154 70 L161 78 L168 70"/></g>
      <g class="ri" data-k="dr"><path d="M180 104 Q184 126 192 128"/><rect x="190" y="124" width="16" height="12" rx="2"/></g>
      <g class="ri" data-k="sp"><rect x="208" y="40" width="10" height="18" rx="2"/><text x="206" y="36">Rx</text><path d="M213 58 L213 92"/></g>
    </svg>
    <div id="etiHx"></div>
  </section>
  <section class="etiact" id="etiAct">
    <div class="etih3">Gestes thérapeutiques</div>
    <div class="etirx" id="etiRx"></div>
    <div class="etimeter"><i id="etiMt"></i></div>
    <div class="etilog" id="etiLog"></div>
    <button id="etiRst" style="margin-top:8px;width:100%">↺ Réinitialiser le patient</button>
  </section>
  <section class="etilib">
    <div class="etiseg" id="etiCat"></div>
    <div id="etiList"></div>
  </section>
  <section class="etiinfo" id="etiInfo"></section>
</div>
`;

export const ETIO_JS = String.raw`
/* ========== Salle de réanimation (etiolo) ========== */
var ETI_N=[75,120,78,14,98,37,38,15],ETI_PX=90;
var etiCats=[['cir','Choc / Circulation'],['arr','Arrêt & rythmes'],['res','Respiratoire'],['met','Métabolique'],['env','Toxiques / Environnement'],['neu','Neurologie'],['div','Abdo / Obstétrique']];
var etiRxL={o2:'Oxygène / VNI',fl:'Remplissage',vp:'Noradrénaline',iv:'Intubation + ventilation',sh:'Choc électrique',cp:'RCP + adrénaline',dr:'Geste / drainage',sp:'Traitement spécifique'};
var etiTile=[['FC','bpm','#7ee0b8'],['PA','mmHg','#ff6b6b'],['PAM','mmHg','#ff6b6b'],['SpO₂','%','#5cc8ff'],['FR','/min','#ffc857'],['T°','°C','#e8f1f8'],['EtCO₂','mmHg','#ffc857'],['GCS','/15','#e8f1f8']];
var etiOk={o2:'SpO₂ cible 94–98 % (88–92 % si BPCO) ; titrer le débit ou passer à la VNI selon l’effort respiratoire.',fl:'Bolus de cristalloïdes de 250–500 mL, réévaluation clinique et hémodynamique après chaque bolus.',vp:'Noradrénaline à la seringue électrique, cible PAM ≥ 65 mmHg, voie centrale dès que possible.',iv:'Intubation en séquence rapide, ventilation protectrice, sédation-analgésie.',sh:'Choc délivré : reprise immédiate des compressions pendant 2 minutes avant de réévaluer le rythme.',cp:'Compressions 100–120/min, profondeur 5–6 cm, adrénaline 1 mg IV/IO toutes les 3–5 min, pauses minimales.'};
var etiNo={o2:'non prioritaire dans ce scénario.',fl:'le remplissage n’est pas prioritaire dans cette situation.',vp:'pas de vasopresseur indiqué à ce stade.',iv:'pas d’indication d’intubation à ce stade (surveiller vigilance et fatigue respiratoire).',sh:'non indiqué (rythme non choquable, ou patient stable sans trouble du rythme).',cp:'le patient a un pouls : la RCP n’est pas indiquée.',dr:'aucun geste de drainage ou de chirurgie en urgence n’est indiqué ici.',sp:'pas de traitement spécifique supplémentaire à ce stade.'};

var ETS={cur:0,cat:'',quiz:false,done:false,pick:-1,opts:[],score:0,total:0,streak:0,run:true,snd:false,on:false,ready:false,raf:0,to:0,last:0,t:0,col:0,W:300,H:240,D:1,py:[null,null,null,null],beats:[],nb:0,rhy:'sin',mix:0,did:{},bad:{},ros:false,base:[],vit:[75,120,78,14,98,37,38,15],log:[],tk:0,alc:0,ac:null};

function etiK(n,c,v,r,o){var x={n:n,c:c,v:v,r:r};for(var k in o)x[k]=o[k];return x;}

/* v = [FC, PAS, PAD, FR, SpO2, T°, EtCO2, GCS] ; r = sin af vt vf asy pea svt avb tors */
var etiC=[
/* ---------- CHOC / CIRCULATION ---------- */
etiK('IDM avec sus-décalage de ST (STEMI)','cir',[88,142,88,18,96,36.8,36,15],'sin',{
 h:'Homme de 58 ans, tabagique : douleur thoracique constrictive depuis 40 min, sueurs, nausées.',
 x:{st:4,t:0.5},need:['sp','dr'],
 sp:'Aspirine 250–300 mg + inhibiteur du P2Y12 + héparine, antalgie IV si besoin.',
 dr:'Coronarographie et angioplastie primaire (délai < 90–120 min).',
 e:'Rupture de plaque d’athérome (thrombose) · spasme coronaire · dissection coronaire · cocaïne · embolie coronaire',
 s:'Douleur constrictive > 20 min irradiant au bras ou à la mâchoire, sueurs, nausées, angoisse',
 b:'ECG : sus-décalage ST ≥ 2 dérivations contiguës ± miroir · troponine ↑ · échographie : trouble de cinétique',
 t:'ECG en 10 min, monitorage, antiagrégants + héparine, reperfusion (angioplastie sinon fibrinolyse), O₂ seulement si SpO₂ < 90 %',
 p:'Ne pas attendre la troponine pour reperfuser un STEMI.'}),
etiK('Choc septique','cir',[118,78,40,26,92,39.2,30,14],'sin',{
 h:'Femme de 72 ans, pneumopathie depuis 3 jours, fièvre, confusion, marbrures aux genoux.',
 need:['o2','fl','vp','sp'],
 sp:'Antibiothérapie IV à large spectre dans l’heure + contrôle du foyer infectieux.',
 e:'Pneumonie · pyélonéphrite / urosepsis · péritonite · fasciite nécrosante · méningite · cathéter infecté · endocardite',
 s:'Fièvre ou hypothermie, extrémités chaudes puis froides, marbrures, oligurie, confusion, hypotension, tachycardie',
 b:'Lactates > 2 mmol/L · GB ↑ ou ↓ · CRP/PCT ↑ · acidose métabolique · hémocultures avant antibiotiques',
 t:'Voies veineuses, cristalloïdes 30 mL/kg, noradrénaline si PAM < 65 après remplissage, ATB < 1 h, hémocultures, lactates, contrôle du foyer',
 p:'Chaque heure de retard d’antibiothérapie augmente la mortalité ; PAM cible ≥ 65 mmHg.'}),
etiK('Choc cardiogénique','cir',[105,78,52,28,89,36.5,26,15],'sin',{
 h:'Homme de 66 ans, IDM étendu il y a 2 jours, dyspnée, extrémités froides, oligurie.',
 x:{st:3},need:['o2','vp','sp','dr'],
 av:{fl:'Pressions de remplissage déjà élevées : le remplissage aggrave l’œdème pulmonaire.'},
 sp:'Inotrope (dobutamine) + traitement antithrombotique selon la cause.',
 dr:'Revascularisation urgente ± assistance circulatoire (ballon de contre-pulsion, ECMO).',
 e:'IDM étendu · myocardite fulminante · rupture septale ou insuffisance mitrale aiguë · cardiomyopathie décompensée · valvulopathie aiguë · trouble du rythme',
 s:'Hypotension, extrémités froides et marbrées, oligurie, crépitants, B3, turgescence jugulaire',
 b:'ECG · troponine · BNP ↑ · échographie : FEVG effondrée · lactates ↑',
 t:'O₂/VNI, noradrénaline ± dobutamine, coronarographie urgente, éviter le remplissage massif, assistance circulatoire selon le centre',
 p:'Poumon mouillé + hypotension : on ne remplit pas d’emblée.'}),
etiK('Choc hémorragique (polytraumatisé)','cir',[135,70,45,28,93,35.8,24,14],'sin',{
 h:'Motard de 28 ans, fracture du bassin, pâle, froid, sueurs, pouls filant.',
 need:['o2','fl','sp','dr'],
 av:{vp:'Les vasopresseurs masquent l’hypovolémie : priorité à l’hémostase et aux produits sanguins.'},
 sp:'Acide tranexamique 1 g IV + produits sanguins (CGR/PFC proches de 1:1).',
 dr:'Hémostase : ceinture pelvienne, compression, damage control, embolisation.',
 e:'Traumatisme (bassin, fémur, thorax, abdomen) · plaie vasculaire · rupture de rate/foie · hémorragie digestive',
 s:'Pâleur, tachycardie, hypotension tardive, polypnée, sueurs, agitation puis obnubilation',
 b:'Hb (peut être normale au début) · lactates · échographie FAST · TDM si stabilisé · groupe, RAI',
 t:'Arrêter le saignement, hypotension permissive (PAS ≈ 80–90 si pas de TC), transfusion précoce, éviter hypothermie et acidose',
 p:'Triade létale : hypothermie, acidose, coagulopathie.'}),
etiK('Choc anaphylactique','cir',[130,68,35,28,88,37,30,13],'sin',{
 h:'Femme de 34 ans, piqûre de guêpe il y a 10 min : urticaire, gonflement du visage, malaise.',
 cap:'ob',need:['o2','fl','sp'],
 sp:'Adrénaline IM (face externe de cuisse) 0,5 mg adulte, à répéter toutes les 5 min si besoin.',
 e:'Médicaments (β-lactamines, AINS) · venins d’hyménoptères · aliments (arachide, fruits de mer) · latex · produits de contraste',
 s:'Urticaire, œdème de Quincke, bronchospasme, vomissements, hypotension, malaise brutal',
 b:'Tryptase sérique (1–3 h après) · bilan allergologique différé',
 t:'Adrénaline IM en 1re intention, jambes surélevées, O₂ fort débit, remplissage, bronchodilatateurs, corticoïdes/antihistaminiques en adjuvant',
 p:'L’adrénaline est le seul traitement vital ; antihistaminiques et corticoïdes ne la remplacent jamais.'}),
etiK('Tamponnade','cir',[128,76,58,26,93,36.8,28,14],'sin',{
 h:'Homme de 55 ans, cancer du poumon, dyspnée croissante, jugulaires gonflées, pouls paradoxal.',
 x:{amp:0.45},pd:1,need:['fl','dr'],
 av:{iv:'La ventilation en pression positive réduit le retour veineux : risque d’arrêt cardiaque avant le drainage.'},
 dr:'Péricardiocentèse échoguidée ou drainage chirurgical.',
 e:'Péricardite (virale, tuberculeuse, néoplasique) · traumatisme thoracique · dissection aortique · post-chirurgie cardiaque · rupture myocardique · urémie',
 s:'Triade de Beck (hypotension, turgescence jugulaire, bruits du cœur assourdis), pouls paradoxal, tachycardie',
 b:'Échographie : épanchement péricardique avec compression des cavités droites · ECG microvoltage / alternance électrique',
 t:'Remplissage en attendant, drainage urgent, éviter intubation et sédation profonde avant le drainage',
 p:'Choc + jugulaires gonflées + poumons clairs : penser tamponnade, pneumothorax suffocant ou EP.'}),
etiK('Embolie pulmonaire massive','cir',[125,78,50,30,85,37.2,18,15],'sin',{
 h:'Femme de 45 ans, vol long-courrier, dyspnée brutale puis syncope, mollet gonflé.',
 x:{t:-0.2},cap:'lo',need:['o2','vp','sp'],
 av:{fl:'Remplissage excessif : dilatation du ventricule droit, aggravation de l’état de choc.'},
 sp:'Thrombolyse systémique (altéplase) + héparine non fractionnée.',
 e:'Thrombose veineuse profonde · chirurgie ou immobilisation · cancer · thrombophilie · grossesse / post-partum · œstroprogestatifs',
 s:'Dyspnée brutale, douleur thoracique, syncope, tachycardie, turgescence jugulaire, hypotension',
 b:'Angio-TDM · échographie : VD dilaté · troponine / BNP ↑ · gaz : hypoxémie, hypocapnie · D-dimères si probabilité faible',
 t:'Héparine immédiate, thrombolyse si choc ou arrêt, noradrénaline, O₂, éviter les gros remplissages',
 p:'EP à haut risque instable : thrombolyse sans attendre l’imagerie si échographie compatible.'}),
etiK('Dissection aortique type A','cir',[100,190,100,22,95,36.8,35,15],'sin',{
 h:'Homme de 61 ans, hypertendu : douleur thoracique déchirante irradiant au dos, PA différente aux deux bras.',
 need:['sp','dr'],
 sp:'β-bloquant IV (esmolol / labétalol) : FC < 60, PAS 100–120 mmHg + morphine.',
 dr:'Chirurgie en urgence (type A).',
 e:'HTA chronique · syndrome de Marfan / Ehlers-Danlos · bicuspidie aortique · grossesse · cocaïne · traumatisme',
 s:'Douleur transfixiante brutale, asymétrie tensionnelle, déficit de pouls, souffle d’insuffisance aortique, syncope, AVC',
 b:'Angio-TDM aortique · ETO · élargissement du médiastin',
 t:'Antalgie, contrôle FC puis PA, chirurgie urgente en cas de type A, anticoagulants et fibrinolytiques contre-indiqués',
 p:'Penser à la dissection avant d’anticoaguler toute douleur thoracique.'}),
/* ---------- ARRÊT & RYTHMES ---------- */
etiK('Fibrillation ventriculaire','arr',[0,0,0,0,0,36.5,10,3],'vf',{
 h:'Homme de 55 ans, s’effondre brutalement au stade : inconscient, ne respire pas.',
 ar:1,fx:'sin',need:['cp','sh','sp'],
 sp:'Adrénaline 1 mg IV/IO tous les 3–5 min + amiodarone 300 mg après le 3e choc + traitement des causes (4H/4T).',
 e:'IDM · cardiomyopathies · troubles ioniques (K, Mg) · torsades · intoxications · électrisation · hypothermie',
 s:'Perte de conscience brutale, absence de pouls, gasp',
 b:'Rythme choquable au scope · recherche des 4H/4T : hypoxie, hypovolémie, hypo/hyperK, hypothermie / tamponnade, thrombose, toxiques, pneumothorax',
 t:'Alerter, RCP, défibrillation précoce (150–200 J biphasique), adrénaline, amiodarone, traiter la cause réversible',
 p:'Le délai avant le premier choc est le facteur pronostique majeur.'}),
etiK('Tachycardie ventriculaire sans pouls','arr',[0,0,0,0,0,36.5,10,3],'vt',{
 h:'Homme de 70 ans, cardiopathie ischémique : perte de connaissance brutale, scope : complexes larges rapides, pouls absent.',
 ar:1,fx:'sin',need:['cp','sh','sp'],
 sp:'Adrénaline 1 mg toutes les 3–5 min + amiodarone 300 mg après le 3e choc.',
 e:'Cardiopathie ischémique (cicatrice) · cardiomyopathie · QT long · troubles ioniques · dysplasie VD',
 s:'Syncope ou arrêt, pouls absent, complexes larges réguliers',
 b:'ECG : tachycardie régulière à QRS larges · ionogramme · troponine · échographie',
 t:'Traitée comme une FV : RCP + choc non synchronisé',
 p:'TV sans pouls = rythme choquable, même algorithme que la FV.'}),
etiK('Asystolie','arr',[0,0,0,0,0,36,8,3],'asy',{
 h:'Patient de 80 ans retrouvé sans réaction à domicile : ligne plate sur deux dérivations.',
 ar:1,need:['cp','sp'],
 av:{sh:'Asystolie : rythme non choquable, le choc est inutile.'},
 sp:'Adrénaline 1 mg dès que possible, puis toutes les 3–5 min ; rechercher et traiter les 4H/4T.',
 e:'Hypoxie · hypovolémie · hyperkaliémie · hypothermie · tamponnade · pneumothorax · toxiques · bloc AV complet évolué',
 s:'Inconscience, apnée, pas de pouls, ligne isoélectrique',
 b:'Vérifier les électrodes et le gain (3 dérivations) · échographie pendant les pauses',
 t:'RCP, adrénaline précoce, voie IV/IO, causes réversibles, arrêt de la réanimation selon contexte et critères',
 p:'Confirmer l’asystolie : contrôler électrodes, gain et dérivations avant de conclure.'}),
etiK('AESP (activité électrique sans pouls)','arr',[62,0,0,0,0,35.8,8,3],'pea',{
 h:'Femme de 60 ans, post-opératoire d’une colectomie : arrêt cardiaque, scope avec complexes organisés mais pas de pouls.',
 ar:1,fx:'sin',need:['cp','sp'],
 av:{sh:'AESP : rythme non choquable, le choc est inutile.'},
 sp:'Adrénaline + traitement de la cause (remplissage, drainage, thrombolyse, etc. selon 4H/4T).',
 e:'Hypovolémie · hypoxie · acidose · hypoK/hyperK · hypothermie · tamponnade · pneumothorax suffocant · embolie pulmonaire · toxiques · thrombose coronaire',
 s:'Absence de pouls avec activité électrique organisée',
 b:'Échographie au lit (cœur, poumons, VCI) pour identifier la cause',
 t:'RCP, adrénaline, rechercher activement et traiter la cause réversible',
 p:'Le traitement de l’AESP, c’est surtout la cause : penser aux 4H/4T.'}),
etiK('TV avec pouls mal tolérée','arr',[180,76,45,26,92,36.8,30,13],'vt',{
 h:'Homme de 63 ans, antécédent d’IDM : palpitations avec malaise, TA basse, rythme large à 180/min.',
 fx:'sin',need:['o2','sh'],
 sp:'Si stable : amiodarone 300 mg IV (ou lidocaïne). Ici : cardioversion.',
 e:'Cicatrice d’IDM · cardiomyopathie · QT long · troubles ioniques · intoxications',
 s:'Palpitations, malaise, hypotension, douleur thoracique, dyspnée, syncope',
 b:'ECG 12 dérivations · ionogramme · troponine · échographie',
 t:'Si instable : cardioversion électrique synchronisée sous sédation brève. Si stable : antiarythmique, bilan étiologique',
 p:'Instable = choc électrique synchronisé ; ne jamais donner de vérapamil sur tachycardie à QRS larges.'}),
etiK('Fibrillation atriale rapide mal tolérée','arr',[150,92,58,22,94,36.8,34,15],'af',{
 h:'Femme de 78 ans, palpitations, dyspnée, rythme irrégulier à 150/min, TA 92/58.',
 fx:'sin',need:['sh','sp'],
 sp:'Amiodarone IV (anticoagulation) ou autre contrôle de fréquence selon contexte.',
 e:'Hypertension · cardiopathie valvulaire · insuffisance cardiaque · hyperthyroïdie · sepsis · alcool · embolie pulmonaire · post-opératoire',
 s:'Palpitations, dyspnée, malaise, rythme irrégulièrement irrégulier',
 b:'ECG (absence d’onde P) · TSH · ionogramme · échographie · bilan de départ',
 t:'Instable : cardioversion synchronisée. Stable : contrôle de fréquence ou de rythme + anticoagulation selon CHA₂DS₂-VASc',
 p:'FA > 48 h : anticoagulation avant cardioversion, sauf instabilité.'}),
etiK('Tachycardie supraventriculaire (jonctionnelle)','arr',[195,98,62,22,96,36.8,34,15],'svt',{
 h:'Femme de 29 ans : palpitations brutales avec début et fin brusques, FC 195, régulière.',
 fx:'sin',need:['sp'],
 sp:'Manœuvres vagales, puis adénosine 6 mg IV en bolus rapide (puis 12 mg), cardioversion si instable.',
 e:'Réentrée nodale (Bouveret) · voie accessoire (WPW) · stress / caféine · hyperthyroïdie',
 s:'Palpitations à début et fin brusques, malaise, dyspnée, polyurie après la crise',
 b:'ECG : QRS fins réguliers, pas d’onde P visible · ionogramme · TSH',
 t:'Manœuvres vagales, adénosine, sinon inhibiteur calcique/β-bloquant ; choc synchronisé si instable',
 p:'Adénosine : bolus très rapide, suivi d’un flush, voie veineuse de gros calibre.'}),
etiK('Bloc auriculo-ventriculaire complet (BAV3)','arr',[34,82,48,18,94,36.6,34,14],'avb',{
 h:'Homme de 82 ans : syncope, fatigue, pouls très lent à 34/min.',
 x:{w:1},fx:'sin',need:['sp','dr'],
 sp:'Atropine 0,5–1 mg IV (efficacité inconstante), adrénaline ou isoprénaline en attendant la stimulation.',
 dr:'Entraînement électrosystolique (externe puis sonde endocavitaire).',
 e:'Dégénérescence du tissu de conduction · IDM inférieur · médicaments (β-bloquants, digoxine, vérapamil) · hyperkaliémie · myocardite · maladie de Lyme',
 s:'Syncope (Adams-Stokes), fatigue, dyspnée, bradycardie, ondes « a » en canon',
 b:'ECG : dissociation P/QRS, P plus rapides que les QRS · ionogramme · troponine',
 t:'Atropine, stimulation transcutanée, puis sonde d’entraînement, corriger la cause, pacemaker définitif',
 p:'Dissociation auriculo-ventriculaire : toujours chercher une cause réversible.'}),
etiK('Torsades de pointes','arr',[0,0,0,0,0,36.5,10,3],'tors',{
 h:'Femme de 52 ans, sous macrolide et antiarythmique, hypokaliémie : syncope, QT long.',
 ar:1,fx:'sin',need:['cp','sh','sp'],
 sp:'Sulfate de magnésium 2 g IV + correction de la kaliémie (> 4,5) + arrêt des médicaments allongeant le QT.',
 e:'QT long congénital · médicaments (macrolides, antiarythmiques, antipsychotiques) · hypoK / hypoMg / hypoCa · bradycardie',
 s:'Syncopes, palpitations, QT long, TV polymorphe en « pointes tournantes »',
 b:'ECG : QTc long · ionogramme, Mg, Ca',
 t:'Magnésium, correction des ions, accélérer la fréquence (isoprénaline, stimulation) ; choc si pas de pouls ou dégénérescence en FV',
 p:'Les antiarythmiques de classe III aggravent les torsades.'}),
/* ---------- RESPIRATOIRE ---------- */
etiK('Œdème aigu du poumon cardiogénique','res',[112,185,105,32,82,36.8,30,14],'sin',{
 h:'Homme de 70 ans, hypertendu : dyspnée aiguë nocturne, orthopnée, crépitants des deux champs, expectoration rosée.',
 need:['o2','sp'],
 av:{fl:'Le remplissage aggrave la surcharge pulmonaire.'},
 sp:'Dérivés nitrés IV (si PAS élevée) + furosémide IV, VNI en 1re intention.',
 e:'Poussée hypertensive · IDM · troubles du rythme (FA rapide) · valvulopathie aiguë · arrêt des diurétiques · excès de sel',
 s:'Orthopnée, crépitants bilatéraux, expectoration mousseuse rosée, B3, tachypnée, sueurs',
 b:'Radio : opacités alvéolaires hilifuges · BNP ↑ · ECG · troponine · échographie',
 t:'Position assise, O₂/VNI, nitrés, diurétiques, traiter le facteur déclenchant',
 p:'VNI précoce : réduit le recours à l’intubation.'}),
etiK('Asthme aigu grave','res',[130,130,80,34,86,37,45,15],'sin',{
 h:'Jeune de 19 ans, asthmatique : crise depuis 6 h non soulagée, parle par mots, thorax silencieux.',
 cap:'ob',need:['o2','sp'],
 sp:'β2-mimétiques nébulisés en continu + ipratropium + corticoïdes IV + sulfate de magnésium.',
 e:'Allergènes · infection virale · arrêt du traitement de fond · tabac / pollution · AINS · stress',
 s:'Parle par mots, tirage, sibilants ou thorax silencieux, pouls paradoxal, sueurs, épuisement',
 b:'DEP (< 33 % du théorique : critère de gravité) · gaz : PaCO₂ normale ou élevée = épuisement · radio : pneumothorax ?',
 t:'O₂, bronchodilatateurs nébulisés répétés, corticoïdes, magnésium, intubation si épuisement ou coma',
 p:'Silence auscultatoire + PaCO₂ normale = danger imminent.'}),
etiK('BPCO décompensée (insuffisance respiratoire aiguë)','res',[105,140,85,28,80,37.2,55,14],'sin',{
 h:'Homme de 68 ans, tabagique : toux purulente, dyspnée, cyanose, somnolence.',
 cap:'ob',need:['o2','sp'],
 sp:'Bronchodilatateurs + corticoïdes + antibiotiques si expectoration purulente.',
 e:'Infection bronchique / pneumonie · pollution · arrêt des traitements · embolie pulmonaire · pneumothorax · insuffisance cardiaque',
 s:'Dyspnée, sibilants, cyanose, tirage, somnolence (hypercapnie), astérixis',
 b:'Gaz : hypercapnie + acidose respiratoire (pH < 7,35) · radio · ECG · NFS, CRP',
 t:'O₂ titré à 88–92 %, VNI si acidose, bronchodilatateurs, corticoïdes, ATB, traiter la cause',
 p:'Trop d’O₂ chez un BPCO peut aggraver l’hypercapnie.'}),
etiK('Pneumothorax suffocant','res',[135,70,40,34,80,36.8,22,14],'sin',{
 h:'Homme de 30 ans, traumatisme thoracique : dyspnée extrême, hémithorax tympanique, trachée déviée.',
 cap:'lo',need:['dr','o2'],
 av:{iv:'La ventilation en pression positive aggrave le pneumothorax et peut déclencher l’arrêt.'},
 dr:'Exsufflation à l’aiguille (2e EIC ligne médio-claviculaire ou 5e EIC axillaire) puis drain thoracique.',
 e:'Traumatisme thoracique · barotraumatisme (ventilation) · rupture de bulle · cathéter central · ponction pleurale',
 s:'Dyspnée sévère, hypotension, jugulaires gonflées, hémithorax tympanique, murmure aboli, déviation trachéale',
 b:'Diagnostic clinique : ne pas attendre la radio ; échographie pleurale si disponible',
 t:'Décompression immédiate, drain thoracique, O₂, antalgie',
 p:'Pneumothorax suffocant = urgence clinique : on décomprime avant d’imager.'}),
etiK('SDRA','res',[115,105,60,32,84,38.4,42,12],'sin',{
 h:'Homme de 55 ans, pneumonie sévère : hypoxémie réfractaire malgré 15 L/min d’O₂, opacités bilatérales.',
 need:['iv','o2','sp'],
 av:{fl:'Éviter le remplissage excessif : il aggrave l’œdème pulmonaire lésionnel.'},
 sp:'Ventilation protectrice (Vt 6 mL/kg, Pplat < 30), PEEP ; décubitus ventral + curare si PaO₂/FiO₂ < 150.',
 e:'Pneumonie · sepsis extra-pulmonaire · inhalation · pancréatite · polytraumatisme · transfusion massive · noyade',
 s:'Détresse respiratoire aiguë, crépitants bilatéraux, hypoxémie réfractaire',
 b:'Radio/TDM : opacités bilatérales · PaO₂/FiO₂ ≤ 300 · pas d’origine cardiogénique prédominante',
 t:'Intubation, ventilation protectrice, PEEP, décubitus ventral, curarisation courte, ECMO en dernier recours, traiter la cause',
 p:'Volume courant bas, pression de plateau < 30 cmH₂O.'}),
etiK('Pneumonie communautaire grave','res',[118,100,60,30,86,39.4,32,14],'sin',{
 h:'Homme de 65 ans : fièvre 39,5 °C, toux, point de côté, polypnée, confusion.',
 need:['o2','fl','sp'],
 sp:'Amoxicilline-acide clavulanique ou ceftriaxone + macrolide (ou fluoroquinolone).',
 e:'Pneumocoque · Legionella · Haemophilus · virus (grippe, SARS-CoV-2) · staphylocoque',
 s:'Fièvre, toux, point de côté, polypnée, foyer de crépitants, confusion',
 b:'Radio : condensation · NFS, CRP, PCT · hémocultures · antigénuries pneumocoque et légionelle',
 t:'O₂, ATB probabiliste précoce, remplissage prudent, surveillance en réanimation si critères de gravité',
 p:'Critères de gravité : FR ≥ 30, confusion, PAS < 90, SpO₂ < 90 %.'}),
etiK('Obstruction des voies aériennes (corps étranger)','res',[120,150,90,28,70,36.8,0,12],'sin',{
 h:'Homme de 60 ans en plein repas : se tient la gorge, ne peut plus parler ni tousser.',
 cap:'no',need:['dr','o2'],
 dr:'5 claques dans le dos puis manœuvre de Heimlich ; laryngoscopie + pince de Magill ; cricothyroïdotomie en dernier recours.',
 e:'Bol alimentaire · petit objet (enfant) · prothèse dentaire · œdème laryngé · tumeur · hématome',
 s:'Détresse brutale, mains à la gorge, aphonie, cyanose, tirage, perte de connaissance',
 b:'Diagnostic clinique, pas d’examen avant désobstruction',
 t:'Désobstruction immédiate selon l’algorithme, laryngoscopie, voie aérienne chirurgicale si échec',
 p:'Obstruction complète : agir tout de suite.'}),
/* ---------- MÉTABOLIQUE / ENDOCRINIEN ---------- */
etiK('Acidocétose diabétique','met',[118,98,58,32,97,37,22,13],'sin',{
 h:'Femme de 22 ans, diabète inconnu : polyurie-polydipsie, vomissements, respiration ample, haleine acétonique.',
 need:['fl','sp'],
 sp:'Insuline IV 0,1 UI/kg/h après avoir vérifié K ≥ 3,3 mmol/L + supplémentation potassique.',
 e:'Diabète de type 1 inaugural · arrêt ou omission d’insuline · infection · IDM · pancréatite · corticoïdes',
 s:'Polyurie-polydipsie, déshydratation, haleine acétonique, dyspnée de Kussmaul, douleurs abdominales, troubles de conscience',
 b:'Glycémie > 2,5 g/L · cétonémie > 3 mmol/L · pH < 7,3 · HCO₃⁻ < 15 · trou anionique ↑ · kaliémie souvent normale ou ↑ malgré une déplétion totale',
 t:'NaCl 0,9 %, insuline IV après contrôle du K, potassium, traiter le facteur déclenchant, surveillance horaire glycémie / K',
 p:'Ne jamais débuter l’insuline si K < 3,3 mmol/L.'}),
etiK('Coma hyperosmolaire','met',[112,92,55,22,96,37.4,30,10],'sin',{
 h:'Femme de 80 ans, diabète de type 2 : déshydratation majeure, somnolence, glycémie à 8 g/L.',
 need:['fl','sp'],
 sp:'Réhydratation massive + insuline IV à faible dose + potassium.',
 e:'Diabète de type 2 mal équilibré · infection · AVC · corticoïdes · déshydratation (canicule, diurétiques)',
 s:'Déshydratation sévère, troubles de conscience ou coma, pas de dyspnée de Kussmaul',
 b:'Glycémie > 6 g/L · osmolarité > 320 mOsm/kg · pH > 7,3 · pas de cétose significative',
 t:'Réhydratation prudente et prolongée, insulinothérapie douce, K⁺, prévention des thromboses, rechercher le facteur déclenchant',
 p:'Risque thrombotique élevé : anticoagulation prophylactique.'}),
etiK('Hypoglycémie sévère','met',[105,130,80,16,98,36.5,36,8],'sin',{
 h:'Diabétique de 65 ans sous insuline, retrouvé en sueurs, confus puis comateux.',
 need:['sp'],
 sp:'Glucose 30 % IV 50 mL (ou G10 %) ; glucagon IM si pas de voie veineuse.',
 e:'Insuline / sulfamides · jeûne · alcool · insuffisance surrénale · insuffisance hépatique · insulinome',
 s:'Sueurs, tremblements, agitation, convulsions, coma, déficit focal',
 b:'Glycémie capillaire < 0,5 g/L (2,8 mmol/L) · dosage veineux de confirmation',
 t:'Resucrage immédiat, surveillance (hypoglycémie prolongée avec sulfamides), chercher la cause',
 p:'Toute altération de conscience impose une glycémie capillaire immédiate.'}),
etiK('Hyperkaliémie sévère','met',[48,100,60,18,96,36.6,36,15],'sin',{
 h:'Homme de 74 ans, insuffisant rénal sous IEC et spironolactone : faiblesse musculaire, bradycardie.',
 x:{p:0.02,t:1.0,tp:1,w:1},need:['sp'],
 sp:'Gluconate de calcium IV (protection myocardique) + insuline-glucose + salbutamol ; épuration rénale si besoin.',
 e:'Insuffisance rénale · IEC / ARA2 / spironolactone · rhabdomyolyse · lyse tumorale · acidose · hémolyse',
 s:'Faiblesse musculaire, paresthésies, bradycardie, troubles de conduction, paralysie flasque',
 b:'K⁺ > 6,5 mmol/L · ECG : T amples et pointues, P aplaties, QRS larges',
 t:'Calcium IV si signes ECG, insuline-glucose, bêta-2 mimétiques, bicarbonate si acidose, résines, dialyse',
 p:'Anomalies ECG : le calcium IV passe avant tout.'}),
etiK('Hyponatrémie sévère symptomatique','met',[88,115,70,16,97,36.5,36,9],'sin',{
 h:'Femme de 68 ans sous thiazidique : nausées, céphalées, puis convulsion.',
 need:['sp'],
 sp:'NaCl 3 % en bolus (100–150 mL), cible +4 à 6 mmol/L sur 24 h.',
 e:'SIADH · diurétiques thiazidiques · potomanie · insuffisance cardiaque / cirrhose · insuffisance surrénale · hypothyroïdie',
 s:'Céphalées, nausées, confusion, convulsions, coma',
 b:'Na⁺ < 120 mmol/L · osmolalité plasmatique / urinaire · natriurèse',
 t:'Hypertonique 3 % si symptômes graves, surveillance rapprochée du Na⁺, traiter la cause',
 p:'Correction trop rapide : risque de myélinolyse (limite 8–10 mmol/L par 24 h).'}),
etiK('Insuffisance surrénale aiguë','met',[118,72,40,22,96,38.2,32,13],'sin',{
 h:'Femme de 50 ans, corticothérapie arrêtée brutalement : vomissements, douleurs abdominales, collapsus.',
 need:['fl','sp'],
 sp:'Hydrocortisone 100 mg IV immédiatement, puis 200 mg/24 h.',
 e:'Arrêt brutal des corticoïdes · maladie d’Addison · hémorragie surrénalienne · sepsis · hypophysite',
 s:'Asthénie, douleurs abdominales, vomissements, déshydratation, hypotension, mélanodermie',
 b:'Na⁺ ↓ · K⁺ ↑ · glycémie ↓ · cortisol bas',
 t:'Hydrocortisone sans attendre les dosages, NaCl 0,9 % + glucose, traiter le facteur déclenchant',
 p:'Ne jamais retarder l’hydrocortisone pour attendre un dosage.'}),
etiK('Orage thyrotoxique','met',[165,150,60,26,95,40.5,30,12],'af',{
 h:'Femme de 40 ans, maladie de Basedow : fièvre 40,5 °C, agitation, FA, vomissements après une infection.',
 need:['fl','sp'],
 sp:'Propranolol + antithyroïdiens de synthèse (PTU), corticoïdes, iode après les ATS, refroidissement.',
 e:'Basedow non traité · infection · chirurgie · surcharge iodée · arrêt des ATS',
 s:'Fièvre élevée, tachycardie / FA, agitation ou coma, vomissements, diarrhée, insuffisance cardiaque',
 b:'TSH effondrée · T4L / T3L ↑ · score de Burch-Wartofsky',
 t:'β-bloquant, ATS, corticoïdes, refroidissement, réhydratation, traiter le facteur déclenchant',
 p:'Iode : toujours après le début des antithyroïdiens.'}),
etiK('Coma myxœdémateux','met',[48,92,60,8,90,34.2,50,7],'sin',{
 h:'Femme de 75 ans, hypothyroïdie non traitée, hiver : hypothermie, bradypnée, coma.',
 x:{amp:0.5},need:['o2','iv','sp'],
 sp:'Lévothyroxine IV + hydrocortisone en même temps.',
 e:'Hypothyroïdie non traitée · froid · infection · médicaments sédatifs · chirurgie',
 s:'Hypothermie, bradycardie, hypoventilation, œdèmes, coma, hyporéflexie',
 b:'TSH ↑ · T4L ↓ · hyponatrémie · hypoglycémie · hypercapnie',
 t:'Ventilation si besoin, lévothyroxine IV, hydrocortisone, réchauffement passif, traiter l’infection',
 p:'Hydrocortisone avant ou avec la lévothyroxine.'}),
etiK('Hypercalcémie sévère','met',[58,110,70,18,97,36.8,36,11],'sin',{
 h:'Homme de 62 ans, cancer du poumon : polyurie, vomissements, confusion.',
 x:{qt:-0.07},need:['fl','sp'],
 sp:'Réhydratation + zolédronate (bisphosphonate) ± calcitonine.',
 e:'Cancers (poumon, sein, myélome) · hyperparathyroïdie primaire · intoxication à la vitamine D · sarcoïdose',
 s:'Déshydratation, constipation, troubles de conscience, polyurie, douleurs abdominales',
 b:'Calcémie corrigée > 3,5 mmol/L · ECG : QT court · PTH, créatinine',
 t:'NaCl 0,9 % en abondance, bisphosphonate, calcitonine si urgence, traiter la cause',
 p:'Toujours corriger la calcémie par l’albumine.'}),
/* ---------- TOXIQUES / ENVIRONNEMENT ---------- */
etiK('Intoxication au monoxyde de carbone','env',[112,110,65,24,98,37,32,10],'sin',{
 h:'Famille retrouvée dans une salle de bain avec chauffe-eau à gaz : céphalées, vomissements, coma ; peau rosée.',
 x:{st:-1.5},need:['o2','sp'],
 sp:'Oxygénothérapie hyperbare selon la gravité (coma, grossesse, troubles neurologiques).',
 e:'Chauffe-eau / chaudière défectueux · incendie · moteur en espace clos · braséro',
 s:'Céphalées, vertiges, nausées, confusion, coma, douleur thoracique, plusieurs victimes dans le même lieu',
 b:'COHb élevée (co-oxymétrie) · SpO₂ faussement normale · lactates ↑ · troponine · ECG',
 t:'Soustraire à l’exposition, O₂ 100 % au masque à haute concentration, caisson hyperbare selon gravité',
 p:'L’oxymètre de pouls est faussement rassurant dans l’intoxication au CO.'}),
etiK('Intoxication au paracétamol','env',[80,115,70,16,98,36.8,36,15],'sin',{
 h:'Femme de 20 ans : ingestion volontaire de 30 g de paracétamol il y a 6 h, nausées.',
 need:['sp'],
 sp:'N-acétylcystéine IV, à débuter sans attendre en cas de doute.',
 e:'Ingestion volontaire · surdosage thérapeutique répété · alcool chronique · dénutrition',
 s:'Phase initiale pauci-symptomatique (nausées), puis cytolyse hépatique et insuffisance hépatique à 24–72 h',
 b:'Paracétamolémie à H4 (nomogramme de Rumack-Matthew) · ASAT/ALAT · TP / INR · créatinine',
 t:'Charbon activé si prise récente, NAC IV, surveillance hépatique, avis réanimation si insuffisance hépatique',
 p:'Phase silencieuse initiale : un patient « bien » peut être gravement intoxiqué.'}),
etiK('Intoxication aux opiacés','env',[58,95,55,4,84,36,62,7],'sin',{
 h:'Homme de 30 ans, toxicomane, retrouvé inconscient, seringue à côté, pupilles en tête d’épingle.',
 need:['o2','sp'],
 sp:'Naloxone 0,4 mg IV titrée par paliers jusqu’à une fréquence respiratoire correcte.',
 e:'Héroïne · morphiniques médicamenteux · méthadone · fentanyl',
 s:'Triade : myosis, bradypnée, coma',
 b:'Gaz : hypercapnie · glycémie · bilan toxicologique · radio (inhalation)',
 t:'Ventiler, naloxone titrée, surveillance prolongée',
 p:'La naloxone dure moins longtemps que beaucoup d’opiacés : surveiller 4–6 h (risque de re-narcotisation).'}),
etiK('Intoxication aux organophosphorés','env',[48,85,50,30,86,36.6,30,10],'sin',{
 h:'Agriculteur de 45 ans, exposition à un insecticide : sueurs, larmoiement, bronchorrhée, fasciculations.',
 need:['o2','iv','sp'],
 sp:'Atropine IV à fortes doses jusqu’à assèchement des sécrétions + pralidoxime + benzodiazépines.',
 e:'Insecticides agricoles · tentative de suicide · agents neurotoxiques',
 s:'Syndrome muscarinique (myosis, bronchorrhée, bradycardie, hypersalivation), nicotinique (fasciculations), coma, convulsions',
 b:'Cholinestérases plasmatiques / érythrocytaires effondrées',
 t:'Décontamination, atropine, oxygénation, intubation si besoin, benzodiazépines',
 p:'Dose d’atropine guidée par l’assèchement des sécrétions bronchiques, pas par la fréquence cardiaque.'}),
etiK('Intoxication aux antidépresseurs tricycliques','env',[130,85,50,16,94,37.8,34,8],'sin',{
 h:'Femme de 35 ans, tentative de suicide : bouche sèche, mydriase, convulsion, ECG à QRS large.',
 x:{w:1,p:0.08},need:['o2','sp'],
 sp:'Bicarbonate de sodium molaire en bolus si QRS > 100 ms ; benzodiazépines pour les convulsions.',
 e:'Tentative de suicide · surdosage thérapeutique · interaction médicamenteuse',
 s:'Syndrome anticholinergique, convulsions, hypotension, QRS élargi, coma, arythmies',
 b:'ECG : QRS > 100 ms, aVR avec grande onde R terminale · gaz · ionogramme',
 t:'Monitorage ECG, bicarbonate, benzodiazépines, lavage gastrique/charbon si prise récente',
 p:'QRS > 100 ms : bicarbonate. Éviter le flumazénil.'}),
etiK('Hypothermie sévère','env',[38,72,45,8,88,28,26,9],'sin',{
 h:'Homme de 70 ans retrouvé en forêt en hiver : glacé, bradycardique, peu réactif.',
 x:{j:0.3,amp:0.7},need:['o2','fl','sp'],
 sp:'Réchauffement actif (couvertures chauffantes, perfusions tièdes, techniques internes) ; ECMO en cas d’arrêt.',
 e:'Exposition prolongée au froid · alcool / drogues · hypothyroïdie · immersion · sepsis · personnes âgées isolées',
 s:'Frissons puis arrêt des frissons, bradycardie, bradypnée, coma, onde J (Osborn)',
 b:'Température centrale < 32 °C · ECG : onde J · ionogramme, CPK, lactates',
 t:'Manipuler avec douceur (risque de FV), réchauffement actif, perfusions tièdes, ECMO si arrêt',
 p:'Nul n’est mort tant qu’il n’est pas réchauffé.'}),
etiK('Coup de chaleur d’exercice','env',[138,90,50,30,94,41.5,32,8],'sin',{
 h:'Marathonien de 30 ans : confus, peau chaude et sèche, 41,5 °C par 35 °C ambiants.',
 need:['fl','sp'],
 sp:'Refroidissement actif immédiat (immersion en eau froide ou pulvérisation + ventilation).',
 e:'Effort intense par forte chaleur · déshydratation · médicaments (neuroleptiques, anticholinergiques) · personnes âgées en canicule',
 s:'Température > 40 °C, troubles neurologiques, peau chaude, tachycardie, hypotension',
 b:'CPK · transaminases · créatinine · lactates · coagulation (CIVD) · ionogramme',
 t:'Refroidissement immédiat, remplissage, surveillance d’une rhabdomyolyse et d’une CIVD',
 p:'Le pronostic dépend de la rapidité du refroidissement : on refroidit d’abord.'}),
/* ---------- NEUROLOGIE ---------- */
etiK('AVC ischémique aigu','neu',[85,185,100,16,96,37.2,36,13],'sin',{
 h:'Femme de 72 ans, FA non anticoagulée : hémiplégie droite et aphasie depuis 1 h 30.',
 need:['sp'],
 sp:'Thrombolyse IV (altéplase) dans les 4 h 30 ± thrombectomie jusqu’à 6–24 h selon l’imagerie.',
 e:'Cardio-embolie (FA) · athérome carotidien · lacune (HTA) · dissection · cause rare (jeune)',
 s:'Déficit moteur ou sensitif brutal, aphasie, déviation de la bouche, hémianopsie',
 b:'IRM ou TDM cérébral en urgence + angio · glycémie · ECG · bilan biologique',
 t:'Filière AVC, imagerie immédiate, thrombolyse ± thrombectomie, ne pas baisser la PA sauf si > 220/120 (185/110 avant thrombolyse)',
 p:'Time is brain : heure de début = critère de décision.'}),
etiK('Hémorragie sous-arachnoïdienne','neu',[60,200,110,16,96,37.6,36,12],'sin',{
 h:'Femme de 45 ans : céphalée explosive « en coup de tonnerre », vomissements, raideur de nuque.',
 x:{t:-0.3},need:['sp','dr'],
 sp:'Nimodipine, contrôle de la PA, antalgie et sédation légère.',
 dr:'Exclusion de l’anévrisme (embolisation ou clip chirurgical).',
 e:'Rupture d’anévrisme · malformation artério-veineuse · traumatisme · tabac, HTA (facteurs de risque)',
 s:'Céphalée en coup de tonnerre, vomissements, raideur méningée, photophobie, parfois coma',
 b:'TDM cérébral sans injection (très sensible < 6 h) sinon ponction lombaire (xanthochromie) · angio-TDM',
 t:'Transfert neurochirurgical, nimodipine, contrôle de la PA, exclusion précoce de l’anévrisme',
 p:'Céphalée la plus intense de la vie = HSA jusqu’à preuve du contraire.'}),
etiK('État de mal épileptique','neu',[128,160,95,26,88,38.2,50,6],'sin',{
 h:'Homme de 40 ans, épileptique : crises généralisées en série depuis 20 min, sans reprise de conscience.',
 x:{nz:0.35},need:['o2','sp'],
 sp:'Benzodiazépine IV (clonazépam / diazépam / midazolam) puis antiépileptique (lévétiracétam, fosphénytoïne, valproate).',
 e:'Arrêt du traitement antiépileptique · AVC · méningo-encéphalite · hypoglycémie · sevrage alcoolique · traumatisme crânien · tumeur · intoxication',
 s:'Convulsions > 5 min ou crises répétées sans reprise de conscience',
 b:'Glycémie capillaire · ionogramme · TDM cérébral · EEG · CPK',
 t:'ABC, O₂, voie IV, benzodiazépines, antiépileptique, glycémie, thiamine si alcool, intubation si réfractaire',
 p:'Toujours chercher et corriger une hypoglycémie.'}),
etiK('Méningite bactérienne','neu',[118,100,60,24,95,39.6,34,11],'sin',{
 h:'Étudiant de 19 ans : fièvre, céphalées intenses, raideur de nuque, purpura des jambes.',
 need:['o2','fl','sp'],
 sp:'Ceftriaxone 2 g IV + dexaméthasone avant ou avec la 1re dose ; ajouter amoxicilline si Listeria possible.',
 e:'Pneumocoque · méningocoque · Listeria (> 50 ans, immunodéprimé) · Haemophilus',
 s:'Fièvre, céphalées, raideur de nuque, photophobie, troubles de conscience, purpura fulminans',
 b:'Ponction lombaire (si pas de contre-indication) · hémocultures · TDM avant PL en cas de signes de gravité',
 t:'ATB probabiliste urgente, corticoïdes, mesures de prévention de l’entourage',
 p:'Purpura fulminans : ceftriaxone immédiate avant tout transfert ou examen.'}),
etiK('HTIC avec engagement','neu',[50,200,100,10,94,37,48,7],'sin',{
 h:'Homme de 35 ans, traumatisme crânien grave il y a 6 h : pupille gauche dilatée, coma, bradycardie et HTA.',
 need:['iv','sp','dr'],
 sp:'Osmothérapie (mannitol 20 % ou sérum salé hypertonique), tête à 30°, normocapnie.',
 dr:'Neurochirurgie urgente (évacuation d’hématome, dérivation).',
 e:'Hématome extradural / sous-dural · tumeur · AVC malin · hydrocéphalie · abcès · traumatisme crânien grave',
 s:'Céphalées, vomissements en jet, mydriase unilatérale, triade de Cushing (bradycardie, HTA, irrégularité respiratoire)',
 b:'TDM cérébral en urgence · gaz du sang · glycémie',
 t:'Intubation protectrice, osmothérapie, normocapnie modérée, neurochirurgie',
 p:'Triade de Cushing : signe tardif d’engagement.'}),
etiK('Syndrome de Guillain-Barré','neu',[110,110,70,28,91,36.8,48,15],'sin',{
 h:'Homme de 40 ans, 2 semaines après une gastro-entérite : paralysie ascendante, aréflexie, dyspnée.',
 need:['o2','iv','sp'],
 sp:'Immunoglobulines IV ou échanges plasmatiques.',
 e:'Infection préalable (Campylobacter jejuni, CMV, EBV) · vaccination (rare) · post-chirurgical',
 s:'Paralysie flasque ascendante symétrique, aréflexie, dysautonomie, atteinte respiratoire et bulbaire',
 b:'PL : dissociation albumino-cytologique · ENMG · capacité vitale à surveiller',
 t:'Réanimation si CV < 20 mL/kg ou troubles bulbaires, Ig IV ou échanges plasmatiques, prévention thromboembolique',
 p:'Mesurer régulièrement la capacité vitale : l’insuffisance respiratoire peut survenir vite.'}),
etiK('Crise myasthénique','neu',[105,125,75,30,88,36.8,52,15],'sin',{
 h:'Femme de 30 ans, myasthénique : ptosis, dysphagie, dyspnée après un antibiotique.',
 need:['o2','iv','sp'],
 sp:'Immunoglobulines IV ou échanges plasmatiques ; arrêter les médicaments aggravants.',
 e:'Infection · médicaments (aminosides, fluoroquinolones, macrolides) · chirurgie · stress · arrêt du traitement',
 s:'Ptosis, diplopie, dysphagie, fatigabilité, dyspnée, toux inefficace',
 b:'Anticorps anti-RACh · ENMG (décrément) · capacité vitale',
 t:'Réanimation, ventilation si besoin, Ig IV / échanges, arrêt des médicaments aggravants',
 p:'Éviter aminosides et fluoroquinolones chez le myasthénique.'}),
/* ---------- ABDOMEN / OBSTÉTRIQUE / AUTRES ---------- */
etiK('Pancréatite aiguë grave','div',[118,92,55,26,92,38.4,34,14],'sin',{
 h:'Homme de 50 ans, alcoolique : douleur épigastrique en barre, vomissements, abdomen sensible.',
 need:['o2','fl','sp'],
 sp:'Antalgie (morphiniques), nutrition entérale précoce, traitement de la cause (lithiase, alcool).',
 e:'Lithiase biliaire · alcool · hypertriglycéridémie · hypercalcémie · médicaments · CPRE',
 s:'Douleur épigastrique en barre irradiant dans le dos, vomissements, déshydratation, défaillances d’organes',
 b:'Lipase > 3 N · CRP · TDM abdominal à H48–72 · gaz : hypoxémie · calcémie ↓',
 t:'Remplissage au Ringer lactate, antalgie, nutrition entérale, surveillance en réanimation',
 p:'Pas d’antibiothérapie prophylactique.'}),
etiK('Hémorragie digestive (rupture de varices)','div',[125,82,50,24,94,36.2,28,14],'sin',{
 h:'Cirrhotique de 55 ans : hématémèse abondante, pâle, hypotendu.',
 need:['fl','sp','dr'],
 sp:'Terlipressine + antibiothérapie (ceftriaxone) + inhibiteur de la pompe à protons.',
 dr:'Endoscopie < 12 h avec ligature élastique des varices.',
 e:'Hypertension portale (cirrhose) · ulcère gastroduodénal · gastrite · syndrome de Mallory-Weiss · cancer',
 s:'Hématémèse, méléna, pâleur, tachycardie, hypotension, signes d’hépatopathie',
 b:'Hb · plaquettes · TP / INR · groupe, RAI · endoscopie digestive haute',
 t:'Remplissage prudent, transfusion restrictive (seuil Hb 7 g/dL), traitement vasoactif, endoscopie',
 p:'Transfusion restrictive chez le cirrhotique : le sur-remplissage augmente la pression portale.'}),
etiK('Péritonite généralisée','div',[122,88,50,26,93,38.8,32,14],'sin',{
 h:'Homme de 60 ans : douleur abdominale brutale, ventre de bois, fièvre.',
 need:['fl','sp','dr'],
 sp:'Antibiothérapie à large spectre + antalgie IV.',
 dr:'Laparotomie / chirurgie urgente.',
 e:'Perforation d’ulcère · diverticulite perforée · appendicite perforée · ischémie mésentérique · anastomose lâchée',
 s:'Contracture abdominale (ventre de bois), fièvre, tachycardie, état de choc, vomissements',
 b:'TDM (pneumopéritoine, épanchement) · lactates · CRP · NFS',
 t:'Réanimation, ATB, chirurgie en urgence',
 p:'La chirurgie est le traitement : ne pas la retarder pour des examens complémentaires.'}),
etiK('Ischémie mésentérique aiguë','div',[115,95,60,26,95,37.6,32,14],'af',{
 h:'Femme de 78 ans en FA : douleur abdominale atroce avec abdomen souple.',
 need:['fl','sp','dr'],
 sp:'Héparine IV + antibiotiques à large spectre.',
 dr:'Revascularisation (endovasculaire ou chirurgicale) ± résection intestinale.',
 e:'Embolie (FA) · thrombose artérielle (athérome) · thrombose veineuse · bas débit (non occlusive)',
 s:'Douleur abdominale intense avec examen pauvre, vomissements, diarrhée sanglante tardive, choc',
 b:'Angio-TDM · lactates (tardif) · leucocytose',
 t:'Angio-TDM urgente, héparine, réanimation, chirurgie rapide',
 p:'Douleur abdominale disproportionnée à l’examen : penser à l’ischémie mésentérique.'}),
etiK('Rhabdomyolyse','div',[105,105,62,20,97,37.8,34,14],'sin',{
 h:'Homme de 33 ans retrouvé 12 h au sol après alcool : cuisse tendue, urines foncées.',
 need:['fl','sp'],
 sp:'Surveillance de K⁺ et Ca²⁺ ; dialyse si hyperkaliémie réfractaire ou anurie.',
 e:'Écrasement (crush) · effort intense · convulsions · statines · intoxications · coup de chaleur',
 s:'Myalgies, urines rouges-brunes, oligurie, œdème musculaire, syndrome de loges',
 b:'CPK > 5 000 UI/L · K⁺ ↑ · Ca²⁺ ↓ · myoglobinurie · créatinine',
 t:'Remplissage abondant NaCl 0,9 % (diurèse 200–300 mL/h), traiter l’hyperkaliémie, aponévrotomie si syndrome de loges',
 p:'Bandelette urinaire positive pour le sang sans hématies : penser myoglobinurie.'}),
etiK('Éclampsie','div',[105,175,115,22,94,37.4,32,8],'sin',{
 h:'Femme enceinte de 34 SA : céphalées, HTA 175/115, crise convulsive.',
 need:['o2','sp','dr'],
 sp:'Sulfate de magnésium (4 g IV puis 1 g/h) + antihypertenseur (labétalol / nicardipine).',
 dr:'Extraction fœtale / accouchement après stabilisation maternelle.',
 e:'Prééclampsie sévère · HELLP syndrome',
 s:'HTA, protéinurie, œdèmes, céphalées, phosphènes, réflexes vifs, convulsions',
 b:'Protéinurie · transaminases · plaquettes · LDH · créatinine · Doppler ombilical et RCF',
 t:'Magnésium, antihypertenseur, ABC, accouchement après stabilisation',
 p:'Le seul traitement curatif est l’accouchement.'}),
etiK('Hémorragie du post-partum','div',[130,75,40,26,95,36.4,28,14],'sin',{
 h:'Femme de 30 ans : accouchement il y a 30 min, saignement abondant, utérus mou.',
 need:['fl','sp','dr'],
 sp:'Ocytocine IV + massage utérin + acide tranexamique.',
 dr:'Révision utérine, ballon de tamponnement, embolisation ou chirurgie hémostatique.',
 e:'Atonie utérine · traumatisme (déchirure, rupture) · rétention placentaire · troubles de la coagulation (« 4T »)',
 s:'Saignement abondant, utérus mou, tachycardie, hypotension, pâleur',
 b:'Hb · fibrinogène · TP · numération plaquettaire · groupe, RAI',
 t:'Délivrance, massage utérin, ocytocine, remplissage / transfusion, acide tranexamique, gestes hémostatiques',
 p:'Le fibrinogène bas précoce est un facteur de gravité.'}),
etiK('Brûlure étendue avec inhalation de fumées','div',[128,95,58,24,94,36,30,14],'sin',{
 h:'Homme de 40 ans, incendie domestique : brûlures sur 35 % de la surface, suies dans la bouche, voix rauque.',
 need:['o2','fl','iv','sp'],
 sp:'Antalgie majeure (morphine IV) + refroidissement initial 15 min à l’eau tempérée.',
 e:'Flamme · électrique · chimique · ébouillantement · explosion',
 s:'Surface cutanée brûlée > 20 %, œdèmes, hypovolémie, signes d’inhalation (suies, voix rauque, toux)',
 b:'Règle des 9 / schéma de Lund-Browder · COHb · gaz · fibroscopie bronchique',
 t:'Intubation précoce si atteinte des voies aériennes, remplissage (Parkland 4 mL/kg/% SCB, 1/2 en 8 h), antalgie, centre de brûlés',
 p:'Intuber avant que l’œdème des voies aériennes ne rende l’intubation impossible.'}),
etiK('Insuffisance hépatique aiguë','div',[105,90,50,20,96,37.6,34,11],'sin',{
 h:'Femme de 35 ans, hépatite aiguë : ictère, confusion, TP à 20 %.',
 need:['fl','sp'],
 sp:'N-acétylcystéine, traitement étiologique, inscription en urgence sur liste de greffe.',
 e:'Paracétamol · hépatites virales (A, B, E) · champignons (Amanita) · médicaments · maladie de Wilson · Budd-Chiari',
 s:'Ictère, encéphalopathie hépatique, hémorragies, hypoglycémie, œdème cérébral',
 b:'TP < 50 % (INR > 1,5) + encéphalopathie · ALAT très élevées · lactates · glycémie · NH₃',
 t:'Surveillance en réanimation, N-acétylcystéine, glucose, éviter sédatifs, centre de transplantation',
 p:'Hypoglycémie et œdème cérébral : deux dangers majeurs.'})
];

/* ---------- utilitaires ---------- */
function etiG(d,m,s){var z=(d-m)/s;return Math.exp(-0.5*z*z);}
function etiSm(x){return x<=0?0:x>=1?1:x*x*(3-2*x);}
function etiCl(v,a,b){return Math.max(a,Math.min(b,v));}
function etiMixArr(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* ---------- constantes vitales courantes ---------- */
function etiVit(){
  var c=etiC[ETS.cur],b=ETS.base,m=ETS.mix,v=[],i,live=!c.ar||ETS.ros;
  for(i=0;i<8;i++)v[i]=live?b[i]+(ETI_N[i]-b[i])*m:b[i];
  if(c.ar&&!ETS.ros&&ETS.did.cp){v[3]=10;v[6]=14;}
  ETS.vit=v;
}
function etiMix(dt){
  var c=etiC[ETS.cur],need=c.need||[],n=0,i,tg,k,fin;
  for(i=0;i<need.length;i++)if(ETS.did[need[i]])n++;
  fin=need.length>0&&n===need.length;
  tg=ETS.ros?0.55:(need.length?n/need.length:0);
  for(k in ETS.bad)tg-=0.35;
  tg=etiCl(tg,-0.3,1);
  ETS.mix+=(tg-ETS.mix)*Math.min(1,dt*0.6);
  if(Math.abs(tg-ETS.mix)<0.02)ETS.mix=tg;
  if(!ETS.ros&&fin&&ETS.mix>=0.97){
    if(c.ar){
      ETS.ros=true;ETS.rhy=c.fx||'sin';ETS.base=[96,102,58,14,93,36.2,34,6];ETS.mix=0;
      ETS.beats=[];ETS.nb=ETS.t+0.05;
      etiLogAdd('ok','Retour à une circulation spontanée (ROSC) : rythme organisé, pouls perceptible. Suite : oxygénation, PA cible, traitement de la cause, contrôle de température.');
    }else if(c.fx&&ETS.rhy!==c.fx){
      ETS.rhy=c.fx;ETS.beats=[];ETS.nb=ETS.t+0.05;
      etiLogAdd('ok','Le rythme est redevenu sinusal.');
    }
  }
}

/* ---------- signaux ---------- */
function etiSched(){
  var r=ETS.rhy,v=ETS.vit,c=etiC[ETS.cur],hr,RR,iv,b,end=ETS.t+0.9;
  if(r==='vf'||r==='asy'||r==='tors'){ETS.nb=end;ETS.beats=[];return;}
  hr=etiCl(v[0]||60,20,260);RR=60/hr;
  while(ETS.nb<end){
    iv=(r==='af')?RR*(0.55+Math.random()*0.9):RR*(1+(Math.random()-0.5)*0.03);
    b={t:ETS.nb,rr:iv,pu:v[1]>8,a:1,sd:0};
    if(c.pd)b.a=1-0.35*Math.sin(6.283*ETS.nb*Math.max(6,v[3])/60);
    ETS.beats.push(b);ETS.nb+=iv;
  }
  while(ETS.beats.length&&ETS.beats[0].t<ETS.t-1.6)ETS.beats.shift();
}
function etiEcg(t){
  var c=etiC[ETS.cur],x=c.x||{},r=ETS.rhy,m=Math.max(0,ETS.mix),a=0,i,b,d,tp,tw,k;
  if(r==='asy')return 0.015*Math.sin(t*2.3)+0.015*(Math.random()-0.5);
  if(r==='vf')return 0.5*(0.65+0.35*Math.sin(t*0.9))*(Math.sin(t*26)+0.6*Math.sin(t*41+1.3)+0.4*Math.sin(t*17+0.5));
  if(r==='tors')return 0.9*(0.15+0.85*Math.abs(Math.sin(t*1.9)))*Math.sin(t*24);
  var st=(x.st||0)*0.1*(1-m),tx=(x.t!=null)?x.t:0.3,ta=0.3+(tx-0.3)*(1-m),pa=(x.p!=null)?x.p:0.12,wd=(r==='vt')?2:(x.w?1:0);
  for(i=0;i<ETS.beats.length;i++){
    b=ETS.beats[i];d=t-b.t;
    if(d<-0.3||d>0.7)continue;
    if(wd===2){a+=0.95*etiG(d,0.02,0.035)-0.55*etiG(d,0.1,0.04)-0.3*etiG(d,0.24,0.07);continue;}
    if(r!=='af'&&r!=='svt'&&r!=='avb')a+=pa*etiG(d,-0.17,0.022);
    if(wd)a+=0.9*etiG(d,0.015,0.024)-0.3*etiG(d,0.06,0.03);
    else a+=-0.1*etiG(d,-0.025,0.008)+etiG(d,0,0.011)-0.18*etiG(d,0.025,0.009);
    tp=0.17+0.15*Math.min(1,b.rr)+(x.qt||0);tw=x.tp?0.03:0.045;
    if(st)a+=st*etiSm((d-0.03)/0.02)*(1-etiSm((d-tp-0.02)/0.05));
    a+=ta*etiG(d,tp,tw);
    if(x.j)a+=x.j*etiG(d,0.06,0.02);
  }
  if(r==='avb'){k=Math.round(t/0.8);a+=0.12*etiG(t-k*0.8,0,0.022);}
  if(r==='af')a+=0.04*(Math.sin(t*38)+0.7*Math.sin(t*53+1));
  a+=0.012*Math.sin(t*0.9)+0.008*(Math.random()-0.5)+(x.nz?x.nz*(Math.random()-0.5):0);
  return a*(x.amp||1);
}
function etiSh(tau){
  if(tau<0||tau>1.6)return 0;
  var u=tau<0.12?etiSm(tau/0.12):Math.exp(-(tau-0.12)/0.32);
  return Math.max(0,u-0.09*etiG(tau,0.3,0.025)+0.06*etiG(tau,0.38,0.04));
}
function etiPulse(t,lag){
  var mx=0,i,b,s;
  for(i=0;i<ETS.beats.length;i++){b=ETS.beats[i];if(!b.pu)continue;s=b.a*etiSh(t-b.t-lag);if(s>mx)mx=s;}
  return mx;
}
function etiArt(t){var v=ETS.vit;return v[1]>8?v[2]+(v[1]-v[2])*etiPulse(t,0.12):0;}
function etiPl(t){
  var v=ETS.vit;
  if(v[4]<=0||v[1]<=8)return 0.01*Math.random();
  return etiPulse(t,0.24)*etiCl((v[1]-v[2])/45,0.12,1)+0.01*Math.random();
}
function etiCo(t){
  var c=etiC[ETS.cur],v=ETS.vit,rr=v[3],sh=c.cap||'n',ph,e;
  if(c.ar&&!ETS.ros&&!ETS.did.cp)return 0;
  if(rr<=0||sh==='no'||v[6]<=1)return 0;
  ph=(t*rr/60)%1;
  if(sh==='ob')e=ph<0.3?0:ph<0.8?Math.pow((ph-0.3)/0.5,0.55):ph<0.88?1-etiSm((ph-0.8)/0.08):0;
  else e=ph<0.32?0:ph<0.4?etiSm((ph-0.32)/0.08):ph<0.82?1+0.1*(ph-0.4)/0.42:ph<0.9?1.04*(1-etiSm((ph-0.82)/0.08)):0;
  return v[6]*e;
}
function etiY(t){
  var e=etiEcg(t),a=etiArt(t),p=etiPl(t),co=etiCo(t);
  return [etiCl(34-e*24,2,58),etiCl(116-p*44,64,118),etiCl(176-a*0.27,122,178),etiCl(236-co*0.85,184,238)];
}

/* ---------- dessin du moniteur ---------- */
function etiSize(){
  var cv=$('etiCv');if(!cv)return;
  var D=window.devicePixelRatio||1,w=cv.clientWidth||320,g;
  ETS.W=Math.floor(w);ETS.D=D;
  cv.width=ETS.W*D;cv.height=ETS.H*D;
  g=cv.getContext('2d');g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,ETS.W,ETS.H);
  ETS.col=Math.floor(ETS.t*ETI_PX);ETS.py=[null,null,null,null];
}
function etiDraw(){
  var cv=$('etiCv');if(!cv)return;
  var g=cv.getContext('2d'),W=ETS.W,H=ETS.H,k1=Math.floor(ETS.t*ETI_PX),k,t,x,y,i,cols=['#7ee0b8','#5cc8ff','#ff6b6b','#ffc857'];
  if(k1-ETS.col>ETI_PX)ETS.col=k1-2;
  g.lineWidth=1.6;g.lineJoin='round';
  for(k=ETS.col+1;k<=k1;k++){
    t=k/ETI_PX;x=k%W;
    if(x===0)ETS.py=[null,null,null,null];
    g.clearRect(x,0,16,H);
    y=etiY(t);
    for(i=0;i<4;i++){
      g.strokeStyle=cols[i];g.beginPath();
      if(ETS.py[i]!=null)g.moveTo(x-1,ETS.py[i]);else g.moveTo(x,y[i]);
      g.lineTo(x,y[i]);g.stroke();ETS.py[i]=y[i];
    }
  }
  ETS.col=k1;
}

/* ---------- son ---------- */
function etiAc(){
  if(!ETS.ac){try{ETS.ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  if(ETS.ac&&ETS.ac.state==='suspended')ETS.ac.resume();
  return ETS.ac;
}
function etiTone(f,d,vol){
  var a=ETS.ac;if(!a||!ETS.snd)return;
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,a.currentTime);
  g.gain.linearRampToValueAtTime(vol,a.currentTime+0.005);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+d);
  o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d+0.02);
}

/* ---------- boucle ---------- */
function etiStep(dt){
  var i,b;
  ETS.t+=dt;
  etiMix(dt);etiVit();etiSched();etiDraw();
  for(i=0;i<ETS.beats.length;i++){
    b=ETS.beats[i];
    if(b.t<=ETS.t&&!b.sd){b.sd=1;etiTone(500+Math.max(0,ETS.vit[4]-85)*18,0.07,0.12);}
  }
  ETS.tk+=dt;
  if(ETS.tk>=0.5){ETS.tk=0;etiTick();}
}
function etiKick(){if(ETS.on&&!ETS.raf)ETS.raf=requestAnimationFrame(etiLoop);}
function etiLoop(ts){
  ETS.raf=0;
  if(!ETS.on)return;
  var cv=$('etiCv'),dt;
  if(!cv||!cv.offsetParent){ETS.last=0;if(!ETS.to)ETS.to=setTimeout(function(){ETS.to=0;etiKick();},400);return;}
  dt=ETS.last?Math.min(0.1,(ts-ETS.last)/1000):0.016;ETS.last=ts;
  if(cv.clientWidth>0&&ETS.W!==Math.floor(cv.clientWidth))etiSize();
  if(ETS.run)etiStep(dt);
  ETS.raf=requestAnimationFrame(etiLoop);
}
function etiStop(){
  ETS.on=false;
  if(ETS.raf){cancelAnimationFrame(ETS.raf);ETS.raf=0;}
  if(ETS.to){clearTimeout(ETS.to);ETS.to=0;}
  if(ETS.ac&&ETS.ac.state==='running')ETS.ac.suspend();
}
function etiInit(){
  if(!ETS.ready){ETS.ready=true;etiBuild();}
  ETS.on=true;ETS.last=0;
  if(ETS.snd)etiAc();
  etiSize();
  etiKick();
}

/* ---------- valeurs numériques + alarmes ---------- */
function etiTick(){
  var v=ETS.vit,c=etiC[ETS.cur],r=ETS.rhy,hide=ETS.quiz&&!ETS.done,i,al=[0,0,0,0,0,0,0,0],tx=[],s;
  var j=function(x,p){return x*(1+(Math.random()-0.5)*p);};
  var arr=(r==='vf'||r==='tors'||r==='asy');
  tx[0]=(r==='vf'||r==='tors')?'***':r==='asy'?'0':String(Math.round(j(v[0],0.02)));
  al[0]=arr||v[0]<50||v[0]>130;
  tx[1]=v[1]>8?Math.round(j(v[1],0.02))+'/'+Math.round(j(v[2],0.02)):'---';
  al[1]=v[1]<90||v[1]>180;
  tx[2]=v[1]>8?String(Math.round((v[1]+2*v[2])/3)):'---';
  al[2]=v[1]<=8||(v[1]+2*v[2])/3<65;
  tx[3]=v[4]>0?String(Math.min(100,Math.round(j(v[4],0.005)))):'--';
  al[3]=v[4]<90;
  tx[4]=String(Math.round(v[3]));al[4]=v[3]<8||v[3]>30;
  tx[5]=v[5].toFixed(1);al[5]=v[5]<35||v[5]>38.5;
  tx[6]=v[6]>1?String(Math.round(j(v[6],0.03))):'0';al[6]=v[6]<25||v[6]>50;
  tx[7]=String(Math.round(v[7]));al[7]=v[7]<9;
  var any=false;
  for(i=0;i<8;i++){
    var e=$('etiV'+i),tl=$('etiT'+i);if(!e||!tl)continue;
    e.textContent=tx[i];tl.classList.toggle('al',!!al[i]);if(al[i])any=true;
  }
  if(any&&ETS.snd){ETS.alc++;if(ETS.alc%3===0){etiTone(880,0.15,0.15);setTimeout(function(){etiTone(660,0.15,0.15);},180);}}
  var mt=$('etiMt');if(mt)mt.style.width=Math.round(etiCl(ETS.mix,0,1)*100)+'%';
  var st=$('etiState');
  if(st){
    if(hide){st.textContent='';}
    else{
      s=c.ar&&!ETS.ros?'ARRÊT CARDIAQUE':ETS.ros?'ROSC':ETS.mix>=0.97?'STABILISÉ':ETS.mix>0.3?'EN AMÉLIORATION':ETS.mix<-0.05?'AGGRAVATION':'CRITIQUE';
      st.textContent=s;
      st.className=(ETS.mix>=0.97||ETS.ros)?'good':(ETS.mix>0.3&&!(c.ar&&!ETS.ros))?'mid':'';
    }
  }
}

/* ---------- gestes ---------- */
function etiLogAdd(type,text){ETS.log.push([type,text]);if(ETS.log.length>6)ETS.log.shift();etiLogUi();}
function etiLogUi(){
  var e=$('etiLog');if(!e)return;
  e.innerHTML=ETS.log.slice().reverse().map(function(m){
    return '<div class="etil '+m[0]+'">'+(m[0]==='ok'?'✔ ':m[0]==='wa'?'⚠ ':'ℹ ')+esc(m[1])+'</div>';
  }).join('')||'<div class="etil in">Choisissez un geste pour prendre en charge le patient.</div>';
}
function etiFb(k,c){
  if(k==='dr'||k==='sp')return c[k];
  if(k==='sh'&&!c.ar)return 'Cardioversion électrique synchronisée sous sédation brève.';
  return etiOk[k];
}
function etiDo(k){
  var c=etiC[ETS.cur],need=c.need||[],isN=need.indexOf(k)>-1,av=c.av&&c.av[k];
  if(c.ar&&!ETS.ros&&k!=='cp'&&k!=='sh'&&!ETS.did.cp){
    etiLogAdd('wa','Arrêt cardiaque : démarrer immédiatement la RCP (compressions thoraciques) avant les autres gestes.');return;
  }
  if(ETS.did[k]){etiLogAdd('in',etiRxL[k]+' : déjà réalisé.');return;}
  if(av){
    ETS.did[k]=1;if(!c.ar)ETS.bad[k]=1;
    etiLogAdd('wa',etiRxL[k]+' : '+av);
  }else if(isN){
    ETS.did[k]=1;etiLogAdd('ok',etiRxL[k]+' : '+etiFb(k,c));
  }else etiLogAdd('in',etiRxL[k]+' : '+etiNo[k]);
  etiRx();etiRoomUi();
}
function etiRx(){
  var b=$('etiRx');if(!b)return;b.innerHTML='';
  Object.keys(etiRxL).forEach(function(k){
    btn(b,ETS.did[k]?'on':'',esc(etiRxL[k]),function(){etiDo(k);});
  });
}
function etiRoomUi(){
  Array.prototype.forEach.call(document.querySelectorAll('#etiRoom .ri'),function(e){
    e.classList.toggle('on',!!ETS.did[e.getAttribute('data-k')]);
  });
}

/* ---------- sélection d’un cas ---------- */
function etiSel(i){
  var c=etiC[i];
  ETS.cur=i;ETS.did={};ETS.bad={};ETS.ros=false;ETS.mix=0;
  ETS.base=c.v.slice();ETS.vit=c.v.slice();ETS.rhy=c.r;ETS.log=[];
  ETS.beats=[];ETS.nb=ETS.t+0.05;
  etiSize();etiUi();
}
function etiCatBar(){
  var b=$('etiCat');if(!b)return;b.innerHTML='';
  [['','Tout']].concat(etiCats).forEach(function(c){
    btn(b,ETS.cat===c[0]?'on':'',esc(c[1]),function(){ETS.cat=c[0];etiCatBar();etiLibrary();});
  });
}
function etiLibrary(){
  var L=$('etiList');if(!L)return;L.innerHTML='';
  if(ETS.quiz){
    ETS.opts.forEach(function(i){
      var cls='';
      if(ETS.done){if(i===ETS.cur)cls='ok';else if(i===ETS.pick)cls='no';}
      btn(L,cls,esc(etiC[i].n),function(){
        if(ETS.done)return;
        ETS.done=true;ETS.pick=i;ETS.total++;
        if(i===ETS.cur){ETS.score++;ETS.streak++;}else ETS.streak=0;
        etiUi();
      });
    });
    if(ETS.done){var nx=btn(L,'',esc('Question suivante →'),function(){etiQuestion();});nx.style.gridColumn='1/-1';}
    return;
  }
  etiC.forEach(function(c,i){
    if(ETS.cat&&c.c!==ETS.cat)return;
    btn(L,i===ETS.cur?'on':'',esc(c.n),function(){etiSel(i);});
  });
}
function etiInfo(){
  var c=etiC[ETS.cur],hide=ETS.quiz&&!ETS.done,h;
  if(hide){
    h='<h3>Quel est le diagnostic ?</h3>Observez le moniteur et le contexte clinique, puis choisissez.<br><br>Score : '+ETS.score+'/'+ETS.total+' · Série : '+ETS.streak;
  }else{
    h='<h3>'+esc(c.n)+'</h3><dl>'+
      '<dt>Étiologies</dt><dd>'+esc(c.e)+'</dd>'+
      '<dt>Signes</dt><dd>'+esc(c.s)+'</dd>'+
      '<dt>Examens</dt><dd>'+esc(c.b)+'</dd>'+
      '<dt>Gestes prioritaires</dt><dd>'+esc((c.need||[]).map(function(k){return etiRxL[k];}).join(' · '))+'</dd>'+
      '<dt>Conduite à tenir</dt><dd>'+esc(c.t)+'</dd>'+
      '<dt>À retenir</dt><dd>'+esc(c.p)+'</dd></dl>'+
      '<div class="etinote">Outil pédagogique : vérifier les doses et les protocoles locaux.</div>';
  }
  $('etiInfo').innerHTML=h;
}
function etiUi(){
  var c=etiC[ETS.cur],hide=ETS.quiz&&!ETS.done;
  $('etiTitle').textContent=hide?'?':c.n;
  $('etiHx').textContent=c.h;
  $('etiQuiz').textContent=ETS.quiz?'Quitter le test':'Me tester';
  $('etiCat').hidden=ETS.quiz;
  $('etiAct').hidden=hide;
  etiRx();etiLogUi();etiRoomUi();etiLibrary();etiInfo();etiTick();
}
function etiQuestion(){
  var n,o=[],i;
  do{n=Math.floor(Math.random()*etiC.length);}while(n===ETS.cur&&etiC.length>1);
  for(i=0;i<etiC.length;i++)if(i!==n)o.push(i);
  etiMixArr(o);o=o.slice(0,3);o.push(n);etiMixArr(o);
  ETS.opts=o;ETS.done=false;ETS.pick=-1;
  etiSel(n);
}
function etiBuild(){
  var T=$('etiTiles'),d;
  T.innerHTML='';
  etiTile.forEach(function(x,i){
    d=el(T,'div','etit','<i style="color:'+x[2]+'">'+x[0]+'</i><b id="etiV'+i+'" style="color:'+x[2]+'">--</b><u>'+x[1]+'</u>');
    d.id='etiT'+i;
  });
  $('etiPlay').onclick=function(){ETS.run=!ETS.run;this.textContent=ETS.run?'❚❚':'▶';};
  $('etiSnd').onclick=function(){ETS.snd=!ETS.snd;if(ETS.snd)etiAc();this.textContent=ETS.snd?'🔊':'🔇';};
  $('etiRst').onclick=function(){etiSel(ETS.cur);};
  $('etiQuiz').onclick=function(){
    ETS.quiz=!ETS.quiz;
    if(ETS.quiz){ETS.score=0;ETS.total=0;ETS.streak=0;etiQuestion();}
    else{ETS.done=false;etiSel(ETS.cur);}
  };
  etiCatBar();
  etiSel(0);
}
function etiLang(){if(ETS.ready)etiUi();}
window.addEventListener('resize',function(){if(ETS.ready&&ETS.on)etiSize();});
`;