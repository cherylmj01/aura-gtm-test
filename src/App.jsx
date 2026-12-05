import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsentBanner from './components/ConsentBanner';
import Home from './pages/Home';
import Product from './pages/Product';
import Signup from './pages/Signup';
import Lead from './pages/Lead';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import { push, captureClickId } from './lib/analytics';

export default function App() {
  const location = useLocation();
  const [cart, setCart] = useState([]);
  const [identity, setIdentity] = useState(null);
  const [order, setOrder] = useState(null);

  // Capture ?irclickid= on the inbound click, then on every navigation in case
  // the visitor lands deep or the parameter is re-appended.
  useEffect(() => {
    captureClickId(location.search);
  }, [location.search]);

  // One page_view per route change, since a SPA does not reload.
  useEffect(() => {
    push({
      event: 'page_view',
      page: { path: location.pathname, title: document.title },
    });
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const addToCart = (product) => {
    setCart((c) => {
      const existing = c.find((l) => l.id === product.id);
      if (existing) {
        return c.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...c, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((n, l) => n + l.qty, 0);

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product addToCart={addToCart} />} />
          <Route path="/signup" element={<Signup onIdentify={setIdentity} />} />
          <Route path="/lead" element={<Lead />} />
          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                setCart={setCart}
                identity={identity}
                onOrder={setOrder}
              />
            }
          />
          <Route path="/confirmation" element={<Confirmation order={order} />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <ConsentBanner />
    </>
  );
}
