import {
  EXTENSION_NAMESPACE,
  type OverlayLogMessage,
  type VoiceIntentMessage
} from "./messaging";

interface SpeechRecognitionEvent {
  readonly results: ArrayLike<{ readonly 0: { readonly transcript: string }; readonly isFinal: boolean }>;
}

interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognition;

let chatLogRef: HTMLDivElement | null = null;

/**
 * Injects the overlay DOM and wires speech recognition events.
 */
export function bootstrapOverlay() {
  if (document.getElementById("accesspilot-overlay")) {
    return;
  }

  const root = document.createElement("section");
  root.id = "accesspilot-overlay";
  root.setAttribute("role", "complementary");
  root.setAttribute("aria-label", "AccessPilot voice assistant");
  root.style.position = "fixed";
  root.style.bottom = "1.5rem";
  root.style.right = "1.5rem";
  root.style.width = "320px";
  root.style.maxHeight = "420px";
  root.style.zIndex = "2147483647";
  root.style.background = "rgba(15,23,42,0.95)";
  root.style.color = "white";
  root.style.borderRadius = "1rem";
  root.style.boxShadow = "0 20px 25px -5px rgba(15,23,42,0.4)";
  root.style.backdropFilter = "blur(8px)";
  root.style.display = "flex";
  root.style.flexDirection = "column";
  root.style.fontFamily = "Segoe UI, system-ui, sans-serif";

  const header = document.createElement("header");
  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.style.padding = "1rem";
  header.innerHTML =
    '<div><p style="font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">AccessPilot</p>' +
    '<h2 style="margin:0;font-size:1.1rem;font-weight:700;">Voice Assistant</h2></div>';

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "Hide";
  closeButton.setAttribute("aria-label", "Hide voice assistant");
  closeButton.style.background = "transparent";
  closeButton.style.color = "white";
  closeButton.style.border = "1px solid rgba(255,255,255,0.4)";
  closeButton.style.borderRadius = "0.5rem";
  closeButton.style.padding = "0.25rem 0.5rem";
  closeButton.style.fontSize = "0.75rem";
  closeButton.style.cursor = "pointer";
  closeButton.addEventListener("click", () => {
    root.classList.toggle("accesspilot-collapsed");
    const collapsed = root.classList.contains("accesspilot-collapsed");
    root.style.height = collapsed ? "4rem" : "auto";
    if (chatLogRef) {
      chatLogRef.setAttribute("aria-hidden", collapsed ? "true" : "false");
    }
  });
  header.appendChild(closeButton);

  const chatLog = document.createElement("div");
  chatLog.id = "accesspilot-chat";
  chatLog.style.flex = "1";
  chatLog.style.overflow = "hidden auto";
  chatLog.style.display = "flex";
  chatLog.style.flexDirection = "column";
  chatLog.style.gap = "0.5rem";
  chatLog.style.padding = "0 1rem";
  chatLog.setAttribute("role", "log");
  chatLog.setAttribute("aria-live", "polite");
  chatLogRef = chatLog;

  const controls = document.createElement("footer");
  controls.style.padding = "1rem";
  controls.style.display = "flex";
  controls.style.alignItems = "center";
  controls.style.gap = "0.75rem";

  const micButton = document.createElement("button");
  micButton.type = "button";
  micButton.textContent = "Mic";
  micButton.style.width = "3rem";
  micButton.style.height = "3rem";
  micButton.style.borderRadius = "999px";
  micButton.style.border = "none";
  micButton.style.background = "#c8102e";
  micButton.style.color = "white";
  micButton.style.fontSize = "1rem";
  micButton.style.cursor = "pointer";
  micButton.setAttribute("aria-pressed", "false");
  micButton.setAttribute("aria-label", "Start listening");

  const status = document.createElement("p");
  status.textContent = "Assistant idle";
  status.style.margin = "0";
  status.style.fontSize = "0.85rem";

  controls.appendChild(micButton);
  controls.appendChild(status);

  root.appendChild(header);
  root.appendChild(chatLog);
  root.appendChild(controls);

  document.body.appendChild(root);

  const speechCtor: SpeechRecognitionConstructor | undefined =
    (window as typeof window & { webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition ??
    (window as typeof window & { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition;

  let recognition: SpeechRecognition | null = null;
  let listening = false;

  if (speechCtor) {
    recognition = new speechCtor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-SG";
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (transcript) {
        pushOverlayLog(`[heard] ${transcript}`);
        sendIntent(transcript);
        speak(`Heard ${transcript}. Processing.`);
      }
    };
    recognition.onend = () => {
      listening = false;
      micButton.setAttribute("aria-pressed", "false");
      micButton.setAttribute("aria-label", "Start listening");
      micButton.style.background = "#c8102e";
      status.textContent = "Assistant idle";
    };
    recognition.onerror = (event) => {
      pushOverlayLog(`[error] Speech error: ${event.error}`);
    };
  } else {
    micButton.disabled = true;
    micButton.textContent = "N/A";
    status.textContent = "Speech recognition unavailable";
    pushOverlayLog("Speech recognition not supported in this browser.");
  }

  micButton.addEventListener("click", () => {
    if (!recognition) {
      return;
    }
    if (listening) {
      recognition.stop();
      listening = false;
      micButton.setAttribute("aria-pressed", "false");
      status.textContent = "Assistant idle";
      return;
    }
    listening = true;
    micButton.setAttribute("aria-pressed", "true");
    micButton.setAttribute("aria-label", "Stop listening");
    micButton.style.background = "#960c22";
    status.textContent = "Listening...";
    pushOverlayLog("[status] Listening for a command...");
    recognition.start();
  });

  chrome.runtime.onMessage.addListener((incoming) => {
    const message = incoming as OverlayLogMessage;
    if (message?.namespace !== EXTENSION_NAMESPACE) {
      return;
    }
    if (message.type === "OVERLAY_LOG") {
      pushOverlayLog(`${message.level === "error" ? "[error]" : "[info]"} ${message.message}`);
      if (message.level === "info") {
        speak(message.message);
      }
    }
  });

  pushOverlayLog("Overlay ready. Say 'PayNow my credit card' to try a sample command.");

  function sendIntent(transcript: string) {
    const payload: VoiceIntentMessage = {
      namespace: EXTENSION_NAMESPACE,
      type: "VOICE_INTENT",
      text: transcript
    };
    chrome.runtime.sendMessage(payload, () => {
      if (chrome.runtime.lastError) {
        pushOverlayLog(`[error] Failed to send intent: ${chrome.runtime.lastError.message}`);
      }
    });
  }
}

/**
 * Adds a new line to the overlay log.
 */
export function pushOverlayLog(entry: string) {
  if (!chatLogRef) {
    return;
  }
  const bubble = document.createElement("div");
  bubble.textContent = entry;
  bubble.style.padding = "0.5rem 0.75rem";
  bubble.style.background = "rgba(255,255,255,0.1)";
  bubble.style.borderRadius = "0.75rem";
  bubble.style.fontSize = "0.85rem";
  chatLogRef.appendChild(bubble);
  chatLogRef.scrollTop = chatLogRef.scrollHeight;
}

function speak(text: string) {
  if (!window.speechSynthesis) {
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  utterance.lang = "en-SG";
  window.speechSynthesis.speak(utterance);
}
