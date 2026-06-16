import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-serif text-6xl font-semibold text-rose-gold">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-ink">
        This page wandered off
      </h1>
      <p className="mt-2 max-w-sm text-muted">
        We couldn&apos;t find what you were looking for — but our collection is
        waiting.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}
