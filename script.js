const translations = {
  ja: {
    displayName: "丑満 どき",
    reading: "うしみつ どき",
    avatarBubble: "2026年7月の一挙配信からYOI沼～！",
    lead: "ヴィク勇オンリー、ヴィクトル攻め・勇利受けで左右ガチ固定！スイッチもリバも断固NGです💜💙<br>スパダリでゆうりくん一筋なヴィクトルと、ヴィクトル大好きで無自覚に色気を振りまくかわいい勇利くんという傾向で絵とか漫画とかいろいろ描いてます🥰<br>ほかにも苦手なものがあるため、自分でそっと自衛しています。",
    contactNote: "♥Xやpixivへのメッセージ、いつもうれしく拝見してます！基本的に全レスしているんですが、まれに見逃しちゃうこともあるので、その時はどうぞお許しくださいませ…🙏<span class=\"note-rule\" aria-hidden=\"true\"></span>♥イラスト・漫画のリクエストは、制作のプレッシャーになってしまうためお引き受けしておりません。ごめんなさい。<span class=\"note-rule\" aria-hidden=\"true\"></span>♥その他、なにかご用がありましたらXのDMまでどうぞ。",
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
    lead: "Viktuuri only — strictly top Viktor / bottom Yuuri, no switching! 💙💜<br>I draw illustrations, comics, and more featuring devoted, perfect-boyfriend Viktor who only has eyes for Yuuri × cute Yuuri who adores Viktor and is effortlessly sexy without even realizing it 🥰<br>There are other things I’m not comfortable with, too, so I quietly curate my own feed.",
    contactNote: "♥I can read English, but I use a translator when replying. Feel free to comment in any language! I love connecting with people from around the world 💕<span class=\"note-rule\" aria-hidden=\"true\"></span>♥Your messages on X and pixiv always make me happy! I usually reply to all of them, but occasionally I miss one—please forgive me if that happens…🙏<span class=\"note-rule\" aria-hidden=\"true\"></span>♥I’m sorry, but I don’t accept illustration or comic requests, as they put pressure on me when creating.<span class=\"note-rule\" aria-hidden=\"true\"></span>♥If you need to reach me for anything else, feel free to DM me on X.",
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
