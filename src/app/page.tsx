import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RevealObserver } from "@/components/Reveal";
import { Routes } from "@/components/Routes";
import { Extras, Faq, Footer, Gallery, Included, Reviews, Winter } from "@/components/Sections";
import { LangProvider } from "@/lib/i18n";
import { TripBuilder } from "@/components/TripBuilder";

export default function Home() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Routes />
        <Included />
        <Extras />
        <Gallery />
        <Reviews />
        <TripBuilder />
        <Winter />
        <Faq />
      </main>
      <Footer />
      <RevealObserver />
    </LangProvider>
  );
}
