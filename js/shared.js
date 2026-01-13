// Shared JavaScript for ShopEase E-commerce

// Utility Functions
const utils = {
  // Format currency
  formatCurrency: (amount, currency = 'Ksh') => {
    return `${currency} ${amount.toLocaleString()}`;
  },

  // Debounce function
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Generate unique ID
  generateId: () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  // Get URL parameters
  getUrlParam: (param) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  // Show notification
  showNotification: (message, type = 'success') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('notification-show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('notification-show');
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  },

  
  // Validate email
  validateEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  // Validate phone number (Kenya format)
  validatePhone: (phone) => {
    const re = /^(?:\+254|0)?[17]\d{8}$/;
    return re.test(phone);
  },

  // Format date
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('en-KE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  // Newsletter subscription
  subscribeNewsletter: (email) => {
    // Validate email
    if (!utils.validateEmail(email)) {
      utils.showNotification('Please enter a valid email address', 'error');
      return false;
    }
    
    // Store email in localStorage (in real app, this would be sent to backend)
    const subscribers = JSON.parse(localStorage.getItem('shopease_newsletter') || '[]');
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      localStorage.setItem('shopease_newsletter', JSON.stringify(subscribers));
      utils.showNotification('Successfully subscribed to newsletter!', 'success');
      return true;
    } else {
      utils.showNotification('You are already subscribed to our newsletter', 'info');
      return false;
    }
  },

  // Enhanced newsletter form handler
  handleNewsletterSubmit: (event) => {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const success = utils.subscribeNewsletter(email);
    
    if (success) {
      event.target.reset();
      // Add success animation to button
      const button = event.target.querySelector('button[type="submit"]');
      button.textContent = '✓ Subscribed!';
      button.style.background = 'var(--success-color)';
      setTimeout(() => {
        button.textContent = 'Subscribe';
        button.style.background = '';
      }, 2000);
    }
  }
};

// Local Storage Manager
const storage = {
  // Get cart items
  getCart: () => {
    return JSON.parse(localStorage.getItem('shopease_cart')) || [];
  },

  // Save cart items
  saveCart: (cart) => {
    localStorage.setItem('shopease_cart', JSON.stringify(cart));
  },

  // Get wishlist items
  getWishlist: () => {
    return JSON.parse(localStorage.getItem('shopease_wishlist')) || [];
  },

  // Save wishlist items
  saveWishlist: (wishlist) => {
    localStorage.setItem('shopease_wishlist', JSON.stringify(wishlist));
  },

  // Get user data
  getUser: () => {
    return JSON.parse(localStorage.getItem('shopease_user')) || null;
  },

  // Save user data
  saveUser: (user) => {
    localStorage.setItem('shopease_user', JSON.stringify(user));
  },

  // Get orders
  getOrders: () => {
    return JSON.parse(localStorage.getItem('shopease_orders')) || [];
  },

  // Save orders
  saveOrders: (orders) => {
    localStorage.setItem('shopease_orders', JSON.stringify(orders));
  }
};

// Cart Manager
const cartManager = {
  // Get cart items
  getCart: () => {
    return storage.getCart();
  },

  // Add item to cart
  addItem: (product, quantity = 1) => {
    const cart = storage.getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity
      });
    }
    
    storage.saveCart(cart);
    utils.showNotification(`${product.name} added to cart!`);
    cartManager.updateCartCount();
    return cart;
  },

  // Remove item from cart
  removeItem: (productId) => {
    const cart = storage.getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    storage.saveCart(updatedCart);
    cartManager.updateCartCount();
    return updatedCart;
  },

  // Update item quantity
  updateQuantity: (productId, quantity) => {
    const cart = storage.getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
      item.quantity = Math.max(1, quantity);
      storage.saveCart(cart);
    }
    
    return cart;
  },

  // Get cart total
  getTotal: () => {
    const cart = storage.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  // Get cart count
  getCount: () => {
    const cart = storage.getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },

  // Update cart count display
  updateCartCount: () => {
    const count = cartManager.getCount();
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
      element.textContent = count;
    });
  },

  // Clear cart
  clear: () => {
    storage.saveCart([]);
    cartManager.updateCartCount();
  }
};

