// 表示言語を決めて html[data-lang] に反映する。head で同期読み込みし、本文の描画前に言語を確定させる
(() => {
  const KEY = "lang";
  const root = document.documentElement;
  const valid = (v) => v === "ja" || v === "en";

  const saved = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const fromUrl = new URLSearchParams(location.search).get(KEY);
  const fromBrowser = (navigator.language || "ja").toLowerCase().startsWith("ja") ? "ja" : "en";
  let lang = [fromUrl, saved(), fromBrowser].find(valid) ?? "ja";

  const apply = () => {
    root.dataset.lang = lang;
    root.lang = lang;
    for (const b of document.querySelectorAll("[data-set-lang]")) {
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
    }
  };

  apply();
  document.addEventListener("DOMContentLoaded", apply);
  document.addEventListener("click", (e) => {
    const button = e.target instanceof Element ? e.target.closest("[data-set-lang]") : null;
    if (!button || !valid(button.dataset.setLang)) return;
    lang = button.dataset.setLang;
    apply();
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // プライベートブラウズなどで保存できなくても、表示の切り替えはできる
    }
  });
})();
