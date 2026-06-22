import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SignatureDishesSection from './components/SignatureDishesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <SignatureDishesSection />
        <WhyChooseUsSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
