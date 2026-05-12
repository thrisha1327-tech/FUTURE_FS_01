import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import profileAvatar from '../assets/avatar.svg';

const introWords = ['CSE Student','Problem Solver'];

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    const word = introWords[activeIndex];
    let current = '';
    let letter = 0;
    const typeInterval = setInterval(() => {
      if (letter <= word.length) {
        current = word.slice(0, letter);
        setText(current);
        letter += 1;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % introWords.length);
        }, 1400);
      }
    }, 90);
    return () => clearInterval(typeInterval);
  }, [activeIndex]);

  const listItems = useMemo(
    () => [
      { label: 'Download Resume', href: '#resume', style: 'border border-cyan-400 text-cyan-300' },
      { label: 'Contact Me', href: '#contact', style: 'bg-slate-800 text-white border border-slate-700' },
    ],
    [],
  );

  return (
    <section id="home" className="relative overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 bg-hero-gradient opacity-80" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center px-6 py-10 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <span className="section-subtitle">Hi, I’m Thrisha</span>
            <h1 className="text-4xl font-semibold md:text-6xl">Crafting scalable web experiences with clean code.</h1>
            <p className="mt-6 max-w-2xl text-slate-300 leading-8 md:text-lg">
              I am a computer science student,enthusistic and aspiring Techie.
            </p>
            <div className="mt-6 rounded-3xl bg-slate-900/80 px-5 py-4 text-cyan-400 shadow-glass backdrop-blur-xl">
              <span className="text-sm uppercase tracking-[0.28em] text-slate-500">Currently</span>
              <p className="mt-2 text-xl font-medium">{text}<span className="ml-2 animate-pulse text-cyan-300">|</span></p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {listItems.map((button) => (
                <a
                  key={button.label}
                  href={button.href}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition ${button.style} hover:opacity-95`}
                >
                  {button.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glass backdrop-blur-xl"
          >
            <div className="absolute -right-10 top-8 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl" />
            <div className="flex flex-col items-center gap-5 text-center">
              <img src={profileAvatar} alt="Profile avatar" className="h-48 w-48 rounded-full border border-cyan-500/30 bg-slate-800 p-3 shadow-xl" loading="lazy" />
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-400">Thrisha</p>
                <h2 className="mt-2 text-2xl font-semibold">CSE Student</h2>
                <p className="mt-3 text-slate-400">Focused on problem solving,Full stack development and web technologies.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
