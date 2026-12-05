import { Link } from 'react-router-dom';
import { withClickId, resetConsent, getClickId } from '../lib/analytics';

export default function Footer() {
  const clickId = getClickId();
  return (
    <footer className="foot">
      <div className="shell foot-inner">
        <span>Aura &amp; Co. — a test storefront, not a real shop.</span>
        <Link to={withClickId('/signup')}>Create account</Link>
        <Link to={withClickId('/lead')}>Book a stylist</Link>
        <button className="btn link" onClick={resetConsent}>Reset consent</button>
        <span className="right">
          {clickId ? <>Click ID <code className="code">{clickId}</code></> : 'No click ID on this session'}
        </span>
      </div>
    </footer>
  );
}
