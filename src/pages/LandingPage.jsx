
import { useEffect, useState } from "react";

function LandingPage({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 25;
    const increment = (interval / duration) * 100;

    const progressTimer = setInterval(() => {
      setProgress((previous) =>
        Math.min(previous + increment, 100)
      );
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
        flex min-h-screen 
        items-center justify-center
        overflow-hidden
        bg-[#070a12] text-white
      "
    >
      {/* Dark grid background */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-size-40px
          bg-black/40
        "
      />

      {/* Subtle center glow */}
      <div className="pointer-events-none absolute inset-0" />

      {/* Ambient corner glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-60 w-60 rounded-full bg-violet-600/15 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-pink-500/10 blur-[110px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      {/* Landing content */}
      <div
        className="
          relative z-10
          flex w-full max-w-lg
          flex-col items-center
          px-4 text-center
          sm:px-6
        "
      >
        {/* Logo */}
        <div className="w-full animate-[introLogo_1s_cubic-bezier(0.16,1,0.3,1)_both]">
          <h1
            className="
              flex flex-col items-center
              text-5xl font-landing_text
              leading-tight tracking-tight
              sm:text-6xl
              md:text-7xl
              lg:text-8xl
            "
          >
            Fake
            <span
              className="
                bg-linear-to-r
                from-violet-400 to-pink-400
                bg-clip-text text-transparent
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                whitespace-nowrap
              "
            >
              News Detection
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <p
          className="
            mt-4
            animate-[introText_0.8s_ease-out_0.3s_both]
            text-xs font-landing_text
            tracking-[0.15em]
            text-slate-300
            sm:mt-5 sm:text-sm
            sm:tracking-[0.2em]
            md:text-base
          "
        >
          Verify Your News
        </p>

        {/* Loading bar */}
        <div
          className="
            mt-10
            h-1 w-48
            overflow-hidden rounded-full
            bg-white/10
            ring-1 ring-white/10
            sm:mt-12 sm:w-56
            md:w-72
          "
        >
          <div
            className="
              h-full rounded-full
              bg-linear-to-r
              from-violet-500 via-purple-400 to-pink-400
              shadow-[0_0_15px_rgba(168,85,247,0.6)]
              transition-[width] duration-100 ease-linear
            "
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading text */}
        <p
          className="
            mt-4 text-[10px]
            tracking-[0.18em]
            text-slate-400
            sm:text-xs
            sm:tracking-[0.25em]
          "
        >
          Site Loading.......
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
