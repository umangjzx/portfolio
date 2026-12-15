import { useTheme } from './lib/hooks';
import { CommandPalette, Footer, Header } from './components/Chrome';
import { Contact, Experience, Hero, Services, Skills, Work } from './components/Sections';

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
        <Services />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette onToggleTheme={toggle} />
    </>
  );
}
