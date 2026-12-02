var characters = [
  {
    id: "alma",
    name: "アルマ",
    en: "ALMA",
    record: "RECORD / 003",
    role: "THE CHOSEN",
    roleJp: "選ばれた者",
    color: "#A6D923",
    img: "images/alma.jpg",
    catch: "「今度こそ、あなたに好きだと伝えたい。」",
    appearance: "鮮やかな赤髪の少女。蝶モチーフの装飾を好み、華やかで目を引く雰囲気。ノエルの話題になると途端に寂しげな表情を見せる。",
    personality: "プライドが高く負けず嫌い。実力に自信があり弱みを見せない。ノエルのことになると途端に不器用になる。大切な相手ほど素直になれず、後悔を抱え続けている。",
    background: "ノエルと双子として「生成」された存在。蝶の力がノエルだけ弱まり、対照的にアルマだけが強くなっていった。やがてノエルは周囲から遠ざけられ、アルマは力を持つ者として扱われるように。本当はノエルのことが大好きだったが、気持ちを伝えられず今では深く後悔している。",
    ability: "蝶の力を操る能力。蝶の鱗粉を利用した幻惑や感覚への干渉、空間を彩るような光の操作。世界でも屈指の力を持つ存在。",
    likes: "ノエル、蝶、綺麗なもの、自分を認めてくれる人、ノエルと過ごした思い出。",
    dislikes: "ノエルを傷つけるもの、弱い自分、後悔すること、過去を変えられない現実、自分の気持ちに気づけなかったあの日。",
    relation: "ノエルとは双子の姉妹。幼い頃は誰よりも仲が良かった。力の成長に差が生まれ立場は大きく変わったが、今でもノエルを心から愛し、失ったことを受け入れられずにいる。叶うことならもう一度一緒に過ごしたいと願っている。"
  },
  {
    id: "noel",
    name: "ノエル",
    en: "NOEL",
    record: "RECORD / 004",
    role: "THE FORGOTTEN",
    roleJp: "忘れられた者",
    color: "#B8CDEB",
    img: "images/noel.jpg",
    catch: "「もう、誰も私を見ていない。」",
    appearance: "美しい白髪の少女。儚げで静かな雰囲気で、どこか現実離れした印象。蝶を象徴する存在として生まれたが、力を失ってからは周囲からも忘れられたような存在に。",
    personality: "物静かで儚げ。感情を表に出すことが少なく基本無表情。かつては明るく人懐っこかったが、周囲から距離を置かれるようになってからは気持ちを表現しなくなった。",
    background: "アルマと双子として「生成」された存在。蝶の力を持って生まれ、幼少期はその力で周囲から愛されていた。アルマの力が成長する一方でノエルの力は弱まり、周囲は次第にノエルを遠ざけるように。かつては幸せだったが、3年前にすでに死亡している。",
    ability: "蝶を象徴する力。かつては蝶を生み出し自由に操り、蝶を通じて周囲の感情や気配を感じ取ることもできた。力の衰退とともに能力の大半を失い、現在どこまで残っているかは不明。",
    likes: "アルマ、一緒に過ごした穏やかな時間、蝶、静かな場所、花。",
    dislikes: "争い、誰かに嫌われること、孤独、周囲からの視線、変わってしまった日常。",
    relation: "アルマとは双子の姉妹。幼い頃は互いに支え合い何をするにも一緒だった。アルマのことを大切に思っていたが、力が弱まってからは距離を感じるように。アルマが自分にどのような感情を抱いていたのか、最後まで知ることはなかった。"
  }
];

var galleryItems = [
  { src: "images/alma.jpg", cap: "アルマ — 記録写真" },
  { src: "images/noel.jpg", cap: "ノエル — 記録写真" },
  { src: "images/alma_portrait.jpg", cap: "アルマ — 立ち姿" },
  { src: "images/noel_portrait.jpg", cap: "ノエル — 立ち姿" },
  { src: "images/alma_lie.jpg", cap: "アルマ — 静かな時間" },
  { src: "images/noel_tv1.jpg", cap: "ノエル — テレビの前 1" },
  { src: "images/noel_tv2.jpg", cap: "ノエル — テレビの前 2" },
  { src: "images/noel_tv3.jpg", cap: "ノエル — テレビの前 3" }
];

