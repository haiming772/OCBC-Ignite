/**
 * Simple in-memory demos of account, statement, and transaction data.
 * TODO: Replace with secure API integration once backend wiring is ready.
 */
export interface AccountSummary {
  readonly id: string;
  readonly name: string;
  readonly balance: number;
  readonly currency: string;
  readonly lastUpdated: string;
}

export interface StatementSummary {
  readonly id: string;
  readonly month: string;
  readonly url: string;
  readonly accountId: string;
}

export interface TransactionRecord {
  readonly id: string;
  readonly accountId: string;
  readonly description: string;
  readonly amount: number;
  readonly date: string;
  readonly category: "debit" | "credit";
}

export const accounts: AccountSummary[] = [
  {
    id: "001",
    name: "OCBC 360 Account",
    balance: 12854.22,
    currency: "SGD",
    lastUpdated: "2024-05-20T10:15:00+08:00"
  },
  {
    id: "002",
    name: "OCBC Titanium Rewards",
    balance: -520.45,
    currency: "SGD",
    lastUpdated: "2024-05-18T08:00:00+08:00"
  }
];

export const statements: StatementSummary[] = [
  {
    id: "st-001",
    month: "April 2024",
    url: "#",
    accountId: "001"
  },
  {
    id: "st-002",
    month: "March 2024",
    url: "#",
    accountId: "001"
  }
];

export const transactions: TransactionRecord[] = [
  {
    id: "tx-1001",
    accountId: "001",
    description: "PayNow Transfer",
    amount: -150.0,
    date: "2024-04-02",
    category: "debit"
  },
  {
    id: "tx-1002",
    accountId: "001",
    description: "Salary Credit",
    amount: 3200.0,
    date: "2024-04-01",
    category: "credit"
  },
  {
    id: "tx-2001",
    accountId: "002",
    description: "Online Shopping",
    amount: -89.9,
    date: "2024-04-15",
    category: "debit"
  }
];

export const payees = [
  { id: "py-001", name: "OCBC Credit Card" },
  { id: "py-002", name: "SP Services" }
];
