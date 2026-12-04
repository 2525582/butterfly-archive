var characters = {
  alma: {
    id: "alma", no: "SPECIMEN No.003", name: "アルマ", en: "ALMA",
    role: "THE CHOSEN — 選ばれた者", color: "#7fae1e", ui: "#ff1e1e", ink: "#c4000f",
    img: "images/alma.jpg",
    catch: "「今度こそ、あなたに好きだと伝えたい。」",
    status: "現在も記録は続いている",
    rows: [
      ["外見", "鮮やかな赤髪の少女。蝶モチーフの装飾を好み、華やかで目を引く雰囲気。ノエルの話題になると途端に寂しげな表情を見せる。"],
      ["性格", "プライドが高く負けず嫌い。実力に自信があり弱みを見せない。ノエルのことになると途端に不器用になる。大切な相手ほど素直になれず、後悔を抱え続けている。"],
      ["背景", "ノエルと双子として「生成」された存在。蝶の力がノエルだけ弱まり、対照的にアルマだけが強くなっていった。やがてノエルは周囲から遠ざけられ、アルマは力を持つ者として扱われるように。本当はノエルのことが大好きだったが、気持ちを伝えられず今では深く後悔している。"],
      ["能力", "蝶の力を操る能力。蝶の鱗粉を利用した幻惑や感覚への干渉、空間を彩るような光の操作。世界でも屈指の力を持つ存在。"],
      ["好き", "ノエル、蝶、綺麗なもの、自分を認めてくれる人、ノエルと過ごした思い出。"],
      ["苦手", "ノエルを傷つけるもの、弱い自分、後悔すること、過去を変えられない現実、自分の気持ちに気づけなかったあの日。"],
      ["関係", "ノエルとは双子の姉妹。幼い頃は誰よりも仲が良かった。力の成長に差が生まれ立場は大きく変わったが、今でもノエルを心から愛し、失ったことを受け入れられずにいる。叶うことならもう一度一緒に過ごしたいと願っている。"],
      ["テーマカラー", "#A6D923 — 鮮やかな蝶の緑"],
      ["現在の状態", "世界でも屈指の力を持つ存在として、現在も記録は続いている。"]
    ]
  },
  noel: {
    id: "noel", no: "SPECIMEN No.004", name: "ノエル", en: "NOEL",
    role: "THE FORGOTTEN — 忘れられた者", color: "#7d9cc4", ui: "#f2f2f2", ink: "#555c60",
    img: "images/noel.jpg",
    catch: "「もう、誰も私を見ていない。」",
    status: "記録は3年前で止まっている",
    stopped: true,
    rows: [
      ["外見", "美しい白髪の少女。儚げで静かな雰囲気で、どこか現実離れした印象。蝶を象徴する存在として生まれたが、力を失ってからは周囲からも忘れられたような存在に。"],
      ["性格", "物静かで儚げ。感情を表に出すことが少なく基本無表情。かつては明るく人懐っこかったが、周囲から距離を置かれるようになってからは気持ちを表現しなくなった。"],
      ["背景", "アルマと双子として「生成」された存在。蝶の力を持って生まれ、幼少期はその力で周囲から愛されていた。アルマの力が成長する一方でノエルの力は弱まり、周囲は次第にノエルを遠ざけるように。かつては幸せだったが、3年前にすでに死亡している。"],
      ["能力", "蝶を象徴する力。かつては蝶を生み出し自由に操り、蝶を通じて周囲の感情や気配を感じ取ることもできた。力の衰退とともに能力の大半を失い、現在どこまで残っているかは不明。"],
      ["好き", "アルマ、一緒に過ごした穏やかな時間、蝶、静かな場所、花。"],
      ["苦手", "争い、誰かに嫌われること、孤独、周囲からの視線、変わってしまった日常。"],
      ["関係", "アルマとは双子の姉妹。幼い頃は互いに支え合い何をするにも一緒だった。アルマのことを大切に思っていたが、力が弱まってからは距離を感じるように。アルマが自分にどのような感情を抱いていたのか、最後まで知ることはなかった。"],
      ["テーマカラー", "#B8CDEB — 静かな蝶の水色"],
      ["現在の状態", "—— 記録停止。3年前より先の記入はない。"]
    ]
  }
};

