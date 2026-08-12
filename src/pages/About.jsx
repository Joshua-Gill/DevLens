const About = () => {
  const values = [
    {
      title: "Privacy First",
      description: "We analyze only public data. No access to private repositories.",
      icon: (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 3 4.5 6v5.5c0 4.7 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.8 7.5-9.5V6L12 3Z" />
          <path d="m8.8 12 2.1 2.1 4.4-4.5" />
        </svg>
      ),
    },
    {
      title: "Open Source",
      description: "DevLens is open source and built with developers in mind.",
      icon: (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="m8 9-4 3 4 3" />
          <path d="m16 9 4 3-4 3" />
          <path d="m14 5-4 14" />
        </svg>
      ),
    },
    {
      title: "Developer Focused",
      description: "Built to help developers understand their public work better.",
      icon: (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M3.5 20c.5-3.4 2.4-5.5 5.5-5.5s5 2.1 5.5 5.5" />
          <path d="M14 15c3.5-.7 5.8 1 6.5 4.5" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#05050b] px-6 py-24 text-white"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Small label */}
        <div className="mb-5 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_12px_#a855f7]" />

          <span className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
            About DevLens
          </span>
        </div>

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Built for developers.
            <span className="block bg-gradient-to-r from-purple-400 to-violet-600 bg-clip-text text-transparent">
              Loved by developers.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            DevLens helps you understand what your public GitHub work actually
            demonstrates. No accounts, no manual profiles — just useful
            insights from your public work.
          </p>
        </div>

        {/* Values */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-purple-500/[0.04] hover:shadow-[0_15px_50px_rgba(124,58,237,0.12)]"
              style={{
                animation: `aboutFloat 5s ease-in-out ${
                  index * 0.5
                }s infinite`,
              }}
            >
              {/* Icon */}
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:text-purple-300 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]">
                {value.icon}
              </div>

              <h3 className="text-lg font-semibold">{value.title}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {value.description}
              </p>

              {/* Bottom glow */}
              <div className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-purple-500 transition-all duration-500 group-hover:w-1/2" />
            </div>
          ))}
        </div>

        {/* Small closing line */}
        <div className="mt-20 border-t border-white/[0.07] pt-8 text-center">
          <p className="text-sm text-slate-500">
            Built to turn scattered GitHub activity into meaningful insight.
          </p>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes aboutFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;