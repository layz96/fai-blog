import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header lang="ru" />
      <main className="grid-pattern mx-auto max-w-5xl px-4 py-8">{children}</main>
      <Footer lang="ru" />
    </>
  );
}
