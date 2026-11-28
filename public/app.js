/* ---------- Plan data ---------- */
const PLAN = [
  { day:"Montag", sub:"Brust - ca. 45 Min", items:[
    {id:"schraegbank", name:"Schrägbankdrücken (Kurzhantel oder Maschine)", target:"4 x 8-12", pose:"press", cue:"Bank auf 30 bis 45 Grad, Schulterblätter zusammen, Gewichte von der oberen Brust nach oben drücken, kontrolliert bis zur vollen Dehnung ablassen."},
    {id:"brustpresse", name:"Brustpresse (Maschine, flach)", target:"4 x 8-12", pose:"press", cue:"Sitz so einstellen, dass die Griffe auf Brusthöhe liegen, Schulterblätter an der Lehne, nach vorne drücken und nicht ganz durchstrecken."},
    {id:"dips", name:"Dips (Oberkörper nach vorne geneigt)", target:"4 x 8-12", pose:"dips", cue:"Oberkörper nach vorne neigen, Ellbogen leicht nach außen, bis zur Dehnung in der Brust absenken und wieder hochdrücken."},
    {id:"pecdeck", name:"Pec Deck (Butterfly)", target:"4 x 8-12", pose:"fly", cue:"Ellbogen leicht gebeugt, Polster mit den Unterarmen vor der Brust zusammenführen, langsam zurück in die Dehnung."},
  ]},
  { day:"Dienstag", sub:"Rücken - ca. 55 Min", items:[
    {id:"latzug", name:"Latzug breit oder Klimmzug", target:"4 x 8-12", pose:"pulldown", cue:"Griff breiter als schulterbreit, Brust raus, Stange zur oberen Brust ziehen, Schulterblätter zusammenziehen."},
    {id:"sitzrudern", name:"Sitzrudern eng", target:"4 x 8-12", pose:"row", cue:"Aufrecht sitzen, Griff zum Bauchnabel ziehen, Ellbogen eng am Körper, Schulterblätter am Ende zusammenziehen."},
    {id:"sitzrudernweit", name:"Sitzrudern weit (Obergriff)", target:"4 x 8-12", pose:"row", cue:"Griff weit im Obergriff, Ellbogen nach außen führen, Griff zur unteren Brust ziehen, Schulterblätter zusammen. Obere Rückenmitte und hintere Schulter."},
    {id:"straightarm", name:"Straight-Arm Pulldown (Kabel)", target:"4 x 8-12", pose:"pulldown", cue:"Kabel oben, Arme fast gestreckt, Stange in einem Bogen zu den Oberschenkeln ziehen, Latissimus in der Dehnung halten."},
    {id:"shrugs", name:"Kurzhantel-Shrugs", target:"4 x 8-12", pose:"shrug", cue:"Aufrecht stehen, Schultern gerade nach oben Richtung Ohren ziehen, oben kurz halten, nicht kreisen."},
    {id:"rueckenstrecker", name:"Rückenstrecker 45 Grad (ggf. mit Gewicht)", target:"4 x 8-12", pose:"hinge", cue:"Bauch auf der Schrägbank, Rumpf kontrolliert nach vorne absenken und wieder bis zur Strecklage hochkommen. Optional mit Gewicht in den Händen."},
  ]},
  { day:"Mittwoch", sub:"Ruhetag", rest:true, items:[] },
  { day:"Donnerstag", sub:"Schulter und Arme - ca. 80 Min", items:[
    {id:"schulterdruecken", name:"Schulterdrücken (Kurzhantel oder Maschine)", target:"4 x 8-12", pose:"shoulderpress", cue:"Gewicht von Schulterhöhe senkrecht nach oben drücken, Rumpf stabil, nicht ins Hohlkreuz fallen."},
    {id:"seitheben", name:"Kabel-Seitheben", target:"4 x 8-12", pose:"lateral", cue:"Kabel seitlich tief eingehängt, Arm fast gestreckt seitlich bis Schulterhöhe anheben, Schultern unten lassen."},
    {id:"reversefly", name:"Reverse Pec Deck (hintere Schulter)", target:"4 x 8-12", pose:"fly", cue:"Brust am Polster, Arme mit leicht gebeugten Ellbogen nach hinten außen führen, nicht mit dem Schwung arbeiten."},
    {id:"schraegcurl", name:"Schrägbankcurl (Kurzhantel)", target:"4 x 8-12", pose:"curl", cue:"Auf Schrägbank sitzen, Arm aus voller Streckung zur Schulter curlen, Ellbogen fixiert, Bizeps in gedehnter Position."},
    {id:"scottcurl", name:"Scott-Curl (Maschine oder SZ-Stange)", target:"4 x 8-12", pose:"curl", cue:"Oberarme fest auf dem Polster, aus der Streckung zur Schulter curlen, unten nicht ganz durchstrecken. Kurzer Bizepskopf."},
    {id:"tri_overhead", name:"Kabel Overhead-Trizepsextension", target:"4 x 8-12", pose:"tricepsOH", cue:"Seil hinter dem Kopf, Ellbogen fixiert, Unterarm nach oben strecken, lange Trizepskopf-Dehnung am Ende spüren."},
    {id:"pushdown", name:"Trizeps Pushdown (Seil)", target:"4 x 8-12", pose:"pushdown", cue:"Ellbogen am Körper fixiert, Seil nach unten drücken und am Ende auseinanderziehen, kontrolliert zurück."},
    {id:"reversecurl", name:"Kabel Reverse Curl", target:"4 x 8-12", pose:"forearm", cue:"Obergriff, Handgelenke gerade, Gewicht mit dem Unterarm nach oben curlen, langsam ablassen."},
    {id:"handgelenk", name:"Handgelenk-Curl + Reverse Wrist Curl (Superset)", target:"4 x 8-12", pose:"forearm", cue:"Unterarm auf der Bank abgelegt, nur das Handgelenk beugen und strecken, volle Bewegungsamplitude. Direkt hintereinander ohne Pause."},
  ]},
  { day:"Freitag", sub:"Ruhetag", rest:true, items:[] },
  { day:"Samstag", sub:"Beine und Bauch - ca. 95 Min", items:[
    {id:"kniebeuge", name:"Kniebeuge (Langhantel)", target:"4 x 8-12", pose:"squat", cue:"Stange auf dem oberen Rücken, Hüfte nach hinten setzen, Knie bis mindestens 90 Grad beugen, Rücken neutral."},
    {id:"beinpresse", name:"Beinpresse", target:"4 x 8-12", pose:"legpress", cue:"Füße schulterbreit auf der Platte, Knie bis ca. 90 Grad beugen, durch die Ferse nach oben drücken, Knie nicht durchstrecken."},
    {id:"rdl", name:"Rumänisches Kreuzheben (RDL)", target:"4 x 8-12", pose:"hinge", cue:"Stange nah am Körper, Hüfte nach hinten schieben, Knie leicht gebeugt, bis zur Hamstring-Dehnung absenken."},
    {id:"hipthrust", name:"Hip Thrust (Langhantel oder Maschine)", target:"4 x 8-12", pose:"hipthrust", cue:"Oberer Rücken auf der Bank, Fersen unter den Knien, Hüfte bis zur Streckung hochdrücken, oben das Gesäß anspannen, Kinn leicht zur Brust."},
    {id:"beinstrecker", name:"Beinstrecker", target:"4 x 8-12", pose:"legext", cue:"Rücken an der Lehne, Unterschenkel aus der Beugung bis zur Streckung anheben, oben kurz halten."},
    {id:"beinbeuge", name:"Sitzende Beinbeuge", target:"4 x 8-12", pose:"legcurl", cue:"Hüfte gebeugt sitzend, Unterschenkel gegen das Polster zum Gesäß beugen, kontrolliert zurück."},
    {id:"wade_steh", name:"Wadenheben stehend", target:"4 x 8-12", pose:"calf", cue:"Auf den Fußballen hochdrücken, oben kurz halten, Ferse danach tief unter die Stufe absenken."},
    {id:"wade_sitz", name:"Wadenheben sitzend", target:"4 x 8-12", pose:"calf", cue:"Knie unter dem Polster auf 90 Grad, Fersen tief absenken, oben kurz halten. Trainiert den Soleus."},
    {id:"romanchair", name:"Sit-ups am Rückenstrecker (Roman Chair)", target:"4 x 8-12", pose:"crunch", cue:"Rumpf aus der Horizontalen nach hinten unter die Waagerechte absenken, dann wieder hochkommen. Auch seitlich für die schrägen Bauchmuskeln."},
    {id:"beinheben", name:"Hängendes Beinheben", target:"4 x 8-12", pose:"hanging", cue:"An der Stange hängen, Beine ohne Schwung bis mindestens waagerecht anheben, kontrolliert absenken."},
  ]},
  { day:"Sonntag", sub:"Ruhetag", rest:true, items:[] },
];

