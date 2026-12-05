import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { findProduct } from '../data/products';
import { push, withClickId } from '../lib/analytics';
import Tile from '../components/Tile';

export default function Product({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = findProduct(id);

  useEffect(() => {
    if (!product) return;
    push({
      event: 'view_item',
      ecommerce: {
        currency: 'USD',
        value: product.price,
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_brand: product.brand,
          item_category: product.category,
          price: product.price,
          quantity: 1,
        }],
      },
    });
  }, [product]);

  if (!product) {
    return (
      <div className="shell empty">
        <p>That product does not exist.</p>
        <Link className="btn ghost" to={withClickId('/')}>Back to the shop</Link>
      </div>
    );
  }

  const add = () => {
    addToCart(product);
    push({
      event: 'add_to_cart',
      ecommerce: {
        currency: 'USD',
        value: product.price,
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_brand: product.brand,
          item_category: product.category,
          price: product.price,
          quantity: 1,
        }],
      },
    });
    navigate(withClickId('/checkout'));
  };

  return (
    <div className="page shell">
      <p className="crumb">
        <Link to={withClickId('/')}>Shop</Link> / {product.name}
      </p>

      <div className="pdp">
        <Tile product={product} className="pdp-art" />

        <div>
          <h1>{product.name}</h1>
          <p className="pdp-price">${product.price}</p>
          <p className="pdp-detail">{product.detail}</p>

          <button className="btn wide" onClick={add}>Add to bag</button>

          <div className="spec">
            <div><span>Item code</span><span>{product.sku}</span></div>
            <div><span>Category</span><span>{product.category}</span></div>
            <div><span>Ships</span><span>Free over $75</span></div>
            <div><span>Returns</span><span>30 days</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
