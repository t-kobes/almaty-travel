import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RevealObserver } from "@/components/Reveal";
import { Routes } from "@/components/Routes";
import { Faq, Footer, Gallery, Included, Reviews, Winter } from "@/components/Sections";
import { TripBuilder } from "@/components/TripBuilder";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Routes />
        <Included />
        <Gallery />
        <Reviews />
        <TripBuilder />
        <Winter />
        <Faq />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
