import Link from "next/link";

// Home page. Lives at /welcome because the existing src/app/page.tsx is the workspace page.
// TODO: <owner> - decide with the team whether this becomes the root route.
export default function WelcomePage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Misconception Detection System
        </h1>
        <p className="mt-4 text-base text-slate-600">
          An intelligent system that detects students&apos; misconceptions in geometry answers and
          suggests feedback and remedial practice. (Boilerplate: no real features yet.)
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
