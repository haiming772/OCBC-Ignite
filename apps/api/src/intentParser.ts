export interface IntentResult {
  readonly action: string;
  readonly target?: string;
  readonly value?: string;
  readonly confidence: number;
  readonly notes?: string;
}

const statementKeywords = ["statement", "statements", "download"];
const transferKeywords = ["transfer", "send", "pay", "paynow"];
const balanceKeywords = ["balance", "account", "show"];
const loginKeywords = ["login", "log in", "sign in", "sign-in"];

/**
 * Lightweight rule-based parser to simulate LLM intent extraction.
 * TODO: Replace with API call to NLP/LLM service for richer understanding.
 */
export function parseIntent(text: string): IntentResult {
  const normalized = text.toLowerCase();

  if (statementKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      action: "open_statements",
      target: "[data-command='nav-statements']",
      confidence: 0.6,
      notes: "Matched statements keyword."
    };
  }

  if (loginKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      action: "navigate",
      target: "[data-command='nav-login']",
      confidence: 0.65,
      notes: "Matched login intent."
    };
  }

  if (transferKeywords.some((keyword) => normalized.includes(keyword))) {
    const valueMatch = normalized.match(/\b(\d+[\d\s,.]*)\b/);
    return {
      action: "initiate_transfer",
      target: "[data-command='nav-transfer']",
      value: valueMatch ? valueMatch[1].replace(/[^\d.]/g, "") : undefined,
      confidence: valueMatch ? 0.75 : 0.55,
      notes: valueMatch ? "Amount extracted from text" : "No explicit amount found"
    };
  }

  if (balanceKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      action: "show_accounts",
      target: "[data-command='nav-accounts']",
      confidence: 0.5,
      notes: "Defaulted to account overview"
    };
  }

  return {
    action: "unknown",
    confidence: 0.2,
    notes: "No rule matched"
  };
}