const ARCHIVE_NAMES = {crossover:"Kabel Crossover (tief nach hoch)", ruderneinarmig:"Einarmiges Kurzhantelrudern", hammercurl:"Hammercurl"};

// Alte IDs aus früheren Versionen werden auf die neuen IDs übertragen, damit der Verlauf erhalten bleibt.
const OLD_IDS = {mon1:"schraegbank", mon2:"pecdeck", mon3:"seitheben", mon4:"tri_overhead", mon5:"romanchair",
  die1:"latzug", die2:"sitzrudern", die3:"schraegcurl", die4:"reversecurl", die5:"rueckenstrecker",
  mit1:"kniebeuge", mit2:"beinstrecker", mit3:"rdl", mit4:"beinbeuge", mit5:"wade_steh",
  don1:"crossover", don2:"schulterdruecken", don3:"dips",
  fre1:"ruderneinarmig", fre2:"beinpresse", fre3:"hammercurl", fre4:"handgelenk", fre5:"beinheben"};

/* ---------- Pose pictograms (schematic, build from shared pieces) ---------- */
const HEAD  = '<circle cx="50" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="4"/>';
const TORSO = '<line x1="50" y1="24" x2="50" y2="58" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
const LEGS_STRAIGHT = '<line x1="50" y1="58" x2="38" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="58" x2="62" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
const LEGS_BENT = '<path d="M50 58 L40 76 L35 94" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 58 L60 76 L65 94" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const LEGS_SQUAT = '<path d="M50 58 L34 72 L36 94" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 58 L66 72 L64 94" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const LEGS_LUNGE = '<path d="M50 58 L30 70 L24 94" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 58 L66 80 L80 86" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const SEAT  = '<rect x="28" y="60" width="44" height="7" rx="2" fill="currentColor" opacity="0.25"/>';
const base = (legs, arms, extra, seat) => HEAD+TORSO+(seat||'')+legs+arms+(extra||'');

const POSES = {
  press: base(LEGS_STRAIGHT,
    '<path d="M42 34 L40 20 M58 34 L60 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="28" y1="20" x2="72" y2="20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><text x="78" y="22" font-size="13">\u2191</text>'),
  fly: base(LEGS_STRAIGHT,
    '<path d="M42 34 L24 24 M58 34 L76 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.35"/><path d="M42 34 L48 40 M58 34 L52 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="24" cy="24" r="4" fill="currentColor" opacity="0.35"/><circle cx="76" cy="24" r="4" fill="currentColor" opacity="0.35"/>'),
  lateral: base(LEGS_STRAIGHT,
    '<line x1="42" y1="34" x2="20" y2="30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="58" y1="34" x2="80" y2="30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="20" cy="30" r="4" fill="currentColor"/><circle cx="80" cy="30" r="4" fill="currentColor"/>'),
  tricepsOH: base(LEGS_STRAIGHT,
    '<path d="M58 34 L62 14 L56 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><line x1="42" y1="34" x2="46" y2="46" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="56" y1="4" x2="56" y2="10" stroke="currentColor" stroke-width="3" opacity="0.5"/>'),
  pulldown: base(LEGS_BENT,
    '<path d="M42 34 L30 16 M58 34 L70 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="22" y1="16" x2="78" y2="16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>', SEAT),
  row: base(LEGS_BENT,
    '<path d="M42 34 L26 42 M58 34 L26 42" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="26" cy="42" r="4" fill="currentColor"/>', SEAT),
  curl: base(LEGS_STRAIGHT,
    '<path d="M58 34 L64 52 L56 62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><line x1="42" y1="34" x2="38" y2="58" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="56" cy="62" r="4" fill="currentColor"/>'),
  forearm: base(LEGS_BENT,
    '<path d="M42 34 L40 54 M58 34 L58 54" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<rect x="30" y="54" width="40" height="7" rx="2" fill="currentColor" opacity="0.25"/><line x1="40" y1="54" x2="40" y2="48" stroke="currentColor" stroke-width="3"/>', SEAT),
  squat: base(LEGS_SQUAT,
    '<line x1="42" y1="30" x2="58" y2="30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="30" y1="30" x2="70" y2="30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="30" r="5" fill="currentColor"/><circle cx="72" cy="30" r="5" fill="currentColor"/>'),
  legext: base('',
    '',
    '<path d="M50 60 L50 76 L68 70" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 60 L50 76 L36 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.35"/>', SEAT),
  hinge: base(LEGS_STRAIGHT,
    '<line x1="44" y1="42" x2="38" y2="60" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="56" y1="42" x2="50" y2="60" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="35" y1="60" x2="55" y2="60" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>').replace(TORSO,'<line x1="50" y1="24" x2="42" y2="42" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'),
  legcurl: base('',
    '',
    '<path d="M50 60 L50 76 L62 86" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 60 L50 76 L68 70" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.35"/>', SEAT),
  calf: base('<line x1="50" y1="58" x2="40" y2="88" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="40" y1="88" x2="46" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="58" x2="60" y2="88" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="88" x2="66" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<text x="70" y="78" font-size="13">\u2191</text>', ''),
  crunch: HEAD.replace('cy="16"','cy="54"') + '<path d="M50 62 Q60 50 72 54" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M72 54 L68 70 L74 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M72 54 L84 60 L92 70" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  crossover: base(LEGS_STRAIGHT,
    '<path d="M42 34 L66 46 M58 34 L34 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="18" y1="4" x2="42" y2="34" stroke="currentColor" stroke-width="2.5" opacity="0.4"/><line x1="82" y1="4" x2="58" y2="34" stroke="currentColor" stroke-width="2.5" opacity="0.4"/>'),
  shoulderpress: base(LEGS_BENT,
    '<path d="M42 34 L40 16 M58 34 L60 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="40" cy="16" r="4" fill="currentColor"/><circle cx="60" cy="16" r="4" fill="currentColor"/>', SEAT),
  dips: base('<line x1="50" y1="58" x2="46" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="58" x2="54" y2="94" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="42" y1="34" x2="36" y2="58" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="58" y1="34" x2="64" y2="58" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="30" y1="10" x2="30" y2="60" stroke="currentColor" stroke-width="3" opacity="0.4"/><line x1="70" y1="10" x2="70" y2="60" stroke="currentColor" stroke-width="3" opacity="0.4"/>'),
  onearmrow: (HEAD+'<line x1="50" y1="24" x2="34" y2="40" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'+
    '<line x1="34" y1="40" x2="20" y2="52" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'+
    '<path d="M34 40 L50 40 L58 56" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<circle cx="58" cy="56" r="4" fill="currentColor"/>'+
    '<line x1="34" y1="40" x2="34" y2="90" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'+
    '<rect x="14" y="52" width="22" height="7" rx="2" fill="currentColor" opacity="0.25"/>'),
  legpress: base('', '',
    '<path d="M50 60 L50 76 L70 72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 60 L50 76 L34 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.35"/><rect x="72" y="58" width="7" height="24" rx="2" fill="currentColor" opacity="0.3"/>', SEAT),
  hanging: base(LEGS_STRAIGHT,
    '<path d="M42 34 L42 10 M58 34 L58 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="30" y1="10" x2="70" y2="10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'),
  shrug: base(LEGS_STRAIGHT,
    '<path d="M42 34 L38 62 M58 34 L62 62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<circle cx="38" cy="64" r="5" fill="currentColor"/><circle cx="62" cy="64" r="5" fill="currentColor"/>'),
  pushdown: base(LEGS_STRAIGHT,
    '<path d="M42 34 L40 48 L48 56 M58 34 L60 48 L52 56" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    '<line x1="50" y1="4" x2="50" y2="56" stroke="currentColor" stroke-width="2.5" opacity="0.5"/><line x1="44" y1="56" x2="56" y2="56" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'),
  neck: base(LEGS_STRAIGHT,
    '<path d="M42 34 L38 62 M58 34 L62 62" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M32 16 L20 16 M25 11 L20 16 L25 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 16 L80 16 M75 11 L80 16 L75 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
  hipthrust: HEAD.replace('cx="50" cy="16"','cx="14" cy="50"') +
    '<rect x="6" y="58" width="24" height="8" rx="2" fill="currentColor" opacity="0.25"/>' +
    '<path d="M22 56 L58 48 L76 48 L78 80 L88 82" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="62" cy="44" r="6" fill="currentColor"/><line x1="4" y1="90" x2="96" y2="90" stroke="currentColor" stroke-width="2" opacity="0.3"/>',
};

function poseSvg(key){
  const inner = POSES[key] || POSES.press;
  return '<svg viewBox="0 0 100 100">'+inner+'</svg>';
}

/* ---------- Storage ---------- */
let CURRENT_USER = null;
const STORAGE_KEY = "traum_training_log_v1";
const SYNC_KEY = "traum_sync_v1";
function lsKey(base){ return base + ":" + (CURRENT_USER || "anon"); }
function loadData(){ try { const o = JSON.parse(localStorage.getItem(lsKey(STORAGE_KEY)) || "{}"); return (o && typeof o === "object") ? o : {}; } catch(e){ return {}; } }
function saveData(d){ try { localStorage.setItem(lsKey(STORAGE_KEY), JSON.stringify(d)); } catch(e){} touchSync("train"); }
let DATA = {};
function migrateOldIds(){
  let changed = false;
  Object.keys(OLD_IDS).forEach(o => {
    if (DATA[o]) { const n = OLD_IDS[o]; DATA[n] = (DATA[n] || []).concat(DATA[o]); delete DATA[o]; changed = true; }
  });
  if (changed) saveData(DATA);
}
function todayStr(){ const d = new Date(); const z = n => String(n).padStart(2,"0"); return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate()); }

