import { NavLink, Link } from 'react-router-dom';
import { withClickId } from '../lib/analytics';

export default function Navbar({ cartCount }) {
  return (
    <>
      <div className="announce">
        Free shipping over $75. Thirty days to change your mind.
      </div>
      <header className="nav">
        <div className="shell nav-inner">
          <Link className="wordmark" to={withClickId('/')}>Aura &amp; Co.</Link>
          <nav className="nav-links">
            <NavLink to={withClickId('/')} end>Shop</NavLink>
            <NavLink to={withClickId('/lead')}>Book a stylist</NavLink>
            <NavLink to={withClickId('/signup')}>Create account</NavLink>
          </nav>
          <Link className="nav-bag" to={withClickId('/checkout')}>
            Bag{cartCount > 0 && <span>{cartCount}</span>}
          </Link>
        </div>
      </header>
    </>
  );
}
