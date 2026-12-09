import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Articles from "@/components/Articles";

export const metadata = {
  title: "Articles — Syaiful Anwar",
  description:
    "Notes and technical writing on frontend architecture, Next.js, design systems, and web engineering.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isInArticle={true} />
      <main className="flex-1 pt-28 pb-20">
        <Articles />
      </main>
      <Footer />
    </div>
  );
}
