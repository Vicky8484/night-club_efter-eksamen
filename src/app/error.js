"use client";

export default function Error({error, reset}) {
  return (
    <div className="full-bleed">
      <div className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          We're experiencing technical difficulties
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          Our system is temporarily unavailable. <br />
          We're working on it. Please try again later
        </p>

        <button
          onClick={() => reset()}
          className="cursor-pointer rounded-md bg-(--accent1) w-full md:w-50 px-8 py-3 text-lg font-semibold uppercase text-black transition-colors hover:bg-(--color-accent-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
