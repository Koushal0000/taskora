export default function WelcomeBanner() {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="banner-gradient relative overflow-hidden rounded-2xl px-6 py-7 text-white shadow-[0_8px_24px_-8px_rgba(79,70,229,0.42)] sm:px-8 sm:py-8"
    >
      {/* Subtle abstract decorative geometry */}
      <div
        className="pointer-events-none absolute -top-14 -right-12 h-48 w-48 rounded-full bg-white/[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-20 -bottom-16 h-40 w-40 rounded-full border border-white/[0.12]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-6 right-10 h-16 w-16 rounded-2xl rotate-12 border border-white/[0.12] bg-white/[0.05]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-xl">
        <h1
          id="welcome-heading"
          className="font-heading text-[1.75rem] leading-[1.18] font-bold tracking-tight text-white sm:text-[2rem]"
        >
          Make today count.
        </h1>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-indigo-50/90 sm:text-base">
          Organize your tasks, stay focused, and get things done.
        </p>
      </div>
    </section>
  );
}
