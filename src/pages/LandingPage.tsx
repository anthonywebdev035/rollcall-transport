import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Hero } from '../sections/Hero';
import { ScrollStory } from '../sections/ScrollStory';
import { Benefits } from '../sections/Benefits';
import { Briefing } from '../sections/Briefing';
import { FinalCTA } from '../sections/FinalCTA';

export default function LandingPage() {
  return (
    <>
      <SEO />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <ScrollStory />
        <Benefits />
        <Briefing />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
