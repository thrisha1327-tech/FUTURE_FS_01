import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';

function App() {
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem('portfolio-theme');
    setTheme(storedTheme ?? 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
    document.body.className = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 850);
    return () => clearTimeout(timeout);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const themeClasses = useMemo(
    () => (theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'),
    [theme],
  );

  return (
    <div className={`${themeClasses} transition-colors duration-500`}> 
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      {!loading && (
        <>
          <ScrollProgress />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main className="min-h-screen">
            <Hero />
            <About />
            <Skills />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
