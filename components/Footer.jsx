function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 text-slate-400 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-slate-500">Thrisha Portfolio</p>
          <p className="mt-3 text-sm">Designed for modern developer branding, smooth navigation, and responsive interaction.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <a href="#home" className="transition hover:text-cyan-300">Back to top</a>
          <a href="https://github.com/thrisha1327-tech" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">GitHub</a>
          <a href="https://www.linkedin.com/in/thrisha-dhulipudi-5a948b34a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">LinkedIn</a>
          <a href="mailto:thrisha1327@gmail.com" className="transition hover:text-cyan-300">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