function findEx(id){ for (const d of PLAN) for (const it of d.items) if (it.id===id) return it; }

function logSet(id, weight, reps){
  if (!weight || !reps) return;
  if (!DATA[id]) DATA[id] = [];
  DATA[id].push({ date: todayStr(), weight: Number(weight), reps: Number(reps), ts: Date.now() });
  saveData(DATA);
}

/* ---------- Modal ---------- */
function openModal(id){
  const ex = findEx(id);
  document.getElementById("modal-title").textContent = ex.name;
  document.getElementById("modal-pose").innerHTML = poseSvg(ex.pose);
  document.getElementById("modal-cue").textContent = ex.cue;
  document.getElementById("modal-yt").href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(ex.name + " Ausführung Technik");
  document.getElementById("modal-bg").classList.add("open");
}
function closeModal(){ document.getElementById("modal-bg").classList.remove("open"); }

/* ---------- Pausen-Timer ---------- */
let timerSeconds = 120, timerRemaining = 120, timerEnd = 0, timerInterval = null, timerRunning = false, audioCtx = null;
function fmtTime(s){ const m=Math.floor(s/60), sec=s%60; return String(m).padStart(2,"0")+":"+String(sec).padStart(2,"0"); }
function unlockAudio(){
  try { if (!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)(); if (audioCtx.state === "suspended") audioCtx.resume(); } catch(e){}
}
function updateTimerUI(){
  document.getElementById("timer-display").textContent = fmtTime(timerRemaining);
  document.getElementById("fab-label").textContent = timerRunning ? fmtTime(timerRemaining) : "Timer";
  document.getElementById("timer-fab").classList.toggle("running", timerRunning);
  document.getElementById("timer-startbtn").textContent = timerRunning ? "Pause" : "Start";
}
function setTimer(sec){ timerSeconds = sec; timerRemaining = sec; clearInterval(timerInterval); timerRunning = false; updateTimerUI(); }
function toggleTimer(){ timerRunning ? pauseTimer() : startTimer(); }
function tickTimer(){
  timerRemaining = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000));
  if (timerRemaining <= 0) { clearInterval(timerInterval); timerRunning = false; timerDone(); }
  updateTimerUI();
}
function startTimer(){
  unlockAudio();
  if (timerRemaining <= 0) timerRemaining = timerSeconds;
  timerEnd = Date.now() + timerRemaining * 1000;
  timerRunning = true; clearInterval(timerInterval);
  timerInterval = setInterval(tickTimer, 250); updateTimerUI();
}
function pauseTimer(){ tickTimer(); clearInterval(timerInterval); timerRunning = false; updateTimerUI(); }
function resetTimer(){ clearInterval(timerInterval); timerRunning = false; timerRemaining = timerSeconds; updateTimerUI(); }
function timerDone(){
  try { if (navigator.vibrate) navigator.vibrate([200,100,200,100,200]); } catch(e){}
  try {
    unlockAudio();
    [0,0.3,0.6].forEach(t => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine"; o.frequency.value = 880; g.gain.value = 0.25;
      o.connect(g); g.connect(audioCtx.destination);
      o.start(audioCtx.currentTime+t); o.stop(audioCtx.currentTime+t+0.2);
    });
  } catch(e){}
}
function openTimer(){ document.getElementById("timer-bg").classList.add("open"); }
function closeTimerPanel(){ document.getElementById("timer-bg").classList.remove("open"); }

/* ---------- Plan view ---------- */
function computeTodayIdx(){
  const g = new Date().getDay(); // 0=So,1=Mo,...,6=Sa
  return g === 0 ? 6 : g - 1;   // Mo-So -> 0-6
}

// Aufgeklappt-Zustand pro Tag bleibt über Re-Renders hinweg erhalten (sonst klappt
// nach jedem "Satz eintragen" alles wieder zu, weil sonst bei jedem Render neu aus
// dem Datum berechnet würde).
const TODAY_IDX = computeTodayIdx();
let dayOpenState = PLAN.map((_, i) => i === TODAY_IDX);

function renderPlan(){
  const el = document.getElementById("view-plan");
  const keep = {};
  el.querySelectorAll(".ex-row input").forEach(i => { keep[i.id] = i.value; });
  const todayIdx = TODAY_IDX;
  const td = PLAN[todayIdx];
  const todaySetCount = Object.values(DATA).reduce((sum, arr) => sum + arr.filter(l => l.date === todayStr()).length, 0);
  const summary = td.rest
    ? `<div class="summary">Heute (${td.day}): Ruhetag</div>`
    : `<div class="summary">Heute (${td.day}, ${td.sub.split(" - ")[0]}): ${todaySetCount} ${todaySetCount === 1 ? "Satz" : "Sätze"} protokolliert</div>`;
  el.innerHTML = summary + eveningSummary() + PLAN.map((d, di) => {
    const open = dayOpenState[di] ? "open" : "";
    const exHtml = d.rest
      ? `<div class="rest-note">Ruhetag. Keine Einheit geplant, Ernährung und Wasser laufen normal weiter.</div>`
      : d.items.map(ex => {
      const allLogs = (DATA[ex.id] || []);
      const logs = allLogs.filter(l => l.date === todayStr());
      const last = allLogs.length ? allLogs[allLogs.length-1] : null;
      const chips = logs.map(l => `<span class="chip" onclick="deleteLog('${ex.id}', ${l.ts})">${l.weight} kg x ${l.reps}</span>`).join("");
      return `
        <div class="ex-card">
          <div class="ex-name" onclick="openModal('${ex.id}')">${ex.name}<span class="info">i</span></div>
          <div class="ex-target">Ziel: ${ex.target}</div>
          <div class="ex-row">
            <div class="field"><span class="lbl">kg</span><input type="number" inputmode="decimal" id="w_${ex.id}" placeholder="0" value="${last ? last.weight : ''}"></div>
            <div class="field"><span class="lbl">Wdh</span><input type="number" inputmode="numeric" id="r_${ex.id}" placeholder="0" value="${last ? last.reps : ''}"></div>
            <button onclick="handleLog('${ex.id}')">Satz eintragen</button>
          </div>
          <div class="today-sets">${chips}</div>
        </div>`;
    }).join("");
    return `
      <div class="day-block">
        <div class="day-head" onclick="toggleDay(${di})">
          <span class="dn">${d.day}${di===todayIdx ? '<span class="today-badge">HEUTE</span>' : ''}</span>
          <span class="dt">${d.sub}</span>
          <span class="chev">${dayOpenState[di] ? "-" : "+"}</span>
        </div>
        <div class="day-body ${open}">${exHtml}</div>
      </div>`;
  }).join("") + renderStretch() + renderNeck();
  Object.keys(keep).forEach(id => { const i = document.getElementById(id); if (i) i.value = keep[id]; });
}

