import type { QuestId } from "./store";

const paths: Record<QuestId, React.ReactNode> = {
  arrival: (
    <>
      <path d="M4 14a8 8 0 0 1 16 0Z" fill="currentColor" />
      <path d="M5 17h14M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  scout: (
    <>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="m14.8 9.2-1.9 3.7-3.7 1.9 1.9-3.7Z" fill="currentColor" />
    </>
  ),
  cartographer: (
    <path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20ZM9 4v13.5M15 6.5V20" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
  ),
  builder: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </>
  ),
  "player-one": (
    <>
      <path d="M7 8h10a4 4 0 0 1 4 4.4l-.5 4.1a2.4 2.4 0 0 1-4.2 1.2L15 16H9l-1.3 1.7a2.4 2.4 0 0 1-4.2-1.2L3 12.4A4 4 0 0 1 7 8Z" stroke="currentColor" strokeWidth="1.7" fill="none" />
      <path d="M7.5 11v3M6 12.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="15.5" cy="12" r="1.1" fill="currentColor" />
      <circle cx="17.5" cy="13.8" r="1.1" fill="currentColor" />
    </>
  ),
  process: (
    <path d="M4 18h4v-4h4v-4h4V6h4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  signal: (
    <>
      <circle cx="12" cy="16" r="1.8" fill="currentColor" />
      <path d="M8.3 12.4a5.2 5.2 0 0 1 7.4 0M5.4 9.5a9.3 9.3 0 0 1 13.2 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </>
  ),
};

export default function QuestIcon({ id, className }: { id: QuestId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      {paths[id]}
    </svg>
  );
}
