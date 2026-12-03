import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b0e14] px-6 text-center">
      <p className="text-sm tracking-[0.3em] text-amber-500/80 uppercase">
        Kiroween 2026 · Costume Contest
      </p>
      <h1 className="mt-4 font-serif text-5xl text-[#f5f0e6] sm:text-6xl">
        WILL-O&apos;-WISP
      </h1>
      <p className="mt-6 max-w-xl text-lg text-[#9ca3af]">
        A lantern for your digital afterlife — your words, your wishes,
        released only when you&apos;re truly gone, and only to the people you
        chose.
      </p>
      <div className="mt-10 flex flex-col items-center gap-4">
        <Link
          href="/auth/sign-in"
          className="rounded-full bg-amber-500 px-8 py-3 text-base font-medium text-[#0b0e14] transition hover:bg-amber-400"
        >
          Sign in
        </Link>
        <p className="text-sm text-[#9ca3af]">
          New here?{" "}
          <Link
            href="/auth/sign-up"
            className="text-amber-500/90 underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </main>
  );
}
