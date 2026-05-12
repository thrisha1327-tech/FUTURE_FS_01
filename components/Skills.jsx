import { motion } from 'framer-motion';

const skills = [
  { name: 'HTML', level: 92, icon: '🟧' },
  { name: 'CSS', level: 88, icon: '🟦' },
  { name: 'JavaScript', level: 90, icon: '🟨' },
  { name: 'React.js', level: 87, icon: '⚛️' },
  { name: 'Java', level: 78, icon: '☕' },
  { name: 'Python', level: 80, icon: '🐍' },
  { name: 'SQL', level: 75, icon: '🗄️' },
  { name: 'Git & GitHub', level: 85, icon: '🔧' },
];

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="text-center">
        <p className="section-subtitle">Skills</p>
        <h2 className="section-title">Technical toolbox and expertise.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-7">
          These are the languages I have learnt.
        </p>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="glass-panel rounded-3xl border border-slate-700/90 p-6 shadow-glass"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl">{skill.icon}</div>
              <div>
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
                <p className="mt-1 text-sm text-slate-400">Proficiency {skill.level}%</p>
              </div>
            </div>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-cyan-500" style={{ width: `${skill.level}%` }} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
