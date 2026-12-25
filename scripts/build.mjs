import { versionModules } from "./version-modules.mjs";
import { mathActivities, mathWorksheet } from "../src/math.js";
import { versionStyles } from "./version-styles.mjs";
import { discovery, related } from "./discovery.mjs";
import { services, destination, artwork, heroCards } from "../src/service-promo.js";
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tool, esc, json } from "./views.mjs";
import { seasons, seasonWordSearchWords } from "../src/seasons.js";
import { currentSeasonId } from "../src/season-window.js";
const read = async (p) => JSON.parse(await readFile(p, "utf8"));
const s = await read("site.json"),
  growth = await read("growth.json"),
  messages = await read("src/messages.json"),
  articles = await read("content.json");
const origin = `https://${s.domain}`,
  langs = ["en", "ko", "ja", "es"],
  names = { en: "English", ko: "한국어", ja: "日本語", es: "Español" };
const url = (lang, path = "") =>
  origin + (lang === "en" ? "/" : `/${lang}/`) + path;
const local = (lang, path = "") => (lang === "en" ? "/" : `/${lang}/`) + path;
const trans =
  (lang) =>
  (key, v = {}) =>
    (messages[key]?.[lang] || key).replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
const themes = s.slug === "print" ? await read("src/themes.json") : [];
const daily = s.slug === "daily" ? await import("../src/logic.js") : null;
const packs = s.slug === "daily" ? (await import("../src/packs.js")).packs : [];
const categories =
  s.slug === "compare" ? (await import("../src/data.js")).categories : {};
const titleKey = {
  print: "Free printable activities",
  daily: "Daily flag quiz & practice",
  compare: "Compare countries, planets & heights",
}[s.slug];
const descKey = {
  print:
    "Make math worksheets with answers, bingo cards, mazes and English word searches. Customize, share and print in your browser.",
  daily:
    "Five new flags each UTC day. Learn country names in your language and practice by region without changing your daily streak.",
  compare:
    "Explore sourced measurements with proportional shapes, exact ratios and downloadable SVG images. Choose a pair or enter your own reference.",
}[s.slug];
const countryCodes = {
  kor: "KR",
  jpn: "JP",
  deu: "DE",
  ind: "IN",
  aus: "AU",
  bra: "BR",
  usa: "US",
};
const itemName = (item, lang) =>
  countryCodes[item[0]]
    ? new Intl.DisplayNames([lang], { type: "region" }).of(
        countryCodes[item[0]],
      )
    : trans(lang)(item[1]);
const fmt = (n, lang) => n.toLocaleString(lang, { maximumFractionDigits: 3 });
const printHow =
  "Choose a title and 1–12 sheets. Each sheet uses the next edition number. Print the puzzle first, then reveal the answers for a separate teaching copy.";
const bingoHow =
  "Choose a caller and decide whether a line or a full card wins. Call the words in random order. The center square is free, and each card contains 24 different entries.";
const ratioHow =
  "Ratio = first value ÷ second value. For areas, side lengths use the square root of the area ratio. Diameter and height use a linear scale.";
const compareHow =
  "Choose another pair, swap objects or enter a custom reference. Shared links preserve your settings; SVG downloads preserve the labels and exact values.";
const practiceHow =
  "Five questions are drawn from this group. Each has four choices from the same group. Review the names and flags below, then try a new round.";
const practiceNote =
  "Country names are localized. Flag emoji appearance depends on your device. Practice rounds do not save scores or change daily progress.";

const featuredPaths = {
  print: ["bingo/ocean/", "bingo/animals/", "word-search/animals/", "maze/easy/", "maze/medium/", "bingo/classroom/", "math/add-5/", "math/multiply-3/", "math/subtract-5/"],
};

