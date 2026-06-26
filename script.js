document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. GLOBAL STATES & INITIALIZATIONS
     ========================================== */
  let cart = [];
  
  // DOM Elements
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const searchOpen = document.getElementById('search-open');
  const searchClose = document.getElementById('search-close');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const cartOpen = document.getElementById('cart-open');
  const cartClose = document.getElementById('cart-close');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const cartCounter = document.getElementById('cart-counter');
  const cartContinueShopping = document.getElementById('cart-continue-shopping');
  const btnCheckout = document.getElementById('btn-checkout');
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');
  const toastContainer = document.getElementById('toast-container');

  /* ==========================================
     2. STICKY HEADER & ACTIVE NAV INTERSECTION OBSERVER
     ========================================== */
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initialize immediately on load

  // Intersection Observer for Active Nav Highlight
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies mid-viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  /* ==========================================
     3. MOBILE NAV MENU TOGGLE
     ========================================== */
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
    
    // Toggle between hamburger and close icon
    const isOpen = navMenu.classList.contains('active');
    menuToggle.innerHTML = isOpen 
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
           <line x1="18" y1="6" x2="6" y2="18"></line>
           <line x1="6" y1="6" x2="18" y2="18"></line>
         </svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
           <line x1="3" y1="12" x2="21" y2="12"></line>
           <line x1="3" y1="6" x2="21" y2="6"></line>
           <line x1="3" y1="18" x2="21" y2="18"></line>
         </svg>`;
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      menuToggle.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
         <line x1="3" y1="12" x2="21" y2="12"></line>
         <line x1="3" y1="6" x2="21" y2="6"></line>
         <line x1="3" y1="18" x2="21" y2="18"></line>
       </svg>`;
    }
  });

  // Close menu when clicking nav links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
         <line x1="3" y1="12" x2="21" y2="12"></line>
         <line x1="3" y1="6" x2="21" y2="6"></line>
         <line x1="3" y1="18" x2="21" y2="18"></line>
       </svg>`;
    });
  });

  /* ==========================================
     4. HERO SLIDER LOGIC
     ========================================== */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const btnPrev = document.getElementById('slide-prev');
  const btnNext = document.getElementById('slide-next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Auto Rotation Initialization
  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetSlideShow() {
    clearInterval(slideInterval);
    startSlideShow();
  }

  btnNext.addEventListener('click', () => {
    nextSlide();
    resetSlideShow();
  });

  btnPrev.addEventListener('click', () => {
    prevSlide();
    resetSlideShow();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetSlideShow();
    });
  });

  // Start slider
  startSlideShow();

  /* ==========================================
     5. FULLSCREEN SEARCH OVERLAY
     ========================================== */
  function openSearch() {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scrolling
    setTimeout(() => searchInput.focus(), 300);
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock scrolling
    searchInput.value = '';
  }

  searchOpen.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);

  // Close search overlay with Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
  });

  /* ==========================================
     6. INTERACTIVE CART SYSTEM
     ========================================== */
  function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  cartOpen.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  if (cartContinueShopping) {
    cartContinueShopping.addEventListener('click', closeCart);
  }

  // Buy Now Button Trigger
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);
      const img = card.dataset.img;

      addToCart(id, name, price, img);
    });
  });

  // Add Item Functionality
  function addToCart(id, name, price, img) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ id, name, price, img, qty: 1 });
    }

    showToast(`"${name}" added to cart!`);
    updateCartUI();
    openCart();
  }

  // Update Cart interface
  function updateCartUI() {
    // Save state / Calculate sums
    let totalItems = 0;
    let totalPrice = 0.0;

    if (cart.length === 0) {
      cartItemsList.innerHTML = `
        <div class="empty-cart-message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <p>Your shopping cart is empty.</p>
          <button class="btn-secondary" id="cart-continue-shopping-dynamic">Start Shopping</button>
        </div>
      `;
      // Attach close event to dynamic shopping button
      document.getElementById('cart-continue-shopping-dynamic').addEventListener('click', closeCart);
      
      cartTotalPrice.textContent = '$0.00';
      cartCounter.textContent = '0';
      cartCounter.classList.remove('active');
      btnCheckout.disabled = true;
      btnCheckout.style.opacity = '0.5';
      btnCheckout.style.cursor = 'not-allowed';
      return;
    }

    // Enable Checkout button
    btnCheckout.disabled = false;
    btnCheckout.style.opacity = '1';
    btnCheckout.style.cursor = 'pointer';

    // Populate List
    cartItemsList.innerHTML = '';
    cart.forEach(item => {
      totalItems += item.qty;
      totalPrice += item.price * item.qty;

      const cartItemHTML = `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.img}" alt="${item.name}" class="cart-item-image">
          <div class="cart-item-info">
            <div>
              <h4 class="cart-item-name">${item.name}</h4>
              <span class="cart-item-price">$${item.price.toFixed(2)}</span>
            </div>
            <div class="cart-item-controls">
              <div class="quantity-controller">
                <button class="qty-btn dec-qty">-</button>
                <span class="qty-val">${item.qty}</span>
                <button class="qty-btn inc-qty">+</button>
              </div>
              <button class="btn-remove-item">Remove</button>
            </div>
          </div>
        </div>
      `;
      cartItemsList.insertAdjacentHTML('beforeend', cartItemHTML);
    });

    // Update Totals
    cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
    cartCounter.textContent = totalItems;
    cartCounter.classList.add('active');

    // Attach Event Listeners to Items inside the Cart Sidebar
    attachCartItemEvents();
  }

  function attachCartItemEvents() {
    const items = cartItemsList.querySelectorAll('.cart-item');
    items.forEach(itemEl => {
      const id = itemEl.dataset.id;
      const decBtn = itemEl.querySelector('.dec-qty');
      const incBtn = itemEl.querySelector('.inc-qty');
      const removeBtn = itemEl.querySelector('.btn-remove-item');

      decBtn.addEventListener('click', () => updateQuantity(id, -1));
      incBtn.addEventListener('click', () => updateQuantity(id, 1));
      removeBtn.addEventListener('click', () => removeCartItem(id));
    });
  }

  // Adjust item quantity
  function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
      removeCartItem(id);
    } else {
      updateCartUI();
    }
  }

  // Remove Item Function
  function removeCartItem(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
      const name = cart[index].name;
      cart.splice(index, 1);
      updateCartUI();
      showToast(`Removed "${name}" from cart`);
    }
  }

  // Checkout Interaction
  btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Simulate payment / checkout process
    showToast('Processing order...');
    btnCheckout.textContent = 'Processing...';
    btnCheckout.style.pointerEvents = 'none';

    setTimeout(() => {
      showToast('Order placed successfully! Thank you for shopping with TrendWear.', 5000);
      cart = [];
      updateCartUI();
      closeCart();
      btnCheckout.textContent = 'Proceed To Checkout';
      btnCheckout.style.pointerEvents = 'auto';
    }, 2000);
  });

  /* ==========================================
     7. FORM SUBMISSIONS WITH FLOATING TOASTS
     ========================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const message = document.getElementById('form-message').value;

      if (name && email && message) {
        showToast('Message sent! We will contact you soon.', 4000);
        contactForm.reset();
        
        // Reset label states in CSS by clearing the placeholder-shown styling trigger
        const inputs = contactForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
          input.value = '';
        });
      }
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const email = emailInput.value;

      if (email) {
        showToast('Thank you for subscribing! Your 10% coupon code is on its way.', 5000);
        newsletterForm.reset();
      }
    });
  }

  /* ==========================================
     8. TOAST NOTIFICATION GENERATOR
     ========================================== */
  function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    // Toast body including elegant Checkmark Icon
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Fade-in trigger
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Fade-out and cleanup trigger
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, duration);
  }

});
