const translations = {
  ja: {
    displayName: "丑満 どき",
    reading: "うしみつ どき",
    avatarBubble: "2026年7月の一挙配信からYOI沼～！",
    lead: "ヴィク勇で絵を描いてます💜💙<br>ヴィクトル攻め・勇利受けの左右ガチ固定厨なので、リバなど苦手なものは、自分でそっと自衛しています。",
    contactNote: "♥イラスト・漫画のリクエストは、制作のプレッシャーになってしまうためお引き受けしておりません。ごめんなさい。<span class=\"note-rule\" aria-hidden=\"true\"></span>♥その他、なにかご用がありましたらXのチャットかushimitsud@gmail.comまでご連絡ください。",
    aboutLabel: "ABOUT ME",
    bio: "",
    linkTitle: "X / @dokishka",
    linkDescription: "日々の絵とつぶやきはこちら",
    pixivTitle: "pixiv",
    pixivDescription: "X絵のまとめ",
    poipikuTitle: "ぽいぴく",
    poipikuDescription: "すけべなやつ",
    lastUpdated: "LAST UPDATED / 2026.10.02"
  },
  en: {
    displayName: "Ushimitsu Doki",
    reading: "",
    avatarBubble: "I fell into Yuri!!! on ICE after the July 2026 marathon stream!",
    lead: "Viktuuri only — strictly top Viktor / bottom Yuuri, no switching! 💙💜",
    contactNote: "♥I’m sorry, but I don’t accept illustration or comic requests, as they put pressure on me when creating.<span class=\"note-rule\" aria-hidden=\"true\"></span>♥If you need to reach me for anything else, please contact me via chat on X or by email at ushimitsud@gmail.com.<span class=\"note-rule\" aria-hidden=\"true\"></span>♥I can read English, but I use a translator when replying. Feel free to comment in any language! I love connecting with people from around the world 💕",
    aboutLabel: "ABOUT ME",
    bio: "",
    linkTitle: "X / @dokishka",
    linkDescription: "Daily art and thoughts",
    pixivTitle: "pixiv",
    pixivDescription: "A collection of my X art",
    poipikuTitle: "poipiku",
    poipikuDescription: "NSFW works",
    lastUpdated: "LAST UPDATED / 2026.10.02"
  }
};

const buttons = document.querySelectorAll("[data-lang]");
const localizedNodes = document.querySelectorAll("[data-i18n]");

function setLanguage(language) {
  localizedNodes.forEach((node) => {
    const copy = translations[language][node.dataset.i18n];
    if (copy !== undefined) node.innerHTML = copy;
  });
  document.documentElement.lang = language;
  document.title = language === "ja" ? "丑満 どき" : "USHIMITSU DOKI";
  buttons.forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

const siteTimeZone = "Asia/Tokyo";
const lastUpdatedChangeAt = Date.parse("2027-01-01T00:00:00+09:00");

function getSiteDates(now = new Date()) {
  return {
    year: new Intl.DateTimeFormat("en", {
      timeZone: siteTimeZone,
      year: "numeric"
    }).format(now),
    lastUpdated: now.getTime() >= lastUpdatedChangeAt
      ? "LAST UPDATED / 2027.01.01"
      : "LAST UPDATED / 2026.10.02"
  };
}

function refreshSiteDates() {
  const dates = getSiteDates();
  document.querySelector("[data-copyright-year]").textContent = dates.year;
  Object.values(translations).forEach((copy) => {
    copy.lastUpdated = dates.lastUpdated;
  });
  document.querySelectorAll('[data-i18n="lastUpdated"]').forEach((node) => {
    node.textContent = dates.lastUpdated;
  });
}

refreshSiteDates();
setInterval(refreshSiteDates, 1000);
document.addEventListener("visibilitychange", refreshSiteDates);
