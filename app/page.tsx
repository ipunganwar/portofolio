import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LatestArticles from "@/components/LatestArticles";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Work from "@/components/Work";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isInArticle={false} />
      <main className="flex-1">
        <Header />
        <About />
        <Experience />
        <Work />
        <Services />
        <LatestArticles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
