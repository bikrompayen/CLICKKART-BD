"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container">
        {/* Brand */}
        <a href="/" className="brand" aria-label="CLICKKART BD home">
          <img src="/logo.jpg" alt="CLICKKART BD" className="brand-logo" />
        </a>

        {/* Navigation */}
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav open" : "main-nav"}>
          <ul className="nav-list">
            <li><a href="#" className="nav-link" aria-current="page">Home</a></li>
            <li><a href="#" className="nav-link">Products</a></li>
            <li><a href="#" className="nav-link">Categories</a></li>
            <li><a href="#" className="nav-link">About</a></li>
            <li><a href="#" className="nav-link">Contact</a></li>
          </ul>
        </nav>

        {/* Right-side actions */}
        <div className="header-actions">
          <button className="action-btn search-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21 -4.3-4.3" />
            </svg>
          </button>

          <button className="action-btn auth-btn" aria-label="Sign in / Sign up">
            Sign in
          </button>

          <button className="action-btn bag-btn" aria-label="Open bag" data-cart-count="0">
            <svg width="22" height="24" viewBox="0 0 24 26" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2" />
            </svg>
            <span className="cart-count">0</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button className="mobile-menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="hamburger" />
          <span className="hamburger" />
          <span className="hamburger" />
        </button>
      </div>
    </header>
  );
}