function toggleDay(di){
  dayOpenState[di] = !dayOpenState[di];
  renderPlan();
}

function handleLog(id){
  const w = document.getElementById("w_"+id).value;
  const r = document.getElementById("r_"+id).value;
  if (!w || !r) return;
  logSet(id, w, r);
  renderPlan();
  setTimer(timerSeconds);
  startTimer();
}

function deleteLog(id, ts){
  DATA[id] = (DATA[id] || []).filter(l => l.ts !== ts);
  saveData(DATA);
  renderPlan();
}

/* ---------- History view ---------- */
function allExercises(){
  const list = PLAN.flatMap(d => d.items.map(it => ({...it, day:d.day})));
  const known = new Set(list.map(e => e.id));
  Object.keys(DATA).forEach(k => { if (!known.has(k) && DATA[k] && DATA[k].length) list.push({ id:k, name:ARCHIVE_NAMES[k] || k, day:"früher" }); });
  return list;
}
let charts = {};
let histMode = "train";
let currentTab = "plan";
function cv(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function destroyCharts(){ Object.keys(charts).forEach(k => { try { charts[k].destroy(); } catch(e){} }); charts = {}; }
function dset(label, data, color, extra){ return Object.assign({ label, data, borderColor:color, backgroundColor:color + "33", tension:0.25, pointRadius:3 }, extra || {}); }
function mkChart(id, labels, sets){
  const c = document.getElementById(id);
  if (!c || typeof Chart === "undefined") return;
  const dim = cv("--dim"), line = cv("--line");
  charts[id] = new Chart(c.getContext("2d"), {
    type:"line", data:{ labels, datasets:sets },
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:sets.length > 1, labels:{ color:dim, font:{ size:10 } } } },
      scales:{ x:{ ticks:{ color:dim, font:{ size:10 } }, grid:{ display:false } }, y:{ ticks:{ color:dim, font:{ size:10 } }, grid:{ color:line } } } }
  });
}
function setHist(m){ histMode = m; renderHist(); }
function renderHist(){
  destroyCharts();
  const el = document.getElementById("view-hist");
  const seg = `<div class="seg">` + [["train","Training"],["weight","Gewicht"],["food","Essen"]]
    .map(([k, l]) => `<button class="${histMode === k ? "on" : ""}" onclick="setHist('${k}')">${l}</button>`).join("") + `</div>`;
  el.innerHTML = seg + `<div id="hist-body"></div>`;
  const box = document.getElementById("hist-body");
  if (histMode === "train") renderTrainHist(box);
  else if (histMode === "weight") renderWeightHist(box);
  else renderFoodHist(box);
}
function renderTrainHist(box){
  const exs = allExercises();
  box.innerHTML = exs.map(ex => `<div class="hist-ex"><h4>${ex.name} <span class="empty">${ex.day}</span></h4><div id="cw_${ex.id}"></div><div id="tb_${ex.id}"></div></div>`).join("");
  exs.forEach(ex => {
    const logs = (DATA[ex.id] || []).slice().sort((a, b) => a.ts - b.ts);
    const wrap = document.getElementById("cw_" + ex.id), tb = document.getElementById("tb_" + ex.id);
    if (!logs.length) { wrap.innerHTML = `<div class="empty">Noch keine Einträge.</div>`; return; }
    wrap.innerHTML = `<div class="chartbox"><canvas id="ch_${ex.id}"></canvas></div>`;
    mkChart("ch_" + ex.id, logs.map(l => l.date), [ dset("Gewicht (kg)", logs.map(l => l.weight), cv("--link")) ]);
    tb.innerHTML = `<table><tr><th>Datum</th><th>Gewicht</th><th>Wdh</th></tr>` +
      logs.slice().reverse().map(l => `<tr><td>${l.date}</td><td>${l.weight} kg</td><td>${l.reps}</td></tr>`).join("") + `</table>`;
  });
}

/* ---------- Gewicht ---------- */
function sortedWeights(){ return NUTRI.weights.slice().sort((a, b) => a.ts - b.ts); }
function currentWeight(){ const w = sortedWeights(); return w.length ? w[w.length - 1].kg : DEFAULTS.weight; }
function addWeight(inputId){
  const v = parseFloat(String(document.getElementById(inputId).value).replace(",", "."));
  if (!isFinite(v) || v < 30 || v > 250) return;
  const t = todayStr();
  NUTRI.weights = NUTRI.weights.filter(x => x.date !== t);
  NUTRI.weights.push({ date:t, kg:Math.round(v * 10) / 10, ts:Date.now() });
  saveNutri(); refreshView();
}
function deleteWeight(ts){ NUTRI.weights = NUTRI.weights.filter(x => x.ts !== ts); saveNutri(); refreshView(); }
function refreshView(){ if (currentTab === "nutri") renderNutri(); else if (currentTab === "hist") renderHist(); }
function weightTrend(w){
  if (w.length < 2) return "Für einen Trend werden mindestens zwei Einträge benötigt.";
  const day = 86400000, now = Date.now();
  const avg = arr => arr.reduce((a, x) => a + x.kg, 0) / arr.length;
  const cur = w.filter(x => now - x.ts <= 7 * day), prev = w.filter(x => now - x.ts > 7 * day && now - x.ts <= 14 * day);
  const fmt = n => (n > 0 ? "+" : "") + n.toFixed(1).replace(".", ",");
  let t = `Seit dem ersten Eintrag (${w[0].date}): ${fmt(w[w.length - 1].kg - w[0].kg)} kg.`;
  if (cur.length && prev.length) t += ` Wochentrend (Durchschnitt 7 Tage gegen Vorwoche): ${fmt(avg(cur) - avg(prev))} kg. Ziel: -0,3 bis -0,5 kg pro Woche.`;
  return t;
}
function renderWeightHist(box){
  const w = sortedWeights();
  const table = w.length
    ? `<div class="chartbox"><canvas id="ch_weight"></canvas></div><table class="log"><tr><th>Datum</th><th>kg</th><th></th></tr>` +
      w.slice().reverse().map(x => `<tr><td>${x.date}</td><td>${String(x.kg).replace(".", ",")}</td><td class="del" onclick="deleteWeight(${x.ts})">Löschen</td></tr>`).join("") + `</table>`
    : `<div class="empty">Noch keine Einträge.</div>`;
  box.innerHTML = `
    <div class="card"><h3>Gewicht eintragen</h3><div class="cb">
      <div class="ex-row"><div class="field"><span class="lbl">kg (heute)</span><input type="number" inputmode="decimal" step="0.1" id="wgt_hist" placeholder="0" value="${w.length ? w[w.length - 1].kg : ""}"></div><button onclick="addWeight('wgt_hist')">Eintragen</button></div>
      <div class="hint">${weightTrend(w)}</div></div></div>
    <div class="card"><h3>Gewichtsverlauf</h3><div class="cb">${table}</div></div>`;
  if (w.length) mkChart("ch_weight", w.map(x => x.date), [ dset("Gewicht (kg)", w.map(x => x.kg), cv("--link")) ]);
}

/* ---------- Essen-Verlauf ---------- */
function renderFoodHist(box){
  const keys = Object.keys(NUTRI.days).filter(k => NUTRI.days[k].tot && NUTRI.days[k].tot.kcal > 0).sort();
  const tg = nutriTargets();
  if (!keys.length) {
    box.innerHTML = `<div class="card"><h3>Essen</h3><div class="cb"><div class="empty">Noch keine abgehakten Mahlzeiten. Der Verlauf entsteht aus den Mahlzeiten, die im Tab Ernährung abgehakt werden.</div></div></div>`;
    return;
  }
  const rows = keys.slice().reverse().slice(0, 60).map(k => {
    const d = NUTRI.days[k], t = d.tot;
    return `<tr><td>${k}</td><td>${r0(t.kcal)}</td><td>${r0(t.p)}</td><td>${r0(t.f)}</td><td>${r0(t.c)}</td><td>${((d.water || 0) / 1000).toFixed(1).replace(".", ",")}</td></tr>`;
  }).join("");
  box.innerHTML = `
    <div class="card"><h3>Kalorien pro Tag</h3><div class="cb"><div class="chartbox"><canvas id="ch_kcal"></canvas></div></div></div>
    <div class="card"><h3>Eiweiß pro Tag</h3><div class="cb"><div class="chartbox"><canvas id="ch_prot"></canvas></div></div></div>
    <div class="card"><h3>Tage <span class="sub">letzte 60</span></h3><div class="cb"><table class="log"><tr><th>Datum</th><th>kcal</th><th>E</th><th>F</th><th>KH</th><th>Wasser L</th></tr>${rows}</table>
      <div class="hint">E = Eiweiß, F = Fett, KH = Kohlenhydrate in g. Es zählen nur abgehakte Mahlzeiten.</div></div></div>`;
  const goal = { borderDash:[5, 4], pointRadius:0, backgroundColor:"transparent" };
  mkChart("ch_kcal", keys, [ dset("Gegessen", keys.map(k => r0(NUTRI.days[k].tot.kcal)), cv("--link")), dset("Ziel", keys.map(() => r0(tg.kcal)), cv("--dim"), goal) ]);
  mkChart("ch_prot", keys, [ dset("Gegessen", keys.map(k => r0(NUTRI.days[k].tot.p)), cv("--link")), dset("Ziel", keys.map(() => tg.p), cv("--dim"), goal) ]);
}

