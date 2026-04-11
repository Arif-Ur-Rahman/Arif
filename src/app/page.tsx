import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Funfact from "@/components/sections/Funfact";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Resume from "@/components/sections/Resume";
import Skills from "@/components/sections/Skills";
import Testimonials from "@/components/sections/Testimonials";
import BlogPreview from "@/components/sections/BlogPreview";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Funfact />
        <Services />
        <Portfolio />
        <Resume />
        <Skills />
        <Testimonials />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
