import { useState, useEffect } from 'react';
import { Loader } from './components/Loader';
import { Hero } from './components/Hero';
import { StrategicPositioning } from './components/StrategicPositioning';
import { CoreCapabilities } from './components/CoreCapabilities';
import { DataAdvantage } from './components/DataAdvantage';
import { ProofResults } from './components/ProofResults';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { ConsumerConnect } from './components/ConsumerConnect';
import { WhySynergy } from './components/WhySynergy';
import { VisualBreak } from './components/VisualBreak';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <main className={`transition-opacity duration-700 ${loading ? 'opacity-0 overflow-hidden' : 'opacity-100'}`}>
        <Hero />
        <StrategicPositioning />
        <CoreCapabilities />
        <DataAdvantage />
        <ProofResults />
        <CaseStudies />
        <Testimonials />
        <ConsumerConnect />
        <WhySynergy />
        <VisualBreak />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