/* ---------- Ernährung ---------- */
const NUTRI_KEY = "traum_nutrition_v1";
const PROTEIN_TARGET = 200;   // Coach-Vorgabe, g pro Tag
const WATER_GOAL = 7000;      // ml pro Tag (Angabe des Nutzers: ca. 7 L)
const DEFAULTS = { weight:80, kcal:2900 };

// Richtwerte pro 100 g bzw. 100 ml (roh bzw. wie verpackt, Dosenware abgetropft). Packungsangaben können leicht abweichen.
const FOODS = {
  hafer:     { n:"Haferflocken",                    u:"g",  p:13.5, c:59,  f:7.0 },
  milch:     { n:"Milch 3,5 % laktosefrei",         u:"ml", p:3.4,  c:4.8, f:3.5 },
  banane:    { n:"Banane (geschält)",               u:"g",  p:1.1,  c:23,  f:0.3 },
  haehnchen: { n:"Hähnchenbrust-Hack (roh)",        u:"g",  p:23.1, c:0,   f:1.3 },
  reis:      { n:"Reis (trocken)",                  u:"g",  p:7.0,  c:78,  f:0.7 },
  oel:       { n:"Öl (Raps oder Olive)",            u:"g",  p:0,    c:0,   f:100 },
  bohnen:    { n:"Rote Bohnen (Dose, abgetropft)",  u:"g",  p:6.5,  c:13,  f:0.6 },
  kicher:    { n:"Kichererbsen (Dose, abgetropft)", u:"g",  p:7.0,  c:16,  f:2.5 },
  quark:     { n:"Magerquark laktosefrei",          u:"g",  p:12,   c:3.9, f:0.3 },
};

const MEALS = [
  { id:"m1", name:"1. Frühstück", when:"morgens",
    items:[["hafer",100],["milch",300],["banane",120]],
    note:"Haferflocken mit der Milch aufkochen oder über Nacht einweichen, Banane und Zimt dazu." },
  { id:"m2", name:"2. Mittag", when:"mittags",
    items:[["haehnchen",320],["reis",220],["bohnen",100],["kicher",100],["oel",25]],
    note:"Vorgekochte Portion aus dem Gefrierfach: Hähnchenbrust-Hack mit Reis, roten Bohnen und Kichererbsen. Das Öl ist beim Anbraten oder Aufwärmen dabei, damit das Fettziel erreicht wird." },
  { id:"m4", name:"3. Abend", when:"abends",
    items:[["quark",400],["milch",300]],
    note:"Magerquark mit der Milch glatt rühren." },
  { id:"m5", name:"4. Zwischendurch", when:"ohne feste Uhrzeit",
    items:[["milch",400]],
    note:"Über den Tag verteilt trinken." },
];

const SUPPS = [
  { id:"kreatin", name:"Kreatin 10 g" },
  { id:"omega1",  name:"Omega 3 (1. Gabe)" },
  { id:"omega2",  name:"Omega 3 (2. Gabe)" },
  { id:"multi",   name:"Multivitamin (3 Tabletten)" },
  { id:"d3",      name:"Vitamin D3 (1 Tablette)" },
];

function normalizeNutri(o){
  o = (o && typeof o === "object") ? o : {};
  o.settings = Object.assign({}, DEFAULTS, o.settings || {});
  o.days = o.days || {};
  o.weights = Array.isArray(o.weights) ? o.weights : [];
  o.prep = o.prep || {};
  return o;
}
function loadNutri(){
  try { return normalizeNutri(JSON.parse(localStorage.getItem(lsKey(NUTRI_KEY)) || "{}")); }
  catch(e){ return normalizeNutri({}); }
}
let NUTRI = loadNutri();
function saveNutri(){ try { localStorage.setItem(lsKey(NUTRI_KEY), JSON.stringify(NUTRI)); } catch(e){} touchSync("nutri"); }
function dayState(){
  const t = todayStr();
  if (!NUTRI.days[t]) NUTRI.days[t] = { meals:{}, supps:{}, water:0 };
  return NUTRI.days[t];
}

function mealMacros(meal){
  const t = { p:0, c:0, f:0 };
  meal.items.forEach(([k, amt]) => { const m = FOODS[k], x = amt / 100; t.p += m.p * x; t.c += m.c * x; t.f += m.f * x; });
  t.kcal = 4 * t.p + 4 * t.c + 9 * t.f;
  return t;
}
function sumMeals(list){
  const t = { p:0, c:0, f:0, kcal:0 };
  list.forEach(m => { const x = mealMacros(m); t.p += x.p; t.c += x.c; t.f += x.f; t.kcal += x.kcal; });
  return t;
}
function nutriTargets(){
  const w = currentWeight();
  const kcal = Number(NUTRI.settings.kcal) || DEFAULTS.kcal;
  const f = w * 1;
  const c = (kcal - 4 * PROTEIN_TARGET - 9 * f) / 4;
  return { kcal, p:PROTEIN_TARGET, f, c };
}
const r0 = x => Math.round(x);
function fmtLiter(ml){ return (ml / 1000).toFixed(2).replace(".", ",") + " L"; }
function fmtAmt(v, u){
  if (v >= 1000) return (v / 1000).toFixed(2).replace(/0$/, "").replace(".", ",") + (u === "ml" ? " L" : " kg");
  return v + " " + u;
}

function setSetting(key, raw){
  let n = parseFloat(String(raw).replace(",", "."));
  if (!isFinite(n)) return;
  n = Math.min(5000, Math.max(1500, n));
  NUTRI.settings[key] = n; saveNutri(); renderNutri();
}
function toggleMeal(id){
  const d = dayState();
  d.meals[id] = !d.meals[id];
  d.tot = sumMeals(MEALS.filter(m => d.meals[m.id]));
  saveNutri(); renderNutri();
}
function toggleSupp(id){ const d = dayState(); d.supps[id] = !d.supps[id]; saveNutri(); renderNutri(); }
function addWater(ml){ const d = dayState(); d.water = Math.max(0, (d.water || 0) + ml); saveNutri(); renderNutri(); }

