import Header from "@/components/Header";

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <h1 className="hero-title">Welcome to CLICKKART BD</h1>
            <p className="hero-subtitle">
              Your one-stop shop for quality products at great prices.
            </p>
            <a href="#" className="btn btn-primary">
              Shop Now
            </a>
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="container">
            <h2 className="section-title">Featured Products</h2>
            <div className="product-grid" id="product-grid">
              {/* Product 1 */}
              <div className="product-card">
                <img
                  src="https://placehold.co/400x600?text=Haze+Square+Frame"
                  alt="Haze Square Frame"
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-title">Haze Square Frame</h3>
                  <p className="product-price">$189.00</p>
                  <p className="product-desc">Lilac knit and tinted squares.</p>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>

              {/* Product 2 */}
              <div className="product-card">
                <img
                  src="https://placehold.co/400x600?text=Tinted+Lens+Upgrade"
                  alt="Tinted Lens Upgrade"
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-title">Tinted Lens Upgrade</h3>
                  <p className="product-price">$59.00</p>
                  <p className="product-desc">Enhanced visibility with tinted lenses.</p>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>

              {/* Product 3 */}
              <div className="product-card">
                <img
                  src="https://placehold.co/400x600?text=Leather+Frame+Case"
                  alt="Leather Frame Case"
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-title">Leather Frame Case</h3>
                  <p className="product-price">$45.00</p>
                  <p className="product-desc">Premium leather case for your frames.</p>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2026 CLICKKART BD. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
