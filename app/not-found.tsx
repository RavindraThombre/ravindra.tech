import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-5">
      <div className="max-w-lg text-center">
        <p className="gradient-text text-7xl font-extrabold">404</p>

        <h1 className="mt-5 text-3xl font-bold">Page Not Found</h1>

        <p className="mt-4 leading-7 text-[var(--muted)]">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
        >
          <Home size={18} />
          Back to Home
          <ArrowLeft size={16} />
        </Link>
      </div>
    </main>
  );
}
