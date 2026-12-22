(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ], esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c])), norm = s => String(s).normalize("NFKC").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), squash = s => norm(s).replace(/[\s\p{P}\p{S}]/gu, ""), LANGS = {
    pt: [ "Português", "pt-BR" ],
    en: [ "English", "en" ],
    ja: [ "日本語", "ja" ],
    ko: [ "한국어", "ko" ]
  }, UI = {
    pt: {
      listening: "escuta",
      music: "discoteca",
      coffee: "balcão",
      places: "lugares",
      journal: "notas",
      conversations: "palco",
      about: "sobre",
      home: "capa",
      diary: "Diário de cafés",
      inIssue: "nesta edição",
      counterDeck: "O café que eu faço em casa e o que provo por aí.",
      entriesN: "{n} anotações",
      rate: "Minha nota para este café",
      rateSr: "{n} de 10",
      rateLater: "Dei a nota depois.",
      onPage: "No papel: “{x}”",
      seePage: "Ver a página inteira",
      readEntry: "Ler a anotação",
      backEntry: "Voltar à anotação",
      tx: "Transcrição original",
      txNote: "Em inglês, do jeito que escrevi. [Entre colchetes]: desenho ou trecho difícil de ler.",
      prev: "Anterior",
      next: "Próxima",
      place: "lugar",
      method: "método",
      hadHere: "O que tomei aqui",
      fromCounter: "Do balcão",
      v60out: "V60 que provei por aí",
      imgErr: "A imagem não abriu. O texto continua aqui.",
      noTr: "",
      zoomIn: "Aumentar zoom",
      zoomOut: "Diminuir zoom",
      zoomFit: "ajustar",
      zoomBar: "Zoom do manuscrito",
      zoomHint: "teclado: + − 0 · setas rolam · Esc volta",
      pageImg: "{x}, página do caderno. Use + e − para zoom.",
      search: "buscar",
      contents: "sumário",
      skip: "Pular para o conteúdo",
      navMain: "Principal",
      lang: "Idioma",
      plPlay: "tocar no {p}",
      plVia: "tocando pelo {p}",
      plMin: "Recolher player",
      plOpen: "Abrir player",
      plClose: "Fechar o player",
      soon: "em breve"
    },
    en: {
      listening: "Listening Room",
      music: "Music Archive",
      coffee: "Coffee Counter",
      places: "Places",
      journal: "Field Notes",
      conversations: "The Stage",
      about: "About",
      home: "Cover",
      diary: "Coffee Diaries",
      inIssue: "in this issue",
      counterDeck: "The coffee I make at home and the coffee I try elsewhere.",
      entriesN: "{n} entries",
      rate: "My rating for this coffee",
      rateSr: "{n} out of 10",
      rateLater: "I added the rating later.",
      onPage: "On the page: “{x}”",
      seePage: "See the full page",
      readEntry: "Read the entry",
      backEntry: "Back to the entry",
      tx: "Original transcript",
      txNote: "Exactly as I wrote it. [In brackets]: a drawing or something hard to read.",
      prev: "Previous",
      next: "Next",
      place: "place",
      method: "method",
      hadHere: "What I had here",
      fromCounter: "From the counter",
      v60out: "V60s I’ve tried elsewhere",
      imgErr: "The image didn’t load. The text is still here.",
      noTr: "Text in Portuguese",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomFit: "fit",
      zoomBar: "Notebook page zoom",
      zoomHint: "keys: + − 0 · arrows scroll · Esc goes back",
      pageImg: "{x}, notebook page. Use + and − to zoom.",
      search: "search",
      contents: "contents",
      skip: "Skip to content",
      navMain: "Main",
      lang: "Language",
      plPlay: "play on {p}",
      plVia: "playing via {p}",
      plMin: "Minimize player",
      plOpen: "Open player",
      plClose: "Close player",
      soon: "coming soon",
      fb: null
    },
    ja: {
      listening: "試聴室",
      music: "レコード",
      coffee: "カウンター",
      places: "場所",
      journal: "ノート",
      conversations: "ステージ",
      about: "概要",
      home: "表紙",
      diary: "コーヒー日記",
      inIssue: "この号の内容",
      counterDeck: "家で淹れるコーヒーと、外で飲んだコーヒー。",
      entriesN: "日記{n}本",
      rate: "この一杯の評価",
      rateSr: "10点中{n}点",
      rateLater: "点数はあとでつけました。",
      onPage: "ページの書き込み：「{x}」",
      seePage: "ページ全体を見る",
      readEntry: "日記を読む",
      backEntry: "日記に戻る",
      tx: "原文の書き起こし",
      txNote: "英語で書いたそのままの文章です。[角括弧]は絵、または読みにくい箇所。",
      prev: "前へ",
      next: "次へ",
      place: "場所",
      method: "淹れ方",
      hadHere: "ここで飲んだもの",
      fromCounter: "カウンターから",
      v60out: "外で飲んだV60",
      imgErr: "画像を読み込めませんでした。本文はこのまま読めます。",
      noTr: "本文はポルトガル語です",
      zoomIn: "拡大",
      zoomOut: "縮小",
      zoomFit: "全体表示",
      zoomBar: "ページのズーム",
      zoomHint: "キー: + − 0 · 矢印でスクロール · Escで戻る",
      pageImg: "{x}、ノートのページ。+と−で拡大・縮小。",
      search: "検索",
      contents: "目次",
      skip: "本文へスキップ",
      navMain: "メイン",
      lang: "言語",
      plPlay: "{p}で再生",
      plVia: "{p}で再生中",
      plMin: "プレーヤーをたたむ",
      plOpen: "プレーヤーを開く",
      plClose: "プレーヤーを閉じる",
      soon: "近日公開",
      fb: [ "翻訳は下書き。", "ネイティブによる校閲はまだです。人名、レコード名、手書きノートは原文のままです。" ]
    },
    ko: {
      listening: "청음실",
      music: "음반",
      coffee: "카운터",
      places: "장소",
      journal: "노트",
      conversations: "무대",
      about: "소개",
      home: "표지",
      diary: "커피 일기",
      inIssue: "이번 호",
      counterDeck: "집에서 내리는 커피와 밖에서 마신 커피.",
      entriesN: "일기 {n}편",
      rate: "이 커피에 준 점수",
      rateSr: "10점 만점에 {n}점",
      rateLater: "점수는 나중에 매겼어요.",
      onPage: "종이에 적은 말: “{x}”",
      seePage: "전체 페이지 보기",
      readEntry: "일기 읽기",
      backEntry: "일기로 돌아가기",
      tx: "원문 그대로 읽기",
      txNote: "영어로 쓴 그대로입니다. [대괄호]는 그림이나 읽기 어려운 부분입니다.",
      prev: "이전",
      next: "다음",
      place: "장소",
      method: "추출법",
      hadHere: "여기서 마신 것",
      fromCounter: "카운터에서",
      v60out: "밖에서 마신 V60",
      imgErr: "이미지를 불러오지 못했어요. 글은 그대로 읽을 수 있어요.",
      noTr: "본문은 포르투갈어입니다",
      zoomIn: "확대",
      zoomOut: "축소",
      zoomFit: "맞춤",
      zoomBar: "페이지 확대/축소",
      zoomHint: "키: + − 0 · 화살표로 스크롤 · Esc로 돌아가기",
      pageImg: "{x}, 노트 페이지. +와 −로 확대·축소.",
      search: "검색",
      contents: "목차",
      skip: "본문으로 건너뛰기",
      navMain: "메인",
      lang: "언어",
      plPlay: "{p}에서 재생",
      plVia: "{p}에서 재생 중",
      plMin: "플레이어 접기",
      plOpen: "플레이어 열기",
      plClose: "플레이어 닫기",
      soon: "곧 공개",
      fb: [ "번역 초안입니다.", "아직 원어민 검토를 거치지 않았습니다. 이름, 음반 제목, 손글씨 노트는 원문 그대로 두었습니다." ]
    }
  }, SECTIONS = [ [ "", "home", "01" ], [ "listening", "listening", "04" ], [ "music", "music", "10" ], [ "coffee", "coffee", "16" ], [ "places", "places", "20" ], [ "journal", "journal", "26" ], [ "conversations", "conversations", "32" ], [ "about", "about", "36" ] ];
  let lang = "pt";
  const t = k => UI[lang] && UI[lang][k] || UI.pt[k], L = o => o && (o[lang] || o.pt) || "", href = path => `#/${lang}/${path}`, REGION = {
    BR: "BR",
    JP: "JP",
    INT: "UA"
  }, I18N = window.CRR_I18N || {};
  function trLookup(k) {
    const D = I18N[lang];
    if (!D || !k) return null;
    if (Object.prototype.hasOwnProperty.call(D.map, k)) return D.map[k];
    for (const [re, out] of D.re || []) {
      const m = k.match(re);
      if (m) return out.replace(/\$(\d)/g, (_, i) => trLookup(m[i]) ?? m[i]);
    }
    if (k.includes(" · ") && !k.includes("<")) {
      let hit = !1;
      const out = k.split(" · ").map(seg => {
        const v = Object.prototype.hasOwnProperty.call(D.map, seg) ? D.map[seg] : null;
        return null != v ? (hit = !0, v) : seg;
      }).join(" · ");
      if (hit) return out;
    }
    return null;
  }
  const ORIG = new Map, hasText = el => [ ...el.childNodes ].some(n => 3 === n.nodeType && n.textContent.trim());
  function translate(root) {
    if ("pt" === lang || !I18N[lang] || !root || 1 !== root.nodeType) return;
    const tag = LANGS[lang][1];
    !function walk(el) {
      if (1 !== el.nodeType || /^(SCRIPT|STYLE|TEXTAREA)$/.test(el.tagName)) return;
      const own = el.getAttribute("lang");
      if (!own || /^pt/.test(own) || el.hasAttribute("data-tr")) {
        for (const at of [ "alt", "aria-label", "title", "placeholder" ]) {
          const v = el.getAttribute(at);
          if (!v) continue;
          const o = trLookup(v);
          if (null != o && o !== v) {
            const r = ORIG.get(el) || {
              attrs: {}
            };
            at in r.attrs || (r.attrs[at] = v), ORIG.set(el, r), el.setAttribute(at, o);
          }
        }
        if (!el.hasAttribute("data-tr") && "INPUT" !== el.tagName) {
          if ("text" === el.localName && el.closest("svg")) {
            const o = trLookup(el.textContent.trim());
            if (null != o) {
              const r = ORIG.get(el) || {
                attrs: {}
              };
              r.html ??= el.innerHTML, ORIG.set(el, r), el.textContent = o;
            }
            return;
          }
          if (hasText(el) && el.querySelector("input, select, textarea, button")) for (const tn of el.childNodes) {
            if (3 !== tn.nodeType || !tn.textContent.trim()) continue;
            const o = trLookup(tn.textContent.trim());
            if (null != o) {
              const r = ORIG.get(tn) || {
                attrs: {}
              };
              r.text ??= tn.textContent, ORIG.set(tn, r), tn.textContent = tn.textContent.replace(tn.textContent.trim(), o);
            }
          } else if (hasText(el)) {
            const o = trLookup(el.innerHTML.replace(/\s+/g, " ").trim().replace(/#\/(pt|en|ja|ko)\//g, "#/@/"));
            if (null != o) {
              const r = ORIG.get(el) || {
                attrs: {}
              };
              return r.html ??= el.innerHTML, r.lang ??= own, ORIG.set(el, r), el.innerHTML = o.replace(/#\/@\//g, `#/${lang}/`), 
              el.setAttribute("lang", tag), void el.setAttribute("data-tr", "");
            }
          }
          [ ...el.children ].forEach(walk);
        }
      }
    }(root), mo.takeRecords();
  }
  const mo = new MutationObserver(recs => {
    if ("pt" !== lang) for (const r of recs) {
      const tgt = 1 === r.target.nodeType ? r.target : r.target.parentElement;
      if (tgt && tgt.hasAttribute("data-tr")) {
        const o = ORIG.get(tgt);
        tgt.removeAttribute("data-tr"), o && (null == o.lang ? tgt.removeAttribute("lang") : tgt.setAttribute("lang", o.lang), 
        ORIG.delete(tgt));
      }
      tgt && translate(tgt);
    }
  }), PK = "#ff48b0", BL = "#3255a4", PA = "#fbfaf6", {cover: cover} = window.CRR_ART, NOTE = id => CRR.notes.find(n => n.id === id), txHTML = n => esc(n.transcript).replace(/\[[^\]]+\]/g, m => `<mark>${m}</mark>`).replace(/⚠[^\n]+/g, m => `<mark>${m}</mark>`), folio = (n, label) => `<p class="folio"><b>${n}</b><span>${label}</span></p>`, crumbs = (...xs) => `<p class="crumbs">${xs.map(([l, p]) => null != p ? `<a href="${href(p)}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`).join(" / ")}</p>`, embedOf = u => {
    let m;
    return u ? (m = u.match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?(playlist|album)\/(\w+)/)) ? {
      prov: "Spotify",
      src: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0`,
      h: 152
    } : (m = u.match(/[?&]list=([\w-]+)/)) ? {
      prov: "YouTube",
      src: `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}`,
      h: 200
    } : null : null;
  }, playBtn = (m, i) => embedOf(m.embed) ? `<button class="btn btn--pink" data-load="${i}" aria-pressed="false">${t("plPlay").replace("{p}", embedOf(m.embed).prov)}</button>` : `<span class="soon">${t("soon")}</span>`, anyEmbed = () => CRR.mixtapes.some(m => embedOf(m.embed)), tag = () => LANGS[lang][1], T = (k, x) => `<span lang="${tag()}">${esc(null == x ? t(k) : t(k).replace(/\{\w\}/, x))}</span>`, has = o => !!(o && o[lang] && o[lang].length), LL = (o, el, attrs = "") => (Array.isArray(o.pt) ? L(o) : [ L(o) ]).map(x => `<${el} lang="${has(o) ? tag() : "pt-BR"}"${attrs}>${esc(x)}</${el}>`).join(""), DIARY = () => CRR.diary.entries.filter(d => !d.status || "public" === d.status || !1).sort((a, b) => a.order - b.order), diaryBy = s => DIARY().find(d => d.slug === s), dhref = d => href("coffee/diaries/" + d.slug), dcut = (d, use, cls) => {
    const c = (d.details || []).find(x => x.use === use);
    return c ? `<img class="${cls}" src="${d.image.src.replace(/\.\w+$/, `-${use}.webp`)}" width="${c.w}" height="${c.h}" alt="" loading="lazy" data-dcut>` : "";
  }, dpage = (d, attrs = "") => `<img src="${d.image.src}" width="${d.image.w}" height="${d.image.h}" alt="${esc(L(d.image.alt))}" lang="${has(d.image.alt) ? tag() : "pt-BR"}" data-dpage ${attrs}>`, dhouse = d => `<span translate="no" lang="en">${esc(d.house)}</span>`, dlist = (ds, house = !0) => `<ul class="dl">${ds.map(d => `<li><a class="dl__a" href="${dhref(d)}"><span class="dl__pic">${dcut(d, "index", "dl__img")}</span><span class="dl__t">${LL(d.title, "b")}${house ? `<span class="dl__h">${dhouse(d)}</span>` : ""}${LL(d.line, "span", ' class="dl__l"')}</span></a></li>`).join("")}</ul>`, placeImg = (p, k = 0) => p.photos && p.photos[k], pbyslug = s => CRR.places.find(p => p.slug === s), P = {}, COVER_NOTES = [ "NOTE-001", "NOTE-002", "NOTE-003" ];
  P.home = () => {
    const b = pbyslug("brothers-cafe");
    return `\n    <header class="cover" aria-labelledby="mast">\n      <div class="cover__top"><span>The Coffee &amp; Record Room</span><span class="cover__sig"><span lang="ja" class="hand-ja">珈琲と音楽</span> <span lang="ko" class="hand-ko">커피와 음악</span></span><span>Nº 01 · Dez. 2026 · Grátis (sempre)</span></div>\n      <h1 class="mast" id="mast" aria-label="Still Brewing — número 01"><span>Still</span><span>Brewing</span></h1>\n      <figure class="cover__photo"><img src="${pbyslug("hm-food-cafe").photos[0][0]}" width="878" height="878" alt="Tonny toma café numa mesa de calçada, de gorro cinza e fones no pescoço, atrás de uma vidraça com reflexos da rua.">\n        <figcaption>Na capa: eu, no HM Food Café, na República. O café fechou; a foto ficou. </figcaption></figure>\n      <a class="cover__tab" href="#nesta-edicao" data-anchor>${T("inIssue")}<span aria-hidden="true"> ↓</span></a>\n      <div class="hook">\n        <p class="hook__h"${"en" === lang ? ' lang="en"' : ""}>${"en" === lang ? "I came here for the jazz. <em>Things escalated.</em>" : "Vim pelo jazz. <em>A situação saiu um pouco do controle.</em>"}</p>\n        <nav class="lines" id="nesta-edicao" aria-label="Nesta edição">\n          <a class="line" href="${href("journal/fnt-001")}"><span>Como um canal coreano me fez redescobrir o Brasil</span><i>p. 27</i></a>\n          <a class="line" href="${href("listening")}"><span>Quatro mixtapes, do primeiro café à meia-noite</span><i>p. 04</i></a>\n          <a class="line" href="${href("music/artists/hermeto-pascoal")}"><span>Hermeto Pascoal, o bruxo dos sons</span><i>p. 12</i></a>\n          <a class="line" href="${href("places")}"><span>Os cafés por onde andei</span><i>p. 20</i></a>\n          <a class="line" href="${href("coffee/diaries")}">${LL(CRR.diary.opening, "span")}<i>p. 16</i></a>\n          <a class="line" href="${href("journal")}"><span>Coisas que anotei antes de esquecer</span><i>p. 26</i></a>\n        </nav>\n      </div>\n      <p class="sticker" style="--r:-11deg">café, discos, lugares e outras distrações bonitas<small>— desde o Nº 01</small></p>\n      <div class="barcode" aria-hidden="true"><span></span><b>R$ 0,00 · 01</b></div>\n    </header>\n\n    <section class="origin" aria-labelledby="origin-h">\n      <figure class="fig fig--shadow fig--tilt"><img src="${b.photos[0][0]}" width="659" height="878" alt="${esc(b.photos[0][1])}"><figcaption>Brothers Café: café, tablet e caderno aberto.</figcaption></figure>\n      <div>\n        <p class="origin__k">O que é isto</p>\n        <h2 class="d-l" id="origin-h"${"en" === lang ? ' lang="en"' : ""}>${"en" === lang ? "An independent archive of coffee, records, places and other beautiful distractions." : "Um arquivo independente de café, discos, lugares e outras distrações bonitas."}</h2>\n        <div class="prose" lang="${LANGS[lang][1]}">${[].concat(L(CRR.copy.intro)).map(p => `<p>${esc(p)}</p>`).join("")}</div>\n        <p><a class="btn" href="${href("about")}">quem escreve →</a></p>\n      </div>\n    </section>\n\n    <section class="sec on-blue" aria-labelledby="fitas-h">\n      ${folio("04", "sala de escuta")}\n      <h2 class="d-xl" id="fitas-h" style="margin-top:24px">Quatro mixtapes, quatro momentos</h2>\n      <p class="deck">Uma para o primeiro café, uma para dia de chuva, uma para depois da meia-noite e uma para domingo.${anyEmbed() ? "" : " Chegam em breve."}</p>\n      <ul class="strip">${CRR.mixtapes.map((m, i) => `<li><a href="${href("listening/mixtapes/" + m.slug)}"><div style="--r:${[ -1.5, 1.2, -.6, 1.6 ][i]}deg">${cover(m)}</div><h3>${esc(m.title)}</h3><p${"en" === lang ? ' lang="en"' : ""}>${esc(L(m.mood))}</p></a></li>`).join("")}</ul>\n    </section>\n\n    <section class="sec" aria-labelledby="cast-h">\n      ${folio("10", "discoteca")}\n      <h2 class="d-xl" id="cast-h" style="margin-top:24px">Seis nomes para começar</h2>\n      <p class="deck">Três do Brasil, dois do Japão e um da Ucrânia. Um deles gravou músicas de Tom Jobim no piano do próprio Tom.</p>\n      <ul class="cast">${CRR.artists.map((a, i) => `<li><a href="${href("music/artists/" + a.slug)}"><span class="cast__r">0${i + 1} · ${esc(a.from)}</span><span class="cast__n">${esc(a.name)}</span><span class="cast__a">${esc(a.angle)}</span><span class="small">perfil →</span></a></li>`).join("")}</ul>\n      <p class="small" style="margin-top:14px">Na discoteca, mais ${CRR.leads.length} nomes anotados para ouvir depois. <a href="${href("music")}">ver a discoteca</a></p>\n    </section>\n\n    <section class="board" aria-labelledby="cafe-h">\n      <div>\n        ${folio("16", "balcão")}\n        <h2 class="d-xl" id="cafe-h" style="margin:24px 0 10px">Uma relação cada vez mais cara com grãos.</h2>\n        <div style="max-width:520px">\n          <a class="menu-row" href="${href("coffee/diaries")}">${T("diary")}<span class="dots"></span>${T("entriesN", DIARY().length)}</a>\n          <a class="menu-row" href="${href("coffee/methods/v60")}"><span>V60</span><span class="dots"></span><span>método e ferramentas</span></a>\n          <a class="menu-row" href="${href("coffee")}"><span>Pacotes</span><span class="dots"></span><span>Crio, Torta de Limão e outros</span></a>\n          <a class="menu-row" href="${href("coffee")}"><span>Latte art</span><span class="dots"></span><span>seis corações</span></a>\n        </div>\n      </div>\n      <div><ul class="hearts">${CRR.coffee.hearts.map((h, i) => `<li><img src="${h}" alt="Latte art nº ${i + 1} feita pelo Tonny, um coração." loading="lazy"></li>`).join("")}</ul><p class="small" style="margin-top:18px">Latte art feita em casa, nº 1 a 6.</p></div>\n    </section>\n\n    <section class="sec" aria-labelledby="lug-h">\n      ${folio("20", "lugares")}\n      <h2 class="d-xl" id="lug-h" style="margin-top:24px">Os cafés por onde andei</h2>\n      <p class="deck">Lugares onde já tomei café e fotografei. Nem todo café toca jazz — a maioria, inclusive, não.</p>\n      <ul class="sheet">${[ [ "brothers-cafe", 1, 3, "1360/818", 2 ], [ "lomin-cafe", 0, 1, "765/1020", 1 ], [ "fora-da-lei-cafe", 1, 1, "659/878", 1 ], [ "coffee-taste", 0, 2, "1169/878", 2 ], [ "hm-food-cafe", 1, 1, "659/600", 1 ], [ "the-coffee", 0, 2, "1169/878", 2 ] ].map(([s, k, span, ar, ms]) => {
      const p = pbyslug(s), ph = p.photos[k];
      return `<li class="${p.closed ? "lost" : ""}" style="--span:${span};--ar:${ar};--mspan:${ms}"><a href="${href("places/" + s)}"><img src="${ph[0]}" alt="${esc(ph[1])}" loading="lazy"${ph[3] ? ` style="object-position:${ph[3]}"` : ""}>${p.closed ? '<span class="stamp" aria-hidden="true">fechou</span>' : ""}<span class="cap"><b>${p.id.slice(-2)}</b><strong>${esc(p.name)}</strong><span>${esc(p.detail)}</span></span></a></li>`;
    }).join("")}</ul>\n      <p style="margin-top:28px"><a class="btn" href="${href("places")}">ver o mapa e a lista →</a></p>\n    </section>\n\n    <section class="sec on-hl" aria-labelledby="notas-h">\n      ${folio("26", "notas")}\n      <h2 class="d-xl" id="notas-h" style="margin-top:24px">Coisas que anotei antes de esquecer.</h2>\n      <div class="nb">${COVER_NOTES.map(NOTE).filter(Boolean).map(n => `<a href="${href("journal/notebooks/" + n.id.toLowerCase())}"><img src="${n.img}" width="${n.w}" height="${n.h}" alt="${esc(n.alt)}" loading="lazy"><b lang="en">${esc(n.title)}</b><small>manuscrito original</small></a>`).join("")}</div>\n      <div class="rel" style="margin-top:28px">\n        <a href="${href("journal/fnt-001")}"><small>história</small><b>Como um canal coreano me fez redescobrir o Brasil</b></a>\n        <a href="${href("journal/locabrary")}"><small>especial</small><b>Especial Locabrary: todo lugar tem sua playlist</b></a>\n      </div>\n    </section>\n\n    <section class="sec on-ink" aria-labelledby="palco-h" style="padding-block:40px">\n      <p class="stamp" style="margin-bottom:18px">em breve</p>\n      <h2 class="d-l" id="palco-h">Palco: conversas com quem faz música, café e espaços culturais.</h2>\n      <p style="margin:16px 0 0"><a href="${href("conversations")}">ver a ideia →</a></p>\n    </section>\n    ${gloss()}`;
  };
  const gloss = () => '<section class="gloss" aria-labelledby="gl-h"><h2 id="gl-h" class="sr-only">Glossário de balcão</h2>\n    <p class="g g--ja"><span lang="ja">喫茶</span><small>kissa · casa de café (japonês)</small></p>\n    <p class="g g--ko"><span lang="ko">다방</span><small>dabang · casa de chá/café (coreano)</small></p>\n    <p class="g g--pt"><span>cafezinho</span><small>o pequeno, o de sempre, o obrigatório</small></p></section>';
  P.listening = () => `\n    <header class="opener on-blue">\n      ${folio("04", "sala de escuta")}\n      <h1 class="d-xxl">Sala de<br>escuta</h1>\n      <p class="deck">Quatro mixtapes para quatro momentos do dia — do primeiro café até depois da meia-noite, com um domingo no meio.${anyEmbed() ? "" : " O repertório está sendo escolhido com calma (e muita repetição)."}</p>\n      <ul class="shelf">${CRR.mixtapes.map((m, i) => `<li class="jc" style="--r:${[ -1, 1.2, .6, -1.4 ][i]}deg" data-mix="${i}">\n        ${cover(m)}<div class="jc__spine" aria-hidden="true"><b>${esc(m.title)}</b><span>C&amp;RR · 0${m.n}</span></div>\n        <div class="jc__back"><h3>lado A</h3><p class="jc__mood"${"en" === lang ? ' lang="en"' : ""}>${esc(L(m.mood))}</p>\n          \n          <div class="jc__acts">${playBtn(m, i)}<a class="btn" href="${href("listening/mixtapes/" + m.slug)}">abrir a mixtape</a></div></div></li>`).join("")}</ul>\n    </header>\n    <section class="sec sec--tight" aria-labelledby="can-h">\n      <h2 class="d-m" id="can-h">Canais</h2>\n      <div style="max-width:760px;margin-top:8px">${CRR.channels.filter(c => c.url || !1).map(c => `<${c.url ? `a class="menu-row" href="${c.url}" target="_blank" rel="noopener"` : 'div class="menu-row rv"'}><span>${esc(c.name)}${c.url ? " ↗" : ""}</span><span class="dots"></span><span>${esc(c.status)}${c.chk ? " " : ""}</span></${c.url ? "a" : "div"}>`).join("")}</div>\n      <p class="small" style="margin-top:14px">A sessão favorita e as anotações sobre o canal estão no <a href="${href("journal/locabrary")}">especial Locabrary</a>.</p>\n      \n    </section>`, 
  P.mixtape = slug => {
    const m = CRR.mixtapes.find(x => x.slug === slug);
    if (!m) return P.notFound();
    const i = CRR.mixtapes.indexOf(m), prev = (CRR.artists.filter(a => m.tracks.some(tr => a.match.some(k => tr[1].includes(k)))), 
    CRR.mixtapes[(i + 3) % 4]), next = CRR.mixtapes[(i + 1) % 4];
    return `<div class="mix">\n      <div class="mix__l">${crumbs([ t("listening"), "listening" ], [ m.title ])}<p class="mix__no" aria-hidden="true">0${m.n}</p>${cover(m, !0)}\n        <p class="small" style="margin-top:22px">Capa original, em duas tintas. Mixtape ${m.n} de 4.</p></div>\n      <div>\n        <p class="folio"><b>Mixtape 0${m.n}</b><span>lado A</span></p>\n        <h1 class="d-xl" style="margin-top:22px">${esc(m.title)}</h1>\n        <p class="pull" style="margin-top:14px"${"en" === lang ? ' lang="en"' : ""}>${esc(L(m.mood))}</p>\n        <p style="margin:18px 0 0">${playBtn(m, i)}</p>\n        \n        <p class="small" style="margin-top:34px;display:flex;justify-content:space-between;gap:12px"><a href="${href("listening/mixtapes/" + prev.slug)}">← ${esc(prev.title)}</a><a href="${href("listening/mixtapes/" + next.slug)}">${esc(next.title)} →</a></p>\n      </div></div>`;
  }, P.music = () => {
    const all = [ ...CRR.artists.map(a => ({
      name: a.name,
      a: a
    })), ...CRR.leads.map(n => ({
      name: n
    })) ], key = n => norm(n).replace(/[^a-z]/g, "")[0].toUpperCase(), by = {};
    all.forEach(x => (by[key(x.name)] = by[key(x.name)] || []).push(x));
    const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), records = CRR.artists.map(a => [ a.records[0][0], a.name, a.records[0][1], a.slug ]);
    return `<header class="opener on-hl">\n      ${folio("10", "discoteca")}\n      <h1 class="d-xxl">Discoteca</h1>\n      <p class="deck">Seis perfis neste número e ${CRR.leads.length} nomes anotados para ouvir depois. Ordem alfabética, porque é o único critério que ninguém contesta.</p>\n      <div class="dividers">${Object.entries({
      BR: [ "Brasil", "var(--pink)", "18px" ],
      JP: [ "Japão", "var(--blue);color:var(--paper)", "38%" ],
      INT: [ "Além", "var(--hl)", "70%" ]
    }).map(([r, [lab, c, x]]) => `<section class="divider"><span class="divider__tab" style="--tc:${c};--tx:${x}">${r}</span><h2 class="d-l" style="font-size:clamp(36px,3.4vw,56px)">${lab}</h2>\n        <ul>${CRR.artists.filter(a => a.region === r).map(a => `<li><a href="${href("music/artists/" + a.slug)}">${esc(a.name)}</a> <span class="small">· ${esc(a.angle)}</span></li>`).join("")}</ul></section>`).join("")}</div>\n    </header>\n    <section class="sec" aria-labelledby="az-h">\n      <h2 class="d-l" id="az-h">De A a Z</h2>\n      <ul class="az" aria-label="Letras">${AZ.map(l => by[l] ? `<li><a href="#L-${l}" data-anchor>${l}</a></li>` : `<li><span aria-hidden="true">${l}</span></li>`).join("")}</ul>\n      <div class="idx">${AZ.filter(l => by[l]).map(l => `<section id="L-${l}"><h3>${l}</h3><ul>${by[l].sort((x, y) => x.name.localeCompare(y.name, "pt")).map(x => `<li>${x.a ? `<a href="${href("music/artists/" + x.a.slug)}">${esc(x.name)}</a><span class="small">perfil</span>` : `<span>${esc(x.name)}</span><span class="small dim">anotado</span>`}</li>`).join("")}</ul></section>`).join("")}</div>\n    </section>\n    <section class="sec" aria-labelledby="gen-h">\n      <h2 class="d-l" id="gen-h">Gêneros que aparecem por aqui</h2>\n      <ul class="chips">${CRR.genres.map(([g, s]) => `<li>${esc(g)}</li>`).join("")}</ul>\n    </section>\n    <section class="sec on-blue" aria-labelledby="cx-h">\n      <p class="small up">conexão</p>\n      <h2 class="d-xl" id="cx-h" style="margin-top:10px">Tóquio, no piano do Tom</h2>\n      <p class="deck">Em janeiro de 2001, Ryuichi Sakamoto foi ao Rio gravar Casa com Jaques e Paula Morelenbaum: um disco de músicas de Jobim, feito em grande parte na casa de Jobim, no piano de cauda do próprio Jobim.</p>\n      <p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="${href("music/artists/ryuichi-sakamoto")}">Ryuichi Sakamoto →</a><a class="btn" href="${href("music/artists/antonio-carlos-jobim")}">Antônio Carlos Jobim →</a></p>\n    </section>\n    \n    <section class="sec" aria-labelledby="alb-h">\n      <h2 class="d-l" id="alb-h">Por onde começar</h2>\n      <table class="listing"><thead><tr><th scope="col">Disco</th><th scope="col">Artista</th><th scope="col">Ano</th></tr></thead>\n      <tbody>${records.map(([r, a, y, sl]) => `<tr><td>${esc(r)}</td><td><a href="${href("music/artists/" + sl)}">${esc(a)}</a></td><td class="small">${esc(y)}</td></tr>`).join("")}</tbody></table>\n    </section>`;
  }, P.artist = slug => {
    const a = CRR.artists.find(x => x.slug === slug);
    if (!a) return P.notFound();
    const n2 = NOTE("NOTE-002"), portrait = "hermeto-pascoal" === a.slug ? `<div class="artist__portrait">${n = n2, 
    `<span class="crop" role="img" aria-label="${esc("Retrato de Hermeto Pascoal desenhado à mão pelo Tonny no caderno: chapéu, óculos, barba branca, fundo azul com estrelas.")}" style="--src:url('${n.img}');--iw:${n.w};--ih:${n.h};--x0:30;--y0:500;--cw:306;--ch:306"></span>`}</div><p class="small" style="margin-top:16px">Meu desenho, do caderno. <a href="${href("journal/notebooks/note-002")}">ver a página inteira</a></p>` : `${(a => {
      const ini = a.name.split(" ").filter(w => w.length > 2).map(w => w[0]).join("").slice(0, 3), c1 = "JP" === a.region ? BL : PK, c2 = "JP" === a.region ? PK : BL;
      return `<div class="artist__ill" role="img" aria-label="Ilustração tipográfica original para ${esc(a.name)} — não é um retrato."><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="128" cy="142" r="106" fill="${c1}"/><circle cx="182" cy="168" r="96" fill="${c2}"/>${[ 30, 50, 70 ].map(r => `<circle cx="182" cy="168" r="${r}" fill="none" stroke="${PA}" stroke-width="1.4" style="mix-blend-mode:normal" opacity=".55"/>`).join("")}<circle cx="182" cy="168" r="8" fill="${PA}" style="mix-blend-mode:normal"/><text x="22" y="282" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="92" fill="#161616" style="mix-blend-mode:normal;font-variation-settings:'wdth' 75" letter-spacing="-4">${esc(ini)}</text></svg></div>`;
    })(a)}<p class="small" style="margin-top:16px">Ilustração tipográfica.</p>`;
    var n;
    const nb = a.nb && NOTE(a.nb.note), fnt = a.fnt && CRR.fnt.find(f => f.id === a.fnt), ix = CRR.artists.indexOf(a), nx = CRR.artists[(ix + 1) % 6];
    return `<div class="artist">\n      <div class="artist__l">${crumbs([ t("music"), "music" ], [ a.name ])}${portrait}</div>\n      <div>\n        <p class="folio"><b>${REGION[a.region]}</b><span>${esc(a.angle)}</span></p>\n        <h1 class="d-xl artist__name" style="margin-top:22px">${esc(a.name)}</h1>\n        ${a.title ? `<p class="artist__title" lang="en">${esc(a.title)}</p>` : ""}\n        <p class="pull">${esc(a.lede)}</p>\n        <div class="prose artist__prose">${a.body.map(p => `<p>${esc(p)}</p>`).join("")}</div>\n        <h2 class="d-m" style="margin-top:40px">Discos para começar</h2>\n        <ol class="discs">${a.records.map(([ti, meta, note]) => `<li><b>${esc(ti)}</b><span>${esc(meta)}</span><small>${esc(note)}</small></li>`).join("")}</ol>\n        ${a.further ? `<h2 class="d-m" style="margin-top:32px">Para ir além</h2><ul class="discs discs--more">${a.further.map(([ti, meta, note]) => `<li><b>${esc(ti)}</b><span>${esc(meta)}</span><small>${esc(note)}</small></li>`).join("")}</ul>` : ""}\n        ${nb ? `<aside class="nbq"><p class="small up">do meu caderno</p><blockquote lang="${a.nb.lang}">${esc(a.nb.text)}</blockquote>${a.nb.after ? `<p class="small">${esc(a.nb.after)}</p>` : ""}<p class="small"><a href="${href("journal/notebooks/" + a.nb.note.toLowerCase())}">ver a página do caderno</a></p></aside>` : ""}\n        ${a.mine ? `<section class="mine-s" aria-labelledby="mine-h"><h2 class="d-m" id="mine-h">${esc(a.mine.h)}</h2><div class="prose">${a.mine.p.map(x => `<p>${esc(x)}</p>`).join("")}</div></section>` : ""}\n        \n        ${a.links ? `<h2 class="d-m" style="margin-top:40px">Conexões</h2><ul class="cx">${a.links.map(([to, via, txt]) => {
      const o = to.startsWith("lead:") ? null : CRR.artists.find(x => x.slug === to), nm = o ? o.name : to.slice(5);
      return `<li><span class="cx__via">${esc(via)}</span>${o ? `<a href="${href("music/artists/" + o.slug)}"><b>${esc(nm)}</b></a>` : `<b>${esc(nm)}</b>`}<p>${esc(txt)}</p></li>`;
    }).join("")}</ul>` : ""}\n        <h2 class="d-m" style="margin-top:40px">Referências</h2>\n        <ol class="refs">${a.refs.map(([l, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(l)} ↗</a></li>`).join("")}</ol>\n        <h2 class="d-m" style="margin-top:40px">Relacionados</h2>\n        <div class="rel">\n          ${(a.notes || []).map(id => `<a href="${href("journal/notebooks/" + id.toLowerCase())}"><small>caderno</small><b lang="en">${esc(NOTE(id).title)}</b></a>`).join("")}\n          ${fnt ? `<a href="${href("journal/" + fnt.slug)}"><small>notas</small><b>${esc(fnt.pt)}</b></a>` : ""}\n          <a href="${href("music/artists/" + nx.slug)}"><small>próximo perfil</small><b>${esc(nx.name)} →</b></a>\n        </div>\n      </div></div>`;
  }, P.coffee = () => {
    const c = CRR.coffee;
    return `<header class="opener">\n      ${folio("16", "balcão")}\n      <h1 class="d-xxl">Balcão</h1>\n      <p class="deck">${T("counterDeck")}</p>\n    </header>\n    <section class="board" aria-labelledby="menu-h">\n      <div class="board__menu">\n        <h2 class="d-l" id="menu-h">Cardápio</h2>\n        ${DIARY().length ? `<section class="dgroup" id="diario" aria-labelledby="diario-h"><h3 class="d-m" id="diario-h">${T("diary")}</h3>${LL(CRR.diary.opening, "p", ' class="dgroup__o"')}${dlist(DIARY())}</section>` : ""}\n        <a class="menu-row" href="${href("coffee/methods/v60")}"><span>V60</span><span class="dots"></span><span>método, proporção e timer</span></a>\n        <a class="menu-row" href="#bags-h" data-anchor><span>Pacotes</span><span class="dots"></span><span>${c.labels.length} rótulos</span></a>\n        <a class="menu-row" href="#la-h" data-anchor><span>Latte art</span><span class="dots"></span><span>seis corações</span></a>\n        \n      </div>\n      <div class="board__side">\n        <figure class="fig fig--shadow"><img src="${c.kit[0]}" width="494" height="878" alt="${esc(c.kit[1])}" loading="lazy" style="aspect-ratio:494/700;object-position:50% 30%"><figcaption>Meu equipamento de preparo. <a href="${href("coffee/methods/v60")}">V60 →</a></figcaption></figure>\n      </div>\n    </section>\n    <section class="sec" aria-labelledby="bags-h">\n      ${folio("17", "pacotes")}\n      <div class="grid12" style="margin-top:24px;align-items:start">\n        <div style="grid-column:span 5"><h2 class="d-l" id="bags-h">Pacotes que passaram por aqui</h2>\n          <ul class="small" style="margin:18px 0;padding-left:18px">${c.labels.map(l => `<li>${esc(l)}</li>`).join("")}</ul>\n          <p class="small">Nomes como estão nos rótulos. </p></div>\n        <div style="grid-column:span 7" class="labels">\n          <figure class="fig"><img src="${c.bags[0]}" alt="${esc(c.bags[1])}" loading="lazy" style="--ar:659/878"></figure>\n          <figure class="fig" style="margin-top:40px"><img src="${c.bags2[0]}" alt="${esc(c.bags2[1])}" loading="lazy" style="--ar:494/878"></figure>\n        </div>\n      </div>\n    </section>\n    <section class="sec on-pink" aria-labelledby="la-h">\n      <h2 class="d-xl" id="la-h">Seis corações</h2>\n      <ul class="hearts" style="margin-top:30px">${c.hearts.map((h, i) => `<li><img src="${h}" alt="Latte art nº ${i + 1} feita pelo Tonny, um coração." loading="lazy"></li>`).join("")}</ul>\n      <p class="small" style="margin-top:22px">Latte art feita em casa, nº 1 a 6.</p>\n    </section>`;
  }, P.diary = slug => {
    const d = diaryBy(slug);
    if (!d) return P.notFound();
    const all = DIARY(), i = all.indexOf(d), prev = all[i - 1], next = all[i + 1], pl = d.place && pbyslug(d.place), o = d.observed, obs = of => o && o.of === of ? `<span class="hand-${o.lang}" lang="${o.lang}">${esc(o.text)}</span>` : "", cut = after => {
      const c = (d.details || []).find(x => "page" === x.use && x.after === after);
      return c ? dcut(d, "page", "diary__cut" + (c.wide ? " diary__cut--wide" : "")) : "";
    }, near = (x, k) => x ? `<a href="${dhref(x)}"><small>${T(k)}</small>${LL(x.title, "b")}<span class="small">${dhouse(x)}</span></a>` : "";
    return `<article class="diary${d.image.h > d.image.w ? " diary--tall" : ""}">\n      <div class="diary__t">\n        <p class="crumbs"><a href="${href("coffee")}">${esc(t("coffee"))}</a> / <a href="${href("coffee/diaries")}">${T("diary")}</a></p>\n        ${LL(d.title, "h1", ' class="d-xl"')}\n        ${o && "title" === o.of ? `<p class="diary__o">${obs("title")}</p>` : ""}\n        <p class="diary__h"><b>${dhouse(d)}</b>${obs("house")}</p>\n        ${d.spot ? `<p class="small">${T("onPage", d.spot)}</p>` : ""}\n        ${cut("title")}\n        ${LL(d.line, "p", ' class="pull"')}\n        ${has(d.reading) ? "" : `<p class="small fbk">${T("noTr")}</p>`}\n        <div class="diary__r">${LL(d.reading, "p").replace("</p>", cut("p1") + "</p>")}</div>\n        ${d.rating ? `<p class="diary__n">${T("rate")} <b aria-hidden="true">${d.rating.value}/10</b><span class="sr-only">: ${T("rateSr", d.rating.value)}</span>${d.rating.later ? `<small>${T("rateLater")}</small>` : ""}</p>` : ""}\n        ${cut("text")}\n      </div>\n      <figure class="diary__p"><a href="${dhref(d)}/page">${dpage(d)}</a><figcaption><a class="btn" href="${dhref(d)}/page">${T("seePage")}</a></figcaption></figure>\n      <div class="diary__x">\n        <details class="tx"><summary>${T("tx")}</summary><p class="small">${T("txNote")}</p><pre lang="en">${txHTML(d)}</pre></details>\n        <div class="rel">${pl ? `<a href="${href("places/" + pl.slug)}"><small>${T("place")}</small><b translate="no" lang="en">${esc(pl.name)}</b></a>` : ""}${"v60" === d.method ? `<a href="${href("coffee/methods/v60")}"><small>${T("method")}</small><b>V60</b></a>` : ""}${near(prev, "prev")}${near(next, "next")}</div>\n      </div>\n    </article>`;
  }, P.diaryPage = slug => {
    const d = diaryBy(slug);
    if (!d) return P.notFound();
    const all = DIARY(), i = all.indexOf(d), near = (x, k) => x ? `<a class="btn" href="${dhref(x)}/page">${T(k)}<span class="sr-only">: ${esc(L(x.title))}, ${esc(x.house)}</span></a>` : "";
    return viewer({
      img: dpage(d),
      label: t("pageImg").replace("{x}", `${L(d.title)}, ${d.house}`),
      own: !0,
      side: `<p><a class="btn" href="${dhref(d)}" data-back>← ${T("backEntry")}</a></p>\n        ${LL(d.title, "h1", ' class="d-l" style="margin:18px 0 6px"')}\n        <p class="diary__h"><b>${dhouse(d)}</b></p>\n        <h2 class="d-m" style="margin:24px 0 6px">${T("tx")}</h2><p class="small">${T("txNote")}</p>\n        <pre lang="en">${txHTML(d)}</pre>\n        <p class="viewer__near">${near(all[i - 1], "prev")}${near(all[i + 1], "next")}</p>`
    });
  }, P.diaryPage.after = slug => {
    const d = diaryBy(slug);
    d && viewerOn(d.image, dhref(d));
  }, P.diaryPage.cleanup = () => viewerOff(), P.v60 = () => {
    const c = CRR.coffee;
    return `<div class="v60">\n      <div class="v60__photo">${crumbs([ t("coffee"), "coffee" ], [ "V60" ])}\n        <div class="callouts"><figure class="fig fig--shadow"><img src="${c.kit[0]}" width="494" height="878" alt="${esc(c.kit[1])}"></figure>\n          <span class="pin" style="--x:62%;--y:30%" aria-hidden="true">1</span><span class="pin" style="--x:80%;--y:22%" aria-hidden="true">2</span><span class="pin" style="--x:52%;--y:80%" aria-hidden="true">3</span><span class="pin" style="--x:22%;--y:46%" aria-hidden="true">4</span></div>\n        <ol class="kit"><li>V60 (dripper)</li><li>filtro de papel</li><li>balança digital</li><li>pacote “Torta de Limão”</li></ol>\n        <p class="small">Meu equipamento de preparo.</p>\n      </div>\n      <div>\n        <p class="folio"><b>18</b><span>método · V60</span></p>\n        <h1 class="d-xxl" style="margin-top:22px">V60</h1>\n        <p class="deck">Um cone, um filtro e um pouco de paciência. Abaixo, o método em linhas gerais e duas ferramentas: uma calculadora de proporção e um timer.</p>\n        \n        <h2 class="d-m" style="margin-top:36px">O método, em linhas gerais </h2>\n        <ol class="steps"><li><div><b>Enxaguar o filtro</b>Molhar o papel com água quente tira gosto de papel e aquece o conjunto. Descartar essa água.</div></li><li><div><b>Café moído, médio</b>Nivelar o leito. A moagem muda tudo — ajustar aos poucos.</div></li><li><div><b>Pré-infusão</b>Um pouco de água para molhar todo o café e esperar ele “respirar”.</div></li><li><div><b>Despejar em etapas</b>Em espiral, sem pressa, evitando jogar água direto no papel.</div></li><li><div><b>Provar e ajustar</b>Se ficou amargo, a moagem pode estar fina demais; se ficou ralo, grossa demais.</div></li></ol>\n        <div class="calc" aria-labelledby="calc-h">\n          <h2 class="d-m" id="calc-h">Calculadora de proporção</h2>\n          <p class="small">Escolha o café e a proporção; a quantidade de água sai sozinha.</p>\n          <div class="calc__row">\n            <div><label for="c-g">café (g)</label><input id="c-g" type="number" inputmode="decimal" min="1" max="100" step="1" value="15"></div>\n            <div><label for="c-r">proporção 1 :</label><select id="c-r">${[ 14, 15, 16, 17, 18 ].map(r => `<option${16 === r ? " selected" : ""}>${r}</option>`).join("")}</select></div>\n            <div><span class="small up">água</span><output id="c-out" for="c-g c-r" aria-live="polite">240 g</output></div>\n          </div>\n          <div class="timer"><span class="timer__t" id="tm" role="timer" aria-live="off">0:00</span><button class="btn" id="tm-go" aria-pressed="false">iniciar timer</button><button class="btn" id="tm-reset">zerar</button><span class="small">Sem som e sem alarme.</span></div>\n        </div>\n        ${DIARY().some(d => "v60" === d.method) ? `<section class="dgroup" style="margin-top:44px" aria-labelledby="v60-out"><h2 class="d-m" id="v60-out">${T("v60out")}</h2>${dlist(DIARY().filter(d => "v60" === d.method))}</section>` : ""}\n      </div></div>`;
  }, P.v60.after = () => {
    const g = $("#c-g"), r = $("#c-r"), o = $("#c-out"), calc = () => {
      const v = parseFloat(g.value);
      o.textContent = v > 0 ? `${Math.round(v * +r.value)} g` : "— g";
    };
    g.addEventListener("input", calc), r.addEventListener("change", calc), calc();
    let s = 0, h = null;
    const show = () => $("#tm").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    $("#tm-go").addEventListener("click", e => {
      const b = e.currentTarget;
      h ? (clearInterval(h), h = null, b.textContent = "continuar", b.setAttribute("aria-pressed", "false")) : (h = setInterval(() => {
        s++, show();
      }, 1e3), b.textContent = "pausar", b.setAttribute("aria-pressed", "true"));
    }), $("#tm-reset").addEventListener("click", () => {
      clearInterval(h), h = null, s = 0, show(), $("#tm-go").textContent = "iniciar timer", 
      $("#tm-go").setAttribute("aria-pressed", "false");
    }), P.v60.cleanup = () => clearInterval(h);
  };
  const HOODS = {
    "santa cecília": {
      x: 47,
      y: 25,
      label: "Santa Cecília",
      dy: -56
    },
    "vila buarque": {
      x: 54.5,
      y: 37,
      label: "Vila Buarque",
      dx: -66,
      dy: 6,
      anchor: "end"
    },
    "república": {
      x: 63.5,
      y: 46,
      label: "República",
      dy: 70
    },
    centro: {
      x: 76,
      y: 52,
      label: "centro",
      dx: 78,
      dy: 6,
      anchor: "start"
    },
    "paraíso": {
      x: 62,
      y: 83,
      label: "Paraíso",
      dy: 72
    },
    pinheiros: {
      x: 22,
      y: 69,
      label: "Pinheiros",
      dy: 84
    }
  }, hoodKey = p => (p.hood || "").toLowerCase(), blob = (x, y, rx, ry, rot) => `<ellipse cx="${9 * x}" cy="${6.2 * y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${9 * x} ${6.2 * y})"/>`, SP_SVG = `<svg class="smap__svg" viewBox="0 0 900 620" aria-hidden="true" focusable="false">\n    <defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#3255a4" stroke-width="1.2" opacity=".35"/></pattern></defs>\n    <path d="M70 -10 C 120 120, 40 220, 95 330 S 70 520, 140 640" fill="none" stroke="#3255a4" stroke-width="16" opacity=".22"/>\n    <text x="40" y="250" transform="rotate(-78 40 250)" class="smap__river">rio Pinheiros</text>\n    <g class="smap__hoods">${Object.values(HOODS).map((h, i) => blob(h.x, h.y, [ 72, 58, 62, 70, 80, 96 ][i], [ 48, 40, 44, 50, 52, 62 ][i], [ -12, 8, -6, 14, -4, 10 ][i])).join("")}</g>\n    <g class="smap__hatch">${Object.values(HOODS).map((h, i) => blob(h.x, h.y, [ 72, 58, 62, 70, 80, 96 ][i], [ 48, 40, 44, 50, 52, 62 ][i], [ -12, 8, -6, 14, -4, 10 ][i])).join("")}</g>\n    ${Object.values(HOODS).map(h => `<text class="smap__lbl" x="${9 * h.x + (h.dx || 0)}" y="${6.2 * h.y + h.dy}" text-anchor="${h.anchor || "middle"}">${h.label}</text>`).join("")}\n    <g class="smap__rose" transform="translate(830 70)"><circle r="26" fill="#fbfaf6" stroke="#161616" stroke-width="1.5"/><path d="M0 -20 L6 4 L0 0 L-6 4 Z" fill="#ff48b0" stroke="#161616" stroke-width="1"/><text y="-30" text-anchor="middle">N</text></g>\n    <text x="24" y="600" class="smap__stamp">SÃO PAULO · ESQUEMA À MÃO · FORA DE ESCALA</text>\n  </svg>`;
  P.places = () => `<header class="opener">\n      ${folio("20", "lugares")}\n      <h1 class="d-xxl">Lugares</h1>\n      <p class="deck">Cafés onde já tomei alguma coisa e fotografei, e alguns que estão na minha lista. Nem todo café toca jazz — a maioria, inclusive, não. </p>\n      <div class="ptools">\n        <div class="seg" role="group" aria-label="Visualização"><button aria-pressed="true" data-view="map">mapa</button><button aria-pressed="false" data-view="list">lista</button></div>\n        <fieldset class="filters" id="pf"><legend>mostrar</legend>\n          <label><input type="checkbox" value="recorded" checked> visitados</label><label><input type="checkbox" value="radar" checked> na lista</label><label><input type="checkbox" value="closed" checked> fechou</label></fieldset>\n        <p class="small" id="pcount" aria-live="polite" style="margin:0"></p>\n      </div>\n    </header>\n    <section class="sec" id="pbody" aria-label="Resultados"></section>`, 
  P.places.after = () => {
    let view = "map", sel = null;
    const draw = () => {
      const on = $$("#pf input:checked").map(i => i.value), list = CRR.places.filter(p => p.closed ? on.includes("closed") : on.includes(p.visit)), rec = list.filter(p => "recorded" === p.visit), rad = list.filter(p => "radar" === p.visit);
      $("#pcount").textContent = `${list.length} de ${CRR.places.length}`;
      const wide = ar => {
        const [w, h] = ar.split("/").map(Number);
        return w / h > 1;
      }, listHTML = `${rec.length ? `<ul class="sheet sheet--all" style="margin-top:0">${rec.map((p, i) => {
        const ph = placeImg(p, "brothers-cafe" === p.slug || "hm-food-cafe" === p.slug ? 1 : 0);
        return ph ? `<li class="${p.closed ? "lost" : ""}" style="--span:${wide(ph[2]) ? 3 : 2};--ar:${ph[2]};--mspan:${wide(ph[2]) ? 2 : 1}"><a href="${href("places/" + p.slug)}"><img src="${ph[0]}" alt="${esc(ph[1])}" loading="lazy"${ph[3] ? ` style="object-position:${ph[3]}"` : ""}>${p.closed ? '<span class="stamp" aria-hidden="true">fechou</span>' : ""}<span class="cap"><b>${p.id.slice(-2)}</b><strong>${esc(p.name)}</strong><span>${esc([ p.hood, p.detail ].filter(Boolean).join(" · "))}</span></span></a></li>` : `<li style="--span:2;--mspan:1"><a href="${href("places/" + p.slug)}"><span class="cap"><b>${p.id.slice(-2)}</b><strong>${esc(p.name)}</strong><span>${esc([ p.hood, p.detail ].filter(Boolean).join(" · "))}</span></span></a></li>`;
      }).join("")}</ul>` : ""}\n        ${rad.length ? `<h2 class="d-l" style="margin-top:56px">Na minha lista</h2><ul class="radar">${rad.map(p => `<li><b>${esc(p.name)}</b><small>${esc([ p.hood, p.city ].filter(Boolean).join(", "))} </small></li>`).join("")}</ul>` : ""}\n        ${list.length ? "" : '<div class="empty"><b>Nenhum lugar com esse filtro.</b>Marque pelo menos uma opção em “mostrar”.</div>'}`, stOf = p => p.closed ? "lost" : p.visit, stTxt = p => p.closed ? "fechou" : "radar" === p.visit ? "na lista" : "visitado", onMap = list.filter(p => "São Paulo" === p.city && HOODS[hoodKey(p)]), noHood = list.filter(p => !onMap.includes(p) && (p.city || "").startsWith("São Paulo") || "?" === p.city), away = list.filter(p => !onMap.includes(p) && !noHood.includes(p)), byHood = {};
      onMap.forEach(p => (byHood[hoodKey(p)] = byHood[hoodKey(p)] || []).push(p)), sel && !list.find(p => p.slug === sel) && (sel = null);
      const cur = sel && pbyslug(sel), card = cur ? (() => {
        const ph = placeImg(cur, "hm-food-cafe" === cur.slug ? 1 : 0);
        return `<div class="pcard ${stOf(cur)}">${ph ? `<img src="${ph[0]}" alt="${esc(ph[1])}"${ph[3] ? ` style="object-position:${ph[3]}"` : ""}>` : '<div class="pcard__none">na minha<br>lista</div>'}\n          <p class="small up">${stTxt(cur)}</p><h3>${esc(cur.name)}</h3><p class="small">${esc([ cur.hood, cur.city ].filter(Boolean).join(", "))} </p>\n          ${"radar" !== cur.visit ? `<a class="btn" href="${href("places/" + cur.slug)}">abrir a página →</a>` : ""}</div>`;
      })() : '<div class="pcard pcard--hint"><b>Escolha um alfinete.</b><p class="small">Cada alfinete marca o bairro. Toque num deles para ver o lugar.</p></div>', tray = (title, sub, arr) => arr.length ? `<div class="tray"><h3>${title}</h3>${sub ? `<p class="small dim">${sub}</p>` : ""}<ul>${arr.map(p => `<li><button class="tray__b ${stOf(p)}${sel === p.slug ? " on" : ""}" data-pin="${p.slug}" aria-pressed="${sel === p.slug}"><i aria-hidden="true"></i>${esc(p.name)}<span>${p.city && "?" !== p.city && "São Paulo?" !== p.city ? esc(p.city) : stTxt(p)}</span></button></li>`).join("")}</ul></div>` : "", mapHTML = `<div class="smap">\n        <div class="smap__board">\n          <div class="smap__canvas" role="group" aria-label="Mapa esquemático de São Paulo por bairro. ${onMap.length} lugares com bairro conhecido. Fora de escala.">\n            ${SP_SVG}\n            ${Object.entries(byHood).map(([k, arr]) => arr.map((p, i) => ((p, i, n) => {
        const h = HOODS[hoodKey(p)], ang = n > 1 ? i / n * Math.PI * 2 + Math.PI / 6 : 0, r = n > 1 ? 4.4 : 0;
        return `<button class="mpin mpin--${stOf(p)}${sel === p.slug ? " on" : ""}" style="left:${(h.x + Math.cos(ang) * r * .69).toFixed(2)}%;top:${(h.y + Math.sin(ang) * r).toFixed(2)}%" data-pin="${p.slug}" aria-pressed="${sel === p.slug}" aria-label="${esc(p.name)} — ${stTxt(p)}, ${esc(p.hood)}"><span aria-hidden="true">${p.closed ? "×" : ""}</span></button>`;
      })(p, i, arr.length)).join("")).join("")}\n          </div>\n          <div class="smap__legend"><span><i class="lg lg--recorded"></i>visitado</span><span><i class="lg lg--radar"></i>na lista</span><span><i class="lg lg--lost"></i>fechou</span><span class="dim">esquemático · fora de escala · posição por bairro, não por endereço</span></div>\n        </div>\n        <aside class="smap__side" aria-label="Lugar escolhido e lugares fora do mapa">${card}\n          ${tray("Outros cafés por onde andei", "", noHood)}\n          ${tray("Fora de São Paulo", "Na lista, em outras cidades.", away)}\n        </aside></div>\n        <p class="small" style="margin-top:14px">Também em <button class="linkish" data-view="list">lista</button>, com fotos.</p>`;
      $("#pbody").innerHTML = "list" === view ? listHTML : mapHTML;
    };
    $("#pf").addEventListener("change", draw), document.addEventListener("click", P.places.h = e => {
      const pn = e.target.closest("[data-pin]");
      if (pn) {
        sel = sel === pn.dataset.pin ? null : pn.dataset.pin, draw();
        const again = $(`[data-pin="${pn.dataset.pin}"]`);
        return void (again && again.focus());
      }
      const b = e.target.closest("[data-view]");
      b && (view = b.dataset.view, $$(".seg [data-view]").forEach(x => x.setAttribute("aria-pressed", x.dataset.view === view)), 
      draw());
    }), P.places.cleanup = () => document.removeEventListener("click", P.places.h), 
    draw();
  }, P.place = slug => {
    const p = pbyslug(slug);
    if (!p) return P.notFound();
    const where = p.city && !p.city.includes("?") ? [ p.hood, p.city ].filter(Boolean).join(", ") : "", had = DIARY().filter(d => d.place === p.slug), hadHTML = had.length ? `<section class="dgroup place__had" aria-labelledby="had-h"><h2 class="d-m" id="had-h">${T("hadHere")}</h2>${dlist(had, !1)}</section>` : "";
    if ("radar" === p.visit) return `<div class="place">${crumbs([ t("places"), "places" ], [ p.name ])}<div class="place__h"><h1 class="d-xl">${esc(p.name)}</h1><p>${esc([ p.hood, p.city ].filter(Boolean).join(", "))} · na minha lista</p></div></div>`;
    const isB = "brothers-cafe" === p.slug, story = isB ? "<p>Café, tablet e caderno aberto: uma tarde de estudo no Brothers Café.</p>" : p.closed ? "<p>O HM Food Café fechou. As fotos ficaram — e uma delas virou a capa deste número.</p>" : "", facts = [ where && `<div><dt>onde</dt><dd>${esc(where)} </dd></div>`, p.closed && "<div><dt>situação</dt><dd>fechou</dd></div>" ].filter(Boolean).join("") + "";
    return `<div class="place">\n      ${crumbs([ t("places"), "places" ], [ p.name ])}\n      ${p.closed ? '<p class="lostbar"><b>Fechou.</b> Fica aqui como lembrança, não como destino.</p>' : ""}\n      <div class="place__h"><h1 class="d-xxl"${p.closed ? ' style="text-decoration:line-through;text-decoration-color:var(--pink);text-decoration-thickness:.06em"' : ""}>${esc(p.name)}</h1>\n        ${facts ? `<dl class="facts">${facts}</dl>` : ""}</div>\n      <div class="essay${1 === (p.photos || []).length ? " essay--one" : ""}">${(p.photos || []).map((ph, i) => `<figure class="fig${0 === i ? " fig--shadow" : ""}"><img src="${ph[0]}" alt="${esc(ph[1])}" loading="lazy" style="--ar:${ph[2]}${ph[3] ? ";object-position:" + ph[3] : ""}"><figcaption>${esc(ph[1])}</figcaption></figure>`).join("")}\n        ${story ? `<div class="txt prose">${story}</div>` : ""}</div>\n      ${isB ? `<p style="margin-top:40px"><a class="btn" href="${href("journal/notebooks/note-003")}">ver a página do caderno que estava na tela →</a></p>` : ""}\n      ${hadHTML}\n    </div>`;
  };
  const FNT_KIND = {
    "FNT-001": [ "história", "De um canal coreano no YouTube a uma lista de músicos brasileiros anotada no caderno." ],
    "FNT-002": [ "especial", "O canal que conta histórias de lugares através da música." ],
    "FNT-003": [ "caderno", "A página do meu caderno sobre o Hermeto, do jeito que eu escrevi." ]
  };
  P.journal = () => `<header class="opener on-hl">\n      ${folio("26", "notas")}\n      <h1 class="d-xxl">Notas</h1>\n      <p class="deck">Anotações de estudo sobre música, café e o que mais aparecer pelo caminho. Pensamentos inacabados, letra duvidosa e curiosidade genuína.</p>\n      <div class="nb">${CRR.notes.map(n => `<a href="${href("journal/notebooks/" + n.id.toLowerCase())}"><img src="${n.img}" width="${n.w}" height="${n.h}" alt="${esc(n.alt)}" loading="lazy"><b lang="en">${esc(n.title)}</b><small>caderno · manuscrito original</small></a>`).join("")}</div>\n    </header>\n    ${DIARY().length ? `<section class="sec" aria-labelledby="nbd-h">\n      <h2 class="d-l" id="nbd-h">${T("fromCounter")}</h2>\n      <div class="nbd">${[ ...DIARY() ].map(d => `<a class="nbd__a${d.image.h > d.image.w ? " nbd__a--tall" : ""}" href="${dhref(d)}">${dpage(d, 'loading="lazy"')}${LL(d.title, "b")}<small>${dhouse(d)}</small></a>`).join("")}</div>\n    </section>` : ""}\n    <section class="sec" aria-labelledby="fnt-h">\n      <h2 class="d-l" id="fnt-h">Para ler</h2>\n      <ul class="fnts">${CRR.fnt.filter(f => f.pub).map(f => `<li><span class="id">${FNT_KIND[f.id][0]}</span><span class="t"><a href="${href("journal/" + f.slug)}">${esc("en" === lang ? f.en : f.pt)}</a><span class="src">${FNT_KIND[f.id][1]}</span></span><span></span></li>`).join("")}</ul>\n      \n    </section>`, 
  P.article = slug => {
    const f = CRR.fnt.find(x => x.slug === slug && x.pub);
    if (!f) return P.notFound();
    const n = {
      "fnt-001": NOTE("NOTE-001"),
      "fnt-003": NOTE("NOTE-002")
    }[slug];
    if (!n) return P.notFound();
    const title = "en" === lang ? f.en : f.pt, head = `<header class="art-h"><div>${crumbs([ t("journal"), "journal" ], [ FNT_KIND[f.id][0] ])}<h1 class="d-xl"${"en" === lang ? ' lang="en"' : ""}>${esc(title)}</h1></div>\n      <div class="art-h__meta"><p><b>Tonny</b> · texto e manuscritos</p></div></header>`;
    let body = "";
    body = "fnt-001" === slug ? `<div class="prose"${"en" === lang ? ' lang="en"' : ""}>${L(CRR.copy.origin).map(p => `<p>${esc(p)}</p>`).join("")}</div>\n      <div class="wide"><figure class="ms" id="ms"><img src="${n.img}" width="${n.w}" height="${n.h}" alt="${esc(n.alt)}"><svg viewBox="0 0 1200 1429" aria-hidden="true"><path class="mk" d="M318 318 C330 270, 600 262, 625 300 C650 345, 380 370, 330 350 C300 338, 310 300, 360 290"/><path class="mk" d="M840 570 C850 530, 1040 528, 1045 565 C1050 605, 860 615, 845 590"/><g class="mk__n"><circle cx="300" cy="262" r="30"/><text x="300" y="274">1</text><circle cx="1075" cy="520" r="30"/><text x="1075" y="532">2</text></g></svg><figcaption>A primeira página do caderno, com as minhas marcações.</figcaption></figure>\n        <div><p class="pull" lang="en">“It was like finding a diamond in a sea of <mark>AI-generated garbage</mark>.”</p><p class="small">Do meu caderno.</p>\n          <ol class="fn"><li><b>Locabrary.</b> O canal coreano onde tudo isso começou. <a href="${href("journal/locabrary")}">ver o especial</a></li><li><b>HAHAHA!</b> A risada está no original.</li></ol>\n          <p class="small">A lista: Jobim, Hermeto, Deodato e Azymuth. Três deles têm perfil na <a href="${href("music")}">discoteca</a>.</p></div></div>\n      <p style="margin-top:32px"><a class="btn" href="${href("journal/locabrary")}">a sessão favorita e mais sobre o canal: especial Locabrary →</a></p>` : `<div class="prose"><p>Esta é a página do meu caderno sobre o Hermeto, do jeito que eu escrevi enquanto estudava. O perfil completo, com discos e fontes, está na <a href="${href("music/artists/hermeto-pascoal")}">discoteca</a>.</p></div>\n      <aside class="side"><b>Sobre as datas</b><br>As datas anotadas à mão estão erradas. Segundo as fontes, Hermeto nasceu em 22 de junho de 1936 e morreu em 13 de setembro de 2025.</aside>\n      <div class="wide"><figure class="fig fig--shadow fig--tilt"><img src="${n.img}" width="${n.w}" height="${n.h}" alt="${esc(n.alt)}"${n.h > 1600 ? ' style="max-height:900px;object-fit:cover;object-position:top"' : ""}><figcaption><a href="${href("journal/notebooks/" + n.id.toLowerCase())}">ver com zoom e transcrição</a></figcaption></figure>\n        <div><p class="pull" lang="en">“the Wizard of Sounds”</p><p class="small">Do meu caderno.</p>\n        <details class="tx" open><summary>transcrição literal</summary><pre lang="en">${txHTML(n)}</pre></details></div></div>`;
    const more = CRR.fnt.filter(x => x.pub && x.slug !== slug);
    return `${head}<article class="article">${body}\n      <h2>Referências</h2><ol class="refs">${"fnt-001" === slug ? `<li>Caderno: <span lang="en">${esc(n.title)}</span> (manuscrito do autor).</li><li>Locabrary, vídeo favorito: <a href="https://youtu.be/oh-CctaoYhQ" target="_blank" rel="noopener">youtu.be/oh-CctaoYhQ</a> </li><li>Canal: <a href="https://www.youtube.com/@locabrary" target="_blank" rel="noopener">@locabrary</a>.</li>` : `<li>Caderno: <span lang="en">${esc(n.title)}</span> (manuscrito do autor).</li><li>Fontes biográficas: veja as referências no <a href="${href("music/artists/hermeto-pascoal")}">perfil do Hermeto</a>.</li>`}</ol>\n      <h2>Continue lendo</h2><div class="rel">${more.map(x => `<a href="${href("journal/" + x.slug)}"><small>${FNT_KIND[x.id][0]}</small><b>${esc("en" === lang ? x.en : x.pt)}</b></a>`).join("")}<a href="${href("journal")}"><small>notas</small><b>todas as notas →</b></a></div>\n    </article>`;
  }, P.article.after = () => {
    const ms = $("#ms");
    if (!ms) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      e.isIntersecting && (ms.classList.add("drawn"), io.disconnect());
    }), {
      threshold: .3
    });
    io.observe(ms), P.article.cleanup = () => io.disconnect();
  }, P.locabrary = () => {
    const n3 = NOTE("NOTE-003"), b = pbyslug("brothers-cafe"), from1 = CRR.artists.filter(a => (a.notes || []).includes("NOTE-001"));
    return `<header class="opener on-ink special__o">\n      ${folio("especial", "notas")}\n      ${crumbs([ t("journal"), "journal" ], [ "Locabrary" ])}\n      <h1 class="d-xxl" style="margin-top:18px">Loca<wbr>brary</h1>\n      <p class="deck">Um canal coreano no YouTube que documenta espaços através da música e da atmosfera. Ele tem uma página só dele aqui porque foi assistindo às sessões que o jazz brasileiro voltou para a minha vida — e alguns dos fios deste arquivo começaram ali.</p>\n      <p class="small dim">Projeto independente, sem relação oficial com a Locabrary. </p>\n    </header>\n    <div class="special">\n      <figure class="special__note"><a href="${href("journal/notebooks/note-003")}"><img src="${n3.img}" width="${n3.w}" height="${n3.h}" alt="${esc(n3.alt)}" loading="lazy"></a><figcaption>A página do caderno sobre o canal. <a href="${href("journal/notebooks/note-003")}">ver com zoom e transcrição</a></figcaption></figure>\n      <div class="special__body">\n        <section aria-labelledby="sp1"><h2 class="d-l" id="sp1">Nas palavras do caderno</h2>\n          <p class="pull" lang="en" style="margin-top:16px">is not a dj crew.<br>is not a label.<br>is not a background playlist.</p>\n          <p class="pull c-pink" lang="en" style="font-weight:800">“Every space has its own playlist.”</p>\n          <p class="small">Trechos do meu caderno. Em volta, um mapa mental: documentário cultural independente, arquivo audiovisual de espaços urbanos, curadoria humana, cultura analógica e vinil, lugares locais.</p></section>\n        <section aria-labelledby="sp2" style="margin-top:56px"><h2 class="d-l" id="sp2">A sessão favorita</h2>\n          <div class="prose" style="margin-top:16px"${"en" === lang ? ' lang="en"' : ""}>${L(CRR.copy.fav).map(p => `<p>${esc(p)}</p>`).join("")}</div>\n          <div class="facade" id="facade"><div class="facade__in"><b>Locabrary · YouTube</b><button class="btn" data-yt>carregar o vídeo do YouTube</button><p>Nada do YouTube carrega antes do clique. Ao carregar, o YouTube pode usar cookies. <a href="https://youtu.be/oh-CctaoYhQ" target="_blank" rel="noopener">ou abrir no YouTube ↗</a></p></div></div>\n          <p class="small" style="margin-top:10px">No YouTube: <a href="https://youtu.be/oh-CctaoYhQ" target="_blank" rel="noopener" lang="en">“AI PLAYLISTS ARE BANNED HERE | Jazz Funk, Soul &amp; Brazil vinyl at a Korean craft beer bar”</a>, do canal Locabrary.</p></section>\n        <section aria-labelledby="sp3" style="margin-top:56px"><h2 class="d-l" id="sp3">Outras sessões anotadas</h2>\n          <table class="listing"><caption class="sr-only">Sessões anotadas no caderno</caption><thead><tr><th scope="col">Sessão</th></tr></thead>\n          <tbody>${CRR.sessions.slice(1).map(s => `<tr><td><a href="${s.url}" target="_blank" rel="noopener" lang="en">${esc(s.title)} ↗</a></td></tr>`).join("")}</tbody></table>\n          <p style="margin-top:16px"><a class="menu-row" href="https://www.youtube.com/@locabrary" target="_blank" rel="noopener"><span>Canal @locabrary ↗</span><span class="dots"></span><span>YouTube</span></a></p></section>\n        <section aria-labelledby="sp4" style="margin-top:56px"><h2 class="d-l" id="sp4">Os fios que saem daqui</h2>\n          <p class="small">Tudo no arquivo que, de algum jeito, passa por este canal.</p>\n          <div class="rel">\n            <a href="${href("journal/fnt-001")}"><small>história</small><b>Como um canal coreano me fez redescobrir o Brasil</b></a>\n            <a href="${href("journal/notebooks/note-001")}"><small>caderno</small><b>A lista de músicos brasileiros</b></a>\n            <a href="${href("places/brothers-cafe")}"><small>lugar</small><b>${esc(b.name)}: a tarde de estudo</b></a>\n            ${from1.map(a => `<a href="${href("music/artists/" + a.slug)}"><small>artista</small><b>${esc(a.name)}</b></a>`).join("")}\n            <a href="${href("music")}"><small>também no caderno</small><b>Astrud Gilberto, João Gilberto, Luiz Bonfá</b></a>\n            <a href="${href("about")}"><small>sobre</small><b>Quem escreve →</b></a>\n          </div></section>\n      </div></div>`;
  };
  const viewer = ({img: img, label: label, side: side, own: own}) => {
    const la = own ? ` lang="${tag()}"` : "", z = (pt, k) => own ? t(k) : pt;
    return `<div class="viewer">\n      <div class="viewer__stage">\n        <div class="viewer__bar" role="toolbar" aria-label="${z("Zoom do manuscrito", "zoomBar")}"${la}>\n          <button class="pbtn" data-z="-1" aria-label="${z("Diminuir zoom", "zoomOut")}">−</button><span class="viewer__z" id="vz" aria-live="polite">100%</span><button class="pbtn" data-z="1" aria-label="${z("Aumentar zoom", "zoomIn")}">+</button><button class="btn" data-z="0" style="padding:6px 10px;box-shadow:none">${z("ajustar", "zoomFit")}</button>\n          <span class="small viewer__k">${z("teclado: + − 0 · setas rolam", "zoomHint")}</span>\n        </div>\n        <div class="viewer__scroll" id="vs" tabindex="0" role="region" aria-label="${esc(label)}"${la}>${img}</div>\n      </div>\n      <div class="viewer__side">${side}</div></div>`;
  };
  P.notebook = id => {
    const n = NOTE(id.toUpperCase());
    return n ? viewer({
      img: `<img src="${n.img}" width="${n.w}" height="${n.h}" alt="${esc(n.alt)}">`,
      label: `${n.title}, imagem original. Use + e − para zoom.`,
      side: `\n        ${crumbs([ t("journal"), "journal" ], [ "caderno" ])}\n        <h1 class="d-l" lang="en" style="margin:10px 0 14px">${esc(n.title)}</h1>\n        <p class="raw">manuscrito original, preservado como foi escrito</p>\n        ${n.transcript ? `<h2 class="d-m" style="margin:24px 0 10px">Transcrição literal</h2>\n        <pre lang="en">${txHTML(n)}</pre>\n        <p class="small" style="margin-top:16px"><mark>[entre colchetes]</mark>: descrição de desenho ou trecho ilegível.</p>` : ""}\n        ${"NOTE-003" === n.id ? `<p style="margin-top:24px"><a class="btn" href="${href("journal/locabrary")}">especial Locabrary →</a></p>` : ""}`
    }) : P.notFound();
  };
  let viewerEsc = null;
  const viewerOff = () => {
    viewerEsc && document.removeEventListener("keydown", viewerEsc), viewerEsc = null;
  };
  function viewerOn(size, back) {
    let z = 1;
    const vs = $("#vs");
    if (!vs) return;
    const set = v => {
      z = Math.min(3, Math.max(.25, v)), vs.style.setProperty("--z", z), $("#vz").textContent = Math.round(100 * z) + "%";
    }, fit = () => {
      const cs = getComputedStyle(vs), h = vs.clientHeight - 2 * parseFloat(cs.paddingTop), w = vs.clientWidth - 2 * parseFloat(cs.paddingLeft);
      set(Math.min(1, h / (w * size.h / size.w)) || 1);
    };
    $$("[data-z]").forEach(b => b.addEventListener("click", () => 0 === +b.dataset.z ? fit() : set(z + .25 * +b.dataset.z))), 
    set(1), viewerOff(), document.addEventListener("keydown", viewerEsc = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]") || e.target.closest("input, textarea, select")) return;
      const act = {
        "+": () => set(z + .25),
        "=": () => set(z + .25),
        "-": () => set(z - .25),
        0: fit,
        Escape: () => goBack(back)
      }[e.key];
      act && (e.preventDefault(), act());
    });
  }
  P.notebook.after = id => {
    const n = NOTE(id.toUpperCase());
    n && viewerOn(n, href("journal"));
  }, P.notebook.cleanup = () => viewerOff(), P.conversations = () => `<header class="stage-o on-ink">\n      ${folio("32", "palco")}\n      <div><p class="stamp stamp--big">em breve</p><h1 class="d-xxl">Palco</h1><p class="deck">Conversas com quem faz música, café e espaços culturais: músicos independentes, baristas, DJs e gente que cuida de lugares onde dá vontade de ficar.</p></div>\n      <svg class="mic" viewBox="0 0 200 320" role="img" aria-label="Ilustração: um microfone num pedestal."><rect x="96" y="120" width="8" height="170" fill="#fbfaf6"/><rect x="50" y="286" width="100" height="10" rx="5" fill="#fbfaf6"/><rect x="70" y="20" width="60" height="110" rx="30" fill="#ff48b0"/><g stroke="#161616" stroke-width="3">${[ 44, 58, 72, 86, 100 ].map(y => `<line x1="76" y1="${y}" x2="124" y2="${y}"/>`).join("")}</g><path d="M58 92 v10 a42 42 0 0 0 84 0 v-10" fill="none" stroke="#3255a4" stroke-width="8"/></svg>\n    </header>\n    `, 
  P.about = () => `<div class="about">\n      <div>${crumbs([ t("about") ])}\n        <div class="badge" style="margin-top:14px"><div class="badge__top"><span>crachá</span><span>Nº 01</span></div>\n          <img src="${CRR.places[2].photos[0][0]}" alt="Tonny toma café numa mesa de calçada, de gorro cinza e fones no pescoço." loading="lazy">\n          <dl><dt>nome</dt><dd>Tonny</dd><dt>cargo</dt><dd>editor, fotógrafo e barista amador</dd><dt>setor</dt><dd>curiosidade</dd></dl></div>\n      </div>\n      <div>\n        <p class="folio"><b>36</b><span>sobre</span></p>\n        <h1 class="d-xxl" style="margin-top:22px">Oi.</h1>\n        <div class="prose" style="margin-top:22px"${"en" === lang ? ' lang="en"' : ""}><p>${esc(L(CRR.copy.about))}</p></div>\n        \n        <section class="began" aria-labelledby="began-h">\n          <p class="small up">como isso começou</p>\n          <p class="prose" style="margin:8px 0 0">Com a Locabrary, um canal coreano no YouTube, e uma lista de músicos brasileiros anotada no caderno. <a href="${href("journal/fnt-001")}">A história inteira →</a></p>\n        </section>\n        <h2 class="d-m" style="margin-top:36px">Onde mais</h2>\n        <div style="max-width:560px;margin-top:8px">${CRR.links.map(([k, h, u]) => `<a class="menu-row" href="${u}" target="_blank" rel="noopener"><span>${k} ↗</span><span class="dots"></span><span>${esc(h)} </span></a>`).join("")}</div>\n        <h2 class="d-m" style="margin-top:36px">Créditos</h2>\n        <dl class="facts" style="max-width:620px"><div><dt>texto e fotos</dt><dd>Tonny</dd></div><div><dt>manuscritos</dt><dd>Tonny, no tablet</dd></div><div><dt>pesquisa</dt><dd>Tonny</dd></div><div><dt>capas das mixtapes</dt><dd>ilustrações originais feitas para o site</dd></div><div><dt>JA / KO</dt><dd>rascunhos, não revisados</dd></div></dl>\n      </div></div>`, 
  P.search = () => `<header class="opener">${folio("—", "busca")}<h1 class="d-xxl">Busca</h1><p class="deck">A busca abre em cima de qualquer página (atalho: <kbd>/</kbd>). Esta é a versão em página, para links diretos.</p><p><button class="btn" data-open-search>abrir a busca</button></p></header>`, 
  P.notFound = () => `<div class="lost404">\n      <div><p class="folio"><b>404</b><span>página não encontrada</span></p><h1 class="d-xxl" style="margin-top:24px">Ih, o disco pulou.</h1><p class="deck">Esta página não existe — ou mudou de lugar quando ninguém estava olhando.</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="${href("")}">voltar para a capa</a><button class="btn" data-open-search>buscar</button></p></div>\n      <svg class="skip-rec" viewBox="0 0 300 300" role="img" aria-label="Ilustração: um disco com um risco, e a agulha pulando."><circle cx="150" cy="150" r="140" fill="#3255a4"/>${[ 60, 80, 100, 120 ].map(r => `<circle cx="150" cy="150" r="${r}" fill="none" stroke="#fbfaf6" stroke-width="1.4" opacity=".45"/>`).join("")}<circle cx="150" cy="150" r="40" fill="#ff48b0"/><circle cx="150" cy="150" r="5" fill="#161616"/><path d="M70 90 L120 128 L104 132 L170 182" fill="none" stroke="#ffe800" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M280 20 L210 120" stroke="#161616" stroke-width="8" stroke-linecap="round"/><rect x="196" y="112" width="26" height="16" fill="#161616" transform="rotate(-55 209 120)"/></svg>\n    </div>`;
  const ROUTES = [ [ /^$/, P.home, "home" ], [ /^listening$/, P.listening, "listening" ], [ /^listening\/mixtapes\/([\w-]+)$/, P.mixtape, "listening" ], [ /^music$/, P.music, "music" ], [ /^music\/artists\/([\w-]+)$/, P.artist, "music" ], [ /^coffee$/, P.coffee, "coffee" ], [ /^coffee\/diaries$/, P.coffee, "coffee", "diario" ], [ /^coffee\/diaries\/([\w-]+)$/, P.diary, "coffee" ], [ /^coffee\/diaries\/([\w-]+)\/page$/, P.diaryPage, "coffee" ], [ /^coffee\/methods\/v60$/, P.v60, "coffee" ], [ /^places$/, P.places, "places" ], [ /^places\/([\w-]+)$/, P.place, "places" ], [ /^journal$/, P.journal, "journal" ], [ /^journal\/locabrary$/, P.locabrary, "journal" ], [ /^journal\/notebooks\/([\w-]+)$/, P.notebook, "journal" ], [ /^journal\/([\w-]+)$/, P.article, "journal" ], [ /^conversations$/, P.conversations, "conversations" ], [ /^about$/, P.about, "about" ], [ /^search$/, P.search, "" ] ];
  let current = null, path = "", pos = {}, key = null;
  try {
    pos = JSON.parse(sessionStorage.getItem("sb-pos")) || {};
  } catch (e) {}
  "scrollRestoration" in history && (history.scrollRestoration = "manual");
  const bare = h => (h || "").replace(/^#\/(pt|en|ja|ko)\//, "");
  let left = null;
  document.addEventListener("click", e => {
    const a = e.target.closest("#app a[href^='#/']");
    left = a ? bare(a.getAttribute("href")) : null;
  }, !0);
  const remember = () => {
    if (key) {
      pos[key] = {
        y: window.scrollY,
        d: $$("#app details").map(d => d.open),
        f: left
      };
      try {
        sessionStorage.setItem("sb-pos", JSON.stringify(pos));
      } catch (e) {}
    }
  };
  function goBack(to) {
    history.state && history.state.from === to ? history.back() : location.hash = to;
  }
  function route() {
    const h = location.hash.replace(/^#\/?/, ""), m = h.match(/^(pt|en|ja|ko)\/?(.*)$/);
    if (!m) {
      if (h && /^[\w-]+$/.test(h) && document.getElementById(h)) return;
      const first = (navigator.languages || [ navigator.language || "" ]).find(Boolean) || "";
      return void location.replace("#/" + (/^pt/i.test(first) ? "pt" : "en") + "/" + h);
    }
    remember();
    const was = key ? {
      path: path,
      lang: lang,
      state: pos[key]
    } : null, back = history.state && history.state.k;
    key = back || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), 
    back || history.replaceState({
      k: key,
      from: route.hash || null
    }, ""), left = null;
    let anchor = m[2].split("#")[1];
    path = m[2].split("#")[0].replace(/\/$/, ""), current && current.cleanup && current.cleanup(), 
    function() {
      for (const [el, r] of ORIG) if (el.isConnected) if (null == r.text) {
        null != r.html && (el.innerHTML = r.html, el.removeAttribute("data-tr"), null == r.lang ? el.removeAttribute("lang") : el.setAttribute("lang", r.lang));
        for (const [at, v] of Object.entries(r.attrs)) el.setAttribute(at, v);
      } else el.textContent = r.text;
      ORIG.clear(), mo.takeRecords();
    }(), lang = m[1];
    let arg, fn = P.notFound, sec = "";
    for (const [re, f, s, a] of ROUTES) {
      const r = path.match(re);
      if (r) {
        fn = f, arg = r[1], sec = s, anchor = anchor || a;
        break;
      }
    }
    document.documentElement.lang = LANGS[lang][1];
    const app = $("#app");
    app.setAttribute("lang", "pt-BR"), app.innerHTML = `<div class="page">${fn(arg)}</div>`, 
    current = fn, fn.after && fn.after(arg), function(sec) {
      $("#nav").innerHTML = SECTIONS.slice(1).map(([p, k]) => `<li><a href="${href(p)}"${sec === k ? ' aria-current="page"' : ""}>${esc(t(k))}</a></li>`).join(""), 
      $("#toc-list").innerHTML = SECTIONS.map(([p, k, n]) => `<li><a href="${href(p)}"${sec === k ? ' aria-current="page"' : ""}><span>${esc(t(k))}</span><i>p. ${n}</i></a></li>`).join("");
      const langs = Object.entries(LANGS).map(([k, [name, tag]]) => `<a href="#/${k}/${path}" lang="${tag}" hreflang="${tag}" aria-current="${k === lang}">${name}</a>`).join("");
      $("#langs").innerHTML = langs, $("#langs-m").innerHTML = langs;
      const langsF = `<div class="langs langs--f" role="group" aria-label="${esc(t("lang"))}" lang="${tag()}">${langs}</div>`, q = "pt" === lang ? "en" : "pt", lq = $("#lang-q");
      lq && (lq.href = `#/${q}/${path}`, lq.textContent = q.toUpperCase(), lq.setAttribute("hreflang", LANGS[q][1]), 
      lq.setAttribute("aria-label", LANGS[q][0])), $("#langs").setAttribute("aria-label", t("lang")), 
      $("#langs-m").setAttribute("aria-label", t("lang")), $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n)), 
      $("nav[aria-label]").setAttribute("aria-label", t("navMain")), $("[data-home]").setAttribute("href", href("")), 
      $("#fallback-slot").innerHTML = UI[lang].fb ? `<p class="fallback" lang="${LANGS[lang][1]}"><b>${esc(UI[lang].fb[0])}</b><span>${esc(UI[lang].fb[1])}</span></p>` : "", 
      $("#colophon").innerHTML = `<p class="colophon__big" aria-hidden="true">Still Brewing</p>\n      ${langsF}\n      <div class="colophon__grid">\n        <dl><dt>feito em</dt><dd>algum canto do Brasil, provavelmente com café</dd><dt>texto e fotos</dt><dd>Tonny</dd><dt>manuscritos</dt><dd>Tonny, no tablet</dd><dt>JA / KO</dt><dd>rascunho, não revisado</dd></dl>\n        <div><h2>Seções</h2><ul>${SECTIONS.slice(1).map(([p, k]) => `<li><a href="${href(p)}">${esc(t(k))}</a></li>`).join("")}</ul></div>\n        <div><h2>Fora daqui</h2><ul>${CRR.links.map(([k, h, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${k} ${esc(h)} ↗</a> </li>`).join("")}</ul></div>\n      </div>\n      `;
    }(sec), translate(document.body), app.querySelectorAll(".prose p:first-child").forEach(p => p.classList.toggle("no-dc", /^I[\s’'.,]/.test(p.textContent.trim())));
    const title = (app.querySelector("h1")?.innerText || "").replace(/\s+/g, " ").trim();
    document.title = (fn === P.home ? "Still Brewing" : title + " · Still Brewing") + " · The Coffee & Record Room";
    const sameInOther = was && was.path === path && was.lang !== lang, saved = back ? pos[back] : sameInOther ? was.state : null;
    saved ? function(p) {
      $$("#app details").forEach((d, i) => {
        p.d && null != p.d[i] && (d.open = p.d[i]);
      });
      const until = performance.now() + 1200;
      !function go() {
        window.scrollTo({
          top: p.y,
          behavior: "instant"
        }), Math.abs(window.scrollY - p.y) > 2 && performance.now() < until && requestAnimationFrame(go);
      }();
    }(saved) : anchor ? document.getElementById(anchor)?.scrollIntoView() : window.scrollTo(0, 0), 
    route.hash = location.hash, route.ready && (back && saved && null != saved.f && $$("#app a[href^='#/']").find(a => bare(a.getAttribute("href")) === saved.f) || app).focus({
      preventScroll: !0
    }), route.ready = !0, syncPlayerUI();
  }
  window.addEventListener("pagehide", remember);
  const S = {
    mix: null,
    min: !1
  };
  function syncPlayerUI() {
    const m = null == S.mix ? null : CRR.mixtapes[S.mix], e = m && embedOf(m.embed);
    $("#player").hidden = !e, $("#player").classList.toggle("min", S.min), $("#pl-min").textContent = S.min ? "+" : "–", 
    $("#pl-min").setAttribute("aria-expanded", !S.min), $("#pl-min").setAttribute("aria-label", S.min ? t("plOpen") : t("plMin")), 
    $("#pl-close").setAttribute("aria-label", t("plClose")), $("#pl-tag").textContent = m ? "mixtape 0" + m.n : "mixtape", 
    $("#pl-what").textContent = m ? m.title : "", $("#pl-track").textContent = e ? t("plVia").replace("{p}", e.prov) : "", 
    $$("[data-load]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.load === S.mix));
  }
  $("#pl-min").addEventListener("click", () => {
    S.min = !S.min, syncPlayerUI();
  }), $("#pl-close").addEventListener("click", function() {
    S.mix = null, S.min = !1, $("#pl-embed").innerHTML = "", syncPlayerUI();
  });
  const sDlg = $("#search"), q = $("#q");
  function runSearch() {
    const v = norm(q.value.trim()), on = $$("#search-f input:checked").map(i => i.value), out = $("#search-out");
    if (!v) return void (out.innerHTML = '<p class="search__hint">Tente: <a href="#" data-try="hermeto">hermeto</a>, <a href="#" data-try="kissa">kissa</a>, <a href="#" data-try="república">república</a>, <a href="#" data-try="v60">v60</a>, <a href="#" data-try="sakamoto">sakamoto</a>.</p>');
    const words = v.split(/\s+/), tight = squash(v), score = x => {
      const ti = norm(x.title), head = norm([ x.title, x.sub, x.terms ].join(" "));
      return ti.includes(v) ? 3 : words.every(w => head.includes(w)) || tight.length > 2 && squash([ x.title, x.terms ].join(" ")).includes(tight) ? 2 : /^[ぁ-ん]{1,2}$/.test(v) ? 0 : norm([ x.title, x.sub, x.extra ].join(" ")).includes(v) ? 1 : 0;
    }, res = [ ...CRR.mixtapes.map(m => ({
      k: "mixtape",
      title: m.title,
      sub: `mixtape 0${m.n} · ${m.mood.pt}`,
      p: "listening/mixtapes/" + m.slug,
      extra: ""
    })), ...CRR.artists.map(a => ({
      k: "artista",
      title: a.name,
      sub: `${a.from} · ${a.angle}`,
      p: "music/artists/" + a.slug,
      extra: [ a.lede, ...a.body, ...a.records.map(r => r[0]), ...(a.further || []).map(r => r[0]) ].join(" ")
    })), ...CRR.leads.map(n => ({
      k: "pista",
      title: n,
      sub: "anotado na discoteca",
      p: "music"
    })), ...CRR.places.map(p => ({
      k: "lugar",
      title: p.name,
      sub: [ p.hood, p.city && !p.city.includes("?") ? p.city : "", p.closed ? "fechou" : "radar" === p.visit ? "na lista, não visitado" : "visitado" ].filter(Boolean).join(" · "),
      p: "places/" + p.slug
    })), ...CRR.fnt.filter(f => f.pub).map(f => ({
      k: "nota",
      title: f.pt,
      sub: FNT_KIND[f.id][0],
      p: "journal/" + f.slug,
      extra: f.en
    })), ...CRR.notes.map(n => ({
      k: "manuscrito",
      title: n.title,
      sub: "caderno · manuscrito original",
      p: "journal/notebooks/" + n.id.toLowerCase(),
      extra: n.transcript
    })), ...DIARY().map(d => ({
      k: "diário",
      title: `${L(d.title)} · ${d.house}`,
      sub: L(d.line),
      p: "coffee/diaries/" + d.slug,
      own: !0,
      terms: [ ...Object.values(d.title), d.house, d.spot, d.observed && d.observed.text, ...d.terms || [] ].filter(Boolean).join(" "),
      extra: [ ...Object.values(d.line), ...Object.values(d.reading).flat(), d.transcript.replace(/\[[^\]]*\]/g, " ") ].join(" ")
    })), {
      k: "página",
      title: "V60",
      sub: "método, calculadora de proporção, timer",
      p: "coffee/methods/v60",
      extra: "cafe coffee pour over filtro"
    }, {
      k: "página",
      title: "Balcão",
      sub: "café, pacotes, latte art",
      p: "coffee",
      extra: "coffee latte art kissa"
    }, {
      k: "página",
      title: "Palco",
      sub: "conversas — em breve",
      p: "conversations",
      extra: "entrevista interview"
    }, {
      k: "página",
      title: "Sobre",
      sub: "quem escreve",
      p: "about",
      extra: "tonny about"
    }, {
      k: "página",
      title: "Glossário: 喫茶 kissa · 다방 dabang · cafezinho",
      sub: "na capa, perto do rodapé",
      p: "",
      extra: "kissa dabang cafezinho jazz kissa"
    } ].filter(x => on.includes(x.k)).map(x => [ score(x), x ]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).map(([, x]) => x);
    out.innerHTML = res.length ? `<p class="sr-only">${res.length} resultados</p><ul class="search__res">${res.slice(0, 40).map(x => `<li><a href="${href(x.p)}"><span class="k">${x.k}</span><span${x.own ? ` lang="${tag()}"` : ""}><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span></a></li>`).join("")}</ul>` : `<div class="search__empty"><b>Nada com “${esc(q.value)}”.</b>Tente outro nome ou ligue mais tipos acima.</div>`;
  }
  $("#search-f").innerHTML += [ [ "mixtape", "mixtapes" ], [ "artista", "artistas" ], [ "pista", "pistas" ], [ "lugar", "lugares" ], [ "nota", "notas" ], [ "manuscrito", "manuscritos" ], [ "diário", "diários" ], [ "página", "páginas" ] ].map(([k, l]) => `<label><input type="checkbox" value="${k}" checked> ${l}</label>`).join("");
  const openSearch = () => {
    sDlg.open || sDlg.showModal(), q.focus(), q.select(), runSearch();
  };
  q.addEventListener("input", runSearch), $("#search-f").addEventListener("change", runSearch), 
  q.addEventListener("keydown", e => {
    if ("ArrowDown" === e.key) {
      const a = $(".search__res a");
      a && (a.focus(), e.preventDefault());
    }
  }), $("#search-out").addEventListener("keydown", e => {
    const as = $$(".search__res a"), i = as.indexOf(document.activeElement);
    "ArrowDown" === e.key && i < as.length - 1 && (as[i + 1].focus(), e.preventDefault()), 
    "ArrowUp" === e.key && ((i > 0 ? as[i - 1] : q).focus(), e.preventDefault());
  }), $("#search-out").addEventListener("click", e => {
    const tr = e.target.closest("[data-try]");
    if (tr) return e.preventDefault(), q.value = tr.dataset.try, void runSearch();
    e.target.closest("a") && sDlg.close();
  }), $("#search-x").addEventListener("click", () => sDlg.close()), $("#open-search").addEventListener("click", openSearch), 
  sDlg.addEventListener("click", e => {
    e.target === sDlg && sDlg.close();
  });
  const toc = $("#toc");
  $("#open-toc").addEventListener("click", () => toc.showModal()), $("#toc-x").addEventListener("click", () => toc.close()), 
  toc.addEventListener("click", e => {
    e.target.closest("a") && toc.close();
  }), document.addEventListener("click", e => {
    const ld = e.target.closest("[data-load]");
    if (ld) return void function(i) {
      const m = CRR.mixtapes[i], e = embedOf(m.embed);
      e && (S.mix !== i && (S.mix = i, $("#pl-embed").innerHTML = `<iframe src="${e.src}" title="${esc(m.title)} — ${e.prov}" height="${e.h}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`), 
      S.min = !1, syncPlayerUI());
    }(+ld.dataset.load);
    if (e.target.closest("[data-open-search]")) return void openSearch();
    const bk = e.target.closest("[data-back]");
    if (bk && !e.ctrlKey && !e.metaKey && !e.shiftKey) return e.preventDefault(), void goBack(bk.getAttribute("href"));
    const an = e.target.closest("[data-anchor]");
    if (an) return e.preventDefault(), void document.querySelector(an.getAttribute("href"))?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
    if (e.target.closest("[data-yt]")) {
      const f = $("#facade");
      f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/oh-CctaoYhQ" title="Locabrary — AI PLAYLISTS ARE BANNED HERE" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>', 
      $("iframe", f).addEventListener("error", () => f.innerHTML = '<div class="err" style="margin:20px"><b>O vídeo não carregou.</b><a href="https://youtu.be/oh-CctaoYhQ" target="_blank" rel="noopener">Abrir direto no YouTube ↗</a></div>');
    }
  }), document.addEventListener("keydown", e => {
    "/" !== e.key || /input|textarea|select/i.test(document.activeElement.tagName) || sDlg.open || (e.preventDefault(), 
    openSearch());
  }), document.addEventListener("error", e => {
    const im = e.target;
    if ("IMG" === im.tagName) if (im.hasAttribute("data-dcut")) im.remove(); else if (im.hasAttribute("data-dpage")) {
      const b = document.createElement("p");
      b.className = "imgerr", b.lang = tag(), b.textContent = t("imgErr"), im.replaceWith(b);
    }
  }, !0), window.addEventListener("hashchange", route), route(), mo.observe(document.body, {
    childList: !0,
    subtree: !0,
    characterData: !0
  });
})();