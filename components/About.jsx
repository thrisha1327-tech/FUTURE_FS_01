import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2024-Present',
    title: 'B.Tech Computer Science',
    detail: 'Currently pursuing my Bachelor of Technology in Computer Science.',
      },
  {
    year: '2022-2024',
    title: 'Intermediate',
    detail: 'M.P.C',
  },
  {
    year: '2021-2022',
    title: '10th Grade',
  },
];

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
        <div>
          <p className="section-subtitle">About Me</p>
          <h2 className="section-title">Professional summary and goals.</h2>
          <p className="mt-6 max-w-xl text-slate-300 leading-8">
            I am a dedicated computer science student and software developer who transforms ideas into polished digital products. My focus is on building efficient frontend experiences, strong backend services, and reusable architecture with clean code.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="glass-panel rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-semibold text-white">Career Goal</h3>
              <p className="mt-3 text-slate-300 leading-7">To join a forward-thinking team and deliver mission-critical web applications that delight users.</p>
            </div>
            <div className="glass-panel rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-semibold text-white">Education</h3>
              <p className="mt-3 text-slate-300 leading-7">Studying Computer Science with a strong foundation in algorithms, data structures, and software engineering.</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl"
        >
          <div className="mb-8">
            <p className="section-subtitle">Timeline</p>
            <h3 className="text-2xl font-semibold">Journey so far</h3>
          </div>
          <div className="space-y-6">
            {timeline.map((item) => (
              <div key={item.year} className="flex gap-5">
                <div className="min-w-[84px] text-right text-cyan-300 font-semibold">{item.year}</div>
                <div className="flex-1 rounded-3xl border border-slate-700/80 bg-slate-950/70 p-5 text-slate-300">
                  <h4 className="font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 leading-7">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