function renderNutri(){
  const el = document.getElementById("view-nutri");
  const ds = dayState(), tg = nutriTargets();
  const plan = sumMeals(MEALS);
  const eaten = sumMeals(MEALS.filter(m => ds.meals[m.id]));
  const pct = Math.min(100, tg.kcal ? eaten.kcal / tg.kcal * 100 : 0);
  const w = sortedWeights(), lastW = w.length ? w[w.length - 1] : null;

  const bal = `
    <div class="card"><h3>Tagesbilanz</h3><div class="cb">
      <div class="lcd">${r0(eaten.kcal)} / ${r0(tg.kcal)} KCAL</div>
      <table class="bal">
        <tr><th></th><th>Gegessen</th><th>Plan</th><th>Ziel</th></tr>
        <tr><td>Kalorien (kcal)</td><td>${r0(eaten.kcal)}</td><td>${r0(plan.kcal)}</td><td>${r0(tg.kcal)}</td></tr>
        <tr><td>Eiweiß (g)</td><td>${r0(eaten.p)}</td><td>${r0(plan.p)}</td><td>${r0(tg.p)}</td></tr>
        <tr><td>Fett (g)</td><td>${r0(eaten.f)}</td><td>${r0(plan.f)}</td><td>${r0(tg.f)}</td></tr>
        <tr><td>Kohlenhydrate (g)</td><td>${r0(eaten.c)}</td><td>${r0(plan.c)}</td><td>${r0(tg.c)}</td></tr>
      </table>
      <div class="bar"><div style="width:${pct}%"></div></div>
      <div class="hint">Vorgaben vom Coach: Eiweiß 200 g, Fett 1 g pro kg Körpergewicht, Rest Kohlenhydrate, viel Wasser. Mahlzeiten abhaken, sobald sie gegessen sind.</div>
    </div></div>`;

  const weightCard = `
    <div class="card"><h3>Körpergewicht <span class="sub">${lastW ? "zuletzt " + lastW.date : "noch kein Eintrag"}</span></h3><div class="cb">
      <div class="ex-row"><div class="field"><span class="lbl">kg (heute)</span><input type="number" inputmode="decimal" step="0.1" id="wgt_nutri" placeholder="0" value="${lastW ? lastW.kg : ""}"></div><button onclick="addWeight('wgt_nutri')">Eintragen</button></div>
      <div class="hint">Das Fettziel (1 g pro kg) wird aus dem letzten Gewichtseintrag berechnet. Verlauf im Tab Verlauf, Gewicht.</div>
    </div></div>`;

  const meals = MEALS.map(m => {
    const mm = mealMacros(m), on = !!ds.meals[m.id];
    const items = m.items.map(([k, a]) => `<li><span>${FOODS[k].n}</span><span>${a} ${FOODS[k].u}</span></li>`).join("");
    return `
    <div class="card"><h3><span>${m.name}</span><span class="sub">${m.when}</span></h3><div class="cb">
      <ul class="items">${items}</ul>
      <div class="macros">${r0(mm.kcal)} kcal | ${r0(mm.p)} g Eiweiß | ${r0(mm.c)} g KH | ${r0(mm.f)} g Fett</div>
      <div class="hint">${m.note}</div>
      <div style="margin-top:10px"><button class="tog ${on ? "on" : ""}" onclick="toggleMeal('${m.id}')">${on ? "Gegessen" : "Abhaken"}</button></div>
    </div></div>`;
  }).join("");

  const supps = `
    <div class="card"><h3>Supplements</h3><div class="cb">
      ${SUPPS.map(sp => { const on = !!ds.supps[sp.id]; return `<div class="sup-row"><span>${sp.name}</span><button class="tog ${on ? "on" : ""}" onclick="toggleSupp('${sp.id}')">${on ? "Genommen" : "Abhaken"}</button></div>`; }).join("")}
      <div class="hint">Laut Packung: Omega 3 = 4 Weichkapseln pro Portion (EPA 720 mg, DHA 480 mg), Multivitamin = 3 Tabletten pro Portion, Vitamin D3 = 1 Tablette mit 100 µg. Mit einer Mahlzeit einnehmen.</div>
    </div></div>`;

  const water = ds.water || 0;
  const wpct = Math.min(100, water / WATER_GOAL * 100);
  const waterCard = `
    <div class="card"><h3>Wasser</h3><div class="cb">
      <div class="water-val">${fmtLiter(water)} <span class="macros">von ${fmtLiter(WATER_GOAL)}</span></div>
      <div class="bar"><div style="width:${wpct}%"></div></div>
      <div class="water-btns">
        <button onclick="addWater(250)">+ 250 ml</button>
        <button onclick="addWater(500)">+ 500 ml</button>
        <button onclick="addWater(1000)">+ 1 L</button>
        <button onclick="addWater(-250)">- 250 ml</button>
      </div>
      <div class="hint">Ohne die Milch gerechnet. Ziel von ca. 7 L laut deiner Angabe, gleichmäßig über den Tag verteilen und nicht mehr als etwa 1 L pro Stunde trinken.</div>
    </div></div>`;

  const settings = `
    <div class="card"><h3>Einstellungen</h3><div class="cb">
      <div class="set-grid">
        <label>Kalorienziel<input type="number" inputmode="numeric" value="${NUTRI.settings.kcal}" onchange="setSetting('kcal', this.value)"></label>
      </div>
      <div class="hint">Das Kalorienziel von 2.900 kcal ist eine Annahme, bis der Coach eine Zahl nennt.</div>
      <div class="hint">Anpassung: einmal pro Woche morgens nüchtern wiegen. Ziel sind 0,3 bis 0,5 kg Verlust pro Woche. Geht es schneller, 50 g Reis pro Tag dazu. Stagniert das Gewicht zwei Wochen, 50 g Reis pro Tag weglassen.</div>
    </div></div>`;

  el.innerHTML = bal + weightCard + meals + supps + waterCard + settings;
}

/* ---------- Kochen (Sonntag) ---------- */
function dateStr(d){ const z = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }
function weekKey(){ const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - d.getDay()); return dateStr(d); }
function toggleCook(id){
  const k = weekKey();
  NUTRI.prep[k] = NUTRI.prep[k] || {};
  NUTRI.prep[k][id] = !NUTRI.prep[k][id];
  saveNutri(); renderCook();
}
function renderCook(){
  const el = document.getElementById("view-cook");
  const M = MEALS.find(m => m.id === "m2");
  const one = k => { const it = M.items.find(i => i[0] === k); return it ? it[1] : 0; };
  const wk = k => one(k) * 7;
  const perBox = Math.round(one("reis") * 2.5 + one("haehnchen") * 0.75 + one("bohnen") + one("kicher") + one("oel"));
  const steps = [
    ["c1", "Reis kochen", `${fmtAmt(wk("reis"), "g")} trocken, ergibt ca. ${fmtAmt(Math.round(wk("reis") * 2.5), "g")} gekocht`],
    ["c2", "Hähnchenbrust-Hack durchgaren", `${fmtAmt(wk("haehnchen"), "g")} roh, mit ${wk("oel")} g Öl insgesamt (7 x ${one("oel")} g), Kerntemperatur mindestens 70 Grad`],
    ["c3", "Rote Bohnen untermischen", `${fmtAmt(wk("bohnen"), "g")} abgetropft, je nach Dose ca. 3 Dosen`],
    ["c4", "Kichererbsen untermischen", `${fmtAmt(wk("kicher"), "g")} abgetropft, je nach Dose ca. 3 Dosen`],
    ["c5", "In 7 Boxen portionieren", `ca. ${perBox} g pro Box (Richtwert), Datum auf die Box schreiben`],
    ["c6", "Abkühlen und einfrieren", "Innerhalb von 1 Stunde abkühlen lassen, dann einfrieren"],
  ];
  const state = NUTRI.prep[weekKey()] || {};
  const done = steps.filter(st => state[st[0]]).length;
  const rows = steps.map(st => `<div class="cook-row"><div><b>${st[1]}</b><div class="macros">${st[2]}</div></div><button class="tog ${state[st[0]] ? "on" : ""}" onclick="toggleCook('${st[0]}')">${state[st[0]] ? "Erledigt" : "Abhaken"}</button></div>`).join("");

  const agg = {};
  MEALS.forEach(m => m.items.forEach(([k, a]) => { agg[k] = (agg[k] || 0) + a; }));
  const aggRows = Object.keys(agg).map(k => `<tr><td>${FOODS[k].n}</td><td>${fmtAmt(agg[k], FOODS[k].u)}</td><td>${fmtAmt(agg[k] * 7, FOODS[k].u)}</td></tr>`).join("");

  el.innerHTML = `
    <div class="summary">Sonntag vorkochen: ${done} von ${steps.length} Schritten erledigt (7 Portionen Mittag)</div>
    <div class="card"><h3>Vorkochen für 7 Tage <span class="sub">Woche ab ${weekKey()}</span></h3><div class="cb">${rows}
      <div class="hint">Die Haken gelten für die laufende Woche und beginnen jeden Sonntag neu. Die Garverluste (Reis x 2,5, Hähnchen x 0,75) sind Richtwerte.</div></div></div>
    <div class="card"><h3>Auftauen und Aufwärmen</h3><div class="cb"><div class="hint" style="margin-top:0">Eine Box am Vorabend im Kühlschrank auftauen. Vor dem Essen durchgehend dampfend heiß erhitzen (mindestens 70 Grad im Kern). Aufgetaute Portionen nicht erneut einfrieren. Reis nach dem Kochen nicht lange bei Raumtemperatur stehen lassen.</div></div></div>
    <div class="card"><h3>Einkauf <span class="sub">pro Tag und Woche</span></h3><div class="cb">
      <table class="bal"><tr><th>Lebensmittel</th><th>Tag</th><th>Woche</th></tr>${aggRows}</table></div></div>`;
}

