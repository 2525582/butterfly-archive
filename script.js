var characters = [
  {
    id: "alma", name: "ALMA", jp: "アルマ", reading: "アルマ",
    record: "RECORD / 003", stamp: "B—003", role: "THE CHOSEN", roleJp: "選ばれた者",
    color: "#A6D923", img: "images/alma.jpg",
    quote: "「今度こそ、あなたに好きだと伝えたい。」",
    tags: ["双子の姉妹", "蝶の力", "THE CHOSEN", "世界でも屈指の力"],
    fields: [
      ["APPEARANCE / 外見", "鮮やかな赤髪の少女。蝶モチーフの装飾を好み、華やかで目を引く雰囲気。ノエルの話題になると途端に寂しげな表情を見せる。"],
      ["PERSONALITY / 性格", "プライドが高く負けず嫌い。実力に自信があり弱みを見せない。ノエルのことになると途端に不器用になる。大切な相手ほど素直になれず、後悔を抱え続けている。"],
      ["BACKGROUND / 背景", "ノエルと双子として「生成」された存在。蝶の力がノエルだけ弱まり、対照的にアルマだけが強くなっていった。やがてノエルは周囲から遠ざけられ、アルマは力を持つ者として扱われるように。本当はノエルのことが大好きだったが、気持ちを伝えられず今では深く後悔している。"],
      ["ABILITY / 能力", "蝶の力を操る能力。蝶の鱗粉を利用した幻惑や感覚への干渉、空間を彩るような光の操作。世界でも屈指の力を持つ存在。"],
      ["LIKES / 好き", "ノエル、蝶、綺麗なもの、自分を認めてくれる人、ノエルと過ごした思い出。"],
      ["DISLIKES / 苦手", "ノエルを傷つけるもの、弱い自分、後悔すること、過去を変えられない現実、自分の気持ちに気づけなかったあの日。"],
      ["RELATION / 関係", "ノエルとは双子の姉妹。幼い頃は誰よりも仲が良かった。力の成長に差が生まれ立場は大きく変わったが、今でもノエルを心から愛し、失ったことを受け入れられずにいる。叶うことならもう一度一緒に過ごしたいと願っている。"],
      ["THEME COLOR / テーマカラー", "#A6D923 — 鮮やかな蝶の緑"]
    ]
  },
  {
    id: "noel", name: "NOEL", jp: "ノエル", reading: "ノエル",
    record: "RECORD / 004", stamp: "B—004", role: "THE FORGOTTEN", roleJp: "忘れられた者",
    color: "#B8CDEB", img: "images/noel.jpg",
    quote: "「もう、誰も私を見ていない。」",
    tags: ["双子の姉妹", "蝶の象徴", "THE FORGOTTEN", "3年前に死亡"],
    fields: [
      ["APPEARANCE / 外見", "美しい白髪の少女。儚げで静かな雰囲気で、どこか現実離れした印象。蝶を象徴する存在として生まれたが、力を失ってからは周囲からも忘れられたような存在に。"],
      ["PERSONALITY / 性格", "物静かで儚げ。感情を表に出すことが少なく基本無表情。かつては明るく人懐っこかったが、周囲から距離を置かれるようになってからは気持ちを表現しなくなった。"],
      ["BACKGROUND / 背景", "アルマと双子として「生成」された存在。蝶の力を持って生まれ、幼少期はその力で周囲から愛されていた。アルマの力が成長する一方でノエルの力は弱まり、周囲は次第にノエルを遠ざけるように。かつては幸せだったが、3年前にすでに死亡している。"],
      ["ABILITY / 能力", "蝶を象徴する力。かつては蝶を生み出し自由に操り、蝶を通じて周囲の感情や気配を感じ取ることもできた。力の衰退とともに能力の大半を失い、現在どこまで残っているかは不明。"],
      ["LIKES / 好き", "アルマ、一緒に過ごした穏やかな時間、蝶、静かな場所、花。"],
      ["DISLIKES / 苦手", "争い、誰かに嫌われること、孤独、周囲からの視線、変わってしまった日常。"],
      ["RELATION / 関係", "アルマとは双子の姉妹。幼い頃は互いに支え合い何をするにも一緒だった。アルマのことを大切に思っていたが、力が弱まってからは距離を感じるように。アルマが自分にどのような感情を抱いていたのか、最後まで知ることはなかった。"],
      ["THEME COLOR / テーマカラー", "#B8CDEB — 静かな蝶の水色"]
    ]
  }
];

