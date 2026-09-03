export const OPEN_CHAT_EVENT = "open-chat";

export type OpenChatDetail = { question?: string };

/** Opens the chat widget, optionally sending a question straight away. */
export function openChat(question?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, { detail: { question } }),
    );
  }
}
