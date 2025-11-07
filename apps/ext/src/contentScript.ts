import {
  EXTENSION_NAMESPACE,
  type OverlayLogMessage,
  type SafeActionMessage,
  isAccessPilotMessage
} from "./messaging";
import { bootstrapOverlay, pushOverlayLog } from "./overlay";

bootstrapOverlay();
appendOverlayLog("AccessPilot overlay ready.");

chrome.runtime.onMessage.addListener((message) => {
  if (!isAccessPilotMessage(message)) {
    return;
  }

  if (message.type === "EXECUTE_SAFE_ACTION") {
    handleSafeAction(message);
  }
});

/**
 * Safely performs click or fill actions on the page by selector.
 * TODO: Extend with richer guardrails and announce results via overlay.
 */
function handleSafeAction(message: SafeActionMessage) {
  const { action, target, value } = message;
  try {
    if (action === "click") {
      safeClick(target);
    }
    if (action === "fill") {
      safeFill(target, value ?? "");
    }
  } catch (error) {
    appendOverlayLog(`Action failed: ${String(error)}`, "error");
  }
}

function safeClick(selector: string) {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) {
    throw new Error(`No element matches selector: ${selector}`);
  }
  element.click();
  appendOverlayLog(`Clicked ${selector}`);
}

function safeFill(selector: string, value: string) {
  const element = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);
  if (!element) {
    throw new Error(`No element matches selector: ${selector}`);
  }
  element.focus();
  element.value = value;
  element.dispatchEvent(new Event("input", { bubbles: true }));
  appendOverlayLog(`Filled ${selector} with "${value}"`);
}

function appendOverlayLog(message: string, level: OverlayLevel = "info") {
  const payload: OverlayLogMessage = {
    namespace: EXTENSION_NAMESPACE,
    type: "OVERLAY_LOG",
    level,
    message
  };
  chrome.runtime.sendMessage(payload, () => {
    if (chrome.runtime.lastError) {
      pushOverlayLog(`${level === "error" ? "[error]" : "[info]"} ${message}`);
    }
  });
}

type OverlayLevel = "info" | "error";
