import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { push, withClickId, makeOrderId, getClickId } from '../lib/analytics';
import Tile from '../components/Tile';

const PROMOS = { SUMMER20: 0.2, WELCOME10: 0.1 };

export default function Checkout({ cart, setCart, identity, onOrder }) {
  const [code, setCode] = useState('');
  const [promo, setPromo] = useState(null);
  const [promoErr, setPromoErr] = useState('');
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const discount = promo ? +(subtotal * PROMOS[promo]).toFixed(2) : 0;
  const shipping = subtotal - discount >= 75 || subtotal === 0 ? 0 : 8;
  const total = +(subtotal - discount + shipping).toFixed(2);

  const items = cart.map((l, i) => ({
    item_id: l.id,
    item_name: l.name,
    item_brand: l.brand,
    item_category: l.category,
    price: l.price,
    quantity: l.qty,
    index: i,
  }));

  useEffect(() => {
    if (!cart.length) return;
    push({
      event: 'begin_checkout',
      ecommerce: { currency: 'USD', value: subtotal, items },
    });
    // Fires once when the bag first has contents.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.length > 0]);

  const applyPromo = () => {
    const key = code.trim().toUpperCase();
    if (PROMOS[key]) {
      setPromo(key);
      setPromoErr('');
      push({ event: 'promo_applied', promo: { code: key, rate: PROMOS[key] } });
    } else {
      setPromo(null);
      setPromoErr(`${key || 'That code'} is not a valid code. Try SUMMER20.`);
    }
  };

  const setQty = (id, qty) => {
    setCart((c) =>
      qty <= 0 ? c.filter((l) => l.id !== id) : c.map((l) => (l.id === id ? { ...l, qty } : l))
    );
  };

  const placeOrder = () => {
    const orderId = makeOrderId();

    push({
      event: 'purchase',
      ecommerce: {
        transaction_id: orderId,
        currency: 'USD',
        value: total,
        subtotal,
        discount,
        shipping,
        coupon: promo || undefined,
        items,
      },
      user: identity || undefined,
      click_id: getClickId(),
    });

    onOrder({ orderId, items: cart, subtotal, discount, shipping, total, promo });
    setCart([]);
    navigate(withClickId('/confirmation'));
  };

  if (!cart.length) {
    return (
      <div className="page shell empty">
        <p>Your bag is empty.</p>
        <Link className="btn ghost" to={withClickId('/')}>Back to the shop</Link>
      </div>
    );
  }

  return (
    <div className="page shell">
      <div className="checkout">
        <div>
          <h1 style={{ fontSize: 30, letterSpacing: '-0.03em', margin: '0 0 22px' }}>Your bag</h1>

          {cart.map((l) => (
            <div className="line" key={l.id}>
              <Tile product={l} className="line-art" />
              <div>
                <p className="line-name">{l.name}</p>
                <p className="line-meta">{l.sku}</p>
                <p className="line-meta">
                  <button className="btn link" onClick={() => setQty(l.id, l.qty - 1)}>−</button>
                  {' '}Qty {l.qty}{' '}
                  <button className="btn link" onClick={() => setQty(l.id, l.qty + 1)}>+</button>
                </p>
              </div>
              <span className="line-price">${(l.price * l.qty).toFixed(2)}</span>
            </div>
          ))}

          <div className="promo">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Promo code"
              aria-label="Promo code"
            />
            <button className="btn ghost" onClick={applyPromo}>Apply</button>
          </div>
          {promoErr && <p className="err">{promoErr}</p>}
          {promo && <p className="promo-ok">{promo} applied — {PROMOS[promo] * 100}% off.</p>}
        </div>

        <aside className="summary">
          <div className="totals">
            <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {discount > 0 && <div><span>Discount</span><span>−${discount.toFixed(2)}</span></div>}
            <div><span>Shipping</span><span>{shipping ? `$${shipping.toFixed(2)}` : 'Free'}</span></div>
            <div className="grand"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <button className="btn wide" style={{ marginTop: 20 }} onClick={placeOrder}>
            Place order
          </button>
          <p className="hint">No payment is taken. This is a test storefront.</p>
        </aside>
      </div>
    </div>
  );
}
