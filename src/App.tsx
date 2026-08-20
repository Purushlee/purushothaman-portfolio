import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { useState } from 'react';
import NotFound from '@/pages/not-found';

import { MatrixBackground } from '@/components/MatrixBackground';
import { CyberCompanion } from '@/components/CyberCompanion';
import { HireModal } from '@/components/HireModal';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProfileSummary } from '@/components/ProfileSummary';
import { Skills } from '@/components/Skills';
import { Certifications } from '@/components/Certifications';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { MiscSections } from '@/components/MiscSections';
import { Footer } from '@/components/Footer';

const queryClient = new QueryClient();

function Portfolio() {
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <div className="relative min-h-[100dvh] bg-background text-foreground overflow-hidden font-sans selection:bg-primary selection:text-black">
      {/* Global scanline overlay */}
      <div className="scanline"></div>
      
      {/* CRT screen faint vignette/overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,10,0,0.6)_100%)]"></div>
      
      <MatrixBackground />
      
      <Navbar onHireClick={() => setHireOpen(true)} />

      <main>
        <Hero onHireClick={() => setHireOpen(true)} />
        <ProfileSummary />
        <Skills />
        <Certifications />
        <Experience />
        <Projects />
        <MiscSections />
      </main>

      <Footer onHireClick={() => setHireOpen(true)} />

      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />

      <CyberCompanion />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
