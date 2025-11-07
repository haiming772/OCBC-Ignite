import { FormEvent, useState } from "react";
import { Layout } from "../components/Layout";

/**
 * Login screen that mocks credential collection with accessible cues.
 * TODO: Trigger the voice overlay to capture secure credential dictation.
 */
export default function LoginPage() {
  const [lastSubmitted, setLastSubmitted] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username")?.toString() ?? "";
    setLastSubmitted(username);
    // TODO: Implement voice confirmation flow for login submissions.
  };

  return (
    <Layout title="Login" description="Authenticate into the mock OCBC site.">
      <form aria-describedby="login-help" className="max-w-lg space-y-6 rounded-lg bg-white p-6 shadow" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-semibold text-slate-700" htmlFor="username">
            Username
          </label>
          <input
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-base shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
            id="username"
            name="username"
            type="text"
            placeholder="e.g. janedoe"
            required
            aria-required="true"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-base shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
            id="password"
            name="password"
            type="password"
            placeholder="Enter password"
            required
            aria-required="true"
          />
        </div>
        <p id="login-help" className="text-sm text-slate-600">
          Sign in with placeholder credentials. No real authentication occurs.
        </p>
        <button
          type="submit"
          className="w-full rounded bg-brand px-4 py-2 text-lg font-semibold text-white shadow hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Sign In
        </button>
        {lastSubmitted ? (
          <div role="status" aria-live="polite" className="rounded border border-brand bg-brand/10 px-4 py-3 text-sm text-brand">
            Last attempt with username: <strong>{lastSubmitted}</strong>
          </div>
        ) : null}
      </form>
    </Layout>
  );
}
