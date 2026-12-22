import { useTheme } from './lib/hooks';
import { Header } from './components/Header';
import { CommandPalette } from './components/CommandPalette';
import { Footer, WhatsAppFab } from './components/Footer';
import { ProjectDialog } from './components/ProjectDialog';
import { ResumeDialog } from './components/ResumeDialog';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { Hero } from './components/sections/Hero';
import { Principles } from './components/sections/Principles';
import { Work } from './components/sections/Work';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Research } from './components/sections/Research';
import { Recognition } from './components/sections/Recognition';
import { GitHubActivity } from './components/sections/GitHubActivity';
import { Contact } from './components/sections/Contact';

export default function App() {
  const { toggle } = useTheme();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Header onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Principles />
        <Work />
        <About />
        <Skills />
        <Experience />
        <Research />
        <Recognition />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog />
      <ResumeDialog />
      <AccessibilityPanel />
      <CommandPalette onToggleTheme={toggle} />
      <WhatsAppFab />
    </>
  );
}
