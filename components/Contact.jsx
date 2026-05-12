import { useRef, useState } from 'react';
import emailjs from 'emailjs-com';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_xxx';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_xxx';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_xxx';

function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    if (!formData.get('user_name') || !formData.get('user_email') || !formData.get('message')) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setStatus({ type: 'success', message: 'Message sent successfully. Thank you!' });
      form.reset();
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to send the message. Please try again later.' });
      console.error(error);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_0.85fr] lg:items-start">
        <div>
          <p className="section-subtitle">Contact</p>
          <h2 className="section-title">Let’s build something great together.</h2>
          <p className="mt-6 max-w-xl text-slate-400 leading-8">
            Have a project idea or want to connect? Fill out the form and I will respond quickly. You can also reach me directly via social links.
          </p>
          <div className="mt-10 space-y-4 rounded-[2rem] border border-slate-700/90 bg-slate-900/80 p-6 shadow-glass backdrop-blur-xl">
            <div className="flex items-center gap-4 text-slate-200">
              <span className="text-cyan-300">Email:</span>
              <a href="mailto:thrisha1327@gmail.com" className="text-slate-300 hover:text-cyan-300">thrisha1327@gmail.com</a>
            </div>
            <div className="flex items-center gap-4 text-slate-200">
              <span className="text-cyan-300">GitHub:</span>
              <a href="https://github.com/thrisha1327-tech" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-300">github.com/thrisha1327-tech</a>
            </div>
            <div className="flex items-center gap-4 text-slate-200">
              <span className="text-cyan-300">LinkedIn:</span>
              <a href="https://www.linkedin.com/in/thrisha-dhulipudi-5a948b34a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-300">linkedin.com/in/thrisha-dhulipudi</a>
            </div>
          </div>
        </div>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="glass-panel rounded-[2rem] border border-slate-700/90 p-8 shadow-glass"
        >
          <div className="grid gap-5">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input name="user_name" type="text" className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400" placeholder="Your name" required />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input name="user_email" type="email" className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400" placeholder="you@example.com" required />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Subject</span>
              <input name="subject" type="text" className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400" placeholder="Project brief" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea name="message" rows="5" className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400" placeholder="Tell me about your project." required />
            </label>
          </div>
          {status && (
            <div className={`mt-5 rounded-2xl px-4 py-3 text-sm ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'}`}>
              {status.message}
            </div>
          )}
          <button
            type="submit"
            disabled={sending}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
