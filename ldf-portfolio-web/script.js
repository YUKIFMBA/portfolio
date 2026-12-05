/* Interactive Controller: Bilingual JP/EN, Hash Routing, Native SVG Double Diamonds, Lightbox & Menu */
(function () {
  "use strict";

  const state = {
    lang: localStorage.getItem("lw_portfolio_lang") || "ja",
    route: "home",
    lightboxItems: [],
    lightboxIndex: 0
  };

  const app = document.getElementById("app");
  const menuEl = document.querySelector("[data-menu]");
  const menuOpenBtn = document.querySelector("[data-menu-open]");
  const menuCloseBtn = document.querySelector("[data-menu-close]");
  const lightboxEl = document.getElementById("lightbox");
  const cvModalEl = document.getElementById("cv-modal");
  const toastEl = document.getElementById("toast");

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  function parseRouteFromHash() {
    const h = window.location.hash || "#/";
    if (h.startsWith("#/project/01")) return "project-01";
    if (h.startsWith("#/project/02")) return "project-02";
    if (h.startsWith("#/project/03")) return "project-03";
    return "home";
  }

  function updateHeaderHeroMode() {
    const isHomeTop = state.route === "home" && window.scrollY < 48 && window.innerWidth > 720;
    document.body.classList.toggle("is-home-top", isHomeTop);
  }

  function syncLocaleUI() {
    const dict = window.PORTFOLIO_DATA[state.lang];
    document.documentElement.lang = dict.meta.langAttr;
    document.title = dict.meta.title;
    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-lang-label") === state.lang);
    });
  }

  /* ------------------------------------------------------------------------
     Native Responsive SVG Double Diamond Renderers (Project 01 & Project 03)
     ------------------------------------------------------------------------ */
  function renderDoubleDiamondP01(lang) {
    const isJa = lang === "ja";
    const f1 = isJa ? "方言の消失" : "Dialect Decline";
    const f2 = isJa ? "アプリの使用率が高い" : "High App Usage";
    const f3 = isJa ? "適当なアプリのデザイン" : "Casual App Design";
    const f4 = isJa ? "香港スタイルの学習アプリ" : "HK-Style Learning App";
    const leftSub = isJa ? "正しい問いの設計 − 問題空間" : "Problem Space · Framing the Right Question";
    const rightSub = isJa ? "正しい解の設計 − 解空間" : "Solution Space · Designing the Right Solution";
    const topLeftSub = isJa ? "若い人（18〜22歳）向けのもの" : "Targeted at young learners (ages 18–22)";
    const topRightSub = isJa ? "地元の文化を見せる" : "Rooted in local everyday culture";

    return `
      <div class="dd-card">
        <svg class="dd-svg" viewBox="-24 0 1088 412" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project 01 Double Diamond Diagram">
          <style>
            .dd-kicker { font: 600 10.5px Inter, sans-serif; fill: #5D696B; letter-spacing: 0.06em; }
            .dd-red { fill: #E03E2D; }
            .dd-h { font: 600 11px Inter, sans-serif; fill: #1F292B; }
            .dd-sub { font: 400 10.5px "Noto Sans JP", Inter, sans-serif; fill: #5D696B; }
            .dd-mid { font: 500 11px "Noto Sans JP", Inter, sans-serif; fill: #1F292B; }
            .dd-small { font: 400 10px Inter, sans-serif; fill: #1F292B; }
            .dd-muted { font: 400 10px Inter, sans-serif; fill: #5D696B; }
          </style>
          <!-- Top header table -->
          <line x1="0" y1="24" x2="1040" y2="24" stroke="#DDE2DE"/>
          <line x1="0" y1="48" x2="1040" y2="48" stroke="#DDE2DE"/>
          <line x1="0" y1="84" x2="1040" y2="84" stroke="#DDE2DE"/>
          <text x="12" y="16" class="dd-kicker">ACTIVITY</text>
          <text x="12" y="40" class="dd-kicker">PHASE</text>
          <text x="12" y="69" class="dd-kicker dd-red">FOCUS</text>

          <text x="195" y="16" text-anchor="middle" class="dd-h">DISCOVER</text>
          <text x="195" y="40" text-anchor="middle" class="dd-sub">Research</text>
          <text x="195" y="63" text-anchor="middle" class="dd-mid">${esc(f1)}</text>
          <text x="195" y="77" text-anchor="middle" class="dd-muted">The disappearance of dialects</text>

          <text x="410" y="16" text-anchor="middle" class="dd-h">DEFINE</text>
          <text x="410" y="40" text-anchor="middle" class="dd-sub">Synthesis</text>
          <text x="410" y="63" text-anchor="middle" class="dd-mid">${esc(f2)}</text>
          <text x="410" y="77" text-anchor="middle" class="dd-muted">Apps are used a lot</text>

          <text x="640" y="16" text-anchor="middle" class="dd-h">DEVELOP</text>
          <text x="640" y="40" text-anchor="middle" class="dd-sub">Ideation</text>
          <text x="640" y="63" text-anchor="middle" class="dd-mid">${esc(f3)}</text>
          <text x="640" y="77" text-anchor="middle" class="dd-muted">A casual app design</text>

          <text x="860" y="16" text-anchor="middle" class="dd-h">DELIVER</text>
          <text x="860" y="40" text-anchor="middle" class="dd-sub">Implementation</text>
          <text x="860" y="63" text-anchor="middle" class="dd-mid">${esc(f4)}</text>
          <text x="860" y="77" text-anchor="middle" class="dd-muted">Hong Kong-style learning app</text>

          <!-- Sub-headers -->
          <text x="305" y="106" text-anchor="middle" class="dd-h">DESIGNING THE RIGHT THING</text>
          <text x="305" y="120" text-anchor="middle" class="dd-sub">${esc(leftSub)}</text>
          <text x="745" y="106" text-anchor="middle" class="dd-h">DESIGNING THINGS RIGHT</text>
          <text x="745" y="120" text-anchor="middle" class="dd-sub">${esc(rightSub)}</text>

          <!-- Connecting lines & A / B nodes -->
          <line x1="48" y1="248" x2="96" y2="248" stroke="#1F292B" stroke-width="1"/>
          <line x1="510" y1="248" x2="550" y2="248" stroke="#1F292B" stroke-width="1"/>
          <line x1="950" y1="248" x2="992" y2="248" stroke="#E03E2D" stroke-width="1"/>

          <circle cx="32" cy="248" r="16" fill="#FFFFFF" stroke="#1F292B" stroke-width="1.2"/>
          <text x="32" y="252" text-anchor="middle" class="dd-h">A</text>
          <text x="32" y="280" text-anchor="middle" class="dd-small">Don't know</text>
          <text x="32" y="297" text-anchor="middle" class="dd-muted">Could be a new</text>
          <text x="32" y="310" text-anchor="middle" class="dd-muted">learning platform</text>

          <circle cx="1008" cy="248" r="16" fill="#FFFFFF" stroke="#E03E2D" stroke-width="1.2"/>
          <text x="1008" y="252" text-anchor="middle" class="dd-h dd-red">B</text>
          <text x="1008" y="280" text-anchor="middle" class="dd-small">Do know</text>
          <text x="1008" y="297" text-anchor="middle" class="dd-muted">Cantonese culture</text>
          <text x="1008" y="310" text-anchor="middle" class="dd-muted">as visual frame</text>

          <!-- Left Diamond -->
          <polygon points="96,248 303,134 510,248 303,362" fill="#F7F7F3" stroke="#1F292B" stroke-width="1.2"/>
          <polygon points="168,248 232,190 296,248 232,306" fill="#FFFFFF" stroke="#5D696B" stroke-width="0.9"/>
          <line x1="232" y1="190" x2="232" y2="306" stroke="#DDE2DE" stroke-dasharray="2 2"/>
          <line x1="303" y1="134" x2="303" y2="362" stroke="#DDE2DE"/>
          <line x1="358" y1="164" x2="358" y2="332" stroke="#DDE2DE"/>
          <line x1="414" y1="195" x2="414" y2="301" stroke="#DDE2DE"/>
          <line x1="458" y1="219" x2="458" y2="277" stroke="#DDE2DE"/>

          <text x="202" y="244" text-anchor="middle" class="dd-small">Question</text>
          <text x="202" y="258" text-anchor="middle" class="dd-small">'study'</text>
          <text x="264" y="238" text-anchor="middle" class="dd-small">young</text>
          <text x="264" y="251" text-anchor="middle" class="dd-small">people</text>
          <text x="264" y="264" text-anchor="middle" class="dd-small">needs</text>

          <text x="330" y="226" text-anchor="middle" class="dd-small">High</text>
          <text x="330" y="239" text-anchor="middle" class="dd-small">desire</text>
          <text x="330" y="252" text-anchor="middle" class="dd-small">to learn</text>
          <text x="330" y="265" text-anchor="middle" class="dd-small">(66%)</text>

          <text x="386" y="228" text-anchor="middle" class="dd-small">Mobile</text>
          <text x="386" y="241" text-anchor="middle" class="dd-small">Learning</text>
          <text x="386" y="254" text-anchor="middle" class="dd-small">pref.</text>
          <text x="386" y="267" text-anchor="middle" class="dd-small">(77%)</text>

          <text x="436" y="236" text-anchor="middle" class="dd-small">Canto</text>
          <text x="436" y="249" text-anchor="middle" class="dd-small">movies</text>
          <text x="436" y="262" text-anchor="middle" class="dd-small">&amp; pop</text>

          <text x="480" y="252" text-anchor="middle" class="dd-h dd-red">HMW</text>

          <!-- Annotations around Left Diamond -->
          <text x="175" y="148" text-anchor="middle" class="dd-small">A learning platform for young people (18–22)</text>
          <text x="175" y="162" text-anchor="middle" class="dd-muted">${esc(topLeftSub)}</text>
          <text x="155" y="340" text-anchor="middle" class="dd-muted">56% non-local population; only 26%</text>
          <text x="155" y="353" text-anchor="middle" class="dd-muted">of youth cite Cantonese as mother tongue</text>

          <!-- Right Diamond -->
          <polygon points="550,248 750,134 950,248 750,362" fill="#F7F7F3" stroke="#1F292B" stroke-width="1.2"/>
          <polygon points="610,248 666,196 722,248 666,300" fill="#FFFFFF" stroke="#5D696B" stroke-width="0.9"/>
          <line x1="666" y1="196" x2="666" y2="300" stroke="#DDE2DE" stroke-dasharray="2 2"/>
          <line x1="750" y1="134" x2="750" y2="362" stroke="#DDE2DE"/>
          <line x1="806" y1="166" x2="806" y2="330" stroke="#DDE2DE"/>
          <line x1="862" y1="198" x2="862" y2="298" stroke="#DDE2DE"/>
          <line x1="904" y1="222" x2="904" y2="274" stroke="#DDE2DE"/>

          <text x="640" y="244" text-anchor="middle" class="dd-small">New</text>
          <text x="640" y="258" text-anchor="middle" class="dd-small">app</text>
          <text x="694" y="238" text-anchor="middle" class="dd-small">young</text>
          <text x="694" y="251" text-anchor="middle" class="dd-small">people</text>
          <text x="694" y="264" text-anchor="middle" class="dd-small">prefer</text>
          <text x="724" y="182" text-anchor="middle" class="dd-small">learn pop song</text>
          <text x="724" y="318" text-anchor="middle" class="dd-small">movie lines</text>

          <text x="778" y="236" text-anchor="middle" class="dd-small">Words</text>
          <text x="778" y="249" text-anchor="middle" class="dd-small">Practice</text>
          <text x="778" y="262" text-anchor="middle" class="dd-small">Module</text>

          <text x="834" y="236" text-anchor="middle" class="dd-small">Convers.</text>
          <text x="834" y="249" text-anchor="middle" class="dd-small">Practice</text>
          <text x="834" y="262" text-anchor="middle" class="dd-small">Module</text>

          <text x="883" y="236" text-anchor="middle" class="dd-small">Use</text>
          <text x="883" y="249" text-anchor="middle" class="dd-small">Case</text>
          <text x="883" y="262" text-anchor="middle" class="dd-small">Module</text>

          <text x="924" y="252" text-anchor="middle" class="dd-h dd-red">MVP</text>

          <text x="654" y="148" text-anchor="middle" class="dd-small">Show local culture</text>
          <text x="654" y="162" text-anchor="middle" class="dd-muted">${esc(topRightSub)}</text>

          <!-- Footer baseline -->
          <line x1="0" y1="380" x2="1040" y2="380" stroke="#DDE2DE"/>
          <line x1="480" y1="262" x2="480" y2="380" stroke="#E03E2D" stroke-dasharray="2 3" opacity="0.45"/>
          <line x1="924" y1="262" x2="924" y2="380" stroke="#E03E2D" stroke-dasharray="2 3" opacity="0.45"/>
          <text x="112" y="398" text-anchor="middle" class="dd-small">problems</text>
          <text x="303" y="398" text-anchor="middle" class="dd-small">Unstructured findings</text>
          <text x="480" y="398" text-anchor="middle" class="dd-small dd-red">HMW: an app young people like</text>
          <text x="750" y="398" text-anchor="middle" class="dd-small">Selected ideas</text>
          <text x="910" y="398" text-anchor="middle" class="dd-small dd-red">Yuet! application product</text>
        </svg>
      </div>
    `;
  }

  function renderDoubleDiamondP03(lang) {
    const isJa = lang === "ja";
    const f1 = isJa ? "言語の楽しさ" : "Joy of Language";
    const f2 = isJa ? "異文化コミュニケーション" : "Intercultural Dialogue";
    const f3 = isJa ? "多様な媒体と仕組み" : "Diverse Media & Rules";
    const f4 = isJa ? "持続性のある体験" : "Sustainable Output";
    const leftSub = isJa ? "正しい問いの設計 − 問題空間" : "Problem Space · Framing the Right Question";
    const rightSub = isJa ? "正しい解の設計 − 解空間" : "Solution Space · Designing the Right Solution";
    const pdSub = isJa ? "参加型理論" : "Participatory Theory";
    const pilotSub = isJa ? "WS試行" : "Pilot Run";

    return `
      <div class="dd-card">
        <svg class="dd-svg" viewBox="-24 0 1088 418" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project 03 Double Diamond Diagram">
          <style>
            .dd-kicker { font: 600 10.5px Inter, sans-serif; fill: #5D696B; letter-spacing: 0.06em; }
            .dd-red { fill: #E03E2D; }
            .dd-h { font: 600 11px Inter, sans-serif; fill: #1F292B; }
            .dd-sub { font: 400 10.5px "Noto Sans JP", Inter, sans-serif; fill: #5D696B; }
            .dd-mid { font: 500 11px "Noto Sans JP", Inter, sans-serif; fill: #1F292B; }
            .dd-small { font: 400 10px Inter, sans-serif; fill: #1F292B; }
            .dd-muted { font: 400 10px Inter, sans-serif; fill: #5D696B; }
          </style>
          <line x1="0" y1="24" x2="1040" y2="24" stroke="#DDE2DE"/>
          <line x1="0" y1="48" x2="1040" y2="48" stroke="#DDE2DE"/>
          <line x1="0" y1="84" x2="1040" y2="84" stroke="#DDE2DE"/>
          <text x="12" y="16" class="dd-kicker">ACTIVITY</text>
          <text x="12" y="40" class="dd-kicker">PHASE</text>
          <text x="12" y="69" class="dd-kicker dd-red">FOCUS</text>

          <text x="195" y="16" text-anchor="middle" class="dd-h">DISCOVER</text>
          <text x="195" y="40" text-anchor="middle" class="dd-sub">Research</text>
          <text x="195" y="63" text-anchor="middle" class="dd-mid">${esc(f1)}</text>
          <text x="195" y="77" text-anchor="middle" class="dd-muted">The fun of Language</text>

          <text x="410" y="16" text-anchor="middle" class="dd-h">DEFINE</text>
          <text x="410" y="40" text-anchor="middle" class="dd-sub">Synthesis</text>
          <text x="410" y="63" text-anchor="middle" class="dd-mid">${esc(f2)}</text>
          <text x="410" y="77" text-anchor="middle" class="dd-muted">cross-cultural communication</text>

          <text x="640" y="16" text-anchor="middle" class="dd-h">DEVELOP</text>
          <text x="640" y="40" text-anchor="middle" class="dd-sub">Ideation</text>
          <text x="640" y="63" text-anchor="middle" class="dd-mid">${esc(f3)}</text>
          <text x="640" y="77" text-anchor="middle" class="dd-muted">Media + format</text>

          <text x="860" y="16" text-anchor="middle" class="dd-h">DELIVER</text>
          <text x="860" y="40" text-anchor="middle" class="dd-sub">Implementation</text>
          <text x="860" y="63" text-anchor="middle" class="dd-mid">${esc(f4)}</text>
          <text x="860" y="77" text-anchor="middle" class="dd-muted">Durable output</text>

          <text x="305" y="106" text-anchor="middle" class="dd-h">DESIGNING THE RIGHT THING</text>
          <text x="305" y="120" text-anchor="middle" class="dd-sub">${esc(leftSub)}</text>
          <text x="745" y="106" text-anchor="middle" class="dd-h">DESIGNING THINGS RIGHT</text>
          <text x="745" y="120" text-anchor="middle" class="dd-sub">${esc(rightSub)}</text>

          <!-- Center link + A / B -->
          <line x1="48" y1="248" x2="96" y2="248" stroke="#1F292B" stroke-width="1"/>
          <line x1="504" y1="248" x2="554" y2="248" stroke="#1F292B" stroke-width="1"/>
          <line x1="950" y1="248" x2="992" y2="248" stroke="#E03E2D" stroke-width="1"/>

          <text x="529" y="218" text-anchor="middle" class="dd-small">Workshop pilot</text>
          <text x="529" y="232" text-anchor="middle" class="dd-muted">${esc(pilotSub)}</text>

          <circle cx="32" cy="248" r="16" fill="#FFFFFF" stroke="#1F292B" stroke-width="1.2"/>
          <text x="32" y="252" text-anchor="middle" class="dd-h">A</text>
          <text x="32" y="280" text-anchor="middle" class="dd-small">Don't know</text>
          <text x="32" y="296" text-anchor="middle" class="dd-muted">Could be fun,</text>
          <text x="32" y="309" text-anchor="middle" class="dd-muted">talk together</text>

          <circle cx="1008" cy="248" r="16" fill="#FFFFFF" stroke="#E03E2D" stroke-width="1.2"/>
          <text x="1008" y="252" text-anchor="middle" class="dd-h dd-red">B</text>
          <text x="1008" y="280" text-anchor="middle" class="dd-small">Do know</text>
          <text x="1008" y="296" text-anchor="middle" class="dd-muted">Should be</text>
          <text x="1008" y="309" text-anchor="middle" class="dd-muted">co-design WS</text>

          <!-- Left Diamond -->
          <polygon points="96,248 300,134 504,248 300,362" fill="#F7F7F3" stroke="#1F292B" stroke-width="1.2"/>
          <polygon points="164,248 228,190 292,248 228,306" fill="#FFFFFF" stroke="#5D696B" stroke-width="0.9"/>
          <line x1="228" y1="190" x2="228" y2="306" stroke="#DDE2DE" stroke-dasharray="2 2"/>
          <line x1="300" y1="134" x2="300" y2="362" stroke="#DDE2DE"/>
          <line x1="358" y1="166" x2="358" y2="330" stroke="#DDE2DE"/>
          <line x1="412" y1="196" x2="412" y2="300" stroke="#DDE2DE"/>
          <line x1="456" y1="220" x2="456" y2="276" stroke="#DDE2DE"/>

          <text x="196" y="244" text-anchor="middle" class="dd-small">'study'</text>
          <text x="196" y="258" text-anchor="middle" class="dd-small">'talking'</text>
          <text x="260" y="244" text-anchor="middle" class="dd-small">needs &amp;</text>
          <text x="260" y="258" text-anchor="middle" class="dd-small">communicate</text>

          <text x="329" y="224" text-anchor="middle" class="dd-small">workshop</text>
          <text x="329" y="237" text-anchor="middle" class="dd-small">provides</text>
          <text x="329" y="250" text-anchor="middle" class="dd-small">conversation</text>
          <text x="329" y="263" text-anchor="middle" class="dd-small">scenarios</text>

          <text x="385" y="234" text-anchor="middle" class="dd-small">Co-Design</text>
          <text x="385" y="248" text-anchor="middle" class="dd-small">— Finding</text>
          <text x="385" y="262" text-anchor="middle" class="dd-small">Fun</text>

          <text x="434" y="244" text-anchor="middle" class="dd-small">Sustain.</text>
          <text x="434" y="258" text-anchor="middle" class="dd-small">exp.</text>
          <text x="476" y="252" text-anchor="middle" class="dd-h dd-red">HMW</text>

          <text x="176" y="148" text-anchor="middle" class="dd-small">cross-culture needs talking</text>
          <text x="176" y="162" text-anchor="middle" class="dd-small">key is feeling fun and then to learn</text>
          <text x="116" y="302" text-anchor="middle" class="dd-small">PD theory</text>
          <text x="116" y="316" text-anchor="middle" class="dd-muted">${esc(pdSub)}</text>

          <!-- Right Diamond -->
          <polygon points="554,248 752,134 950,248 752,362" fill="#F7F7F3" stroke="#1F292B" stroke-width="1.2"/>
          <polygon points="612,248 668,194 724,248 668,302" fill="#FFFFFF" stroke="#5D696B" stroke-width="0.9"/>
          <line x1="668" y1="194" x2="668" y2="302" stroke="#DDE2DE" stroke-dasharray="2 2"/>
          <line x1="752" y1="134" x2="752" y2="362" stroke="#DDE2DE"/>
          <line x1="808" y1="166" x2="808" y2="330" stroke="#DDE2DE"/>
          <line x1="864" y1="198" x2="864" y2="298" stroke="#DDE2DE"/>
          <line x1="906" y1="222" x2="906" y2="274" stroke="#DDE2DE"/>

          <text x="642" y="244" text-anchor="middle" class="dd-small">New</text>
          <text x="642" y="258" text-anchor="middle" class="dd-small">media</text>
          <text x="696" y="244" text-anchor="middle" class="dd-small">Vote &amp;</text>
          <text x="696" y="258" text-anchor="middle" class="dd-small">cooperate</text>
          <text x="722" y="182" text-anchor="middle" class="dd-small">Drawing storyboards</text>
          <text x="722" y="318" text-anchor="middle" class="dd-small">Voting · Topic</text>

          <text x="780" y="236" text-anchor="middle" class="dd-small">WS</text>
          <text x="780" y="249" text-anchor="middle" class="dd-small">production</text>
          <text x="780" y="262" text-anchor="middle" class="dd-small">base novel</text>

          <text x="836" y="230" text-anchor="middle" class="dd-small">Co-creation</text>
          <text x="836" y="243" text-anchor="middle" class="dd-small">by</text>
          <text x="836" y="256" text-anchor="middle" class="dd-small">participants,</text>
          <text x="836" y="269" text-anchor="middle" class="dd-small">opinions</text>

          <text x="885" y="244" text-anchor="middle" class="dd-small">AR scene</text>
          <text x="885" y="258" text-anchor="middle" class="dd-small">creation</text>
          <text x="926" y="252" text-anchor="middle" class="dd-h dd-red">MVP</text>

          <text x="644" y="148" text-anchor="middle" class="dd-small">NFC + AR · Sustainable experience</text>
          <text x="644" y="352" text-anchor="middle" class="dd-small">Deduction board game — keep the discussion going</text>

          <line x1="0" y1="386" x2="1040" y2="386" stroke="#DDE2DE"/>
          <line x1="476" y1="262" x2="476" y2="386" stroke="#E03E2D" stroke-dasharray="2 3" opacity="0.45"/>
          <line x1="926" y1="262" x2="926" y2="386" stroke="#E03E2D" stroke-dasharray="2 3" opacity="0.45"/>
          <text x="112" y="404" text-anchor="middle" class="dd-small">question</text>
          <text x="300" y="404" text-anchor="middle" class="dd-small">Unstructured findings</text>
          <text x="476" y="404" text-anchor="middle" class="dd-small dd-red">HMW: WS + AR scene</text>
          <text x="752" y="404" text-anchor="middle" class="dd-small">Selected ideas</text>
          <text x="912" y="404" text-anchor="middle" class="dd-small dd-red">Fragments product</text>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Page Renderers
     ------------------------------------------------------------------------ */
  function renderMarker(m) {
    return `
      <aside class="section-marker">
        <span class="section-marker__num">${esc(m.num)}</span>
        <div class="section-marker__text">
          <span class="section-marker__title">${esc(m.title)}</span>
          <span class="section-marker__sub">${esc(m.sub)}</span>
        </div>
      </aside>
    `;
  }

  function renderArrowCTA(main, sub, attrs) {
    return `
      <button class="arrow-cta" type="button" ${attrs}>
        <span class="arrow-cta__circle" aria-hidden="true">&#8594;</span>
        <span class="arrow-cta__text">
          <span class="arrow-cta__main">${esc(main)}</span>
          <span class="arrow-cta__sub">${esc(sub)}</span>
        </span>
      </button>
    `;
  }

  function renderHome() {
    const d = window.PORTFOLIO_DATA[state.lang].home;
    const isJa = state.lang === "ja";
    return `
      <div class="view-enter">
        <!-- 01 / HERO -->
        <section class="hero-section" id="hero">
          <div class="hero-bg" aria-hidden="true">
            <img src="assets/hero-future.jpg" alt="">
          </div>
          <div class="hero-inner">
            <div class="hero-rail">
              ${renderMarker(d.markers.s1)}
              <nav class="hero-progress" aria-label="Section progress">
                <button type="button" data-scroll-to="why-it-matters">02</button>
                <button type="button" data-scroll-to="research-map">03</button>
                <button type="button" data-scroll-to="co-design-practice">04</button>
                <button type="button" data-scroll-to="future-vision">05</button>
              </nav>
            </div>
            <div class="hero-body">
              <div class="hero-copy">
                <img class="hero-mobile-photo" src="assets/hero-future.jpg" alt="Community and co-creation horizon view">
                <p class="hero-kicker">${esc(d.hero.kicker)}</p>
                <h1 class="hero-title">${esc(d.hero.title)}</h1>
                <p class="hero-thesis">${esc(d.hero.thesis)}</p>
                <p class="hero-desc">${esc(d.hero.desc)}</p>
                <div class="hero-cta-wrap">
                  ${renderArrowCTA(d.hero.ctaMain, d.hero.ctaSub, 'data-scroll-to="research-map"')}
                </div>
              </div>
              <div class="hero-right-notes" aria-hidden="true">
                <p class="hero-handwritten">${esc(d.hero.handwritten)}</p>
                <div class="hero-keywords">
                  ${d.hero.keywords.map((k) => `<span>${esc(k)}</span>`).join("")}
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <!-- 02 / WHY IT MATTERS -->
        <section class="section-shell" id="why-it-matters">
          ${renderMarker(d.markers.s2)}
          <div class="why-content">
            <div class="why-top">
              <div>
                <h2 class="why-question">${esc(d.why.question)}</h2>
                <div class="why-body">
                  ${d.why.body.map((p) => `<p>${esc(p)}</p>`).join("")}
                </div>
              </div>
              <div class="why-stats">
                ${d.why.stats.map((s) => `
                  <div class="stat-row">
                    <div class="stat-row__figure">
                      <span class="stat-row__value">${esc(s.value)}</span>
                      ${s.unit ? `<span class="stat-row__unit">${esc(s.unit)}</span>` : ""}
                    </div>
                    <div class="stat-row__meta">
                      <span class="stat-row__label">${esc(s.label)}</span>
                      <span class="stat-row__period">${esc(s.period)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="why-charts-wrap">
              <div class="why-charts">
                <button class="why-chart-btn" type="button" data-zoom-group="isa" data-zoom-index="0" aria-label="${esc(d.why.fig1Alt)}">
                  <img src="assets/isa-fig1-trend.png" alt="${esc(d.why.fig1Alt)}" loading="lazy">
                </button>
                <button class="why-chart-btn" type="button" data-zoom-group="isa" data-zoom-index="1" aria-label="${esc(d.why.fig2Alt)}">
                  <img src="assets/isa-fig2-nationality.png" alt="${esc(d.why.fig2Alt)}" loading="lazy">
                </button>
              </div>
              <a class="why-source" href="${esc(d.why.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.why.sourceText)}</a>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <!-- 03 / RESEARCH MAP -->
        <section class="section-shell" id="research-map">
          ${renderMarker(d.markers.s3)}
          <div class="map-content">
            <div class="map-head">
              <div>
                <h2 class="map-title">${esc(d.map.title)}</h2>
                <p class="map-desc">${esc(d.map.desc)}</p>
              </div>
              ${renderArrowCTA(d.map.ctaMain, d.map.ctaSub, 'data-route="project-03"')}
            </div>

            <div class="map-diagram">
              ${d.map.nodes.map((node, i) => `
                <button class="map-node map-node--0${i + 1} ${node.highlight ? "map-node--highlight" : ""}" type="button" data-route="${esc(node.id)}">
                  <div class="map-node__circle">
                    <span class="map-node__num">${esc(node.num)}</span>
                    <span class="map-node__title">${esc(node.title)}</span>
                    <span class="map-node__sub">${esc(node.sub)}</span>
                    <span class="map-node__hint">${isJa ? "詳細を見る →" : "Open project →"}</span>
                  </div>
                  <span class="map-node__sat">
                    <img src="${esc(node.img)}" alt="${esc(node.imgAlt)}">
                  </span>
                </button>
                ${i < 2 ? `
                  <div class="map-arrow" aria-hidden="true">
                    <svg width="42" height="16" viewBox="0 0 42 16" fill="none">
                      <path d="M1 8H39M33 2L40 8L33 14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                ` : ""}
              `).join("")}
            </div>

            <div class="map-steps">
              ${d.map.steps.map((st) => `
                <div class="map-step">
                  <span class="map-step__main">${esc(st.main)}</span>
                  <span class="map-step__sub">${esc(st.sub)}</span>
                </div>
              `).join("")}
            </div>

            <div class="map-mobile-summary">
              ${d.map.mobileSummary.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <!-- 04 / CO-DESIGN IN PRACTICE -->
        <section class="section-shell" id="co-design-practice">
          ${renderMarker(d.markers.s4)}
          <div class="practice-content">
            <div class="practice-row">
              <div>
                <h2 class="practice-big-title">${esc(d.practice.bigTitle)}</h2>
                <h3 class="practice-thesis">${esc(d.practice.wsTitle)}</h3>
                <p class="practice-body">${esc(d.practice.wsBody)}</p>
              </div>
              <figure class="practice-figure">
                <button class="practice-img-btn" type="button" data-zoom-group="practice" data-zoom-index="0" aria-label="Expand workshop record">
                  <img src="assets/practice-workshop.png" alt="${esc(d.practice.wsCaption)}" loading="lazy">
                </button>
                <figcaption class="practice-caption">${esc(d.practice.wsCaption)}</figcaption>
              </figure>
            </div>

            <div class="practice-row">
              <figure class="practice-figure">
                <button class="practice-img-btn practice-img-btn--mplus" type="button" data-zoom-group="practice" data-zoom-index="1" aria-label="Expand M+ Hong Kong photo">
                  <img src="assets/practice-mplus.jpg" alt="${esc(d.practice.mplusTitle)}" loading="lazy">
                </button>
              </figure>
              <div>
                <p class="mplus-kicker">${esc(d.practice.mplusKicker)}</p>
                <h3 class="practice-thesis">${esc(d.practice.mplusTitle)}</h3>
                <div class="practice-body">
                  ${d.practice.mplusBody.map((p) => `<p>${esc(p)}</p>`).join("")}
                </div>
                <p class="mplus-activities">${esc(d.practice.mplusActivities)}</p>
              </div>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <!-- 05 / FUTURE VISION -->
        <section class="section-shell" id="future-vision">
          ${renderMarker(d.markers.s5)}
          <div class="future-grid">
            <div class="future-photo-card">
              <img src="assets/hero-future.jpg" alt="Future vision horizon" loading="lazy">
              <span class="future-vision-overlay">${esc(d.future.visionOverlay)}</span>
            </div>
            <div>
              <h2 class="future-thesis">${esc(d.future.thesis)}</h2>
              <div class="future-body">
                ${d.future.body.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              <div class="future-cta-wrap">
                ${renderArrowCTA(d.future.ctaMain, d.future.ctaSub, 'data-route="project-03"')}
              </div>
            </div>
            <aside class="future-explorations">
              <p class="future-exp-kicker">${esc(d.future.expKicker)}</p>
              ${d.future.explorations.map((e) => `
                <div class="future-exp-item">
                  <h4>${esc(e.title)}</h4>
                  <p>${esc(e.body)}</p>
                </div>
              `).join("")}
              <p class="future-exp-note">${esc(d.future.expNote)}</p>
            </aside>
          </div>
        </section>
      </div>
    `;
  }

  function renderProject01() {
    const p = window.PORTFOLIO_DATA[state.lang].projects["project-01"];
    const barWidths = [56, 26, 66, 77];
    return `
      <div class="view-enter">
        <div class="project-banner">
          <div class="project-banner__strip project-banner__strip--p01">
            ${p.banner.map((b) => `<div class="project-banner__panel"><img src="${esc(b.src)}" alt="${esc(b.alt)}"></div>`).join("")}
          </div>
          <div class="project-banner__scrim"></div>
          <button class="project-banner__back" type="button" data-route="home">${esc(p.backLabel)}</button>
        </div>

        <header class="project-header">
          <span class="project-header__num">${esc(p.num)}</span>
          <div>
            <h1 class="project-header__title">${esc(p.title)}</h1>
            <p class="project-header__subtitle">${esc(p.subtitle)}</p>
            <div class="project-tags">
              ${p.tags.map((t) => `<span class="project-tag">${esc(t)}</span>`).join("")}
            </div>
          </div>
          <p class="project-header__summary">${esc(p.summary)}</p>
        </header>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">01</span>
            <h2 class="project-sec-aside__title">${esc(p.sec01.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec01.sub)}</p>
          </aside>
          <div class="bg-split">
            <div>
              <h3 class="sec-thesis">${esc(p.sec01.thesis)}</h3>
              <div class="sec-body">
                ${p.sec01.body.map((t) => `<p>${esc(t)}</p>`).join("")}
              </div>
            </div>
            <div class="survey-card">
              <p class="survey-card__kicker">${esc(p.sec01.surveyKicker)}</p>
              <h4 class="survey-card__title">${esc(p.sec01.surveyTitle)}</h4>
              <div class="survey-grid">
                ${p.sec01.surveyStats.map((st, idx) => `
                  <div>
                    <div class="survey-stat__val">${esc(st.value)}</div>
                    <div class="survey-stat__bar"><span style="width:${barWidths[idx]}%"></span></div>
                    <div class="survey-stat__main">${esc(st.main)}</div>
                    <div class="survey-stat__sub">${esc(st.sub)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">02</span>
            <h2 class="project-sec-aside__title">${esc(p.sec02.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec02.sub)}</p>
          </aside>
          <div class="phones-grid">
            ${p.sec02.phones.map((ph, idx) => `
              <button class="phone-card" type="button" data-zoom-group="p01-phones" data-zoom-index="${idx}">
                <div class="phone-card__stage">
                  <img src="${esc(ph.src)}" alt="${esc(ph.label)}" loading="lazy">
                </div>
                <span class="phone-card__label">${esc(ph.label)}</span>
                <span class="phone-card__sub">${esc(ph.sub)}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">03</span>
            <h2 class="project-sec-aside__title">${esc(p.sec03.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec03.sub)}</p>
          </aside>
          <div>
            ${renderDoubleDiamondP01(state.lang)}
            <div class="outcome-bottom">
              <div>
                <h3 class="sec-thesis">${esc(p.sec03.thesis)}</h3>
                <div class="sec-body"><p>${esc(p.sec03.body)}</p></div>
              </div>
              <div>
                ${renderArrowCTA(p.sec03.nextMain, p.sec03.nextSub, `data-route="${esc(p.sec03.nextRoute)}"`)}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderProject02() {
    const p = window.PORTFOLIO_DATA[state.lang].projects["project-02"];
    return `
      <div class="view-enter">
        <div class="project-banner">
          <div class="project-banner__strip project-banner__strip--p02">
            ${p.banner.map((b) => `<div class="project-banner__panel"><img src="${esc(b.src)}" alt="${esc(b.alt)}"></div>`).join("")}
          </div>
          <div class="project-banner__scrim"></div>
          <button class="project-banner__back" type="button" data-route="home">${esc(p.backLabel)}</button>
        </div>

        <header class="project-header">
          <span class="project-header__num">${esc(p.num)}</span>
          <div>
            <h1 class="project-header__title">${esc(p.title)}</h1>
            <p class="project-header__subtitle">${esc(p.subtitle)}</p>
            <div class="project-tags">
              ${p.tags.map((t) => `<span class="project-tag">${esc(t)}</span>`).join("")}
            </div>
          </div>
          <p class="project-header__summary">${esc(p.summary)}</p>
        </header>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">01</span>
            <h2 class="project-sec-aside__title">${esc(p.sec01.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec01.sub)}</p>
          </aside>
          <div class="bg-split">
            <div>
              <h3 class="sec-thesis">${esc(p.sec01.thesis)}</h3>
              <div class="sec-body">
                ${p.sec01.body.map((t) => `<p>${esc(t)}</p>`).join("")}
              </div>
            </div>
            <div class="undraw-wrap">
              <img src="${esc(p.sec01.illustration)}" alt="${esc(p.sec01.illustrationAlt)}">
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">02</span>
            <h2 class="project-sec-aside__title">${esc(p.sec02.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec02.sub)}</p>
          </aside>
          <div class="phones-grid">
            ${p.sec02.phones.map((ph, idx) => `
              <button class="phone-card" type="button" data-zoom-group="p02-phones" data-zoom-index="${idx}">
                <div class="phone-card__stage">
                  <img src="${esc(ph.src)}" alt="${esc(ph.label)}" loading="lazy">
                </div>
                <span class="phone-card__label">${esc(ph.label)}</span>
                <span class="phone-card__sub">${esc(ph.sub)}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">03</span>
            <h2 class="project-sec-aside__title">${esc(p.sec03.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec03.sub)}</p>
          </aside>
          <div class="outcome-photo-split">
            <button class="outcome-photo-btn" type="button" data-zoom-group="p02-outcome" data-zoom-index="0" aria-label="Expand NFC prototype photo">
              <img src="${esc(p.sec03.photo)}" alt="${esc(p.sec03.photoAlt)}" loading="lazy">
            </button>
            <div>
              <h3 class="sec-thesis">${esc(p.sec03.thesis)}</h3>
              <div class="sec-body">
                ${p.sec03.body.map((t) => `<p>${esc(t)}</p>`).join("")}
              </div>
              <div class="future-cta-wrap">
                ${renderArrowCTA(p.sec03.nextMain, p.sec03.nextSub, `data-route="${esc(p.sec03.nextRoute)}"`)}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderProject03() {
    const p = window.PORTFOLIO_DATA[state.lang].projects["project-03"];
    const bs = p.sec01.brainstorm;

    function renderOverlayHtml(card) {
      if (card.overlayMode === "voice-card") {
        return `
          <div class="annotated-stage annotated-stage--voice" data-zoom-group="p03-process" data-zoom-index="3">
            <span class="stage-pill">${esc(card.pill)}</span>
            <img src="${esc(card.src)}" alt="${esc(card.step)}" loading="lazy">
            <div class="voice-finding-box">
              <p class="annotated-caption__main">${esc(card.findingJp)}</p>
              <p class="annotated-caption__sub">${esc(card.findingEn)}</p>
            </div>
          </div>
        `;
      }
      const modeClass =
        card.overlayMode === "right-stack" ? "overlay-stack--right-col" :
        card.overlayMode === "right-box" ? "overlay-stack--right-box" :
        "overlay-stack--bottom-bar";
      const idx = p.sec02.cards.indexOf(card);
      return `
        <div class="annotated-stage" data-zoom-group="p03-process" data-zoom-index="${idx}">
          <span class="stage-pill">${esc(card.pill)}</span>
          <img src="${esc(card.src)}" alt="${esc(card.step)}" loading="lazy">
          <div class="overlay-stack ${modeClass}">
            ${card.overlays.map((o) => `
              <div class="tr-chip">
                <div class="tr-chip__title">${esc(o.title)}</div>
                <div class="tr-chip__en">${esc(o.en)}</div>
                <div class="tr-chip__jp">${esc(o.jp)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="view-enter">
        <div class="project-banner">
          <div class="project-banner__strip project-banner__strip--p03">
            ${p.banner.map((b) => `<div class="project-banner__panel"><img src="${esc(b.src)}" alt="${esc(b.alt)}"></div>`).join("")}
          </div>
          <button class="project-banner__back" type="button" data-route="home">${esc(p.backLabel)}</button>
          <span class="project-banner__credit">${esc(p.bannerCredit)}</span>
        </div>

        <header class="project-header">
          <span class="project-header__num">${esc(p.num)}</span>
          <div>
            <h1 class="project-header__title">${esc(p.title)}</h1>
            <p class="project-header__subtitle">${esc(p.subtitle)}</p>
            <div class="project-tags">
              ${p.tags.map((t) => `<span class="project-tag">${esc(t)}</span>`).join("")}
            </div>
          </div>
          <p class="project-header__summary">${esc(p.summary)}</p>
        </header>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">01</span>
            <h2 class="project-sec-aside__title">${esc(p.sec01.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec01.sub)}</p>
          </aside>
          <div class="bg-split">
            <div>
              <h3 class="sec-thesis">${esc(p.sec01.thesis)}</h3>
              <div class="sec-body">
                ${p.sec01.body.map((t) => `<p>${esc(t)}</p>`).join("")}
              </div>
            </div>
            <div class="annotated-card">
              <div class="annotated-stage annotated-stage--brainstorm" data-zoom-group="p03-brainstorm" data-zoom-index="0">
                <span class="stage-pill">${esc(bs.pill)}</span>
                <img src="${esc(bs.src)}" alt="${esc(bs.pill)}" loading="lazy">
                <div class="overlay-stack overlay-stack--bottom-two">
                  ${bs.overlays.map((o) => `
                    <div class="tr-chip">
                      <div class="tr-chip__title">${esc(o.title)}</div>
                      <div class="tr-chip__en">${esc(o.en)}</div>
                      <div class="tr-chip__jp">${esc(o.jp)}</div>
                    </div>
                  `).join("")}
                </div>
              </div>
              <div class="annotated-caption">
                <p class="annotated-caption__main">${esc(bs.captionJp)}</p>
                <p class="annotated-caption__sub">${esc(bs.captionEn)}</p>
              </div>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">02</span>
            <h2 class="project-sec-aside__title">${esc(p.sec02.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec02.sub)}</p>
          </aside>
          <div>
            <div class="p03-process-grid">
              ${p.sec02.cards.map((card) => `
                <article>
                  <div class="annotated-card">${renderOverlayHtml(card)}</div>
                  <div class="p03-process-card__copy">
                    <h3 class="p03-process-card__step">${esc(card.step)}</h3>
                    <p class="p03-process-card__en">${esc(card.enTitle)}</p>
                    <p class="p03-process-card__desc">${esc(card.desc)}</p>
                  </div>
                </article>
              `).join("")}
            </div>

            <div class="archive-wall">
              <div class="archive-wall__head">
                <div>
                  <h3 class="archive-wall__title">${esc(p.sec02.archiveTitle)}</h3>
                  <p class="archive-wall__sub">${esc(p.sec02.archiveSub)}</p>
                </div>
                <div class="pen-legend" aria-label="4 color-coded participant pens">
                  <span class="pen-dot"><i style="background:#D94A38"></i>Red</span>
                  <span class="pen-dot"><i style="background:#3B6FD4"></i>Blue</span>
                  <span class="pen-dot"><i style="background:#2A9D68"></i>Green</span>
                  <span class="pen-dot"><i style="background:#8D52C4"></i>Purple</span>
                </div>
              </div>
              <div class="sketches-grid">
                ${p.sec02.sketches.map((sk, idx) => `
                  <button class="sketch-card" type="button" data-zoom-group="p03-sketches" data-zoom-index="${idx}">
                    <img class="sketch-card__img" src="${esc(sk.src)}" alt="${esc(sk.title)}" loading="lazy">
                    <span class="sketch-card__title">${esc(sk.title)}</span>
                    <span class="sketch-card__sub">${esc(sk.sub)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <hr class="editorial-rule">

        <section class="project-section">
          <aside class="project-sec-aside">
            <span class="project-sec-aside__num">03</span>
            <h2 class="project-sec-aside__title">${esc(p.sec03.title)}</h2>
            <p class="project-sec-aside__sub">${esc(p.sec03.sub)}</p>
          </aside>
          <div>
            ${renderDoubleDiamondP03(state.lang)}
            <div class="outcome-bottom">
              <div>
                <h3 class="sec-thesis">${esc(p.sec03.thesis)}</h3>
                <div class="sec-body">
                  ${p.sec03.body.map((t) => `<p>${esc(t)}</p>`).join("")}
                </div>
              </div>
              <div>
                ${renderArrowCTA(p.sec03.nextMain, p.sec03.nextSub, `data-route="${esc(p.sec03.nextRoute)}"`)}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Lightbox Gallery Data Lookup & Controls
     ------------------------------------------------------------------------ */
  function getGallery(group) {
    const dict = window.PORTFOLIO_DATA[state.lang];
    if (group === "isa") {
      return [
        { src: "assets/isa-fig1-trend.png", title: dict.home.why.fig1Alt, caption: dict.home.why.sourceText },
        { src: "assets/isa-fig2-nationality.png", title: dict.home.why.fig2Alt, caption: dict.home.why.sourceText }
      ];
    }
    if (group === "practice") {
      return [
        { src: "assets/practice-workshop.png", title: dict.home.practice.wsTitle, caption: dict.home.practice.wsCaption },
        { src: "assets/practice-mplus.jpg", title: dict.home.practice.mplusTitle, caption: dict.home.practice.mplusKicker }
      ];
    }
    if (group === "p01-phones") {
      return dict.projects["project-01"].sec02.phones.map((ph) => ({ src: ph.src, title: ph.label, caption: ph.sub }));
    }
    if (group === "p02-phones") {
      return dict.projects["project-02"].sec02.phones.map((ph) => ({ src: ph.src, title: ph.label, caption: ph.sub }));
    }
    if (group === "p02-outcome") {
      const o = dict.projects["project-02"].sec03;
      return [{ src: o.photo, title: o.thesis.replace(/\n/g, " "), caption: o.photoAlt }];
    }
    if (group === "p03-brainstorm") {
      const b = dict.projects["project-03"].sec01.brainstorm;
      return [{ src: b.src, title: b.pill, caption: b.captionJp + " — " + b.captionEn }];
    }
    if (group === "p03-process") {
      return dict.projects["project-03"].sec02.cards.map((c) => ({ src: c.src, title: c.step, caption: c.desc }));
    }
    if (group === "p03-sketches") {
      return dict.projects["project-03"].sec02.sketches.map((sk) => ({ src: sk.src, title: sk.title, caption: sk.sub }));
    }
    if (group === "cv-cert" && dict.cv && dict.cv.cert) {
      return [{ src: dict.cv.cert.src, title: dict.cv.cert.title, caption: dict.cv.cert.caption }];
    }
    return [];
  }

  function renderLightboxSlide() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lightboxEl.querySelector("[data-lightbox-img]").src = item.src;
    lightboxEl.querySelector("[data-lightbox-img]").alt = item.title;
    lightboxEl.querySelector("[data-lightbox-title]").textContent = item.title;
    lightboxEl.querySelector("[data-lightbox-caption]").textContent = item.caption;
    lightboxEl.querySelector("[data-lightbox-counter]").textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
    const single = state.lightboxItems.length <= 1;
    lightboxEl.querySelector("[data-lightbox-prev]").classList.toggle("is-hidden", single);
    lightboxEl.querySelector("[data-lightbox-next]").classList.toggle("is-hidden", single);
  }

  function openLightbox(group, index) {
    const items = getGallery(group);
    if (!items.length) return;
    state.lightboxItems = items;
    state.lightboxIndex = Math.max(0, Math.min(index, items.length - 1));
    renderLightboxSlide();
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    if (!cvModalEl.classList.contains("is-open") && !menuEl.classList.contains("is-open")) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ------------------------------------------------------------------------
     CV Modal & Mobile Menu
     ------------------------------------------------------------------------ */
  function renderCVRowValue(r) {
    if (r.isEmail) {
      return `<button class="cv-email-btn" type="button" data-copy-email="${esc(r.value)}">${esc(r.value)}</button>`;
    }
    if (r.value.includes("{JLPT_N1}")) {
      const btn = `<button class="cv-cert-trigger" type="button" data-zoom-group="cv-cert" data-zoom-index="0" title="${esc(r.certHint || "Certificate")}">${esc(r.certLabel || "JLPT N1")}<span class="cv-cert-trigger__badge">${esc(r.certHint || "Certificate")} ↗</span></button>`;
      return esc(r.value).replace("{JLPT_N1}", btn);
    }
    return esc(r.value);
  }

  function openCV() {
    const cv = window.PORTFOLIO_DATA[state.lang].cv;
    cvModalEl.querySelector("[data-cv-kicker]").textContent = cv.kicker;
    cvModalEl.querySelector("[data-cv-body]").innerHTML = `
      <p class="cv-summary">${esc(cv.summary)}</p>
      <dl class="cv-list">
        ${cv.rows.map((r) => `<div class="cv-row"><dt>${esc(r.label)}</dt><dd>${renderCVRowValue(r)}</dd></div>`).join("")}
      </dl>
    `;
    cvModalEl.classList.add("is-open");
    cvModalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeCV() {
    cvModalEl.classList.remove("is-open");
    cvModalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function openMenu() {
    menuEl.classList.add("is-open");
    menuEl.setAttribute("aria-hidden", "false");
    menuOpenBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    menuCloseBtn.focus();
  }

  function closeMenu() {
    menuEl.classList.remove("is-open");
    menuEl.setAttribute("aria-hidden", "true");
    menuOpenBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  /* ------------------------------------------------------------------------
     Render & Routing Engine
     ------------------------------------------------------------------------ */
  function render(preserveScroll) {
    const prevY = window.scrollY;
    syncLocaleUI();

    if (state.route === "project-01") app.innerHTML = renderProject01();
    else if (state.route === "project-02") app.innerHTML = renderProject02();
    else if (state.route === "project-03") app.innerHTML = renderProject03();
    else app.innerHTML = renderHome();

    if (preserveScroll) {
      window.scrollTo({ top: prevY, behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    updateHeaderHeroMode();
  }

  function navigateTo(route, scrollToId) {
    const hashMap = {
      home: "#/",
      "project-01": "#/project/01",
      "project-02": "#/project/02",
      "project-03": "#/project/03"
    };
    const nextHash = hashMap[route] || "#/";
    const routeChanged = state.route !== route;
    state.route = route;
    if (window.location.hash !== nextHash) {
      history.pushState(null, "", nextHash);
    }
    if (routeChanged) {
      render(false);
    }
    if (scrollToId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollToId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function toggleLocale() {
    state.lang = state.lang === "ja" ? "en" : "ja";
    localStorage.setItem("lw_portfolio_lang", state.lang);
    render(true);
    if (cvModalEl.classList.contains("is-open")) openCV();
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const localeBtn = e.target.closest("[data-locale-toggle]");
    if (localeBtn) {
      e.preventDefault();
      toggleLocale();
      return;
    }

    const cvOpen = e.target.closest("[data-open-cv]");
    if (cvOpen) {
      e.preventDefault();
      closeMenu();
      openCV();
      return;
    }

    if (e.target.closest("[data-cv-close]")) {
      closeCV();
      return;
    }

    if (e.target.closest("[data-lightbox-close]")) {
      closeLightbox();
      return;
    }
    if (e.target.closest("[data-lightbox-prev]")) {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      renderLightboxSlide();
      return;
    }
    if (e.target.closest("[data-lightbox-next]")) {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
      renderLightboxSlide();
      return;
    }

    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      const email = copyBtn.getAttribute("data-copy-email");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      showToast(window.PORTFOLIO_DATA[state.lang].meta.copiedToast);
      return;
    }

    const menuLink = e.target.closest("[data-menu-close-link]");
    if (menuLink) closeMenu();

    const navTarget = e.target.closest("[data-nav-target]");
    if (navTarget) {
      e.preventDefault();
      const targetId = navTarget.getAttribute("data-nav-target");
      if (targetId === "site-footer") {
        document.getElementById("site-footer")?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigateTo("home", targetId);
      }
      return;
    }

    const scrollBtn = e.target.closest("[data-scroll-to]");
    if (scrollBtn) {
      e.preventDefault();
      const el = document.getElementById(scrollBtn.getAttribute("data-scroll-to"));
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      e.preventDefault();
      navigateTo(routeEl.getAttribute("data-route"));
      return;
    }

    const zoomEl = e.target.closest("[data-zoom-group]");
    if (zoomEl) {
      const group = zoomEl.getAttribute("data-zoom-group");
      const idx = parseInt(zoomEl.getAttribute("data-zoom-index") || "0", 10);
      openLightbox(group, idx);
    }
  });

  menuOpenBtn.addEventListener("click", openMenu);
  menuCloseBtn.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxEl.classList.contains("is-open")) closeLightbox();
      else if (cvModalEl.classList.contains("is-open")) closeCV();
      else if (menuEl.classList.contains("is-open")) closeMenu();
    } else if (lightboxEl.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
        renderLightboxSlide();
      } else if (e.key === "ArrowRight") {
        state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
        renderLightboxSlide();
      }
    }
  });

  window.addEventListener("hashchange", () => {
    const r = parseRouteFromHash();
    if (r !== state.route) {
      state.route = r;
      render(false);
    }
  });
  window.addEventListener("scroll", updateHeaderHeroMode, { passive: true });
  window.addEventListener("resize", updateHeaderHeroMode, { passive: true });

  // Initial Boot
  state.route = parseRouteFromHash();
  render(false);
})();
