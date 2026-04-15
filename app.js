// Books Database
const booksDatabase = [
  {
    id: 1,
    title: "رحلة إلى مركز الأرض",
    author: "جول فيرن",
    category: "fiction",
    price: 45.99,
    rating: 4.5,
    reviews: 120,
    description: "رواية مثيرة عن رحلة تحت الأرض",
    emoji: "🌍"
  },
  {
    id: 2,
    title: "الأصل والتطور",
    author: "تشارلز داروين",
    category: "science",
    price: 55.99,
    rating: 4.8,
    reviews: 89,
    description: "كتاب علمي عن نظرية التطور",
    emoji: "🧬"
  },
  {
    id: 3,
    title: "الحرب والسلام",
    author: "تولستوي",
    category: "fiction",
    price: 65.99,
    rating: 4.6,
    reviews: 156,
    description: "أشهر رواية روسية في التاريخ",
    emoji: "⚔️"
  },
  {
    id: 4,
    title: "تاريخ الحضارات",
    author: "أرنولد توينبي",
    category: "history",
    price: 52.99,
    rating: 4.3,
    reviews: 67,
    description: "دراسة شاملة لتاريخ الحضارات الإنسانية",
    emoji: "🏛️"
  },
  {
    id: 5,
    title: "علم النفس والسلوك",
    author: "ألبرت إليس",
    category: "psychology",
    price: 48.99,
    rating: 4.4,
    reviews: 95,
    description: "مقدمة شاملة لعلم النفس الحديث",
    emoji: "🧠"
  },
  {
    id: 6,
    title: "طرق التعلم الفعال",
    author: "باربارا أوكلي",
    category: "education",
    price: 42.99,
    rating: 4.7,
    reviews: 203,
    description: "كتاب عملي عن استراتيجيات التعلم",
    emoji: "📚"
  },
  {
    id: 7,
    title: "الكود النظيف",
    author: "روبرت مارتن",
    category: "education",
    price: 59.99,
    rating: 4.8,
    reviews: 341,
    description: "دليل كتابة الكود الاحترافي",
    emoji: "💻"
  },
  {
    id: 8,
    title: "عجائب الطبيعة",
    author: "ديفيد أتينبورو",
    category: "science",
    price: 51.99,
    rating: 4.5,
    reviews: 127,
    description: "رحلة عبر الطبيعة والحياة البرية",
    emoji: "🦁"
  },
  {
    id: 9,
    title: "كبرياء وتحامل",
    author: "جين أوستن",
    category: "fiction",
    price: 38.99,
    rating: 4.6,
    reviews: 278,
    description: "رومانسية كلاسيكية خالدة",
    emoji: "💑"
  },
  {
    id: 10,
    title: "نابليون بونابرت",
    author: "أندرو روبرتس",
    category: "history",
    price: 62.99,
    rating: 4.7,
    reviews: 112,
    description: "سيرة حياة الإمبراطور الفرنسي",
    emoji: "👑"
  },
  {
    id: 11,
    title: "تفكير سريع وبطيء",
    author: "دانيال كاهنمان",
    category: "psychology",
    price: 54.99,
    rating: 4.6,
    reviews: 289,
    description: "استكشاف طرق تفكير الإنسان",
    emoji: "⚡"
  },
  {
    id: 12,
    title: "ثورة الذكاء الاصطناعي",
    author: "إريك براتجويمان",
    category: "science",
    price: 56.99,
    rating: 4.4,
    reviews: 156,
    description: "مستقبل الذكاء الاصطناعي وتأثيره",
    emoji: "🤖"
  }
];

// Global Variables
let cart = [];
let currentUser = null;
let allBooks = [...booksDatabase];
let filteredBooks = [...booksDatabase];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  loadFromLocalStorage();
  displayBooks(allBooks.slice(0, 6), 'featured-container');
  displayBooks(allBooks, 'books-container');
  updateCartUI();
  checkUserStatus();

  // Login Form
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
});

