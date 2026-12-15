import { useTheme } from './lib/hooks';
import { CommandPalette, Footer, Header, WhatsAppFab } from './components/Chrome';
import { About, Contact, Experience, Hero, Recognition, Skills, Work } from './components/Sections';

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Recognition />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette onToggleTheme={toggle} />
      <WhatsAppFab />
    </>
  );
}
