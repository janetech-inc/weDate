/** "we" in ink + "Date" in accent, set in Space Grotesk. */
export function Wordmark({ size = 24 }: { size?: number }) {
  return (
    <span className="wordmark" style={{ fontSize: size }} aria-label="weDate">
      we<span className="wordmark-accent">Date</span>
    </span>
  );
}
