export const OPEN_CHAT_EVENT = "open-chat";

export function openChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
  }
}
