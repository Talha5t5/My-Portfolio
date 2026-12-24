import { ArrowDown } from 'lucide-react';
import Phone from './Phone';
import { profile, projects } from '../data/site';

const apps = projects.filter((p) => p.category === 'Google Play App');

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-10 lg:pb-28 lg:pt-20">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.06em] text-cobalt">
          {profile.name}, {profile.role} in Islamabad
        </p>
        <h1 className="mt-4 text-[2.75rem] font-extrabold leading-[1.02] text-ink sm:text-[3.4rem] xl:text-6xl">
          I build mobile apps, websites and the backends behind them.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
          Three years across the whole stack: 25+ apps built, {apps.length} of them live on
          Google Play, client websites in Next.js, and Node.js APIs on MongoDB and
          PostgreSQL. Every icon on this phone is real work. Swipe the screen for my websites and GitHub projects, and tap any icon to open it.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgb(37_64_245/0.8)] transition-colors hover:bg-cobalt-deep"
          >
            See my work
            <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-ink/20 bg-surface px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:border-ink"
          >
            Get in touch
          </a>
        </div>

        <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6">
          <div>
            <dt className="text-sm text-soft">Mobile</dt>
            <dd className="mt-1 font-semibold text-ink">React Native, Flutter</dd>
          </div>
          <div>
            <dt className="text-sm text-soft">Web</dt>
            <dd className="mt-1 font-semibold text-ink">Next.js, React</dd>
          </div>
          <div>
            <dt className="text-sm text-soft">Backend</dt>
            <dd className="mt-1 font-semibold text-ink">Node.js, MongoDB, PostgreSQL</dd>
          </div>
        </dl>
      </div>

      <Phone />
    </section>
  );
}
