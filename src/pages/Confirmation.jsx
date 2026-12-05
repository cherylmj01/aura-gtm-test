import { Link } from 'react-router-dom';
import { withClickId, getClickId } from '../lib/analytics';

export default function Confirmation({ order }) {
  if (!order) {
    return (
      <div className="page shell empty">
        <p>No recent order to show.</p>
        <Link className="btn ghost" to={withClickId('/')}>Back to the shop</Link>
      </div>
    );
  }

  const clickId = getClickId();

  return (
    <div className="page shell done">
      <h1>Order placed</h1>
      <p style={{ color: 'var(--muted)' }}>
        A confirmation would normally arrive by email. Here is what the purchase
        event carried.
      </p>

      <div className="receipt">
        <div className="receipt-row"><span>Order ID</span><span className="code">{order.orderId}</span></div>
        {order.items.map((l) => (
          <div className="receipt-row" key={l.id}>
            <span>{l.name} × {l.qty}</span>
            <span>${(l.price * l.qty).toFixed(2)}</span>
          </div>
        ))}
        <div className="receipt-row"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
        {order.discount > 0 && (
          <div className="receipt-row"><span>Discount {order.promo}</span><span>−${order.discount.toFixed(2)}</span></div>
        )}
        <div className="receipt-row"><span>Shipping</span><span>{order.shipping ? `$${order.shipping.toFixed(2)}` : 'Free'}</span></div>
        <div className="receipt-row" style={{ fontWeight: 600, fontSize: 16 }}>
          <span>Total</span><span>${order.total.toFixed(2)}</span>
        </div>
        <div className="receipt-row">
          <span>Click ID</span>
          <span className="code">{clickId || 'none'}</span>
        </div>
      </div>

      <Link className="btn ghost" to={withClickId('/')}>Keep shopping</Link>
    </div>
  );
}
