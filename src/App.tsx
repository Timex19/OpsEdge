import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { HowItWorks } from './components/HowItWorks';
import { Services } from './components/Services';
import { Founder } from './components/Founder';
import { CaseStudies } from './components/CaseStudies';
import { Insights } from './components/Insights';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
  <Founder />
        <Services />
        <CaseStudies />
        <Insights />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>);

}