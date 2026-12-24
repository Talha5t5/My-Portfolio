import { profile } from '../data/site';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-display font-bold text-white">{profile.name}</span>, {profile.location}
        </p>
        <p>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">
            Download CV
          </a>
        </p>
      </div>
    </footer>
  );
}