function showScreen(name) {
  var screens = document.querySelectorAll(".screen");
  for (var i = 0; i < screens.length; i++) screens[i].classList.remove("active");
  var target = document.getElementById("screen-" + name);
  if (target) target.classList.add("active");
  var btns = document.querySelectorAll(".nav-btn");
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle("active", btns[j].getAttribute("data-screen") === name);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCharList() {
  var wrap = document.getElementById("charList");
  wrap.innerHTML = "";
  characters.forEach(function (c) {
    var card = document.createElement("button");
    card.className = "char-card char-card-" + c.id;
    card.style.setProperty("--char-color", c.color);
    card.innerHTML =
      '<img src="' + c.img + '" alt="' + c.name + '">' +
      '<div class="char-card-info">' +
      '<p class="record-no">' + c.record + " — " + c.role + "</p>" +
      "<h3>" + c.name + ' <span class="char-en">' + c.en + "</span></h3>" +
      '<p class="char-role-jp">' + c.roleJp + "</p>" +
      '<p class="hero-catch">' + c.catch + "</p>" +
      '<p class="char-open">詳細を開く</p>' +
      "</div>";
    card.addEventListener("click", function () { openChar(c.id); });
    wrap.appendChild(card);
  });
}

function field(label, text) {
  return '<div class="detail-field"><h4>' + label + "</h4><p>" + text + "</p></div>";
}

function openChar(id) {
  var c = null;
  characters.forEach(function (x) { if (x.id === id) c = x; });
  if (!c) return;
  showScreen("characters");
  document.getElementById("charList").hidden = true;
  var detail = document.getElementById("charDetail");
  detail.hidden = false;
  detail.style.setProperty("--char-color", c.color);
  detail.innerHTML =
    '<button class="back-btn" id="charBack">一覧に戻る</button>' +
    '<div class="detail-head">' +
    '<img src="' + c.img + '" alt="' + c.name + '">' +
    '<div class="detail-head-info">' +
    '<p class="record-no">' + c.record + " — " + c.role + "</p>" +
    "<h3>" + c.name + ' <span class="char-en">' + c.en + "</span></h3>" +
    '<p class="char-role-jp">' + c.roleJp + "</p>" +
    '<p class="detail-catch">' + c.catch + "</p>" +
    "</div></div>" +
    '<div class="detail-grid">' +
    field("APPEARANCE / 外見", c.appearance) +
    field("PERSONALITY / 性格", c.personality) +
    field("BACKGROUND / 背景", c.background) +
    field("ABILITY / 能力", c.ability) +
    field("LIKES / 好き", c.likes) +
    field("DISLIKES / 苦手", c.dislikes) +
    field("RELATION / 関係", c.relation) +
    "</div>";
  document.getElementById("charBack").addEventListener("click", function () {
    detail.hidden = true;
    document.getElementById("charList").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGallery() {
  var grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";
  galleryItems.forEach(function (item) {
    var fig = document.createElement("figure");
    fig.className = "gallery-item";
    fig.innerHTML = '<img src="' + item.src + '" alt="' + item.cap + '" loading="lazy"><figcaption>' + item.cap + "</figcaption>";
    grid.appendChild(fig);
  });
}

document.getElementById("enterBtn").addEventListener("click", function () {
  document.getElementById("cover").hidden = true;
  document.getElementById("app").hidden = false;
  window.scrollTo(0, 0);
});

var navBtns = document.querySelectorAll(".nav-btn");
navBtns.forEach(function (btn) {
  btn.addEventListener("click", function () { showScreen(btn.getAttribute("data-screen")); });
});

document.querySelectorAll("[data-goto]").forEach(function (el) {
  el.addEventListener("click", function () { showScreen(el.getAttribute("data-goto")); });
});

document.querySelectorAll("[data-open-char]").forEach(function (el) {
  el.addEventListener("click", function () { openChar(el.getAttribute("data-open-char")); });
});

renderCharList();
renderGallery();
