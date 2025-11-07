export const EXTENSION_NAMESPACE = "accesspilot";

export type VoiceIntentMessage = {
  readonly namespace: typeof EXTENSION_NAMESPACE;
  readonly type: "VOICE_INTENT";
  readonly text: string;
};

export type SafeActionMessage = {
  readonly namespace: typeof EXTENSION_NAMESPACE;
  readonly type: "EXECUTE_SAFE_ACTION";
  readonly action: "click" | "fill";
  readonly target: string;
  readonly value?: string;
};

export type OverlayLogMessage = {
  readonly namespace: typeof EXTENSION_NAMESPACE;
  readonly type: "OVERLAY_LOG";
  readonly level: "info" | "error";
  readonly message: string;
};

export type ExtensionMessage = VoiceIntentMessage | SafeActionMessage | OverlayLogMessage;

/**
 * Helper to assert that incoming messages belong to this extension namespace.
 */
export function isAccessPilotMessage(message: unknown): message is ExtensionMessage {
  if (typeof message !== "object" || message === null) {
    return false;
  }
  return (message as { namespace?: string }).namespace === EXTENSION_NAMESPACE;
}
