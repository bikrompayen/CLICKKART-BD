import Header from "@/components/Header";
import Carousel from "@/components/Carousel";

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

        {/* Phase 2: full-width runway carousel (NOT inside .product-grid) */}
        <Carousel />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2026 CLICKKART BD. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
