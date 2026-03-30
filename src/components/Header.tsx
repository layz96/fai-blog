import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { t, blogBasePath } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const s = t(lang);
  const blogPath = blogBasePath(lang);

  return (
    <header className="glass sticky top-0 z-50 border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href={blogPath + "/"} className="flex items-center gap-2.5 font-heading text-xl font-bold text-text-main">
          <img src="/logo.png" alt="F/AI" className="h-8 w-8 rounded-lg" />
          F/AI
          <span className="text-sm font-normal text-text-muted">{s.blog}</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href={blogPath + "/"} className="text-text-muted transition-colors hover:text-text-main">
            {s.articles}
          </Link>
          {lang === "en" ? (
            <Link href="/ru/blog/" className="text-text-muted transition-colors hover:text-text-main">
              RU
            </Link>
          ) : (
            <Link href="/blog/" className="text-text-muted transition-colors hover:text-text-main">
              EN
            </Link>
          )}
          <Link
            href="https://fai.fitgpt.pro/"
            className="btn-gradient rounded-lg px-4 py-2 text-sm font-medium text-white"
          >
            {s.downloadApp}
          </Link>
        </nav>
      </div>
    </header>
  );
}