var dualEpisodes = [
  {
    title: "第一の出来事 — 生成と幼少期",
    alma: "生まれたときから、隣にはいつもノエルがいた。何をするにも一緒で、支え合うのが当たり前だった。あの頃の私は、ずっとこのままが続くと思っていた。",
    noel: "生まれたときから、隣にはいつもアルマがいた。蝶の力で周りに愛されて、毎日が穏やかで幸せだった。アルマと過ごす時間が、何より好きだった。"
  },
  {
    title: "第二の出来事 — 力の偏り",
    alma: "私の力だけが、どんどん強くなっていった。周りは私を持ち上げ、ノエルから離れていく。止められなかった。強くなることが、ノエルを遠ざけているなんて、認めたくなかった。",
    noel: "私の蝶は、少しずつ飛べなくなっていった。みんなの視線が、私を通り過ぎるようになった。嫌われるのが怖くて、孤独が怖くて、だんだん何も言えなくなった。"
  },
  {
    title: "第三の出来事 — 伝えられなかった言葉",
    alma: "大好きだった。誰よりも。なのに、大切な相手ほど素直になれないのが私だった。伝えるべき言葉は、いつも喉のところで止まった。今も、その言葉だけが残っている。「今度こそ、あなたに好きだと伝えたい。」",
    noel: "アルマが私をどう思っていたのか、最後まで分からなかった。距離ができた理由も、聞けないままだった。ただ、変わってしまった日常の中で、静かに消えていくのを感じていた。「もう、誰も私を見ていない。」"
  },
  {
    title: "第四の出来事 — 3年前、そして現在",
    alma: "ノエルを失ってから、3年が経った。私は世界でも屈指の力を持つ存在になったけれど、後悔だけは消えない。叶うことなら、もう一度一緒に過ごしたい。その願いが、この標本室にノエルの記録を残し続けている。",
    noel: null
  }
];

var galleryItems = [
  { src: "images/alma.jpg", cap: "アルマ — 記録写真", char: "alma" },
  { src: "images/noel.jpg", cap: "ノエル — 記録写真", char: "noel" },
  { src: "images/alma_portrait.jpg", cap: "アルマ — 立ち姿", char: "alma" },
  { src: "images/noel_portrait.jpg", cap: "ノエル — 立ち姿", char: "noel" },
  { src: "images/alma_lie.jpg", cap: "アルマ — 静かな時間", char: "alma" },
  { src: "images/noel_tv1.jpg", cap: "ノエル — テレビの前 1", char: "noel" },
  { src: "images/noel_tv2.jpg", cap: "ノエル — テレビの前 2", char: "noel" },
  { src: "images/noel_tv3.jpg", cap: "ノエル — テレビの前 3", char: "noel" }
];

