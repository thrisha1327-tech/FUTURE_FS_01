import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { projects } from '../data/projects';

const filters = ['All', 'Portfolio', 'Web App', 'System', 'Productivity'];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="text-center">
        <p className="section-subtitle">Projects</p>
        <h2 className="section-title">Featured work and case studies.</h2>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-5 py-2 text-sm transition ${activeFilter === filter ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="glass-panel rounded-[2rem] border border-slate-700/90 overflow-hidden shadow-glass"
          >
            <div className="relative h-64 overflow-hidden bg-slate-800">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
                loading={index < 2 ? 'eager' : 'lazy'}
              />
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between text-sm uppercase tracking-[0.24em] text-cyan-300">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-slate-400 leading-7">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-slate-300">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-700/90 px-3 py-1">{tech}</span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-500 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-500/10">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300">
                  Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
