import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { withClickId, push } from '../lib/analytics';
import Tile from '../components/Tile';

export default function Home() {
  const onSelect = (p, index) => {
    push({
      event: 'select_item',
      ecommerce: {
        item_list_id: 'home_grid',
        item_list_name: 'Everything',
        items: [{
          item_id: p.id,
          item_name: p.name,
          item_brand: p.brand,
          item_category: p.category,
          price: p.price,
          index,
          quantity: 1,
        }],
      },
    });
  };

  return (
    <div className="page">
      <div className="shell">
        <section className="hero">
          <div className="hero-copy">
            <h1>Ten things, made properly.</h1>
            <p>
              We stopped adding to the range and started subtracting. What is
              left is what we would keep for ourselves — plates, mugs, and a
              few good things for the table.
            </p>
            <Link className="btn" to={withClickId('/#grid')}>See the ten</Link>
          </div>
          <div className="hero-art" style={{ background: '#e6e4dc' }}>
            <img
              src="https://images.unsplash.com/photo-1551807944-e8ff53798d5e?auto=format&fit=crop&w=1200&q=80"
              alt="Colorful ceramic bowls on a table"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </section>

        <section className="sec" id="grid">
          <div className="sec-head">
            <h2>The whole range</h2>
            <p>Ten pieces, restocked rather than replaced.</p>
          </div>

          <div className="grid">
            {products.map((p, i) => (
              <Link
                key={p.id}
                className={`card${p.feature ? ' span2' : ''}`}
                to={withClickId(`/product/${p.id}`)}
                onClick={() => onSelect(p, i)}
              >
                <Tile product={p} className="tile" />
                <p className="card-name">{p.name}</p>
                <p className="card-blurb">{p.blurb}</p>
                <p className="card-price">${p.price}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