function enterRoom(screen, charId) {
  document.getElementById("cover").hidden = true;
  document.getElementById("room").hidden = false;
  if (charId) { showScreen("specimens"); openSpecimen(charId); }
  else if (screen) { showScreen(screen); }
  window.scrollTo(0, 0);
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(function (s) { s.classList.remove("active"); });
  var t = document.getElementById("screen-" + name);
  if (t) t.classList.add("active");
  var tabName = (name === "specimen") ? "specimens" : name;
  document.querySelectorAll(".drawer-tabs .tab").forEach(function (b) {
    b.classList.toggle("active", b.getAttribute("data-screen") === tabName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

var FIELD_EN = {
  "外見": "APPEARANCE", "性格": "PERSONALITY", "背景": "BACKGROUND", "能力": "ABILITY",
  "好き": "LIKES", "苦手": "DISLIKES", "関係": "RELATIONSHIP",
  "テーマカラー": "THEME COLOR", "現在の状態": "CURRENT STATUS"
};
var currentSpecId = null;
function openSpecimen(id) {
  var c = characters[id];
  if (!c) return;
  currentSpecId = id;
  viewedMap[id] = true;
  try { localStorage.setItem("butterflySpecimenViewedV5", JSON.stringify(viewedMap)); } catch (e) {}
  updateSync();
  var detail = document.getElementById("specDetail");
  detail.classList.toggle("is-stopped", !!c.stopped);
  var cellsHtml = c.rows.map(function (r, i) {
    var long = (r[0] === "背景" || r[0] === "関係") ? " cell-long" : "";
    if (r[0] === "現在の状態") long += " cell-wide";
    var stopped = (r[0] === "現在の状態" && c.stopped) ? " cell-stopped" : "";
    return '<div class="label-cell reveal' + long + stopped + '" style="transition-delay:' + (i * 60) + 'ms">' +
      '<p class="label-cell-head">' + (FIELD_EN[r[0]] || "") + ' <span>/ ' + r[0] + '</span></p>' +
      '<p class="label-cell-body">' + r[1] + "</p></div>";
  }).join("");
  detail.innerHTML =
    '<button class="back-link" id="closeSpec">&larr; BACK TO SPECIMENS <span>/ 標本一覧に戻る</span></button>' +
    '<div class="spec-hero-wrap"><span class="pin"></span><img class="spec-hero" src="' + c.img + '" alt="' + c.name + '"></div>' +
    '<p class="spec-eyebrow">' + c.no + ' — SPECIMEN RECORD</p>' +
    '<p class="spec-jp">' + c.name + '</p>' +
    '<h3 class="spec-en-huge">' + c.en + '</h3>' +
    '<p class="spec-theme-line">THEME — ' + (c.id === "alma" ? "#A6D923" : "#B8CDEB") + '</p>' +
    '<p class="spec-catch-bar">' + c.catch + '</p>' +
    '<div class="chip-row">' +
    '<span class="chip">' + c.role.split(" — ")[0] + '</span>' +
    '<span class="chip">' + c.no.replace("SPECIMEN ", "") + '</span>' +
    '<span class="chip ' + (c.stopped ? "chip-stopped" : "") + '">' + c.status + '</span></div>' +
    '<div class="label-grid">' + cellsHtml + "</div>" +
    '<p class="spec-foot">BUTTERFLY SPECIMEN ROOM <span>' + c.no + '</span></p>';
  showScreen("specimen");
  document.getElementById("closeSpec").addEventListener("click", function () {
    var wasStopped = !!(currentSpecId && characters[currentSpecId] && characters[currentSpecId].stopped);
    var label = wasStopped ? "RECORD STOPPED — 記録は、ここで止まっている" : "REWINDING RECORD — 記録を巻き戻しています";
    playWipe("#050505", function () {
      showScreen("specimens");
      if (wasStopped) {
        ghostNoelCard();
        freezeClock(3000);
        setTimeout(function () { showWhisper("「もう、誰も私を見ていない。」", true); }, 900);
      } else {
        flickerOnce();
      }
    }, true, label);
  });
  observeReveals();
  if (c.stopped) setTimeout(function () { showWhisper("「もう、誰も私を見ていない。」", true); }, 2000);
}

var currentSide = "alma";
function renderDual() {
  var wrap = document.getElementById("dualList");
  wrap.innerHTML = "";
  dualEpisodes.forEach(function (ep) {
    var card = document.createElement("article");
    card.className = "paper-card dual-card dual-" + currentSide;
    var body = ep[currentSide];
    if (body === null) {
      card.innerHTML = '<span class="pin"></span><h3>' + ep.title + '</h3><p class="dual-empty">—— この面に、記録はない。<br>ノエルの記録は3年前で止まっているため、この出来事の裏面は空白のまま保管されている。</p>';
    } else {
      card.innerHTML = '<span class="pin"></span><p class="dual-side-label">' + (currentSide === "alma" ? "表 — アルマの記録" : "裏 — ノエルの記録") + "</p><h3>" + ep.title + "</h3><p>" + body + "</p>";
    }
    wrap.appendChild(card);
  });
  document.getElementById("sideAlma").classList.toggle("active", currentSide === "alma");
  document.getElementById("sideNoel").classList.toggle("active", currentSide === "noel");
  document.querySelectorAll("#dualList .dual-card").forEach(function (el) { el.classList.add("reveal"); });
  observeReveals();
}

function renderCase() {
  var grid = document.getElementById("caseGrid");
  grid.innerHTML = "";
  galleryItems.forEach(function (item, i) {
    var fig = document.createElement("button");
    fig.className = "case-item";
    fig.innerHTML = '<span class="pin"></span><img src="' + item.src + '" alt="' + item.cap + '" loading="lazy"><span class="case-cap">' + item.cap + '<span class="case-no">FRAME ' + String(i + 1).padStart(2, "0") + "</span></span>";
    fig.addEventListener("click", function () { showScreen("specimens"); fxOpen(item.char); });
    fig.classList.add("reveal");
    grid.appendChild(fig);
  });
}

document.getElementById("enterBtn").addEventListener("click", function () { playWipe("#e60012", function () { enterRoom("specimens"); }, false); });
document.querySelectorAll("[data-open-char]").forEach(function (el) {
  el.addEventListener("click", function () {
    var id = el.getAttribute("data-open-char");
    if (document.getElementById("room").hidden) { enterRoom("specimens", id); }
    else { showScreen("specimens"); fxOpen(id); }
  });
});
document.querySelectorAll(".drawer-tabs .tab").forEach(function (btn) {
  btn.addEventListener("click", function () { showScreen(btn.getAttribute("data-screen")); });
});
document.getElementById("sideAlma").addEventListener("click", function () { currentSide = "alma"; renderDual(); });
document.getElementById("sideNoel").addEventListener("click", function () { currentSide = "noel"; renderDual(); });

renderDual();
renderCase();
observeReveals();

/* ===== AFTERIMAGE-style FX layer (v5) ===== */
var viewedMap = {};
try { viewedMap = JSON.parse(localStorage.getItem("butterflySpecimenViewedV5") || "{}"); } catch (e) { viewedMap = {}; }
var syncPctText = "LABEL SYNC 0%";
function updateSync() {
  var n = 0;
  if (viewedMap.alma) n++;
  if (viewedMap.noel) n++;
  var el = document.getElementById("syncLabel");
  syncPctText = "LABEL SYNC " + Math.round(n / 2 * 100) + "%";
  if (el) el.textContent = syncPctText;
}
function playWipe(color, midFn, back, labelText) {
  var wipe = document.getElementById("transitionWipe");
  wipe.style.background = color;
  wipe.classList.remove("play-open", "play-back", "show-label");
  var lbl = document.getElementById("wipeLabel");
  if (lbl) lbl.textContent = labelText || "";
  void wipe.offsetWidth;
  wipe.classList.add(back ? "play-back" : "play-open");
  if (labelText) wipe.classList.add("show-label");
  setTimeout(function () { if (midFn) midFn(); }, back ? 560 : 340);
  setTimeout(function () { wipe.classList.remove("play-open", "play-back", "show-label"); }, back ? 1240 : 820);
}
function fxOpen(id) {
  var c = characters[id];
  if (!c) return;
  var splash = document.getElementById("splashOverlay");
  document.getElementById("splashMeta").textContent = c.no + " — OPENING";
  var nameEl = document.getElementById("splashName");
  nameEl.textContent = c.en;
  nameEl.setAttribute("data-text", c.en);
  nameEl.style.color = c.ui;
  document.getElementById("splashSub").textContent = c.name + " — " + c.role;
  playWipe(c.ui, function () {
    openSpecimen(id);
    splash.classList.add("show", "glitching");
    setTimeout(function () { splash.classList.remove("show", "glitching"); }, 820);
  }, false);
}
/* intro */
(function () {
  var overlay = document.getElementById("introOverlay");
  var pct = document.getElementById("introPct");
  var fill = document.getElementById("introBarFill");
  var n = 0;
  var timer = setInterval(function () {
    n += Math.floor(Math.random() * 18) + 9;
    if (n >= 100) { n = 100; clearInterval(timer); setTimeout(function () { overlay.classList.add("done"); setTimeout(function () { overlay.style.display = "none"; }, 600); }, 200); }
    if (pct) pct.textContent = n + "%";
    if (fill) fill.style.width = n + "%";
  }, 100);
})();
/* clock */
var clockFrozenText = null;
setInterval(function () {
  var d = new Date();
  function p(x) { return String(x).padStart(2, "0"); }
  var el = document.getElementById("clock");
  if (el) el.textContent = clockFrozenText || (p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds()));
}, 1000);
updateSync();

/* ===== scroll reveal (v7) ===== */
var revealObserver = null;
function observeReveals() {
  var els = document.querySelectorAll(".reveal:not(.inview)");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("inview"); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("inview"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }
  els.forEach(function (el) { revealObserver.observe(el); });
}
document.querySelectorAll(".specimen-card, .paper-card, .case-item, .screen-head").forEach(function (el) { el.classList.add("reveal"); });
observeReveals();

/* ===== eerie staging (v16) ===== */
function flickerOnce() {
  document.body.classList.remove("flicker");
  void document.body.offsetWidth;
  document.body.classList.add("flicker");
  setTimeout(function () { document.body.classList.remove("flicker"); }, 340);
}
function ghostNoelCard() {
  var card = document.querySelector(".specimen-noel");
  if (!card) return;
  card.classList.add("ghosted");
  setTimeout(function () { card.classList.remove("ghosted"); }, 3000);
}
function freezeClock(ms) {
  var el = document.getElementById("clock");
  if (!el) return;
  clockFrozenText = el.textContent;
  el.classList.add("frozen");
  setTimeout(function () { clockFrozenText = null; el.classList.remove("frozen"); }, ms);
}
function glitchSync() {
  var el = document.getElementById("syncLabel");
  if (!el) return;
  el.textContent = "LABEL SYNC ---%";
  setTimeout(function () { el.textContent = syncPctText; }, 420);
}
var whisperLines = [
  { t: "RECORD NOISE — No.004", voice: false },
  { t: "LABEL SYNC …… CHECKING", voice: false },
  { t: "……", voice: false },
  { t: "「もう、誰も私を見ていない。」", voice: true },
  { t: "「今度こそ、あなたに好きだと伝えたい。」", voice: true }
];
function showWhisper(text, voice) {
  var w = document.getElementById("whisper");
  if (!w) return;
  w.textContent = text;
  w.className = "whisper" + (voice ? " voice" : "");
  var spots = [
    { left: "5vw", bottom: "6vh" }, { right: "5vw", bottom: "10vh" },
    { left: "6vw", top: "12vh" }, { right: "6vw", top: "16vh" }
  ];
  var sp = spots[Math.floor(Math.random() * spots.length)];
  w.style.left = sp.left || "auto"; w.style.right = sp.right || "auto";
  w.style.top = sp.top || "auto"; w.style.bottom = sp.bottom || "auto";
  void w.offsetWidth;
  w.classList.add("show");
  setTimeout(function () { w.classList.remove("show"); }, 2600);
}
function ambientEerie() {
  if (!document.hidden) {
    var pick = ["flicker", "whisper", "sync", "twitch"][Math.floor(Math.random() * 4)];
    if (pick === "flicker") { flickerOnce(); }
    else if (pick === "sync") { glitchSync(); }
    else if (pick === "twitch") {
      var wv = document.querySelector(".wings");
      var cover = document.getElementById("cover");
      if (wv && cover && !cover.hidden) {
        wv.classList.remove("twitch"); void wv.offsetWidth; wv.classList.add("twitch");
        setTimeout(function () { wv.classList.remove("twitch"); }, 600);
      }
    } else {
      var line = whisperLines[Math.floor(Math.random() * whisperLines.length)];
      showWhisper(line.t, line.voice);
    }
  }
  setTimeout(ambientEerie, 16000 + Math.random() * 16000);
}
setTimeout(ambientEerie, 9000);
