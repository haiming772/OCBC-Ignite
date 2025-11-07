import {
  EXTENSION_NAMESPACE,
  type ExtensionMessage,
  type OverlayLogMessage,
  type SafeActionMessage,
  type VoiceIntentMessage,
  isAccessPilotMessage
} from "./messaging";

/**
 * Proxies messages coming from the overlay and orchestrates actions.
 * TODO: Hook into the Express intent API to convert free-form speech into actions.
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!isAccessPilotMessage(message)) {
    return;
  }

  if (!sender.tab?.id) {
    console.warn("AccessPilot: Missing tab id for message", message);
    return;
  }

  switch (message.type) {
    case "VOICE_INTENT":
      handleVoiceIntent(message, sender.tab.id).catch((error) => {
        console.error("AccessPilot background error", error);
      });
      break;
    case "EXECUTE_SAFE_ACTION":
      relaySafeAction(message, sender.tab.id).catch((error) => {
        console.error("AccessPilot relay error", error);
      });
      break;
    case "OVERLAY_LOG":
      console.info("AccessPilot overlay", message.level, message.message);
      chrome.tabs
        .sendMessage(sender.tab.id, message as ExtensionMessage)
        .catch((error) => console.error("AccessPilot overlay broadcast failed", error));
      break;
    default:
      break;
  }

  sendResponse({ ok: true });
  return true;
});

async function handleVoiceIntent(message: VoiceIntentMessage, tabId: number) {
  console.info("AccessPilot received voice intent", message.text);

  const intent = await resolveIntent(message.text);
  if (!intent) {
    await sendOverlayLog(tabId, "error", "Sorry, I did not understand that command yet.");
    return;
  }

  const actions = buildSafeActions(intent);
  if (actions.length === 0) {
    await sendOverlayLog(tabId, "error", "I heard you, but do not have an action for that yet.");
    return;
  }

  const intentSummary =
    intent.notes ?? `Intent ${intent.action} with confidence ${(intent.confidence * 100).toFixed(0)}%`;
  await sendOverlayLog(tabId, "info", intentSummary);

  for (const action of actions) {
    try {
      await relaySafeAction(action, tabId);
    } catch (error) {
      console.error("AccessPilot action error", error);
      await sendOverlayLog(tabId, "error", `Action failed: ${String(error)}`);
    }
  }
}

async function relaySafeAction(message: SafeActionMessage, tabId: number) {
  await chrome.tabs.sendMessage(tabId, message as ExtensionMessage);
}

chrome.runtime.onInstalled.addListener(() => {
  console.log("AccessPilot extension installed");
});

interface IntentResult {
  readonly action: string;
  readonly target?: string;
  readonly value?: string;
  readonly confidence: number;
  readonly notes?: string;
}

async function resolveIntent(text: string): Promise<IntentResult | null> {
  try {
    const response = await fetch("http://localhost:4000/intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text }),
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Intent API returned ${response.status}`);
    }

    const intent = (await response.json()) as IntentResult;
    return intent;
  } catch (error) {
    console.warn("AccessPilot intent API unavailable, using fallback rules", error);
    return fallbackIntent(text);
  }
}

function buildSafeActions(intent: IntentResult): SafeActionMessage[] {
  const actions: SafeActionMessage[] = [];

  if (!intent.target) {
    return actions;
  }

  const clickAction = (target: string): SafeActionMessage => ({
    namespace: EXTENSION_NAMESPACE,
    type: "EXECUTE_SAFE_ACTION",
    action: "click",
    target
  });

  const fillAction = (target: string, value: string): SafeActionMessage => ({
    namespace: EXTENSION_NAMESPACE,
    type: "EXECUTE_SAFE_ACTION",
    action: "fill",
    target,
    value
  });

  switch (intent.action) {
    case "navigate":
    case "open_statements":
    case "show_accounts":
      actions.push(clickAction(intent.target));
      break;
    case "initiate_transfer":
      actions.push(clickAction(intent.target));
      if (intent.value) {
        actions.push(fillAction("input[name='amount']", intent.value));
      }
      break;
    default:
      actions.push(clickAction(intent.target));
      break;
  }

  return actions;
}

async function sendOverlayLog(tabId: number, level: "info" | "error", message: string) {
  const payload: OverlayLogMessage = {
    namespace: EXTENSION_NAMESPACE,
    type: "OVERLAY_LOG",
    level,
    message
  };

  try {
    await chrome.tabs.sendMessage(tabId, payload as ExtensionMessage);
  } catch (error) {
    console.warn("AccessPilot failed to post overlay log", error);
  }
}

function fallbackIntent(text: string): IntentResult | null {
  const normalized = text.toLowerCase();

  if (includesAny(normalized, ["login", "log in", "sign in", "sign-in"])) {
    return {
      action: "navigate",
      target: "[data-command='nav-login']",
      confidence: 0.4,
      notes: "Fallback matched login command."
    };
  }

  if (includesAny(normalized, ["statement", "statements", "download"])) {
    return {
      action: "open_statements",
      target: "[data-command='nav-statements']",
      confidence: 0.4,
      notes: "Fallback matched statements command."
    };
  }

  if (includesAny(normalized, ["transfer", "send", "pay", "paynow"])) {
    const valueMatch = normalized.match(/\b(\d+[\d\s,.]*)\b/);
    return {
      action: "initiate_transfer",
      target: "[data-command='nav-transfer']",
      value: valueMatch ? valueMatch[1].replace(/[^\d.]/g, "") : undefined,
      confidence: valueMatch ? 0.5 : 0.35,
      notes: valueMatch ? "Fallback extracted transfer amount." : "Fallback transfer intent."
    };
  }

  if (includesAny(normalized, ["balance", "account", "show"])) {
    return {
      action: "show_accounts",
      target: "[data-command='nav-accounts']",
      confidence: 0.35,
      notes: "Fallback matched accounts command."
    };
  }

  return null;
}

function includesAny(value: string, keywords: readonly string[]): boolean {
  return keywords.some((keyword) => value.includes(keyword));
}