/* ---------- Abend: Dehnen ---------- */
const STRETCH = [
  { n:"Kindhaltung", t:"45 s", c:"Knie auf dem Boden, Gesäß Richtung Fersen, Arme weit nach vorne, Stirn ablegen. Dehnt Rücken, Latissimus und Schultern." },
  { n:"Brust im Türrahmen", t:"30 s je Seite", c:"Unterarm am Türrahmen auf Schulterhöhe, Oberkörper langsam wegdrehen, bis die Brust spannt." },
  { n:"Trizeps und Schulter", t:"30 s je Seite", c:"Arm hinter den Kopf, Ellbogen mit der anderen Hand sanft nach hinten ziehen." },
  { n:"Unterarme", t:"20 s je Seite und Richtung", c:"Arm gestreckt, Handfläche erst nach unten, dann nach oben, Finger mit der anderen Hand sanft zurückziehen." },
  { n:"Hüftbeuger", t:"30 s je Seite", c:"Ausfallschritt im Kniestand, Becken nach vorne schieben, Oberkörper aufrecht, Gesäß anspannen." },
  { n:"Quadrizeps", t:"30 s je Seite", c:"Stehend oder seitlich liegend, Ferse zum Gesäß ziehen, Knie zeigen nach unten, Hüfte nach vorne." },
  { n:"Oberschenkelrückseite", t:"30 s je Seite", c:"Auf dem Rücken liegen, ein Bein mit Handtuch oder Band gestreckt Richtung Decke ziehen." },
  { n:"Gesäß (Figur 4)", t:"30 s je Seite", c:"Auf dem Rücken, Knöchel auf das andere Knie legen, das untere Bein zur Brust ziehen." },
  { n:"Waden", t:"30 s je Seite", c:"Hände an die Wand, hinteres Bein gestreckt, Ferse am Boden, Hüfte nach vorne." },
  { n:"Nacken seitlich", t:"30 s je Seite", c:"Aufrecht sitzen, Ohr langsam zur Schulter neigen, die andere Schulter nach unten, die Hand liegt nur leicht auf." },
  { n:"Nacken vorne (Kinn zur Brust)", t:"30 s", c:"Kinn zur Brust senken, Hände locker hinter dem Kopf ablegen, ohne zu ziehen. Dehnt die Nackenrückseite." },
  { n:"Nacken hinten (Kinn-Einzug)", t:"5 x 5 s", c:"Aufrecht, Kinn waagerecht nach hinten schieben (Doppelkinn), 5 s halten. Kräftigt die tiefe Nackenmuskulatur, der Kopf fällt nicht nach hinten." },
  { n:"Bauchatmung", t:"3 Min", c:"Auf dem Rücken, 4 s einatmen, 6 s ausatmen, Schultern und Kiefer locker." },
];
let stretchOpen = false;
function toggleStretch(){ stretchOpen = !stretchOpen; renderPlan(); }
function toggleStretchDone(){ const d = dayState(); d.stretch = !d.stretch; saveNutri(); renderPlan(); }
function renderStretch(){
  const d = dayState();
  const items = STRETCH.map(x => `<div class="ex-card"><div class="ex-name" style="cursor:default">${x.n}</div><div class="ex-target">${x.t}</div><div class="macros">${x.c}</div></div>`).join("");
  return `
    <div class="day-block">
      <div class="day-head" onclick="toggleStretch()"><span class="dn">Abend: Dehnen</span><span class="dt">${d.stretch ? "heute erledigt" : "jeden Abend, ca. 12 Min"}</span><span class="chev">${stretchOpen ? "-" : "+"}</span></div>
      <div class="day-body ${stretchOpen ? "open" : ""}">${items}
        <div style="margin-top:10px"><button class="tog ${d.stretch ? "on" : ""}" onclick="toggleStretchDone()">${d.stretch ? "Erledigt" : "Abhaken"}</button></div>
        <div class="hint">Ruhig atmen, nur bis zur Dehnspannung, nicht bis zum Schmerz. Jede Dehnung ohne Wippen halten.</div>
      </div>
    </div>`;
}

/* ---------- Abend: Nacken (alle 2 Tage) ---------- */
const NECK = [
  { n:"Nacken vorne", t:"5 x 8 s halten", c:"Aufrecht sitzen, Handfläche an die Stirn, Kopf gegen die Hand drücken, die Hand hält dagegen, der Kopf bewegt sich nicht." },
  { n:"Nacken hinten", t:"5 x 8 s halten", c:"Finger hinter dem Kopf verschränken, Kopf nach hinten gegen die Hände drücken, das Kinn bleibt leicht eingezogen." },
  { n:"Nacken seitlich rechts", t:"5 x 8 s halten", c:"Rechte Hand an die rechte Schläfe, Kopf zur Seite gegen die Hand drücken, die Schulter bleibt unten." },
  { n:"Nacken seitlich links", t:"5 x 8 s halten", c:"Linke Hand an die linke Schläfe, Kopf zur Seite gegen die Hand drücken, die Schulter bleibt unten." },
];
let neckOpen = false;
function daysBetween(a, b){
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1]-1, pb[2]) - Date.UTC(pa[0], pa[1]-1, pa[2])) / 86400000);
}
function lastNeckDate(){
  const ks = Object.keys(NUTRI.days).filter(k => NUTRI.days[k].neck).sort();
  return ks.length ? ks[ks.length - 1] : null;
}
function neckStatus(){
  const t = todayStr();
  if (dayState().neck) return { done:true, due:false, txt:"heute erledigt" };
  const last = lastNeckDate();
  if (!last || daysBetween(last, t) >= 2) return { done:false, due:true, txt:"heute dran" };
  return { done:false, due:false, txt:"heute frei, nächstes Mal morgen" };
}
function toggleNeck(){ neckOpen = !neckOpen; renderPlan(); }
function toggleNeckDone(){ const d = dayState(); d.neck = !d.neck; saveNutri(); renderPlan(); }
function eveningSummary(){
  const d = dayState(), ns = neckStatus();
  return `<div class="summary">Abend: Dehnen ${d.stretch ? "erledigt" : "offen"} | Nacken ${ns.done ? "erledigt" : (ns.due ? "heute dran" : "heute frei")}</div>`;
}
function renderNeck(){
  const d = dayState(), ns = neckStatus();
  const items = NECK.map(x => `<div class="ex-card"><div class="ex-name" style="cursor:default">${x.n}</div><div class="ex-target">${x.t}</div><div class="macros">${x.c}</div></div>`).join("");
  return `
    <div class="day-block">
      <div class="day-head" onclick="toggleNeck()"><span class="dn">Abend: Nacken</span><span class="dt">alle 2 Tage, ${ns.txt}</span><span class="chev">${neckOpen ? "-" : "+"}</span></div>
      <div class="day-body ${neckOpen ? "open" : ""}">${items}
        <div style="margin-top:10px"><button class="tog ${d.neck ? "on" : ""}" onclick="toggleNeckDone()">${d.neck ? "Erledigt" : "Abhaken"}</button></div>
        <div class="hint">Mit etwa halber Kraft beginnen und langsam steigern, ruhig weiteratmen. Bei Schwindel, Kribbeln oder Schmerz sofort abbrechen. Der Rhythmus richtet sich nach dem letzten Abhaken: frühestens 2 Tage danach ist die nächste Einheit dran.</div>
      </div>
    </div>`;
}

/* ---------- Tabs ---------- */
function showTab(name){
  currentTab = name;
  ["plan", "nutri", "cook", "hist"].forEach(n => {
    document.getElementById("tab-" + n).classList.toggle("active", n === name);
    document.getElementById("view-" + n).style.display = n === name ? "" : "none";
  });
  if (name === "plan") renderPlan();
  if (name === "nutri") renderNutri();
  if (name === "cook") renderCook();
  if (name === "hist") renderHist();
  try { window.scrollTo(0, 0); } catch(e){}
}
["plan", "nutri", "cook", "hist"].forEach(n => { document.getElementById("tab-" + n).onclick = () => showTab(n); });

function tickClock(){ const d = new Date(), z = n => String(n).padStart(2, "0"); const c = document.getElementById("clock"); if (c) c.textContent = z(d.getHours()) + ":" + z(d.getMinutes()); }

