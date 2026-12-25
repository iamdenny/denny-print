// Owned-service creative, copied locally from each public promotion kit.
export const services = [
  { id: "games", name: "Denny Games", url: "https://games.iamdenny.com/" },
  { id: "tools", name: "Everyday Tools", url: "https://tools.iamdenny.com/" },
  { id: "modutt", name: "MODU TT", url: "https://modutt.kr/busu/" },
];
export function destination(service, locale) {
  if (service.id === "modutt") return service.url;
  return service.url + (locale === "ko" ? "ko/" : "en/");
}
export function artwork(service, locale) {
  const lang = locale === "ko" ? "ko" : "en";
  const root = "/service-promo/";
  if (service.id === "games") return { wide: root + `denny-games-${lang}-970x250.png`, mobile: root + `denny-games-${lang}-320x100.png`, width: 970, height: 250, mobileWidth: 320, mobileHeight: 100, language: lang };
  if (service.id === "modutt") return { wide: root + "modutt-wide-light.svg", mobile: root + "modutt-mobile-light.svg", width: 1200, height: 300, mobileWidth: 320, mobileHeight: 100, language: "ko" };
  return { wide: root + "everyday-tools-ko-banner-1500x500.webp", mobile: root + "everyday-tools-ko-banner-1500x500.webp", width: 1500, height: 500, mobileWidth: 1500, mobileHeight: 500, language: "ko" };
}
export function chooseService(current, random = Math.random) {
  const choices = services.filter(service => service.id !== current);
  return choices[Math.min(choices.length - 1, Math.max(0, Math.floor(random() * choices.length)))];
}
if (typeof document !== "undefined") {
  const banner = document.querySelector("[data-service-promo]");
  if (banner) {
    const service = chooseService(banner.dataset.servicePromo);
    const creative = artwork(service, document.documentElement.lang);
    const link = banner.querySelector("a");
    link.href = destination(service, document.documentElement.lang);
    link.setAttribute("aria-label", service.name);
    const picture = banner.querySelector("picture");
    picture.lang = creative.language;
    const source = picture.querySelector("source");
    source.srcset = creative.mobile;
    source.width = creative.mobileWidth;
    source.height = creative.mobileHeight;
    const img = picture.querySelector("img");
    img.src = creative.wide;
    img.width = creative.width;
    img.height = creative.height;
    img.alt = service.name;
  }
}

const heroes = {
  squishy: { url: "https://squishy.iamdenny.com/", icon: "✿", name: { ko: "말랑모아 스퀴시 도안", en: "Squishy Garden templates", ja: "スクイーズ型紙", es: "Plantillas squishy" }, desc: { ko: "무료 인쇄 도안 890여 개", en: "890+ free printable templates", ja: "無料型紙890点以上", es: "Más de 890 plantillas gratis" } },
  print: { url: "https://print.iamdenny.com/", icon: "▦", name: { ko: "Denny Print 학습지", en: "Denny Print worksheets", ja: "Denny Print ワークシート", es: "Hojas Denny Print" }, desc: { ko: "빙고·학습지 무료 인쇄", en: "Free printable bingo & worksheets", ja: "ビンゴ・学習プリント無料", es: "Bingo y fichas gratis" } },
  spin: { url: "https://spin.iamdenny.com/", icon: "◎", name: { ko: "Denny Spin 룰렛", en: "Denny Spin wheel", ja: "Denny Spin ルーレット", es: "Ruleta Denny Spin" }, desc: { ko: "발표자·당첨자 뽑기 룰렛", en: "Pick a winner with a spin", ja: "抽選ルーレット", es: "Gira y elige ganador" } },
  bracket: { url: "https://bracket.iamdenny.com/", icon: "⑂", name: { ko: "Denny Bracket 대진표", en: "Denny Bracket maker", ja: "Denny Bracket トーナメント表", es: "Cuadro Denny Bracket" }, desc: { ko: "토너먼트 대진표 만들기", en: "Build a tournament bracket", ja: "トーナメント表を作成", es: "Crea un cuadro de torneo" } },
};
export function heroCards(lang, self) {
  const l = heroes.squishy.name[lang] ? lang : "en";
  const cards = Object.entries(heroes).filter(([id]) => id !== self).map(([id, h]) =>
    `<a class="hero-cross-card" href="${h.url}${l}/?utm_source=cross_banner&utm_medium=banner&utm_campaign=hero_cross" target="_blank" rel="noopener noreferrer"><span class="hero-cross-icon" aria-hidden="true">${h.icon}</span><span><strong>${h.name[l]}</strong><small>${h.desc[l]}</small></span><span aria-hidden="true">→</span></a>`).join("");
  return `<nav class="hero-cross" aria-label="${{ko:"함께 쓰면 좋은 서비스",en:"More free tools",ja:"あわせて使えるサービス",es:"Más herramientas gratis"}[l]}">${cards}</nav>`;
}
