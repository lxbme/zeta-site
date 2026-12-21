import type { KeyboardEvent } from "react";

// Use the same activation path for arrow keys and clicks in each tab list.
export function navigateTabs(event: KeyboardEvent<HTMLElement>) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const current = tabs.findIndex((tab) => tab === event.target);
  if (current === -1) return;
  let next: number;
  switch (event.key) {
    case "Home": next = 0; break;
    case "End": next = tabs.length - 1; break;
    case "ArrowLeft": next = (current + tabs.length - 1) % tabs.length; break;
    case "ArrowRight": next = (current + 1) % tabs.length; break;
    default: return;
  }
  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}
