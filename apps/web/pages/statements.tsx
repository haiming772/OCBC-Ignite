import { useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { statements } from "../lib/demoData";

/**
 * Statement listing page with mock filtering controls.
 * TODO: Wire filter changes to voice command intents.
 */
export default function StatementsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredStatements = useMemo(() => {
    if (selectedFilter === "last-month") {
      return statements.slice(0, 1);
    }
    return statements;
  }, [selectedFilter]);

  return (
    <Layout title="Statements" description="Download historical statements.">
      <section aria-labelledby="statements-heading" className="space-y-4">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="statements-heading" className="text-xl font-semibold">Account Statements</h2>
            <p className="text-sm text-slate-600">Select a filter to narrow the list of statements.</p>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            Filter
            <select
              className="rounded border border-slate-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
              value={selectedFilter}
              onChange={(event) => setSelectedFilter(event.target.value)}
              aria-label="Filter statements"
            >
              <option value="all">All statements</option>
              <option value="last-month">Last month</option>
            </select>
          </label>
        </header>
        <table className="min-w-full divide-y divide-slate-200 overflow-hidden rounded-lg bg-white shadow" role="table">
          <thead className="bg-slate-100 text-left text-sm font-semibold text-slate-700" role="rowgroup">
            <tr role="row">
              <th scope="col" className="px-4 py-3" role="columnheader">Statement</th>
              <th scope="col" className="px-4 py-3" role="columnheader">Account</th>
              <th scope="col" className="px-4 py-3 text-right" role="columnheader">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm" role="rowgroup">
            {filteredStatements.map((statement) => (
              <tr key={statement.id} role="row">
                <td className="px-4 py-3 font-medium text-slate-900" role="cell">{statement.month}</td>
                <td className="px-4 py-3 text-slate-600" role="cell">Account {statement.accountId}</td>
                <td className="px-4 py-3 text-right" role="cell">
                  <a
                    href={statement.url}
                    className="rounded border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Download PDF
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div aria-live="polite" className="text-sm text-slate-600">
          Showing {filteredStatements.length} {filteredStatements.length === 1 ? "statement" : "statements"} for
          filter: <strong>{selectedFilter === "last-month" ? "Last month" : "All"}</strong>.
        </div>
      </section>
    </Layout>
  );
}
