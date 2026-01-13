// ===== Profile Dropdown Functions =====
function toggleProfileMenu() {
    const dropdown = document.getElementById('profileDropdown');
    const isVisible = dropdown.style.display === 'block';
    
    // Close all dropdowns
    document.getElementById('profileDropdown').style.display = 'none';
    
    // Toggle current dropdown
    if (!isVisible) {
        dropdown.style.display = 'block';
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profileButton = document.getElementById('profileButton');
    const dropdown = document.getElementById('profileDropdown');
    
    if (!profileButton.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        shopease.utils.showNotification('Logging out...', 'info');
        shopease.userManager.logout();
    }
}

// Check if user is logged in and update profile button
document.addEventListener('DOMContentLoaded', function() {
    if (shopease.userManager.isLoggedIn()) {
        const user = shopease.userManager.getCurrentUser();
        const profileButton = document.getElementById('profileButton');
        
        // Update profile button to show logged in state
        profileButton.innerHTML = `
            <i class="fas fa-user-circle" style="font-size: 1.5rem; color: #2563eb;"></i>
            <div style="font-size: 0.75rem; color: #2563eb; margin-top: 0.25rem;">Profile</div>
            <!-- Profile Dropdown Menu -->
            <div id="profileDropdown" style="position: absolute; top: 100%; right: 0; background: white; border: 1px solid #e5e7eb; border-radius: 8px; box-shadow: var(--shadow-lg); min-width: 200px; z-index: 1000; display: none;">
                <div style="padding: 0.5rem 0;">
                    <div style="padding: 0.75rem 1rem; border-bottom: 1px solid #e5e7eb; margin-bottom: 0.5rem;">
                        <div style="font-weight: 600; color: #111827; margin-bottom: 0.25rem;">${user.name || user.email}</div>
                        <div style="font-size: 0.875rem; color: #6b7280;">${user.email}</div>
                    </div>
                    <a href="account.html" style="display: block; padding: 0.75rem 1rem; color: #374151; text-decoration: none; transition: background-color 0.2s ease; border-radius: 4px;">
                        <i class="fas fa-user"></i> My Account
                    </a>
                    <a href="profile-settings.html" style="display: block; padding: 0.75rem 1rem; color: #374151; text-decoration: none; transition: background-color 0.2s ease; border-radius: 4px;">
                        <i class="fas fa-cog"></i> Settings
                    </a>
                    <hr style="margin: 0; border: none; border-top: 1px solid #e5e7eb;">
                    <a href="#" onclick="handleLogout()" style="display: block; padding: 0.75rem 1rem; color: #dc2626; text-decoration: none; transition: background-color 0.2s ease; border-radius: 4px;">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            </div>
        `;
        
        // Make the profile button click go to account.html
        profileButton.onclick = function(event) {
            // Check if click is on the dropdown (prevent navigation)
            if (event.target.closest('#profileDropdown')) {
                return;
            }
            window.location.href = 'account.html';
        };
    } else {
        // Show login button instead of profile
        const profileButton = document.getElementById('profileButton');
        profileButton.innerHTML = `
            <i class="fas fa-user-circle" style="font-size: 1.5rem; color: #6b7280;"></i>
            <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">Login</div>
        `;
        profileButton.onclick = function() {
            window.location.href = 'login.html';
        };
    }
});

// ===== 40 Products =====
const products=[
  {id:1,name:"Smart Watch",price:1500,category:"electronics",label:"New",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/69/2538771/1.jpg?9883"]},
{id:2,name:"Bluetooth Headphones",price:2000,category:"electronics",label:"Hot",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/14/9423523/1.jpg?8208"]},
{id:3,name:"Android Smartphone",price:20000,category:"electronics",label:"Discount",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/03/3579423/1.jpg?4968"]},
{id:4,name:"Laptop Backpack",price:900,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/97/2843523/1.jpg?3193"]},
{id:5,name:"Bluetooth Speaker",price:1200,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/40/3923523/1.jpg?9858"]},
{id:6,name:"Wireless Mouse",price:600,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/86/2617523/1.jpg?0901"]},
{id:7,name:"Keyboard",price:1400,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/38/5915501/1.jpg?5771"]},
{id:8,name:"Power Bank",price:2500,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/23/7696742/1.jpg?0380"]},
{id:9,name:"Earbuds",price:450,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/01/9176113/1.jpg?4511"]},
{id:10,name:"Smart TV",price:16700,category:"electronics",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/64/0098213/1.jpg?7945"]},
{id:11,name:"Sneakers",price:1000,category:"fashion",label:"Hot",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/02/6645203/1.jpg?5798"]},
{id:12,name:"Handbag",price:2500,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/65/9545523/1.jpg?3037"]},
{id:13,name:"Shirt",price:350,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/44/643274/1.jpg?6572"]},
{id:14,name:"Dress",price:750,category:"fashion",label:"New",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/14/590243/1.jpg?2733"]},
{id:15,name:"Jeans",price:1400,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/37/7893603/1.jpg?1986"]},
{id:16,name:"Hoodie",price:1000,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/42/946934/1.jpg?4411"]},
{id:17,name:"Leather Shoes",price:1900,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/96/8889423/1.jpg?1293"]},
{id:18,name:"Cap",price:250,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/73/6639323/1.jpg?0017"]},
{id:19,name:"Sandals",price:850,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/18/0784292/1.jpg?7724"]},
{id:20,name:"Belt",price:350,category:"fashion",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/65/2928522/1.jpg?6312"]},
{id:21,name:"Electric Kettle",price:550,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/29/5727503/1.jpg?9396"]},
{id:22,name:"Blender",price:1700,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/80/3727503/1.jpg?5728"]},
{id:23,name:"Gas Cooker",price:18999,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/46/9162523/1.jpg?6610"]},
{id:24,name:"Cookware Set",price:8000,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/60/1908523/1.jpg?9852"]},
{id:25,name:"Rice Cooker",price:6500,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/68/8502813/1.jpg?2730"]},
{id:26,name:"Sofa Set",price:30000,category:"home",images:["https://pictures-kenya.jijistatic.com/80940659_MzAwLTQwMC05OTBhMzkyYTk2LTE.webp"]},
{id:27,name:"Coffee Table",price:7500,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/21/7982523/1.jpg?4180"]},
{id:28,name:"Wall Clock",price:800,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/76/9518523/1.jpg?2550"]},
{id:29,name:"Lamp",price:2499,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/78/0420752/1.jpg?1292"]},
{id:30,name:"Carpet",price:2999,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/76/384382/1.jpg?8345"]},
{id:31,name:"Curtains",price:1500,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/83/4711803/1.jpg?7792"]},
{id:32,name:"Office Chair",price:6500,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/45/2136713/1.jpg?0620"]},
{id:33,name:"Desk",price:5500,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/19/0134523/1.jpg?6025"]},
{id:34,name:"Mirror",price:250,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/38/5357523/1.jpg?9096"]},
{id:35,name:"Bookshelf",price:1200,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/74/1217503/1.jpg?1789"]},
{id:36,name:"Dining Table",price:15000,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/56/2560623/1.jpg?8814"]},
{id:37,name:"Vacuum Cleaner",price:5000,category:"home",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/62/2075523/1.jpg?4802"]},
{id:38,name:"Air Fryer",price:4000,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/89/8647523/1.jpg?8128"]},
{id:39,name:"Juicer",price:1000,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/41/8906523/1.jpg?4761"]},
{id:40,name:"Microwave Oven",price:7500,category:"kitchen",images:["https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/84/1528813/1.jpg?8753"]}
];

let cart=[]; let wishlist=[]; let current=null;

// ===== Render Products =====
function renderProducts(list, showSkeleton = false){
  const container=document.getElementById('products');
  
  if (showSkeleton) {
    // Show skeleton loading state
    container.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const skeleton = document.createElement('div');
      skeleton.className = 'card';
      skeleton.innerHTML = `
        <div style="height: 200px; background: #f3f4f6; border-radius: 8px; margin-bottom: 1rem;"></div>
        <div style="padding: 0 1rem;">
          <div style="height: 20px; background: #f3f4f6; border-radius: 4px; margin-bottom: 0.5rem;"></div>
          <div style="height: 16px; background: #f3f4f6; border-radius: 4px; width: 60%;"></div>
        </div>
      `;
      container.appendChild(skeleton);
    }
    return;
  }
  
  container.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.cssText = `
      background: #fff;
      border-radius: 4px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.08);
      position: relative;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
    `;
    
    const isInWishlist = shopease.wishlistManager.isInWishlist(p.id);
    const discount = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
    
    card.innerHTML = `
      <div style="position: relative; height: 200px; overflow: hidden; background: #f9fafb;">
        <img src="${p.images[0]}" alt="${p.name}" 
             style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease;"
             onerror="this.src='data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\' viewBox=\'0 0 300 300\'%3e%3crect width=\'300\' height=\'300\' fill=\'%23f3f4f6\'/%3e%3ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'Arial\' font-size=\'14\' fill=\'%236b7280\'%3eNo Image%3c/text%3e%3c/svg%3e';">
        
        ${p.label || discount > 0 ? `
          <div style="position: absolute; top: 8px; left: 8px; display: flex; flex-direction: column; gap: 4px;">
            ${p.label ? `
              <span style="background: #2563eb; color: white; padding: 2px 6px; border-radius: 3px; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; z-index: 2;">
                ${p.label}
              </span>
            ` : ''}
            ${discount > 0 ? `
              <span style="background: #f97316; color: white; padding: 2px 6px; border-radius: 3px; font-size: 0.7rem; font-weight: 600; z-index: 2;">
                -${discount}%
              </span>
            ` : ''}
          </div>
        ` : ''}
        
        <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); opacity: 0; transition: opacity 0.3s ease; display: flex; flex-direction: column; justify-content: center; align-items: flex-end; padding-right: 12px; gap: 12px;"
             onmouseover="this.style.opacity='1'; this.previousElementSibling.style.transform='scale(1.05)';"
             onmouseout="this.style.opacity='0'; this.previousElementSibling.style.transform='scale(1)';">
          <button onclick="event.stopPropagation(); toggleWishlist(${p.id})" 
                  style="width: 40px; height: 40px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.2); transition: all 0.3s ease; border: none; cursor: pointer;"
                  onmouseover="this.style.transform='scale(1.15)'; this.style.background='${isInWishlist ? '#fef2f2' : '#2563eb'}'; this.querySelector('i').style.color='${isInWishlist ? '#ef4444' : 'white'}';"
                  onmouseout="this.style.transform='scale(1)'; this.style.background='white'; this.querySelector('i').style.color='${isInWishlist ? '#ef4444' : '#2563eb'}';">
            <i class="fas fa-heart" style="color: ${isInWishlist ? '#ef4444' : '#2563eb'}; font-size: 0.875rem; transition: color 0.3s ease;"></i>
          </button>
          <button onclick="event.stopPropagation(); quickView(${p.id})" 
                  style="width: 40px; height: 40px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.2); transition: all 0.3s ease; border: none; cursor: pointer;"
                  onmouseover="this.style.transform='scale(1.15)'; this.style.background='#2563eb'; this.querySelector('i').style.color='white';"
                  onmouseout="this.style.transform='scale(1)'; this.style.background='white'; this.querySelector('i').style.color='#2563eb';">
            <i class="fas fa-eye" style="color: #2563eb; font-size: 0.875rem; transition: color 0.3s ease;"></i>
          </button>
          <button onclick="event.stopPropagation(); addToCart(${p.id})" 
                  style="width: 40px; height: 40px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.2); transition: all 0.3s ease; border: none; cursor: pointer;"
                  onmouseover="this.style.transform='scale(1.15)'; this.style.background='#2563eb'; this.querySelector('i').style.color='white';"
                  onmouseout="this.style.transform='scale(1)'; this.style.background='white'; this.querySelector('i').style.color='#2563eb';">
            <i class="fas fa-shopping-cart" style="color: #2563eb; font-size: 0.875rem; transition: color 0.3s ease;"></i>
          </button>
        </div>
      </div>
      
      <div style="padding: 12px; flex: 1; display: flex; flex-direction: column;">
        <h4 style="font-size: 0.9rem; font-weight: 600; color: #111827; margin-bottom: 4px; line-height: 1.3; min-height: 2.2rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${p.name}
        </h4>
        
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
          <span style="color: #2563eb; font-weight: 700; font-size: 1.1rem;">
            KES ${p.price.toLocaleString()}
          </span>
          ${p.originalPrice ? `
            <span style="color: #9ca3af; text-decoration: line-through; font-size: 0.8rem;">
              KES ${p.originalPrice.toLocaleString()}
            </span>
          ` : ''}
        </div>
        
        <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 8px;">
          <div style="color: #fbbf24; font-size: 0.7rem;">
            ${generateStars(4.2)}
          </div>
          <span style="color: #6b7280; font-size: 0.7rem;">
            (${Math.floor(Math.random() * 30) + 5})
          </span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 4px; margin-top: auto;">
          <span style="color: #10b981; font-size: 0.7rem; font-weight: 500;">
            <i class="fas fa-truck" style="font-size: 0.6rem;"></i> Free delivery
          </span>
          <span style="color: #6b7280; font-size: 0.7rem;">
            <i class="fas fa-shield-alt" style="font-size: 0.6rem;"></i> Official Store
          </span>
        </div>
      </div>
    `;
    
    // Add hover effect to the entire card
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)';
    });
    
    container.appendChild(card);
  });
}

// Generate star rating HTML
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star" style="color: #fbbf24; font-size: 0.875rem;"></i>';
    } else {
      stars += '<i class="far fa-star" style="color: #fbbf24; font-size: 0.875rem;"></i>';
    }
  }
  return stars;
}
renderProducts(products);

// ===== Quick View =====
function viewProduct(id){
  current=id;
  const p=products.find(x=>x.id===id);
  document.getElementById('qName').innerText=p.n;
  document.getElementById('qImg').src=p.images[0];
  document.getElementById('qPrice').innerText='Ksh '+p.p.toLocaleString();
  toggleQuick();
}
function toggleQuick(){document.getElementById('quickView').classList.toggle('show');}

// ===== Modern Search =====
let searchTimeout;

function handleSearch(query) {
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const suggestions = document.getElementById('searchSuggestions');
  
  // Show/hide clear button
  searchClear.style.display = query ? 'block' : 'none';
  
  // Clear previous timeout
  clearTimeout(searchTimeout);
  
  if (query.length < 2) {
    suggestions.classList.remove('active');
    currentFilters.search = '';
    applyFilters();
    return;
  }
  
  // Search for products
  searchTimeout = setTimeout(() => {
    const filtered = products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    
    // Show suggestions
    if (filtered.length > 0) {
      suggestions.innerHTML = filtered.slice(0, 5).map(product => `
        <div class="suggestion-item" onclick="selectProduct(${product.id})">
          <img src="${product.images[0]}" alt="${product.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 10px;">
          <div>
            <div style="font-weight: 600;">${product.name}</div>
            <div style="color: var(--primary-color); font-weight: 700;">Ksh ${product.price.toLocaleString()}</div>
          </div>
        </div>
      `).join('');
      suggestions.classList.add('active');
    } else {
      suggestions.innerHTML = '<div class="suggestion-item">No products found</div>';
      suggestions.classList.add('active');
    }
    
    currentFilters.search = query;
    applyFilters();
  }, 300);
}


function clearSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const suggestions = document.getElementById('searchSuggestions');
  
  searchInput.value = '';
  searchClear.style.display = 'none';
  suggestions.classList.remove('active');
  currentFilters.search = '';
  applyFilters();
}

function selectProduct(productId) {
  window.location.href = `product-detail.html?id=${productId}`;
}

// ===== Filter Functions =====
function applyFilters() {
  let filtered = [...products];
  
  // Apply search filter
  if (currentFilters.search) {
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(currentFilters.search.toLowerCase())
    );
  }
  
  // Apply category filter
  if (currentFilters.category) {
    filtered = filtered.filter(product => product.category === currentFilters.category);
  }
  
  // Apply price filter
  if (currentFilters.priceRange) {
    const [min, max] = currentFilters.priceRange.split('-').map(p => p === '+' ? Infinity : parseInt(p));
    filtered = filtered.filter(product => {
      if (max === Infinity) return product.price >= min;
      return product.price >= min && product.price <= max;
    });
  }
  
  renderProducts(filtered);
}

function applySorting() {
  const sortValue = document.getElementById('sortOptions').value;
  let sorted = [...products];
  
  switch(sortValue) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'newest':
      sorted.sort((a, b) => b.id - a.id);
      break;
  }
  
  products = sorted;
  applyFilters();
}

// ===== Cart Functions =====
function addToCart(productId, event) {
  if (event) {
    event.stopPropagation();
  }
  
  const product = products.find(p => p.id === productId);
  if (product) {
    shopease.cartManager.addItem(product);
  }
}

// ===== Wishlist Functions =====
function toggleWishlist(productId, event) {
  if (event) {
    event.stopPropagation();
  }
  
  const product = products.find(p => p.id === productId);
  if (product) {
    const isInWishlist = shopease.wishlistManager.isInWishlist(productId);
    
    if (isInWishlist) {
      shopease.wishlistManager.removeItem(productId);
      // Show notification
      if (typeof shopease !== 'undefined' && shopease.utils && shopease.utils.showNotification) {
        shopease.utils.showNotification('Removed from wishlist', 'info');
      }
    } else {
      shopease.wishlistManager.addItem(product);
      // Show notification
      if (typeof shopease !== 'undefined' && shopease.utils && shopease.utils.showNotification) {
        shopease.utils.showNotification('Added to wishlist!', 'success');
      }
    }
    
    // Update the button state
    const button = event.target.closest('button') || event.target;
    const icon = button.querySelector('i');
    
    if (isInWishlist) {
      // Was in wishlist, now removed - update to not in wishlist state
      icon.style.color = '#2563eb';
      button.style.background = 'white';
    } else {
      // Was not in wishlist, now added - update to in wishlist state
      icon.style.color = '#ef4444';
      button.style.background = '#fef2f2';
    }
    
    // Update wishlist count
    updateWishlistCount();
  }
}

// Update wishlist count display
function updateWishlistCount() {
  const wishlist = shopease.wishlistManager.getWishlist();
  document.querySelectorAll('.wishlist-count').forEach(el => {
    el.textContent = wishlist.length;
  });
}

// ===== Quick View =====
function quickView(productId, event) {
  if (event) {
    event.stopPropagation();
  }
  
  const product = products.find(p => p.id === productId);
  if (product) {
    // Show quick view modal
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
      <div class="quick-view-content">
        <button class="quick-view-close" onclick="closeQuickView()">&times;</button>
        <div class="quick-view-grid">
          <div class="quick-view-image">
            <img src="${product.images[0]}" alt="${product.name}">
          </div>
          <div class="quick-view-details">
            <h2>${product.name}</h2>
            <div class="quick-view-price">Ksh ${product.price.toLocaleString()}</div>
            <div class="quick-view-actions">
              <button class="jumia-button" onclick="addToCart(${product.id}); closeQuickView();">
                <i class="fas fa-shopping-cart"></i> Add to Cart
              </button>
              <button class="jumia-button-outline" onclick="toggleWishlist(${product.id}); closeQuickView();">
                <i class="fas fa-heart"></i> Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);
  }
}

function closeQuickView() {
  const modal = document.querySelector('.quick-view-modal');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  }
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  
  mobileNav.classList.toggle('active');
  mobileNavOverlay.classList.toggle('active');
}

// ===== View Mode =====
function setViewMode(mode) {
  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');
  const productsGrid = document.getElementById('products');
  
  if (mode === 'grid') {
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    productsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
  } else {
    gridViewBtn.classList.remove('active');
    listViewBtn.classList.add('active');
    productsGrid.style.gridTemplateColumns = '1fr';
  }
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  
  mobileNav.classList.toggle('active');
  mobileNavOverlay.classList.toggle('active');
  mobileMenuToggle.classList.toggle('active');
}


// ===== Enhanced Cart =====
function addToCart(id, event) {
  if (event) event.stopPropagation();
  const p = products.find(x => x.id === id);
  shopease.cartManager.addItem(p, 1);
}

// ===== Enhanced Wishlist =====
function toggleWishlist(id, event) {
  if (event) event.stopPropagation();
  const p = products.find(x => x.id === id);
  const isInWishlist = shopease.wishlistManager.isInWishlist(id);
  
  if (isInWishlist) {
    shopease.wishlistManager.removeItem(id);
    shopease.utils.showNotification('Removed from wishlist', 'warning');
  } else {
    shopease.wishlistManager.addItem(p);
  }
  
  // Update the heart icon
  const heart = event.target.closest('.wishlist-heart');
  heart.classList.toggle('active');
}

function addWishlist(id) {
  const p = products.find(x => x.id === id);
  shopease.wishlistManager.addItem(p);
}

// ===== Quick View =====
function quickView(id, event) {
  if (event) event.stopPropagation();
  // For now, navigate to product detail
  window.location.href = `product-detail.html?id=${id}`;
}

// ===== Search =====
function searchProducts(q) {
  const filtered = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  renderProducts(filtered);
}

// ===== Advanced Filtering and Sorting =====
let currentFilters = {
  category: '',
  priceRange: '',
  search: ''
};
let currentSort = 'name';
let currentViewMode = 'grid';

function applyFilters() {
  currentFilters.category = document.getElementById('categoryFilter').value;
  currentFilters.priceRange = document.getElementById('priceFilter').value;
  
  let filtered = products;
  
  // Apply category filter
  if (currentFilters.category) {
    filtered = filtered.filter(p => p.category === currentFilters.category);
  }
  
  // Apply price filter
  if (currentFilters.priceRange) {
    filtered = filtered.filter(p => {
      const price = p.price;
      switch (currentFilters.priceRange) {
        case '0-1000': return price <= 1000;
        case '1000-5000': return price > 1000 && price <= 5000;
        case '5000-10000': return price > 5000 && price <= 10000;
        case '10000+': return price > 10000;
        default: return true;
      }
    });
  }
  
  // Apply search filter
  if (currentFilters.search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(currentFilters.search.toLowerCase())
    );
  }
  
  updateActiveFiltersDisplay();
  applySortingToFiltered(filtered);
}

function applySorting() {
  currentSort = document.getElementById('sortOptions').value;
  applyFilters();
}

function applySortingToFiltered(products) {
  let sorted = [...products];
  
  switch (currentSort) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'newest':
      sorted.sort((a, b) => b.id - a.id);
      break;
  }
  
  renderProducts(sorted);
}

function setViewMode(mode) {
  currentViewMode = mode;
  const container = document.getElementById('products');
  
  if (mode === 'list') {
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '1rem';
  } else {
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    container.style.gap = '1.5rem';
  }
  
  // Update button states
  document.getElementById('gridViewBtn').classList.toggle('btn-primary', mode === 'grid');
  document.getElementById('listViewBtn').classList.toggle('btn-primary', mode === 'list');
  
  // Re-render products with new view mode
  applyFilters();
}

function updateActiveFiltersDisplay() {
  const activeFiltersDiv = document.getElementById('activeFilters');
  const filterText = document.getElementById('filterText');
  
  const filters = [];
  if (currentFilters.category) filters.push(`Category: ${currentFilters.category}`);
  if (currentFilters.priceRange) filters.push(`Price: ${currentFilters.priceRange}`);
  if (currentFilters.search) filters.push(`Search: ${currentFilters.search}`);
  
  if (filters.length > 0) {
    activeFiltersDiv.style.display = 'block';
    filterText.textContent = filters.join(', ');
  } else {
    activeFiltersDiv.style.display = 'none';
  }
}

function clearAllFilters() {
  document.getElementById('categoryFilter').value = '';
  document.getElementById('priceFilter').value = '';
  document.getElementById('searchInput').value = '';
  currentFilters = { category: '', priceRange: '', search: '' };
  updateActiveFiltersDisplay();
  applyFilters();
}


// ===== Recently Viewed =====
function addToRecentlyViewed(productId) {
  let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  recentlyViewed = recentlyViewed.filter(id => id !== productId);
  recentlyViewed.unshift(productId);
  recentlyViewed = recentlyViewed.slice(0, 10); // Keep only 10 recent items
  localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
  
  // Track recently viewed products
  document.addEventListener('click', (e) => {
    const productCard = e.target.closest('.product-card-modern');
    if (productCard) {
      const productId = parseInt(productCard.querySelector('[onclick*="product-detail.html"]').getAttribute('onclick').match(/\d+/)[0]);
      addToRecentlyViewed(productId);
    }
  });
  
  // Close search suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container-modern')) {
      document.getElementById('searchSuggestions').classList.remove('active');
    }
  });
});