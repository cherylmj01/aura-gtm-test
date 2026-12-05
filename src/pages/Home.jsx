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
              left is what we would keep for ourselves — knitwear, denim, and a
              few objects for the house.
            </p>
            <Link className="btn" to={withClickId('/#grid')}>See the ten</Link>
          </div>
          <div className="hero-art" style={{ background: '#e6e4dc' }}>
            <i style={{ background: '#4a5340', width: '46%', aspectRatio: '1', left: '10%', top: '14%' }} />
            <i style={{ background: '#9c4a3c', width: '30%', aspectRatio: '1', right: '14%', top: '30%' }} />
            <i style={{ background: '#26304a', width: '22%', aspectRatio: '1', left: '32%', bottom: '10%' }} />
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
