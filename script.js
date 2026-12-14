// CLICKKART BD - Basic Interactive Functionality

const cartCountEl = document.querySelector('.cart-count');
const bagBtn = document.querySelector('.bag-btn');
const authBtn = document.querySelector('.auth-btn');
const searchBtn = document.querySelector('.search-btn');
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

let cartCount = 0;

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    updateCartCount();
    const originalText = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.background = 'var(--color-success)';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
    }, 1500);
  });
});

bagBtn.addEventListener('click', () => {
  if (cartCount === 0) {
    alert('Your bag is empty. Add some products to your cart.');
  } else {
    alert(`Your bag has ${cartCount} item${cartCount > 1 ? 's' : ''}. Total: $${(cartCount * 189).toFixed(2)} (example). Checkout coming soon!`);
  }
});

authBtn.addEventListener('click', () => {
  // Placeholder for future authentication modal
  alert('Sign in / Sign up coming soon! This will use Supabase Auth.');
});

searchBtn.addEventListener('click', () => {
  alert('Search feature coming soon!');
});

function updateCartCount() {
  cartCountEl.textContent = cartCount;
  bagBtn.dataset.cartCount = cartCount;
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.textContent;
    if (page === 'Products') {
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    } else {
      alert(`${page} page - content coming in next steps`);
    }
  });
});

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');

mobileMenuBtn.addEventListener('click', () => {
  if (mainNav.style.display === 'flex') {
    mainNav.style.display = '';
  } else {
    mainNav.style.display = 'flex';
    mainNav.style.position = 'absolute';
    mainNav.style.top = '80px';
    mainNav.style.left = '0';
    mainNav.style.right = '0';
    mainNav.style.background = 'white';
    mainNav.style.borderTop = '1px solid var(--color-border)';
    mainNav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    mainNav.style.padding = '1rem';
  }
});
