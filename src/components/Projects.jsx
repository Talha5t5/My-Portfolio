import { ArrowUpRight, Github } from 'lucide-react';
import AppIcon from './AppIcon';
import { projects } from '../data/site';

const apps = projects.filter((p) => p.category === 'Google Play App');
const pastApps = projects.filter((p) => p.category === 'Past App');
const web = projects.filter((p) => p.category === 'Website' || p.category === 'Web Application');
const openSource = projects.filter((p) => p.category === 'Open Source');

const packageId = (url) => new URL(url).searchParams.get('id');
const host = (url) => new URL(url).host.replace(/^www\./, '');

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs font-medium text-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-extrabold text-ink sm:text-5xl">{apps.length} apps on Google Play</h2>
          <p className="mt-4 text-lg leading-relaxed text-soft">
            Each one is published and installable. The package ID is listed so you can check it yourself.
          </p>
        </div>

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {apps.map((app) => (
            <li key={app.title}>
              <a
                href={app.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid items-center gap-x-6 gap-y-3 py-5 transition-colors hover:bg-paper/60 sm:px-3 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_auto]"
              >
                <div className="flex items-center gap-4">
                  <AppIcon title={app.title} size={52} />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-tight text-ink">{app.title}</h3>
                    <p className="mt-1 truncate font-mono text-xs text-soft">{packageId(app.links.live)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-[15px] leading-relaxed text-ink/80">{app.description}</p>
                  <div className="mt-2.5">
                    <Tags items={app.technologies} />
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                  Open on Google Play
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-2xl font-bold text-ink">Earlier apps: the Slipy suite</h3>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-soft">
          Four React Native apps I built at Slipy in 2025. They are no longer listed on Google Play.
        </p>
        <ul className="mt-6 grid gap-x-12 border-t border-line md:grid-cols-2">
          {pastApps.map((app) => (
            <li key={app.title} className="flex items-start gap-4 border-b border-line py-5">
              <AppIcon title={app.title} size={44} />
              <div>
                <h4 className="font-display text-lg font-bold leading-tight text-ink">{app.title}</h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{app.description}</p>
                <div className="mt-2.5">
                  <Tags items={app.technologies} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div id="web" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold text-ink sm:text-5xl">{web.length} websites and web apps</h2>
            <p className="mt-4 text-lg leading-relaxed text-soft">
              Client sites and web apps built with Next.js and React, with server-side rendering, SEO and
              the APIs behind them. Every one opens at the address shown.
            </p>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {web.map((site) => (
              <li key={site.title}>
                <a
                  href={site.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-[0_20px_40px_-24px_rgb(16_22_47/0.5)]"
                >
                  <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-paper px-3 py-1 font-mono text-xs text-soft">
                      {host(site.links.live)}
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-cobalt transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-ink">{site.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/80">{site.description}</p>
                    <div className="mt-4">
                      <Tags items={site.technologies} />
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 text-2xl font-bold text-ink">Full stack projects on GitHub</h3>
          <ul className="mt-6 grid gap-x-12 border-t border-line md:grid-cols-2">
            {openSource.map((repo) => (
              <li key={repo.title} className="border-b border-line">
                <a href={repo.links.live} target="_blank" rel="noopener noreferrer" className="group block py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-lg font-bold text-ink group-hover:text-cobalt">{repo.title}</h4>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-soft group-hover:text-cobalt">
                      <Github size={14} aria-hidden="true" />
                      {new URL(repo.links.live).pathname.slice(1)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/80">{repo.description}</p>
                  <div className="mt-2.5">
                    <Tags items={repo.technologies} />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
