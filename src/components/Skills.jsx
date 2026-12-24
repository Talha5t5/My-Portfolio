import { GraduationCap, MapPin } from 'lucide-react';
import { skillGroups, education, profile } from '../data/site';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-extrabold text-ink sm:text-5xl">What I work with</h2>
          <p className="mt-4 text-lg leading-relaxed text-soft">
            I take a product from architecture to Play Store release and web deployment. These are the
            tools I use to do it.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t-2 border-ink pt-4">
              <h3 className="text-xl font-bold text-ink">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-[15px] text-ink/85">
                {group.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 rounded-3xl bg-paper p-7 sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-9">
          <div className="flex items-start gap-3">
            <MapPin size={20} className="mt-0.5 shrink-0 text-cobalt" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold text-ink">Based in</h3>
              <p className="mt-1 text-[15px] text-ink/85">{profile.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <GraduationCap size={20} className="mt-0.5 shrink-0 text-cobalt" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold text-ink">Education</h3>
              <ul className="mt-1 space-y-1 text-[15px] text-ink/85">
                {education.map((e) => (
                  <li key={e.title}>
                    <span className="font-semibold">{e.title}</span>, {e.place}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
