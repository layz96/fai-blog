import Link from "next/link";
import { SITE_URL } from "@/lib/constants";
import type { Lang } from "@/lib/i18n";
import { t, blogBasePath } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const s = t(lang);
  const blogPath = blogBasePath(lang);

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="section-divider mb-8" />
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <Link href={blogPath + "/"} className="flex items-center gap-2 font-heading text-lg font-bold text-text-main">
              <img src="/logo.png" alt="F/AI" className="h-7 w-7 rounded-lg" />
              F/AI
            </Link>
            <p className="mt-2 text-sm text-text-muted">{s.aiTrainer}</p>
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold text-text-main">{s.blog}</h4>
            <ul className="mt-2 space-y-1 text-sm text-text-muted">
              <li>
                <Link href={blogPath + "/"} className="hover:text-primary transition-colors">
                  {s.allArticles}
                </Link>
              </li>
              <li>
                <Link href={blogPath + "/feed.xml"} className="hover:text-primary transition-colors">
                  {s.rssFeed}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold text-text-main">{s.app}</h4>
            <ul className="mt-2 space-y-1 text-sm text-text-muted">
              <li>
                <Link href={SITE_URL} className="hover:text-primary transition-colors">
                  {s.home}
                </Link>
              </li>
              <li>
                <Link href={`${SITE_URL}/privacy`} className="hover:text-primary transition-colors">
                  {s.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href={`${SITE_URL}/terms-of-use`} className="hover:text-primary transition-colors">
                  {s.termsOfUse}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="section-divider mt-8" />
        <div className="mt-8 text-center text-xs text-text-dim">
          &copy; {new Date().getFullYear()} Vector Mesa LLC. {s.copyright}
        </div>
      </div>
    </footer>
  );
}
