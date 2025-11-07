import { Layout } from "../components/Layout";
import { accounts } from "../lib/demoData";

/**
 * Displays mock account summaries.
 * TODO: Overlay should announce account summaries using text-to-speech.
 */
export default function AccountsPage() {
  return (
    <Layout title="Accounts" description="View balances across OCBC products.">
      <section aria-labelledby="accounts-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="accounts-heading" className="text-xl font-semibold">Account Overview</h2>
          <button
            type="button"
            className="rounded bg-brand px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Refresh Balances
          </button>
        </div>
        <ul className="grid gap-4 md:grid-cols-2" role="list">
          {accounts.map((account) => (
            <li key={account.id} className="rounded-lg bg-white p-4 shadow" aria-label={`${account.name} balance card`}>
              <dl className="space-y-2">
                <div>
                  <dt className="text-sm font-semibold text-slate-600">Account</dt>
                  <dd className="text-lg font-bold text-slate-900">{account.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-600">Balance</dt>
                  <dd className="text-2xl font-bold text-brand" aria-live="polite">
                    {account.currency} {account.balance.toLocaleString("en-SG", { minimumFractionDigits: 2 })}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-600">Last Updated</dt>
                  <dd className="text-sm text-slate-500">
                    {new Date(account.lastUpdated).toLocaleString("en-SG", { dateStyle: "medium", timeStyle: "short" })}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-col gap-2" role="group" aria-label="Quick actions">
                <button
                  type="button"
                  className="w-full rounded border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  data-action="view-transactions"
                >
                  View Transactions
                </button>
                <button
                  type="button"
                  className="w-full rounded bg-brand px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  data-action="paynow"
                >
                  PayNow
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
