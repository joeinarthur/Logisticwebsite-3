
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickQuote from './components/QuickQuote';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import NetworkMap from './components/NetworkMap';
import Fleet from './components/Fleet';
import TrackingSection from './components/TrackingSection';
import RajasthanHeritage from './components/RajasthanHeritage';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-lime-300 selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <QuickQuote />
        <TrustBar />
        <Services />
        <NetworkMap />
        <Fleet />
        <TrackingSection />
        <RajasthanHeritage />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