/* ---------- Server, Anmeldung, Konto ---------- */
let AUTH_CFG = { registration:true, inviteRequired:false };
async function api(method, path, body){
  const opt = { method, headers:{ "X-Requested-With":"fetch" }, credentials:"same-origin" };
  if (body !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
  const r = await fetch(path, opt);
  let data = null; try { data = await r.json(); } catch(e){}
  if (!r.ok) { const e = new Error((data && data.error) || ("Fehler " + r.status)); e.status = r.status; e.data = data; throw e; }
  return data;
}
function setSyncLabel(t){ const e = document.getElementById("syncl"); if (e) e.textContent = t; }
function syncState(){ try { return JSON.parse(localStorage.getItem(lsKey(SYNC_KEY)) || "{}"); } catch(e){ return {}; } }
function setSyncState(o){ try { localStorage.setItem(lsKey(SYNC_KEY), JSON.stringify(o)); } catch(e){} }
const pushTimers = {};
function touchSync(key){
  if (!CURRENT_USER) return;
  const st = syncState(); st[key] = { ts:Date.now(), dirty:true }; setSyncState(st);
  clearTimeout(pushTimers[key]); pushTimers[key] = setTimeout(() => pushKey(key), 800);
  setSyncLabel("SYNC ...");
}
async function pushKey(key){
  if (!CURRENT_USER) return;
  const entry = syncState()[key];
  if (!entry || !entry.dirty) return;
  try {
    await api("PUT", "/api/data/" + key, { value: key === "train" ? DATA : NUTRI, updated: entry.ts });
    const s2 = syncState();
    if (s2[key] && s2[key].ts === entry.ts) { s2[key].dirty = false; setSyncState(s2); }
    setSyncLabel("SYNC OK");
  } catch(e){
    if (e.status === 401) { setSyncLabel("ABGEMELDET"); showAuth("Sitzung abgelaufen, bitte neu anmelden."); }
    else if (e.status === 409) { try { await pullAll(); renderCurrent(); } catch(x){} }
    else setSyncLabel("OFFLINE");
  }
}
function flushAll(){ return Promise.all(["train", "nutri"].map(k => pushKey(k))); }
async function pullAll(){
  const srv = await api("GET", "/api/data");
  const st = syncState();
  ["train", "nutri"].forEach(key => {
    const s = srv[key], l = st[key];
    if (s && (!l || s.updated > l.ts)) {
      if (key === "train") { DATA = (s.value && typeof s.value === "object") ? s.value : {}; try { localStorage.setItem(lsKey(STORAGE_KEY), JSON.stringify(DATA)); } catch(e){} }
      else { NUTRI = normalizeNutri(s.value); try { localStorage.setItem(lsKey(NUTRI_KEY), JSON.stringify(NUTRI)); } catch(e){} }
      st[key] = { ts:s.updated, dirty:false };
    }
  });
  setSyncState(st);
  migrateOldIds();
  await flushAll();
  setSyncLabel("SYNC OK");
}
setInterval(() => { if (CURRENT_USER) flushAll(); }, 30000);
window.addEventListener("online", () => { if (CURRENT_USER) flushAll(); });

function renderCurrent(){ ({ plan:renderPlan, nutri:renderNutri, cook:renderCook, hist:renderHist })[currentTab](); }
function setAuthMsg(t){ document.getElementById("au_msg").textContent = t || ""; }
function showAuth(msg){
  document.getElementById("auth").style.display = "flex";
  document.getElementById("au_pw").value = "";
  document.getElementById("au_inv_wrap").style.display = AUTH_CFG.inviteRequired ? "" : "none";
  document.getElementById("au_reg").style.display = AUTH_CFG.registration ? "" : "none";
  setAuthMsg(msg || "");
}
function hideAuth(){ document.getElementById("auth").style.display = "none"; }
async function deriveAuthKey(username, password){
  if (!window.crypto || !crypto.subtle) throw new Error("Für die Anmeldung ist HTTPS nötig.");
  const e = new TextEncoder();
  const base = await crypto.subtle.importKey("raw", e.encode(password.normalize("NFKC")), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name:"PBKDF2", hash:"SHA-256", salt:e.encode("traum-web/v1/" + username.toLowerCase()), iterations:600000 }, base, 256);
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, "0")).join("");
}
async function authSubmit(kind){
  const name = document.getElementById("au_name").value.trim();
  const pw = document.getElementById("au_pw").value;
  const invite = document.getElementById("au_inv").value.trim();
  if (!name || !pw) { setAuthMsg("Name und Passwort eingeben."); return; }
  if (kind === "register" && pw.length < 10) { setAuthMsg("Das Passwort braucht mindestens 10 Zeichen."); return; }
  setAuthMsg("...");
  try {
    const key = await deriveAuthKey(name, pw);
    const r = await api("POST", kind === "register" ? "/api/register" : "/api/login", { username:name, password:key, invite });
    document.getElementById("au_pw").value = "";
    await startSession(r.username);
  } catch(e){ setAuthMsg(e.message); }
}
async function startSession(username){
  CURRENT_USER = username;
  try { localStorage.setItem("traum_last_user", username); } catch(e){}
  DATA = loadData(); NUTRI = loadNutri();
  const st = syncState();
  if (!st.train && Object.keys(DATA).length) touchSync("train");
  if (!st.nutri && (Object.keys(NUTRI.days).length || NUTRI.weights.length)) touchSync("nutri");
  migrateOldIds();
  hideAuth();
  document.getElementById("whoami").textContent = username.toUpperCase();
  renderCurrent();
  try { await pullAll(); renderCurrent(); }
  catch(e){ if (e.status === 401) showAuth("Bitte neu anmelden."); else setSyncLabel("OFFLINE"); }
}
async function boot(){
  try { AUTH_CFG = await api("GET", "/api/config"); } catch(e){}
  try { const me = await api("GET", "/api/me"); await startSession(me.username); }
  catch(e){
    if (e.status) { showAuth(e.status === 401 ? "" : e.message); return; }
    let last = null; try { last = localStorage.getItem("traum_last_user"); } catch(x){}
    if (last) { await startSession(last); setSyncLabel("OFFLINE"); } else showAuth("Server nicht erreichbar.");
  }
}
function wipeLocal(u){
  [STORAGE_KEY, NUTRI_KEY, SYNC_KEY].forEach(k => { try { localStorage.removeItem(k + ":" + u); } catch(e){} });
  try { localStorage.removeItem("traum_last_user"); } catch(e){}
}
function hasUnsynced(){ const st = syncState(); return !!((st.train && st.train.dirty) || (st.nutri && st.nutri.dirty)); }
async function doLogout(){
  try { await flushAll(); } catch(e){}
  if (hasUnsynced() && !confirm("Es gibt Änderungen, die noch nicht auf dem Server sind. Sie gehen beim Abmelden verloren. Trotzdem abmelden?")) return;
  try { await api("POST", "/api/logout", {}); } catch(e){}
  wipeLocal(CURRENT_USER);
  CURRENT_USER = null; DATA = {}; NUTRI = loadNutri();
  closeAccount(); showAuth("Abgemeldet.");
}
function openAccount(){
  document.getElementById("acct-user").textContent = CURRENT_USER || "";
  document.getElementById("acct-msg").textContent = "";
  document.getElementById("acct-bg").classList.add("open");
}
function closeAccount(){ document.getElementById("acct-bg").classList.remove("open"); }
function acctMsg(t){ document.getElementById("acct-msg").textContent = t; }
async function changePassword(){
  const o = document.getElementById("ac_old").value, n = document.getElementById("ac_new").value;
  if (!o || n.length < 10) { acctMsg("Aktuelles Passwort eingeben, neues Passwort mit mindestens 10 Zeichen."); return; }
  try { acctMsg("..."); await api("POST", "/api/password", { old:await deriveAuthKey(CURRENT_USER, o), new:await deriveAuthKey(CURRENT_USER, n) }); acctMsg("Passwort geändert, andere Geräte wurden abgemeldet."); document.getElementById("ac_old").value = ""; document.getElementById("ac_new").value = ""; }
  catch(e){ acctMsg(e.message); }
}
async function deleteAccount(){
  const pw = document.getElementById("ac_del").value;
  if (!pw) { acctMsg("Zur Bestätigung das Passwort eingeben."); return; }
  if (!confirm("Konto und alle Daten unwiderruflich löschen?")) return;
  try { await api("POST", "/api/delete-account", { password:await deriveAuthKey(CURRENT_USER, pw) }); wipeLocal(CURRENT_USER); CURRENT_USER = null; DATA = {}; NUTRI = loadNutri(); closeAccount(); showAuth("Konto gelöscht."); }
  catch(e){ acctMsg(e.message); }
}

tickClock(); setInterval(tickClock, 15000);
updateTimerUI();
boot();