var galleryItems = [
  { src: "images/alma.jpg", name: "ALMA", cap: "アルマ — 記録写真", char: "alma" },
  { src: "images/noel.jpg", name: "NOEL", cap: "ノエル — 記録写真", char: "noel" },
  { src: "images/alma_portrait.jpg", name: "ALMA", cap: "アルマ — 立ち姿", char: "alma" },
  { src: "images/noel_portrait.jpg", name: "NOEL", cap: "ノエル — 立ち姿", char: "noel" },
  { src: "images/alma_lie.jpg", name: "ALMA", cap: "アルマ — 静かな時間", char: "alma" },
  { src: "images/noel_tv1.jpg", name: "NOEL", cap: "ノエル — テレビの前 1", char: "noel" },
  { src: "images/noel_tv2.jpg", name: "NOEL", cap: "ノエル — テレビの前 2", char: "noel" },
  { src: "images/noel_tv3.jpg", name: "NOEL", cap: "ノエル — テレビの前 3", char: "noel" }
];

var viewed = {};
try { viewed = JSON.parse(localStorage.getItem("butterflyViewedV2") || "{}"); } catch (e) { viewed = {}; }

function syncPct() {
  var n = 0;
  characters.forEach(function (c) { if (viewed[c.id]) n++; });
  return Math.round(n / characters.length * 100);
}
function updateSync() {
  var pct = syncPct() + "%";
  var label = document.getElementById("syncLabel");
  if (label) label.textContent = "SYNC " + pct;
  var menu = document.getElementById("menuSync");
  if (menu) menu.textContent = pct;
  var about = document.getElementById("aboutSync");
  if (about) about.textContent = pct;
}

var screenIds = { entry: "entryScreen", index: "indexScreen", profile: "profileScreen", relation: "relationScreen", quotes: "quotesScreen", gallery: "galleryScreen", world: "worldScreen", about: "aboutScreen" };

function showScreen(key) {
  Object.keys(screenIds).forEach(function (k) {
    var el = document.getElementById(screenIds[k]);
    if (el) { el.classList.toggle("is-active", k === key); el.setAttribute("aria-hidden", k === key ? "false" : "true"); }
  });
  window.scrollTo(0, 0);
}

function renderCards() {
  var grid = document.getElementById("characterGrid");
  grid.innerHTML = "";
  characters.forEach(function (c) {
    var card = document.createElement("article");
    card.className = "character-card";
    card.style.setProperty("--accent", c.color);
    card.innerHTML =
      '<div class="card-art"><img class="card-image" src="' + c.img + '" alt="' + c.jp + '"></div>' +
      '<div class="card-topline"><span>' + c.record + '</span><span>' + c.role + '</span></div>' +
      '<div class="card-info"><p class="card-role">' + c.role + " — " + c.roleJp + '</p>' +
      '<h3 class="card-name">' + c.name + '</h3>' +
      '<p class="card-reading">' + c.jp + " / " + c.quote + '</p>' +
      '<div class="card-bottom"><span>OPEN RECORD</span><span class="card-arrow">↗</span></div></div>';
    card.addEventListener("click", function () { openProfile(c.id); });
    grid.appendChild(card);
  });
}

