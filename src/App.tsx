import { Hero } from './components/Hero/Hero';
import { Navigation } from './components/Navigation/Navigation';
import { About } from './components/About/About';
import { SelectedWork } from './components/SelectedWork/SelectedWork';
import { Experience } from './components/Experience/Experience';
import { Skills } from './components/Skills/Skills';
import { Leadership } from './components/Leadership/Leadership';
import { Now } from './components/Now/Now';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { CursorFollower } from './components/CursorFollower/CursorFollower';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { GlobalBackground } from './components/GlobalBackground/GlobalBackground';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';

function App() {
  return (
    <div className='min-h-screen relative'>
      <GlobalBackground />
      <ScrollProgress />
      <CursorFollower />
      <Navigation />
      <div className='fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8'>
        <ThemeToggle />
      </div>
      <main className='relative z-10'>
        <Hero />
        <About />
        <SelectedWork />
        <Experience />
        <Skills />
        <Leadership />
        <Now />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
export default App;
