import { FormEvent, useState } from "react";
import { Layout } from "../components/Layout";
import { accounts, payees } from "../lib/demoData";

interface TransferPreview {
  readonly fromAccount: string;
  readonly toPayee: string;
  readonly amount: string;
}

/**
 * Transfer form that supports quick mock submissions.
 * TODO: Replace with intent-driven autofill from the voice overlay.
 */
export default function TransferPage() {
  const [preview, setPreview] = useState<TransferPreview | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPreview({
      fromAccount: formData.get("fromAccount")?.toString() ?? "",
      toPayee: formData.get("toPayee")?.toString() ?? "",
      amount: formData.get("amount")?.toString() ?? "0"
    });
    // TODO: Invoke backend API to execute transfer once authenticated.
  };

  return (
    <Layout title="Transfer" description="Send funds using PayNow or GIRO.">
      <section aria-labelledby="transfer-heading" className="space-y-6">
        <header>
          <h2 id="transfer-heading" className="text-xl font-semibold">Quick Transfer</h2>
          <p className="text-sm text-slate-600">
            Fill out the form or issue a voice command such as "Transfer 100 dollars to OCBC credit card".
          </p>
        </header>
        <form
          className="grid gap-4 rounded-lg bg-white p-6 shadow"
          onSubmit={handleSubmit}
          aria-describedby="transfer-help"
          data-form="transfer"
        >
          <label className="text-sm font-semibold text-slate-700">
            From Account
            <select
              name="fromAccount"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
              required
            >
              <option value="">Select account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            To Payee
            <select
              name="toPayee"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
              required
            >
              <option value="">Select payee</option>
              {payees.map((payee) => (
                <option key={payee.id} value={payee.id}>
                  {payee.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Amount (SGD)
            <input
              name="amount"
              type="number"
              min="0"
              step="0.01"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
              placeholder="0.00"
              required
            />
          </label>
          <p id="transfer-help" className="text-sm text-slate-500">
            This is a simulation. No real transfers happen. Use it to validate overlay interactions.
          </p>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded bg-brand px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Review Transfer
            </button>
            <button
              type="button"
              className="rounded border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Trigger Voice Command
            </button>
          </div>
        </form>
        {preview ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded border border-brand/50 bg-brand/10 p-4 text-sm text-brand"
          >
            Prepared transfer of SGD {preview.amount} from account {preview.fromAccount} to payee {preview.toPayee}.
          </div>
        ) : null}
      </section>
    </Layout>
  );
}
