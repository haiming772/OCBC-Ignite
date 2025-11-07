import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import clsx from "clsx";

interface LayoutProps {
  readonly title: string;
  readonly description?: string;
  readonly children: ReactNode;
}

const navLinks = [
  { href: "/login", label: "Login", command: "nav-login" },
  { href: "/accounts", label: "Accounts", command: "nav-accounts" },
  { href: "/statements", label: "Statements", command: "nav-statements" },
  { href: "/transfer", label: "Transfer", command: "nav-transfer" }
];

/**
 * Provides the main layout chrome for each mock banking page.
 * TODO: Integrate live status indicators driven by the voice overlay events.
 */
export function Layout({ title, description, children }: LayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <Head>
        <title>{title} - AccessPilot</title>
        {description ? <meta name="description" content={description} /> : null}
      </Head>
      <header className="bg-brand text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4" role="banner">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide">OCBC Mock Banking</p>
            <h1 className="text-2xl font-bold" aria-live="polite">
              AccessPilot Overlay Demo
            </h1>
          </div>
          <nav aria-label="Primary" className="flex gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  router.pathname === link.href ? "bg-white text-brand" : "bg-brand-dark text-white hover:bg-white/10"
                )}
                data-command={link.command}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8" role="main">
        {children}
      </main>
      <footer className="bg-slate-900 text-slate-200">
        <div className="mx-auto max-w-5xl px-6 py-4 text-sm" role="contentinfo">
          <p className="font-semibold">AccessPilot Prototype</p>
          <p>TODO: Implement voice interaction hints and status messaging.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
