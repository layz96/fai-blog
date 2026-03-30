export type Lang = "en" | "ru";

export const i18n = {
  en: {
    blog: "Blog",
    articles: "Articles",
    downloadApp: "Download F/AI",
    home: "Home",
    blogTitle: "F/AI Blog",
    blogSubtitle:
      "Articles about fitness, nutrition, workouts, and AI technologies for a healthy lifestyle.",
    allArticles: "All articles",
    noArticles: "Articles coming soon!",
    readingMin: "min read",
    rssFeed: "RSS feed",
    app: "App",
    privacyPolicy: "Privacy Policy",
    termsOfUse: "Terms of Use",
    copyright: "All rights reserved.",
    aiTrainer:
      "AI fitness trainer. Personal workouts with artificial intelligence.",
    tryApp: "Try F/AI — AI Fitness Trainer",
    tryAppDesc:
      "Personal workout programs, AI chat with trainer, body analysis from photos.",
    downloadFree: "Download for free",
    notFound: "Page not found",
    backToArticles: "Back to articles",
  },
  ru: {
    blog: "Блог",
    articles: "Статьи",
    downloadApp: "Скачать F/AI",
    home: "Главная",
    blogTitle: "Блог F/AI",
    blogSubtitle:
      "Статьи о фитнесе, правильном питании, эффективных тренировках и ИИ-технологиях для здорового образа жизни.",
    allArticles: "Все статьи",
    noArticles: "Статьи скоро появятся!",
    readingMin: "мин чтения",
    rssFeed: "RSS-фид",
    app: "Приложение",
    privacyPolicy: "Политика конфиденциальности",
    termsOfUse: "Условия использования",
    copyright: "Все права защищены.",
    aiTrainer:
      "ИИ фитнес-тренер. Персональные тренировки с искусственным интеллектом.",
    tryApp: "Попробуй F/AI — ИИ фитнес-тренер",
    tryAppDesc:
      "Персональные программы тренировок, AI-чат с тренером, анализ тела по фото.",
    downloadFree: "Скачать бесплатно",
    notFound: "Страница не найдена",
    backToArticles: "Вернуться к статьям",
  },
} as const;

export function t(lang: Lang) {
  return i18n[lang];
}

export function blogBasePath(lang: Lang): string {
  return lang === "ru" ? "/ru/blog" : "/blog";
}