function openProfile(id) {
  var c = null;
  characters.forEach(function (x) { if (x.id === id) c = x; });
  if (!c) return;
  viewed[c.id] = true;
  try { localStorage.setItem("butterflyViewedV2", JSON.stringify(viewed)); } catch (e) {}
  updateSync();
  document.getElementById("profileSerial").textContent = c.record;
  document.getElementById("profileFooter").textContent = c.record.replace(" / ", " ");
  document.getElementById("profileStamp").textContent = c.stamp;
  var photo = document.getElementById("profilePhoto");
  photo.src = c.img; photo.alt = c.jp;
  document.getElementById("profileReading").textContent = "READING / " + c.reading + " — " + c.roleJp;
  document.getElementById("profileName").innerHTML = c.name;
  var theme = document.getElementById("profileTheme");
  if (theme) theme.textContent = "THEME — " + c.color;
  var quote = document.getElementById("profileQuote");
  quote.textContent = c.quote;
  quote.style.borderLeftColor = c.color;
  var tags = document.getElementById("profileTags");
  tags.innerHTML = "";
  c.tags.forEach(function (t) {
    var s = document.createElement("span");
    s.className = "profile-tag"; s.textContent = t;
    tags.appendChild(s);
  });
  var grid = document.getElementById("detailGrid");
  grid.innerHTML = "";
  c.fields.forEach(function (f) {
    var item = document.createElement("div");
    item.className = "detail-item";
    item.innerHTML = '<p class="detail-label"></p><p class="detail-value"></p>';
    item.querySelector(".detail-label").textContent = f[0];
    item.querySelector(".detail-label").style.color = c.color;
    item.querySelector(".detail-value").textContent = f[1];
    grid.appendChild(item);
  });
  showScreen("profile");
}

function renderQuotes() {
  var list = document.getElementById("quotesList");
  list.innerHTML = "";
  characters.forEach(function (c) {
    var item = document.createElement("button");
    item.className = "quote-item";
    item.style.setProperty("--accent", c.color);
    item.innerHTML = '<span class="quote-id">' + c.record + " — " + c.role + '</span>' +
      '<span class="quote-text">' + c.quote + '</span>' +
      '<span class="quote-who">' + c.name + "<small>" + c.jp + " — " + c.roleJp + "</small></span>";
    item.addEventListener("click", function () { openProfile(c.id); });
    list.appendChild(item);
  });
}

function renderGallery() {
  var grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";
  galleryItems.forEach(function (item) {
    var c = characters.find(function (x) { return x.id === item.char; });
    var el = document.createElement("button");
    el.className = "gallery-item";
    el.style.setProperty("--accent", c ? c.color : "#B8CDEB");
    el.innerHTML = '<img src="' + item.src + '" alt="' + item.cap + '" loading="lazy">' +
      '<span class="gallery-name">' + item.name + "<small>" + item.cap + "</small></span>";
    el.addEventListener("click", function () { openProfile(item.char); });
    grid.appendChild(el);
  });
}

/* intro */
(function () {
  var overlay = document.getElementById("introOverlay");
  var pct = document.getElementById("introPct");
  var n = 0;
  var timer = setInterval(function () {
    n += Math.floor(Math.random() * 16) + 7;
    if (n >= 100) { n = 100; clearInterval(timer); setTimeout(function () { overlay.classList.add("done"); setTimeout(function () { overlay.style.display = "none"; }, 650); }, 250); }
    if (pct) pct.textContent = n + "%";
    var bar = overlay.querySelector(".intro-bar span");
    if (bar) bar.style.width = n + "%";
  }, 110);
})();

/* clock */
setInterval(function () {
  var d = new Date();
  function p(x) { return String(x).padStart(2, "0"); }
  var el = document.getElementById("clock");
  if (el) el.textContent = p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
}, 1000);

/* menu */
var menuOverlay = document.getElementById("menuOverlay");
document.getElementById("menuTrigger").addEventListener("click", function () { menuOverlay.classList.add("open"); menuOverlay.setAttribute("aria-hidden", "false"); });
document.getElementById("menuClose").addEventListener("click", function () { menuOverlay.classList.remove("open"); menuOverlay.setAttribute("aria-hidden", "true"); });
menuOverlay.querySelectorAll("[data-nav]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    menuOverlay.classList.remove("open");
    showScreen(btn.getAttribute("data-nav"));
  });
});

/* nav */
document.getElementById("enterButton").addEventListener("click", function () { showScreen("index"); });
document.getElementById("backButton").addEventListener("click", function () { showScreen("index"); });
document.querySelector("[data-home]").addEventListener("click", function (e) { e.preventDefault(); showScreen("entry"); });
document.querySelectorAll("[data-open]").forEach(function (el) {
  el.addEventListener("click", function () { openProfile(el.getAttribute("data-open")); });
});
document.getElementById("resetViewed").addEventListener("click", function () {
  viewed = {};
  try { localStorage.removeItem("butterflyViewedV2"); } catch (e) {}
  updateSync();
});

renderCards();
renderQuotes();
renderGallery();
updateSync();
