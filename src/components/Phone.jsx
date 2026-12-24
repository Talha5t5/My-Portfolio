"use client";
import { useRef, useState } from 'react';
import { Github, Linkedin, Mail, Plus, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import AppIcon from './AppIcon';
import { profile, projects, appMeta, siteMeta } from '../data/site';

const apps = projects.filter((p) => p.category === 'Google Play App');
const sites = projects.filter((p) => p.category === 'Website' || p.category === 'Web Application');
const repos = projects.filter((p) => p.category === 'Open Source');

const screens = [
  { name: 'Google Play', count: `${apps.length} live`, hint: 'Swipe to see my websites' },
  { name: 'Websites', count: `${sites.length} live`, hint: 'Swipe to see my GitHub projects' },
  { name: 'GitHub', count: `${repos.length} repos`, hint: 'Swipe back to the apps' },
];

const tile = 'flex h-[58px] w-[58px] items-center justify-center rounded-[16px] transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105';
const label = 'max-w-full truncate text-[11px] font-medium text-white/90';
const cell = 'group flex flex-col items-center gap-1.5 rounded-2xl py-1';
const grid = 'grid w-full shrink-0 snap-center grid-cols-3 content-start gap-x-2 gap-y-4 px-4';

export default function Phone() {
  const track = useRef(null);
  const [page, setPage] = useState(0);

  const goTo = (i) => {
    const el = track.current;
    if (!el) return;
    const next = (i + screens.length) % screens.length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[4rem] bg-cobalt/10 blur-2xl" />

      <div className="rounded-[2.75rem] bg-ink p-3 shadow-[0_30px_60px_-20px_rgb(16_22_47/0.55)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#1b2a6b] via-[#16204f] to-[#0e1433] pb-4 pt-3">
          <div className="flex items-center justify-between px-6 text-[11px] font-semibold text-white/80" aria-live="polite">
            <span>{screens[page].name}</span>
            <span className="flex items-center gap-1.5">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-live" />
              {screens[page].count}
            </span>
          </div>

          <div
            ref={track}
            onScroll={onScroll}
            tabIndex={0}
            role="group"
            aria-label="My work: apps, websites and GitHub projects. Scroll sideways to change screen."
            className="mt-5 flex h-[408px] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Screen 1: apps on Google Play */}
            <ul className={grid}>
              {apps.map((app, i) => (
                <li key={app.title} className="icon-land" style={{ animationDelay: `${150 + i * 70}ms` }}>
                  <a href={app.links.live} target="_blank" rel="noopener noreferrer" aria-label={`${app.title} on Google Play`} className={cell}>
                    <AppIcon title={app.title} size={58} className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105" />
                    <span className={label}>{appMeta[app.title]?.short ?? app.title}</span>
                  </a>
                </li>
              ))}
              <li className="icon-land" style={{ animationDelay: `${150 + apps.length * 70}ms` }}>
                <a href="#contact" className={cell}>
                  <span className={`${tile} border-2 border-dashed border-white/40 text-white/70 group-hover:border-white group-hover:text-white`}>
                    <Plus size={24} aria-hidden="true" />
                  </span>
                  <span className={label}>Your app</span>
                </a>
              </li>
            </ul>

            {/* Screen 2: websites */}
            <ul className={grid}>
              {sites.map((site) => {
                const meta = siteMeta[site.title] ?? {};
                return (
                  <li key={site.title}>
                    <a href={site.links.live} target="_blank" rel="noopener noreferrer" aria-label={`${site.title} website`} className={cell}>
                      {meta.icon ? (
                        <span className={`${tile} overflow-hidden bg-white p-2 shadow-[inset_0_-3px_0_rgb(0_0_0/0.08)]`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={meta.icon} alt="" width={42} height={42} loading="lazy" className="h-full w-full rounded-md object-contain" />
                        </span>
                      ) : (
                        <span className={`${tile} text-white shadow-[inset_0_-3px_0_rgb(0_0_0/0.14)]`} style={{ background: meta.color ?? '#586080' }}>
                          <Globe size={28} aria-hidden="true" />
                        </span>
                      )}
                      <span className={label}>{meta.short ?? site.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Screen 3: GitHub repositories */}
            <ul className={grid}>
              {repos.map((repo) => (
                <li key={repo.title}>
                  <a href={repo.links.live} target="_blank" rel="noopener noreferrer" aria-label={`${repo.title} on GitHub`} className={cell}>
                    <span className={`${tile} bg-white text-ink shadow-[inset_0_-3px_0_rgb(0_0_0/0.1)]`}>
                      <Github size={28} aria-hidden="true" />
                    </span>
                    <span className={label}>{repo.title}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={cell}>
                  <span className={`${tile} border-2 border-dashed border-white/40 text-white/70 group-hover:border-white group-hover:text-white`}>
                    <Plus size={24} aria-hidden="true" />
                  </span>
                  <span className={label}>All repos</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-2 flex justify-center gap-1.5">
            {screens.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${s.name} screen`}
                aria-current={page === i}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span className={`h-1.5 rounded-full transition-all ${page === i ? 'w-5 bg-white' : 'w-1.5 bg-white/35'}`} />
              </button>
            ))}
          </div>

          <div className="mx-4 mt-2 flex items-center justify-around rounded-[1.4rem] bg-white/10 px-3 py-2.5 backdrop-blur">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-ink transition-transform hover:-translate-y-0.5">
              <Github size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0a66c2] text-white transition-transform hover:-translate-y-0.5">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cobalt text-white transition-transform hover:-translate-y-0.5">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Swipe hint under the phone; the arrows do the same for mouse users. */}
      <div className="mx-auto mt-5 flex w-fit items-center gap-1 rounded-full border border-line bg-surface p-1.5 shadow-sm">
        <button type="button" onClick={() => goTo(page - 1)} aria-label="Previous screen" className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-paper">
          <ChevronLeft size={18} />
        </button>
        <button type="button" onClick={() => goTo(page + 1)} className="px-2 text-sm font-semibold text-ink">
          {screens[page].hint}
        </button>
        <button type="button" onClick={() => goTo(page + 1)} aria-label="Next screen" className="swipe-nudge flex h-9 w-9 items-center justify-center rounded-full bg-cobalt text-white transition-colors hover:bg-cobalt-deep">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
