import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header lang="en" />
      <main className="grid-pattern mx-auto max-w-5xl px-4 py-8">
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <h1 className="font-heading text-6xl font-bold text-primary">404</h1>
          <p className="mt-4 text-xl text-text-muted">Page not found</p>
          <Link
            href="/blog/"
            className="mt-6 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-bright"
          >
            Back to articles
          </Link>
        </div>
      </main>
      <Footer lang="en" />
    </>
  );
}
