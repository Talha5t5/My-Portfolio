import { experiences } from '../data/site';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="text-4xl font-extrabold text-ink sm:text-5xl">Where I&apos;ve worked</h2>

        <ol className="mt-12">
          {experiences.map((job, i) => {
            const current = job.period.includes('Present');
            return (
              <li key={job.company} className="grid gap-x-10 md:grid-cols-[200px_minmax(0,1fr)]">
                <p className="pb-2 pt-1 text-sm font-semibold text-soft md:pb-10 md:text-right">{job.period}</p>

                <div className={`relative border-l-2 pb-10 pl-7 ${i === experiences.length - 1 ? 'border-transparent' : 'border-line'}`}>
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-[3px] border-paper ${current ? 'live-dot bg-live' : 'bg-ink'}`}
                  />
                  <h3 className="text-2xl font-bold leading-tight text-ink">{job.company}</h3>
                  <p className="mt-1 text-[15px] font-medium text-soft">
                    {job.title}, {job.location}
                  </p>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/85 marker:text-line">
                    {job.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
