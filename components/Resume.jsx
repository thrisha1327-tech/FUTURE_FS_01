import { motion } from 'framer-motion';

const highlights = [
  {
    title: 'Education',
    items: [
      { period: '2024 - present', label: 'B.Tech Computer Science', detail: 'Prasad V Potluri Siddhartha Institute of Technology.' },
      { period: '2022-2024', label:'Intermediate M.P.C',detail:'Sri chaitanya'},
      { period: '2021-2022', label:'10 grade',detail:'Amaravani School'},
    ],
  },
 
];

function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_0.8fr] lg:items-start">
        <div>
          <p className="section-subtitle">Resume</p>
          <h2 className="section-title">Downloadable CV and professional timeline.</h2>
          <p className="mt-6 max-w-xl text-slate-400 leading-8">
            Explore my education and experience with a concise summary of the roles and skills I have built over time.
          </p>
          <a
            href="/resume.txt.pdf"
            download="Thrisha-Resume.pdf"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Download Resume
          </a>
        </div>
        <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
          {highlights.map((section) => (
            <motion.div key={section.title} whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="rounded-3xl bg-slate-950/70 p-6">
              <h3 className="text-xl font-semibold text-white">{section.title}</h3>
              <div className="mt-4 space-y-4">
                {section.items.map((entry) => (
                  <div key={entry.period} className="space-y-1 border-l-2 border-cyan-500/40 pl-4">
                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">{entry.period}</p>
                    <h4 className="text-lg font-semibold text-white">{entry.label}</h4>
                    <p className="text-slate-400 leading-7">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;
