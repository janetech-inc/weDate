import { DarkButton, InfoCard, TextLink } from '../components';

/** B5 · Thank you (supporter confirmation after sending suggestions) */
export default function B5Sent() {
  return (
    <div className="sent">
      <div className="sent-body">
        <div className="sent-check" aria-hidden="true">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="#fff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="sent-copy">
          <h1>Thank you, Linda.</h1>
          <p className="sent-sub">
            Your suggestions have been sent a private invite. Mona isn't told who you picked.
          </p>
        </div>

        <InfoCard>
          <p>
            If someone you suggested and Mona both say yes, we'll introduce them and show that you
            made the connection.
          </p>
        </InfoCard>
      </div>

      <div className="sent-actions">
        <DarkButton to="/c/suitor">See what Daniel receives</DarkButton>
        <TextLink to="/b/suggest">Suggest someone else</TextLink>
      </div>
    </div>
  );
}