// Navigation
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  // Show selected section
  document.getElementById(sectionId).classList.add('active');

  // Update active nav item
  if (sectionId !== 'home') {
    window.scrollTo(0, 0);
  }
}

// Display Books
function displayBooks(books, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  if (books.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">لم يتم العثور على كتب</p>';
    return;
  }

  books.forEach(book => {
    const bookCard = createBookCard(book);
    container.appendChild(bookCard);
  });
}

// Create Book Card
function createBookCard(book) {
  const card = document.createElement('div');
  card.className = 'book-card';
  card.innerHTML = `
    <div class="book-cover">${book.emoji}</div>
    <div class="book-info">
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">للمؤلف: ${book.author}</p>
      <span class="book-category">${getCategoryName(book.category)}</span>
      <div class="book-rating">⭐ ${book.rating} (${book.reviews} تقييم)</div>
      <div class="book-price">${book.price} ريال</div>
      <p class="book-description">${book.description}</p>
      <div class="book-actions">
        <button class="btn btn-primary" onclick="addToCart(${book.id})">أضف للسلة</button>
        <button class="btn btn-secondary" onclick="viewDetails(${book.id})">التفاصيل</button>
      </div>
    </div>
  `;
  return card;
}

// Get Category Name
function getCategoryName(category) {
  const categories = {
    fiction: 'روايات',
    science: 'العلوم',
    history: 'التاريخ',
    psychology: 'علم النفس',
    education: 'التعليم'
  };
  return categories[category] || category;
}

// Search and Filter
function filterBooks() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const selectedCategory = document.getElementById('categoryFilter').value;

  filteredBooks = allBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
                         book.author.toLowerCase().includes(searchTerm);
    const matchesCategory = !selectedCategory || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  displayBooks(filteredBooks, 'books-container');
}

// Sort Books
function sortBooks() {
  const sortOption = document.getElementById('sortFilter').value;
  let sortedBooks = [...filteredBooks];

  switch(sortOption) {
    case 'price-low':
      sortedBooks.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sortedBooks.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sortedBooks.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
    default:
      sortedBooks.sort((a, b) => a.title.localeCompare(b.title, 'ar'));
  }

  displayBooks(sortedBooks, 'books-container');
}

// Shopping Cart Functions
function addToCart(bookId) {
  const book = allBooks.find(b => b.id === bookId);
  if (!book) return;

  const existingItem = cart.find(item => item.id === bookId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      price: book.price,
      quantity: 1
    });
  }

  updateCartUI();
  saveToLocalStorage();
  showNotification(`تم إضافة "${book.title}" إلى السلة`);
}

