import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BlogEnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header lang="en" />
      <main className="grid-pattern mx-auto max-w-5xl px-4 py-8">{children}</main>
      <Footer lang="en" />
    </>
  );
}
