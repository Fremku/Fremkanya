import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-20 flex flex-col items-center text-center">
      <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary uppercase glass-card !rounded-full">
        Available for Internships
      </div>

      <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
        Building <span className="text-secondary">Digital</span> Experiences That Matter.
      </h1>

      <p className="max-w-2xl text-xl opacity-70 mb-12">
        I'm a Cyber Security student and passionate developer focused on creating clean,
        user-centric web applications with modern technologies.
      </p>

      <div className="flex flex-col sm:flex-row gap-6">
        <Link href="/contact" className="btn-primary">
          Get in Touch
        </Link>
        <Link href="/skills" className="px-6 py-3 border border-[var(--glass-border)] rounded-full font-semibold transition-all hover:bg-white/10">
          View My Skills
        </Link>
      </div>

      {/* Hero Image/Abstract Shape */}
      <div className="relative mt-24 w-full max-w-4xl aspect-video glass-card overflow-hidden flex items-center justify-center group">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20" />
        <div className="z-10 text-6xl opacity-50 font-black rotate-[-5deg] group-hover:rotate-0 transition-transform duration-700 text-primary/50">
          STUDENT CYBER
        </div>
      </div>
    </div>
  );
}
