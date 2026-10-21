
import { useEffect, useState } from "react";

function LandingPage({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 25;
    const increment = (interval / duration) * 100;

    const progressTimer = setInterval(() => {
      setProgress((previous) => Math.min(previous + increment, 100));
    }, interval);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="
        fixed inset-0 z-100
        flex min-h-screen items-center justify-center
        overflow-hidden
        bg-[#070a12] text-white
      "
    >
      {/* Dark grid background */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(rgba(139,92,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.12)_1px,transparent_1px)]
          bg-size-[40px_40px]
        "
      />

      {/* Subtle center glow */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_center,rgba(91,33,182,0.18)_0%,transparent_65%)]
        "
      />

      {/* Ambient corner glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-pink-500/10 blur-[140px]" />

      {/* Landing content */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center px-6 text-center">
        {/* Logo */}
        <div className="animate-[introLogo_1s_cubic-bezier(0.16,1,0.3,1)_both]">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            Fake
            <span className="bg-linear-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              News
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <p
          className="
            mt-5
            animate-[introText_0.8s_ease-out_0.3s_both]
            text-sm font-medium tracking-[0.2em]
            text-slate-300 sm:text-base
          "
        >
          Verify Your News
        </p>

        {/* Loading bar */}
        <div className="mt-12 h-1 w-56 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10 sm:w-72">
          <div
            className="
              h-full rounded-full
              bg-linear-to-r from-violet-500 via-purple-400 to-pink-400
              shadow-[0_0_15px_rgba(168,85,247,0.6)]
              transition-[width] duration-100 ease-linear
            "
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading text */}
        <p className="mt-4 text-xs tracking-[0.25em] text-slate-400">
          Site Loading.......
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
