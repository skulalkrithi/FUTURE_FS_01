import React from 'react';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import ResumeTimeline from './components/ResumeTimeline';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-charcoal-900 overflow-hidden relative selection:bg-primary-cyan/30">
      {/* Dynamic Background Blob elements for extra aesthetic */}
      <div className="fixed inset-0 min-h-screen z-0 bg-radial-glow pointer-events-none" />
      <div className="fixed inset-0 min-h-screen z-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Animated Glowing Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-blue/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none animate-blob z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-cyan/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-blob animation-delay-2000 z-0" />
      <div className="fixed top-[40%] left-[60%] w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none animate-blob animation-delay-4000 z-0" />

      {/* Main Layout container */}
      <main className="container mx-auto px-6 py-12 relative z-10 space-y-32">
        <Hero />
        <PortfolioGrid />
        <ResumeTimeline />
        <ContactForm />
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 mt-32 py-8 text-center text-white/50 text-sm relative z-10 glass">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