function updateCartUI() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').textContent = cartCount;

  const cartItemsContainer = document.getElementById('cart-items');
  const emptyCart = document.getElementById('empty-cart');
  const cartSummary = document.getElementById('cart-summary');

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    emptyCart.style.display = 'block';
    cartSummary.style.display = 'none';
    return;
  }

  emptyCart.style.display = 'none';
  cartSummary.style.display = 'block';

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">${item.price} ريال</div>
      </div>
      <div class="cart-item-actions">
        <input type="number" min="1" value="${item.quantity}" class="quantity-input" 
               onchange="updateQuantity(${item.id}, this.value)">
        <button class="remove-btn" onclick="removeFromCart(${item.id})">حذف</button>
      </div>
    </div>
  `).join('');

  updateCartTotals();
}

function updateQuantity(bookId, quantity) {
  const item = cart.find(i => i.id === bookId);
  if (item) {
    item.quantity = parseInt(quantity) || 1;
    updateCartUI();
    saveToLocalStorage();
  }
}

function removeFromCart(bookId) {
  cart = cart.filter(item => item.id !== bookId);
  updateCartUI();
  saveToLocalStorage();
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  document.getElementById('subtotal').textContent = subtotal.toFixed(2);
  document.getElementById('tax').textContent = tax.toFixed(2);
  document.getElementById('total').textContent = total.toFixed(2);
}

function checkout() {
  if (!currentUser) {
    showLoginModal();
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.15;
  const order = {
    id: Date.now(),
    date: new Date().toLocaleDateString('ar-SA'),
    items: [...cart],
    total: total.toFixed(2)
  };

  if (!currentUser.orders) {
    currentUser.orders = [];
  }
  currentUser.orders.push(order);

  cart = [];
  updateCartUI();
  saveToLocalStorage();

  showNotification(`تم الشراء بنجاح! المجموع: ${order.total} ريال`);
  showSection('home');
}

// Login Modal
function showLoginModal() {
  document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
  document.getElementById('loginModal').style.display = 'none';
  document.getElementById('loginForm').reset();
  document.getElementById('registerForm').reset();
  document.getElementById('registerForm').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
}

function toggleRegisterForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (registerForm.style.display === 'none') {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  } else {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Simulated login
  currentUser = {
    username: username,
    email: username + '@email.com',
    orders: []
  };

  closeLoginModal();
  updateNavigation();
  showNotification(`مرحباً ${username}!`);
  saveToLocalStorage();
}

function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('newUsername').value;
  const email = document.getElementById('newEmail').value;

  currentUser = {
    username: username,
    email: email,
    orders: []
  };

  closeLoginModal();
  updateNavigation();
  showNotification(`تم إنشاء حسابك بنجاح!`);
  saveToLocalStorage();
}

function logout() {
  currentUser = null;
  updateNavigation();
  showNotification('تم تسجيل الخروج');
  saveToLocalStorage();
  showSection('home');
}

function updateNavigation() {
  const loginBtn = document.getElementById('login-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const profileContent = document.getElementById('profile-content');
  const profileLoginMessage = document.getElementById('profile-login-message');

  if (currentUser) {
    loginBtn.style.display = 'none';
    logoutBtn.style.display = 'block';

    if (profileContent) {
      document.getElementById('profile-username').textContent = currentUser.username;
      document.getElementById('profile-email').textContent = currentUser.email;

      const ordersList = document.getElementById('orders-list');
      if (currentUser.orders && currentUser.orders.length > 0) {
        ordersList.innerHTML = currentUser.orders.map(order => `
          <div class="order-item">
            <p><strong>رقم الطلب:</strong> ${order.id}</p>
            <p><strong>التاريخ:</strong> ${order.date}</p>
            <p><strong>عدد العناصر:</strong> ${order.items.length}</p>
            <p><strong>المجموع:</strong> ${order.total} ريال</p>
          </div>
        `).join('');
      } else {
        ordersList.innerHTML = '<p style="text-align: center; color: #999;">لا توجد طلبات سابقة</p>';
      }

      profileLoginMessage.style.display = 'none';
      profileContent.style.display = 'block';
    }
  } else {
    loginBtn.style.display = 'block';
    logoutBtn.style.display = 'none';

    if (profileContent) {
      profileLoginMessage.style.display = 'block';
      profileContent.style.display = 'none';
    }
  }
}

function checkUserStatus() {
  updateNavigation();
}

// Local Storage
function saveToLocalStorage() {
  localStorage.setItem('bookstoreCart', JSON.stringify(cart));
  localStorage.setItem('bookstoreUser', JSON.stringify(currentUser));
}

function loadFromLocalStorage() {
  const savedCart = localStorage.getItem('bookstoreCart');
  const savedUser = localStorage.getItem('bookstoreUser');

  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  if (savedUser) {
    currentUser = JSON.parse(savedUser);
  }
}

// Notifications
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: var(--success-color);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    z-index: 300;
    animation: slideIn 0.3s ease-in;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// View Details
function viewDetails(bookId) {
  const book = allBooks.find(b => b.id === bookId);
  if (book) {
    alert(`
📚 ${book.title}
المؤلف: ${book.author}
السعر: ${book.price} ريال
التقييم: ${book.rating}/5 (${book.reviews} تقييم)

${book.description}

انقر على "أضف للسلة" لإضافة الكتاب`);
  }
}

// CSS Animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('loginModal');
  if (event.target === modal) {
    closeLoginModal();
  }
}