const dennyServices = [
  ["portal", "DENNY/AI", () => "https://iamdenny.com/"],
  ["squishy", "말랑모아", (l) => `https://squishy.iamdenny.com/${l === "es" ? "en" : l}/`],
  ["games", "Denny Games", (l) => `https://games.iamdenny.com/${l === "ko" ? "ko" : "en"}/`],
  ["print", "Denny Print", (l) => `https://print.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["daily", "Denny Daily", (l) => `https://daily.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["compare", "Denny Compare", (l) => `https://compare.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["bracket", "Denny Bracket", (l) => `https://bracket.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["spin", "Denny Spin", (l) => `https://spin.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["type", "Denny Type", (l) => `https://type.iamdenny.com/${l === "en" ? "" : l + "/"}`],
  ["tools", "Everyday Tools", (l) => `https://tools.iamdenny.com/${l === "ko" ? "ko/" : ""}`],
];
const serviceLinks = (lang, t) =>
  `<nav class="denny-services" aria-label="${esc(t("More from Denny"))}"><span>${esc(t("More from Denny"))}</span>${dennyServices
    .filter(([id]) => id !== s.slug)
    .map(([, name, href]) => `<a href="${href(lang)}">${esc(name)}</a>`)
    .join("")}</nav>`;

function catalog(lang) {
  const t = trans(lang),
    out = [];
  if (s.slug === "print") {
    for (const th of themes)
      for (const mode of ["bingo", "words"]) {
        const words =
          mode === "bingo"
            ? th.words[lang]
            : [...new Set(th.words.en.map((x) => x.toUpperCase().replace(/[^A-Z]/g, "")))].filter(x => x.length >= 2 && x.length <= 12).slice(0, 10);
        // Page titles carry the search phrasing (e.g. Korean "빙고판 만들기
        // A4 PDF"); the shorter sheet title is what prints on the activity.
        const sheetTitle = t(
          mode === "bingo"
            ? "{theme} bingo cards"
            : "{theme} English word search",
          { theme: t(th.name) },
        );
        const title = t(
          mode === "bingo"
            ? "{theme} bingo card maker · free printable A4 PDF"
            : "{theme} English word search · free printable with answer key",
          { theme: t(th.name) },
        );
        const desc = t(
          mode === "bingo"
            ? "Make {theme} bingo cards for free: edit the ready-made words, choose an edition and print a different A4 card for each player, or save as PDF. No account needed."
            : "Free {theme} English word search: find the {n} words in a 12 × 12 grid, then print the answer key separately. Words run right, down or diagonally down-right. A4 and PDF friendly.",
          { theme: t(th.name), n: words.length },
        );
        const intro = t(
          mode === "bingo"
            ? "Print a different {theme} bingo card for every player: the same 24 words are shuffled on each sheet, and the center square is free. Edit any word before printing, choose how many sheets you need, then print on A4 or save the set as a PDF for later."
            : "This {theme} word search hides {n} English words in a 12 × 12 grid. Print the puzzle first, and use Show answers only when you print the teacher's answer key.",
          { theme: t(th.name), n: words.length },
        );
        out.push({
          path: `${mode === "bingo" ? "bingo" : "word-search"}/${th.id}/`,
          title,
          desc,
          preset: {
            mode,
            words,
            title: sheetTitle,
            bingoWords: th.words[lang],
            wordSearchWords: [
              ...new Set(
                th.words.en.map((x) =>
                  x.toUpperCase().replace(/[^A-Z]/g, ""),
                ),
              ),
            ]
              .filter((x) => x.length >= 2 && x.length <= 12)
              .slice(0, 10),
          },
          body: `<p>${esc(intro)}</p><h2>${t("Word list")}</h2><ul class="word-catalog">${words.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h2>${t("How it works")}</h2><p>${t(printHow)}</p><p>${mode === "bingo" ? t(bingoHow) : t("Bingo needs 24 unique words. Word search uses 3–12 words, A–Z only, up to 12 letters each.")}</p>`,
        });
      }
    for (const activity of mathActivities) {
      const index=langs.indexOf(lang), name=activity.title[index];
      const title=t("{name} · printable math worksheet with answer key",{name});
      const desc=t("{name}: a printable math worksheet with 24 distinct exercises and a separate answer key. Change the edition for a new sheet, print up to 12 copies on A4 or save as PDF.",{name});
      const sample=mathWorksheet(activity.id,1).slice(0,6);
      out.push({path:`math/${activity.id}/`,title,desc,
        preset:{mode:"math",mathId:activity.id,title:name,words:themes[0].words[lang]},
        body:`<p>${esc(t("A {name} worksheet for pencil-and-paper practice: 24 exercises on one sheet, with the answer key kept separate so learners cannot peek. A new edition number makes a fresh set with the same learning goal, which makes it easy to print a week's worth at once.",{name}))}</p><h2>${t("Learning goal")}</h2><p>${esc(activity.how[index])}</p><h2>${t("Sample exercises")}</h2><ol>${sample.map(q=>`<li>${esc(q.prompt)} <strong>${t("Answer")}: ${esc(q.answer)}</strong></li>`).join("")}</ol><h2>${t("How it works")}</h2><p>${t(printHow)}</p><p>${t("Print the question sheet before revealing answers. A new edition changes the exercise selection and order, while keeping the same learning goal.")}</p>`});
    }
    for (const [i, size] of [10, 14, 20].entries()) {
      const sheetTitle = t("{theme} maze · {size} × {size}", {
        theme: t(["Easy", "Medium", "Challenging"][i]),
        size,
      });
      const title = t(
        "{theme} printable maze · {size} × {size} with answer key",
        { theme: t(["Easy", "Medium", "Challenging"][i]), size },
      );
      out.push({
        path: `maze/${["easy", "medium", "challenging"][i]}/`,
        title,
        desc: t(
          "Free printable {size} × {size} maze with one route from top to bottom and a separate answer view. Change the edition to make another puzzle of the same size; print on A4 or save as PDF.",
          { size },
        ),
        preset: {
          mode: "maze",
          size,
          title: sheetTitle,
          words: themes[0].words[lang],
        },
        body: `<p>${t("One route leads from the entrance at the top to the exit at the bottom. Print the maze first; reveal the answer path only for the copy you keep.")}</p><h2>${t("How it works")}</h2><p>${t(printHow)}</p><p>${t("Start at the opening at the top. Find the exit at the bottom.")}</p>`,
      });
    }
  }
  if (s.slug === "daily")
    for (const pack of packs) {
      const pool = daily.countries.filter(
        (c) => !pack.codes || pack.codes.includes(c[0]),
      );
      out.push({
        path: `practice/${pack.id}/`,
        title: t("{region} flag practice", { region: t(pack.name) }),
        desc: t(
          "Learn {n} country flags from {region}, then answer five questions with localized country names. Play again with a new selection.",
          { region: t(pack.name), n: pool.length },
        ),
        preset: { pack: pack.id },
        body: `<h2>${t("Countries in this pack")}</h2><ul class="flag-catalog">${pool.map((c) => `<li><span aria-hidden="true">${daily.emoji(c[0])}</span> ${esc(new Intl.DisplayNames([lang], { type: "region" }).of(c[0]))}</li>`).join("")}</ul><h2>${t("How it works")}</h2><p>${t(practiceHow)}</p><p>${t(practiceNote)}</p>`,
      });
    }
  if (s.slug === "compare")
    for (const [category, c] of Object.entries(categories))
      for (let i = 0; i < c.items.length; i++)
        for (let j = i + 1; j < c.items.length; j++) {
          const a = c.items[i],
            b = c.items[j],
            an = itemName(a, lang),
            bn = itemName(b, lang),
            ratio = a[2] / b[2],
            ratioText =
              ratio < 0.001 ? ratio.toExponential(2) : fmt(ratio, lang);
          const title =
            t("{a} vs {b}", { a: an, b: bn }) + " · " + t(c.dimension);
          out.push({
            path: `${category}/${a[0]}-vs-${b[0]}/`,
            title,
            desc:
              t("{a} has {ratio} times the {dimension} of {b}.", {
                a: an,
                b: bn,
                ratio: ratioText,
                dimension: t(c.dimension),
              }) +
              " " +
              t(
                "Choose another pair, swap objects or enter a custom reference. Shared links preserve your settings; SVG downloads preserve the labels and exact values.",
              ),
            preset: { category, first: a[0], second: b[0] },
            body: `<h2>${t("Measurement")}: ${t(c.dimension)}</h2><table class="data-table"><thead><tr><th>${t("First object")}</th><th>${t("Value")}</th></tr></thead><tbody>${[a, b].map((x) => `<tr><th>${esc(itemName(x, lang))}</th><td>${fmt(x[2], lang)} ${c.unit}</td></tr>`).join("")}</tbody></table><p>${fmt(a[2], lang)} ÷ ${fmt(b[2], lang)} ≈ ${ratioText}</p><h2>${t("Sources & method")}</h2><p>${t(c.note)}</p><p>${t(ratioHow)}</p><p><a href="${c.source}">${category === "area" ? "World Bank · 2024" : category === "space" ? "NASA Planetary Fact Sheet" : "Eiffel Tower"}</a>${category === "height" ? ' · <a href="https://www.skyscrapercenter.com/building/burj-khalifa/3">CTBUH · Burj Khalifa</a>' : ""}</p><p>${t(compareHow)}</p>`,
          });
        }
  return [...out.filter(p => !p.path.startsWith("math/")), ...out.filter(p => p.path.startsWith("math/"))];
}
await rm("dist", { recursive: true, force: true });
await mkdir("dist");
await cp("src", "dist", { recursive: true });
await rm("dist/body.html");
const publicConfig = { ...growth, siteDomain: s.domain };
delete publicConfig.indexNowKey;
const pages = [];
function frame(
  lang,
  path,
  title,
  desc,
  content,
  preset = null,
  alternates = langs,
  extraGraph = [],
) {
  const t = trans(lang),
    u = url(lang, path),
    home = path === "";
  const graph = [
    {
      "@type": "WebSite",
      "@id": url(lang) + "#website",
      url: url(lang),
      name: s.name,
      inLanguage: lang,
    },
    {
      "@type": "WebPage",
      "@id": u + "#page",
      url: u,
      name: title,
      description: desc,
      inLanguage: lang,
      isPartOf: { "@id": url(lang) + "#website" },
      dateModified: "2026-10-22",
      author: {
        "@type": "Person",
        name: "Denny Lim",
        url: "https://iamdenny.com/",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: s.name, item: url(lang) },
        ...(!home
          ? [{ "@type": "ListItem", position: 2, name: title, item: u }]
          : []),
      ],
    },
  ];
  graph.push(...extraGraph);
  if (preset)
    graph.push({
      "@type": "WebApplication",
      name: title,
      url: u,
      inLanguage: lang,
      applicationCategory:
        s.slug === "daily" ? "GameApplication" : "UtilitiesApplication",
      operatingSystem: "Any web browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  const localized = Object.fromEntries(
    Object.entries(messages).map(([k, v]) => [k, v[lang]]),
  );
  const promoted = services.find(service => service.id !== s.slug);
  const creative = artwork(promoted, lang);
  const promotion = `<aside class="service-promo no-print" data-service-promo="${s.slug}" aria-label="${esc(t("From the same maker"))}"><small>${esc(t("From the same maker"))}</small><a href="${destination(promoted, lang)}" referrerpolicy="no-referrer" aria-label="${esc(promoted.name)}"><picture lang="${creative.language}"><source media="(max-width: 600px)" srcset="${creative.mobile}" width="${creative.mobileWidth}" height="${creative.mobileHeight}"><img src="${creative.wide}" width="${creative.width}" height="${creative.height}" alt="${esc(promoted.name)}" decoding="async"></picture></a></aside>`;
  const ad = `<aside class="ad-placement no-print" data-ad-placement aria-label="${t("Advertisement")}"><small>${t("Advertisement")}</small><div class="ad-empty" data-ad-empty><p>${t("Ads appear here after permission. You can keep using every tool without ads.")}</p><button class="secondary" type="button" data-open-ads>${t("Privacy settings")}</button></div></aside>`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | ${s.name}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="${path === "404.html" ? "noindex" : "index,follow,max-image-preview:large"}"><link rel="canonical" href="${u}">${alternates.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l, path)}">`).join("")}${alternates.length ? `<link rel="alternate" hreflang="x-default" href="${url("en", path)}">` : ""}<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${u}"><meta property="og:locale" content="${{ en: "en_US", ko: "ko_KR", ja: "ja_JP", es: "es_ES" }[lang]}"><meta property="og:image" content="${origin}/social.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/social.png">${growth.bingVerification ? `<meta name="msvalidate.01" content="${esc(growth.bingVerification)}">` : ""}${growth.naverVerification ? `<meta name="naver-site-verification" content="${esc(growth.naverVerification)}">` : ""}${growth.pinterestVerification ? `<meta name="p:domain_verify" content="${esc(growth.pinterestVerification)}">` : ""}<meta name="google-adsense-account" content="${growth.publisher}"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script></head><body><a class="skip" href="#main">${t("Skip to content")}</a><header><a class="brand" href="${local(lang)}">denny<b> ${s.slug}.</b></a><nav aria-label="${t("Main navigation")}"><a href="${local(lang, "activities/")}">${t("Explore")}</a><a href="${local(lang, "guides/")}">${t("Guides")}</a><a href="${local(lang, "about/")}">${t("About")}</a></nav><nav class="languages" aria-label="${t("Language")}">${(alternates.length ? alternates : langs).map((l) => `<a data-language href="${local(l, alternates.includes(l) ? path : "")}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="page"' : ""}>${names[l]}</a>`).join("")}</nav></header><main id="main">${promotion}${heroCards(lang, "print")}<div class="page-layout"><div class="page-content">${preset ? `<noscript><p>${t("Enable JavaScript to use this interactive tool.")}</p></noscript>` : ""}${content}</div>${ad}</div></main><footer><span>© 2026 ${s.name}</span><div><a href="${local(lang, "about/")}">${t("About & contact")}</a><a href="${local(lang, "privacy/")}">${t("Privacy")}</a><button id="privacy-settings" class="secondary">${t("Privacy settings")}</button><a href="https://github.com/iamdenny/denny-${s.slug}">${t("Source")}</a></div>${serviceLinks(lang, t)}</footer><section id="privacy-consent" class="consent no-print" tabindex="-1" hidden></section><script id="locale-messages" type="application/json">${json(localized)}</script><script id="page-preset" type="application/json">${json(preset || {})}</script><script id="ad-config" type="application/json">${json(publicConfig)}</script><script type="module" src="/site.js"></script><script type="module" src="/service-promo.js"></script><script type="module" src="/adsterra.js"></script><script type="module" src="/analytics.js"></script><script type="module" src="/ads.js"></script>${preset ? '<script type="module" src="/app.js"></script>' : ""}<script type="module" src="/catalog-search.js"></script></body></html>`;
}
async function emit(
  lang,
  path,
  title,
  desc,
  content,
  preset = null,
  alternates = langs,
  extraGraph = [],
) {
  const dir = "dist" + local(lang, path);
  await mkdir(dir, { recursive: true });
  await writeFile(
    dir + "index.html",
    frame(lang, path, title, desc, content, preset, alternates, extraGraph),
  );
  pages.push({ lang, path, title, url: url(lang, path), alternates });
}
// Season packs are landing pages over the existing catalog, not catalog
// activities themselves, so the activity count and manifest stay unchanged.
function seasonBanner(lang) {
  const t = trans(lang),
    i = langs.indexOf(lang),
    current = currentSeasonId(seasons),
    ordered = [...seasons].sort(
      (a, b) => (b.id === current) - (a.id === current),
    );
  return `<section class="season-banner no-print" data-season-banner aria-label="${esc(t("Season packs"))}"><h2>${t("Season packs")}</h2><div class="catalog-grid">${ordered
    .map(
      (season) =>
        `<article class="card season-card${season.id === current ? " is-current" : ""}" data-season-windows="${esc(JSON.stringify(season.windows))}"><p class="season-now" data-season-current-label${season.id === current ? "" : " hidden"}>${t("This season")}</p><h3><a href="${local(lang, `seasons/${season.id}/`)}">${esc(season.title[i])}</a></h3><p>${esc(season.desc[i])}</p><p><a href="${local(lang, `seasons/${season.id}/`)}">${t("Open the pack →")}</a></p></article>`,
    )
    .join("")}</div></section><script type="module" src="/season-banner.js"></script>`;
}
function seasonContent(lang, season, items, cards) {
  const t = trans(lang),
    i = langs.indexOf(lang),
    sheetTitle = t("{name} bingo", { name: season.name[i] }),
    wsWords = seasonWordSearchWords(season),
    wsTitle = t("{theme} English word search", { theme: season.name[i] }),
    wsHref =
      local(lang) +
      "#" +
      new URLSearchParams({
        mode: "words",
        title: wsTitle,
        words: wsWords.join("\n"),
      }).toString(),
    preset = {
      mode: "bingo",
      words: season.words[lang],
      title: sheetTitle,
      bingoWords: season.words[lang],
      wordSearchWords: wsWords,
    },
    packCards = [
      {
        href: "#play",
        title: sheetTitle,
        desc: t(
          "Make a different card for each player right on this page — edit the words, choose the sheets, print on A4 or save as PDF.",
        ),
      },
      {
        href: wsHref,
        title: wsTitle,
        desc: t(
          "Find {n} English words from this pack in a 12 × 12 grid, with a separate answer key.",
          { n: wsWords.length },
        ),
      },
      ...season.activities
        .map((path) => items.find((p) => p.path === path))
        .filter(Boolean)
        .map((p) => ({ href: local(lang, p.path), title: p.title, desc: p.desc })),
    ],
    otherSeasons = seasons.filter((other) => other.id !== season.id),
    faq = season.faq?.[i] || [],
    faqHtml = faq.length
      ? `<h2>${t("Frequently asked questions")}</h2>${faq
          .map(
            ([q, a]) =>
              `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`,
          )
          .join("")}`
      : "";
  return {
    preset,
    faq,
    html:
      `<section class="hero"><p class="eyebrow">${t("Season packs")} · ${esc(season.name[i])}</p><h1>${esc(season.title[i])}</h1><p class="lead">${esc(season.desc[i])}</p></section>` +
      tool(s.slug, t, preset) +
      `<article class="info"><p>${esc(season.intro[i])}</p><h2>${t("In this pack")}</h2><div class="catalog-grid">${packCards
        .map(
          (card) =>
            `<article class="card"><h3><a href="${esc(card.href)}">${esc(card.title)}</a></h3><p>${esc(card.desc)}</p></article>`,
        )
        .join("")}</div><h2>${t("Word list")}</h2><ul class="word-catalog">${season.words[lang].map((word) => `<li>${esc(word)}</li>`).join("")}</ul><h2>${t("How it works")}</h2><p>${t(printHow)}</p><p>${t(bingoHow)}</p>${faqHtml}<h2>${t("More season packs")}</h2>${cards(
        otherSeasons.map((other) => ({
          path: `seasons/${other.id}/`,
          title: other.title[i],
          desc: other.desc[i],
        })),
      )}</article>`,
  };
}
for (const lang of langs) {
  const t = trans(lang),
    items = catalog(lang),
    cards = (list) =>
      `<div class="catalog-grid">${list.map((p) => `<article class="card"><h3><a href="${local(lang, p.path)}">${esc(p.title)}</a></h3><p>${esc(p.desc)}</p></article>`).join("")}</div>`;
  const hero = (title, desc) =>
    `<section class="hero"><p class="eyebrow">${t("Free tools. No account required.")}</p><h1>${esc(title)}</h1><p class="lead">${esc(desc)}</p></section>`;
  const defaultPreset =
    s.slug === "print" ? { words: themes[0].words[lang] } : {};
  await emit(
    lang,
    "",
    t(titleKey),
    t(descKey),
    hero(t(titleKey), t(descKey)) +
      tool(s.slug, t, defaultPreset) +
      (s.slug === "print" ? seasonBanner(lang) : "") +
      discovery(s.slug,lang,items,p=>local(lang,p.path)) +
      `<section class="info"><h2>${t("Popular activities")}</h2>${cards((featuredPaths[s.slug] || []).map((path) => items.find((p) => p.path === path)).filter(Boolean))}<p><a class="button" href="${local(lang, "activities/")}">${t("All activities")} (${items.length}) →</a></p></section>`,
    defaultPreset,
  );
  for (const p of items)
    await emit(
      lang,
      p.path,
      p.title,
      p.desc,
      hero(p.title, p.desc) +
        tool(s.slug, t, p.preset) +
        `<article class="info">${p.body}<p class="muted">${t("Updated 23 October 2026 · Denny Lim")}</p><h2>${t("Related activities")}</h2>${cards(related(items,p,6))}</article>`,
      p.preset,
    );
  if (s.slug === "print")
    for (const season of seasons) {
      const { preset, html, faq } = seasonContent(lang, season, items, cards);
      await emit(
        lang,
        `seasons/${season.id}/`,
        season.title[langs.indexOf(lang)],
        season.desc[langs.indexOf(lang)],
        html,
        preset,
        langs,
        faq.length
          ? [
              {
                "@type": "FAQPage",
                "@id": url(lang, `seasons/${season.id}/`) + "#faq",
                inLanguage: lang,
                mainEntity: faq.map(([q, a]) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              },
            ]
          : [],
      );
    }
  await emit(
    lang,
    "activities/",
    t("All activities"),
    t(descKey),
    hero(t("All activities"), t(descKey)) + `<label for="activity-search">${t("Search activities")}</label><input type="search" id="activity-search" aria-controls="activity-catalog" autocomplete="off"><p id="activity-count" role="status">${items.length} / ${items.length}</p><div id="activity-catalog">${cards([...items.slice(-100),...items.slice(0,-100)])}</div>`,
  );
  await emit(
    lang,
    "guides/",
    t("Guides"),
    t(descKey),
    hero(t("Guides"), t(descKey)) +
      `<article class="info"><h2>${t("How it works")}</h2>${(s.slug === "print" ? [printHow, bingoHow, "Bingo needs 24 unique words. Word search uses 3–12 words, A–Z only, up to 12 letters each."] : s.slug === "daily" ? [practiceHow, practiceNote] : [compareHow, ratioHow]).map((k) => `<p>${t(k)}</p>`).join("")}</article>` +
      cards(items) +
      (lang === "en"
        ? `<section class="info">${articles.map((a) => `<p><a href="/${a.path}/">${esc(a.title)}</a></p>`).join("")}</section>`
        : ""),
  );
  await emit(
    lang,
    "about/",
    t("About these tools"),
    t(descKey),
    hero(t("About these tools"), t("Free tools. No account required.")) +
      `<article class="info"><p>${t("Independent tools by Denny Lim. No account is required. Activities run in your browser. Source code and issue tracking are public; do not put private information in public issues.")}</p><p>${t("Guides describe how each printable actually works. Bingo, word search, maze and math sheets are generated in your browser, and answer keys print separately from the question sheet. Localized pages keep the same activities and functionality. Corrections are welcome through the repository.")}</p><a href="https://github.com/iamdenny/denny-${s.slug}/issues">GitHub Issues</a></article>`,
  );
  const privacy = [
    [
      "Your input and progress",
      "Inputs are processed locally. Daily progress stays in this browser. Shared links include the settings you choose, so avoid private information. Reset progress or clear site data to remove local records.",
    ],
    [
      "Hosting and fonts",
      "GitHub Pages hosts this site. Google Fonts supplies fonts. These providers receive ordinary connection information such as IP addresses under their own privacy policies.",
    ],
    [
      "Advertising and analytics",
      "Optional Adsterra ads load only after you allow advertising, and Google Analytics loads only after you allow usage measurement. Providers may process cookies, device and connection information. Separate choices are stored for up to 180 days and shared across Denny services on iamdenny.com. You can change them under Privacy settings in the footer. Refusing does not restrict any tool. AdSense is not served while approval is pending.",
    ],
  ];
  await emit(
    lang,
    "privacy/",
    t("Privacy"),
    t(
      "Inputs are processed locally. Daily progress stays in this browser. Shared links include the settings you choose, so avoid private information. Reset progress or clear site data to remove local records.",
    ),
    hero(t("Privacy"), t("Updated 22 October 2026 · Denny Lim")) +
      `<article class="info">${privacy.map(([h, p]) => `<h2>${t(h)}</h2><p>${t(p)}</p>`).join("")}<p>${t("Analytics receives page paths and feature names. We exclude URL queries, URL fragments, user-entered text, custom values and quiz answers. Withdrawing consent stops future collection on this site; it does not remove data already processed by the provider.")}</p><ul><li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a></li><li><a href="https://policies.google.com/privacy">Google</a></li><li><a href="https://adsterra.com/privacy-policy/">Adsterra</a></li></ul></article>`,
  );
}
// Keep existing published English guides at their established URLs. Do not claim untranslated articles as language equivalents.
for (const a of articles)
  await emit(
    "en",
    a.path + "/",
    a.title,
    a.description,
    `<article class="info"><h1>${esc(a.title)}</h1><p class="lead">${esc(a.answer)}</p><a class="button" href="${esc(a.cta)}">${esc(a.action)} ↗</a><h2>How it works</h2><p>${esc(a.how)}</p><h2>What to know</h2><p>${a.detail}</p><p><a href="/activities/">All activities</a></p></article>`,
    null,
    ["en"],
  );
await writeFile(
  "dist/404.html",
  frame(
    "en",
    "404.html",
    "Page not found",
    "Find your way back to our free tools.",
    '<h1>Page not found</h1><a href="/">Go home</a>',
    null,
    [],
  ),
);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages.map((p) => `<url><loc>${p.url}</loc>${p.alternates.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p.path)}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${url("en", p.path)}"/><lastmod>2026-10-24</lastmod></url>`).join("")}</urlset>`,
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
await writeFile(
  "dist/llms.txt",
  `# ${s.name}\n\n> ${trans("en")(descKey)}\n\n## Languages\n${langs.map((l) => `- [${names[l]}](${url(l)})`).join("\n")}\n\n## Activities and reference pages\n${pages
    .filter((p) => p.lang === "en")
    .map((p) => `- [${p.title}](${p.url})`)
    .join(
      "\n",
    )}\n\nGenerated comparisons use stated reference measurements, not maps or volumes. This file is a navigation aid, not a guarantee of AI citation.\n`,
);
await writeFile(
  "dist/ads.txt",
  `google.com, ${growth.publisher.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n`,
);
await writeFile(`dist/${growth.indexNowKey}.txt`, growth.indexNowKey);
await writeFile(
  "dist/favicon.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#252821"/><text x="19" y="47" fill="white" font-size="48" font-family="sans-serif">d</text></svg>',
);
const sha =
  process.env.GITHUB_SHA ||
  execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
await writeFile(
  "dist/release.json",
  json({
    sha,
    site: s.name,
    builtAt: new Date().toISOString(),
    pages: pages.length,
    activities: catalog("en").length,
    languages: langs,
  }),
);
console.log(
  `Built ${s.name}: ${pages.length} indexable pages in ${langs.length} languages`,
);

await writeFile("dist/activity-manifest.json", json({activities: catalog("en").map(p=>p.path)}));

versionModules("dist");
versionStyles("dist");
