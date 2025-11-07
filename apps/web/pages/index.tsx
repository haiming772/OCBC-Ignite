import Link from "next/link";
import { Layout } from "../components/Layout";

/**
 * Landing page with quick links into each demo scenario.
 * TODO: Surface recent voice command history from the overlay.
 */
export default function HomePage() {
  return (
    <Layout title="Welcome" description="Explore the AccessPilot mock OCBC site.">
      <section className="rounded-lg bg-white p-6 shadow focus-within:ring-4 focus-within:ring-brand/30" aria-labelledby="welcome-heading">
        <h2 id="welcome-heading" className="text-xl font-semibold">Welcome to AccessPilot</h2>
        <p className="mt-3 text-base text-slate-600">
          This mock banking experience is paired with a voice-driven overlay to help demonstrate accessible command flows.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2" role="list">
          <Link href="/login" className="rounded-lg border border-brand bg-brand px-4 py-3 text-center text-lg font-semibold text-white shadow transition hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            Go to Login
          </Link>
          <Link href="/accounts" className="rounded-lg border border-brand/40 bg-white px-4 py-3 text-center text-lg font-semibold text-brand shadow transition hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            View Accounts
          </Link>
          <Link href="/statements" className="rounded-lg border border-brand/40 bg-white px-4 py-3 text-center text-lg font-semibold text-brand shadow transition hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            Review Statements
          </Link>
          <Link href="/transfer" className="rounded-lg border border-brand/40 bg-white px-4 py-3 text-center text-lg font-semibold text-brand shadow transition hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            Make a Transfer
          </Link>
        </div>
      </section>
    </Layout>
  );
}
