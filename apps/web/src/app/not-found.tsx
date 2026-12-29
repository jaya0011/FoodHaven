import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="text-4xl font-semibold">This plate is empty</h1>
        <p className="mt-3 text-muted">We could not find the page you were looking for.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-semibold hover:bg-primary-hover">
          Back to home
        </Link>
      </div>
    </main>
  );
}
