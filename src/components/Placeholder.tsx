import { Wordmark } from './Wordmark';

/** Stand-in for a screen whose card hasn't been built yet. */
export function Placeholder({ id, title }: { id: string; title: string }) {
  return (
    <>
      <Wordmark />
      <div className="placeholder">
        <span className="placeholder-id">{id} · coming in its card</span>
        <span className="placeholder-note">{title}</span>
      </div>
    </>
  );
}
