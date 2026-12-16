import { Link } from 'react-router-dom';
import { Avatar } from '../components';

/** B1 · The text a supporter receives (Messages-style SMS from weDate to Mom) */
export default function B1Text() {
  return (
    <div className="sms">
      <header className="sms-header">
        <Avatar initial="w" size={52} />
        <span className="sms-sender">weDate</span>
      </header>

      <p className="sms-timestamp">Text message · Today 4:12 PM</p>

      <div className="sms-thread">
        <p className="sms-bubble">Hi Linda, it's weDate on behalf of your daughter Mona.</p>
        <p className="sms-bubble">
          Mona is asking for your help finding someone special. She thinks you might know a person
          who'd be a great match for her. “You all know me best. Who comes to mind?”
        </p>

        <Link to="/b/landing" className="sms-link-card" aria-label="Help Mona find her person">
          <span className="sms-link-hero" aria-hidden="true">
            <span className="sms-link-mark">
              we<span className="wordmark-accent">Date</span>
            </span>
          </span>
          <span className="sms-link-body">
            <span className="sms-link-title">Help Mona find her person</span>
            <span className="sms-link-url">wedate.app/h/k3x9 · private link</span>
          </span>
        </Link>
      </div>

      <p className="sms-hint">Prototype: tap the link card</p>
    </div>
  );
}