// Wishlist Manager
const wishlistManager = {
  // Add item to wishlist
  addItem: (product) => {
    const wishlist = storage.getWishlist();
    const exists = wishlist.find(item => item.id === product.id);
    
    if (!exists) {
      wishlist.push({
        ...product,
        addedAt: new Date().toISOString()
      });
      storage.saveWishlist(wishlist);
      utils.showNotification(`${product.name} added to wishlist!`);
    } else {
      utils.showNotification('Item already in wishlist!', 'warning');
    }
    
    wishlistManager.updateWishlistCount();
    return wishlist;
  },

  // Remove item from wishlist
  removeItem: (productId) => {
    const wishlist = storage.getWishlist();
    const updatedWishlist = wishlist.filter(item => item.id !== productId);
    storage.saveWishlist(updatedWishlist);
    wishlistManager.updateWishlistCount();
    return updatedWishlist;
  },

  // Check if item is in wishlist
  isInWishlist: (productId) => {
    const wishlist = storage.getWishlist();
    return wishlist.some(item => item.id === productId);
  },

  // Get wishlist count
  getCount: () => {
    return storage.getWishlist().length;
  },

  // Update wishlist count display
  updateWishlistCount: () => {
    const count = wishlistManager.getCount();
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    wishlistCountElements.forEach(element => {
      element.textContent = count;
    });
  }
};

// User Manager
const userManager = {
  // Register user
  register: (userData) => {
    const users = JSON.parse(localStorage.getItem('shopease_users')) || [];
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    const newUser = {
      id: utils.generateId(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('shopease_users', JSON.stringify(users));
    storage.saveUser(newUser);
    
    return newUser;
  },

  // Login user
  login: (email, password) => {
    const users = JSON.parse(localStorage.getItem('shopease_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      // Check if email exists to provide specific error
      const emailExists = users.find(u => u.email === email);
      if (!emailExists) {
        throw new Error('Email not found');
      } else {
        throw new Error('Invalid password');
      }
    }
    
    storage.saveUser(user);
    return user;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('shopease_user');
    window.location.href = 'index.html';
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return storage.getUser() !== null;
  },

  // Get current user
  getCurrentUser: () => {
    return storage.getUser();
  },

  // Update user profile
  updateProfile: (updates) => {
    const user = storage.getUser();
    if (!user) return null;
    
    const updatedUser = { ...user, ...updates };
    storage.saveUser(updatedUser);
    
    // Update in users array
    const users = JSON.parse(localStorage.getItem('shopease_users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('shopease_users', JSON.stringify(users));
    }
    
    return updatedUser;
  }
};

// Order Manager
const orderManager = {
  // Create order
  create: (orderData) => {
    const orders = storage.getOrders();
    const newOrder = {
      id: utils.generateId(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    storage.saveOrders(orders);
    
    // Clear cart after order
    cartManager.clear();
    
    return newOrder;
  },

  // Create order from cart
  createFromCart: (userId, shippingAddress = null) => {
    const cart = cartManager.getCart();
    
    if (cart.length === 0) {
      throw new Error('Cart is empty');
    }
    
    const orderData = {
      userId: userId,
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        images: item.images || []
      })),
      total: cartManager.getTotal(),
      shippingAddress: shippingAddress,
      paymentMethod: 'cash_on_delivery'
    };
    
    return orderManager.create(orderData);
  },

  // Get user orders
  getUserOrders: (userId) => {
    const orders = storage.getOrders();
    return orders.filter(order => order.userId === userId);
  },

  // Get order by ID
  getOrderById: (orderId) => {
    const orders = storage.getOrders();
    return orders.find(order => order.id === orderId);
  },

  // Update order status
  updateStatus: (orderId, status) => {
    const orders = storage.getOrders();
    const orderIndex = orders.findIndex(order => order.id === orderId);
    
    if (orderIndex !== -1) {
      orders[orderIndex].status = status;
      storage.saveOrders(orders);
      return orders[orderIndex];
    }
    
    return null;
  }
};

// Product Manager
const productManager = {
  // Get all products
  getAll: () => {
    return JSON.parse(localStorage.getItem('shopease_products')) || [];
  },

  // Get product by ID
  getById: (productId) => {
    const products = productManager.getAll();
    return products.find(product => product.id === productId);
  },

  // Search products
  search: (query) => {
    const products = productManager.getAll();
    return products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
  },

  // Filter by category
  filterByCategory: (category) => {
    const products = productManager.getAll();
    return products.filter(product => product.category === category);
  },

  // Get related products
  getRelated: (productId, limit = 4) => {
    const product = productManager.getById(productId);
    if (!product) return [];
    
    const products = productManager.getAll();
    return products
      .filter(p => p.id !== productId && p.category === product.category)
      .slice(0, limit);
  }
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  cartManager.updateCartCount();
  wishlistManager.updateWishlistCount();
  
  // Check user authentication
  if (userManager.isLoggedIn()) {
    const user = userManager.getCurrentUser();
    const userElements = document.querySelectorAll('.user-name');
    userElements.forEach(element => {
      element.textContent = user.name || user.email;
    });
  }
});

// Export for use in other scripts
window.shopease = {
  utils,
  storage,
  cartManager,
  wishlistManager,
  userManager,
  orderManager,
  productManager
};
