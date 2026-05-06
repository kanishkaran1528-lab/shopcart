// =======================
// 🟢 SLIDER FUNCTIONALITY
// =======================
const sliders = document.querySelectorAll('.slider');

sliders.forEach(slider => {
  const slides = slider.querySelector('.slides');
  const next = slider.querySelector('.next');
  const prev = slider.querySelector('.prev');

  let autoSlide;

  const cardWidth = slider.querySelector('.product').offsetWidth + 40;

  // manual controls
  next.addEventListener('click', () => {
    slides.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });

  prev.addEventListener('click', () => {
    slides.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });

  // auto slide
  function startAutoSlide() {
    clearInterval(autoSlide); // fix multiple intervals

    autoSlide = setInterval(() => {
      if (slides.scrollLeft + slides.clientWidth >= slides.scrollWidth) {
        slides.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slides.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, 3000);
  }

  // pause on hover
  slides.addEventListener('mouseenter', () => clearInterval(autoSlide));
  slides.addEventListener('mouseleave', startAutoSlide);

  startAutoSlide();
});


// =======================
// 🛒 CART FUNCTIONALITY
// =======================
const cartButtons = document.querySelectorAll('.cart');

cartButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.closest('.product');

    const name = product.querySelector('h3').innerText;

    // ✅ CLEAN PRICE (removes $, ₹ etc)
    const price = Number(
      product.querySelector('.price').innerText.replace(/[^\d.]/g, '')
    );

    const image = product.querySelector('img').src;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();
    showToast(name + " added to cart 🛒");
  });
});


// =======================
// 🔢 CART COUNT BADGE
// =======================
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  let count = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    cartCount.innerText = count;
  }
}

// run on page load
updateCartCount();


// =======================
// 🔍 SEARCH FILTER
// =======================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
  searchInput.addEventListener('keyup', () => {
    const value = searchInput.value.toLowerCase();
    const products = document.querySelectorAll('.product');

    products.forEach(product => {
      const name = product.querySelector('h3').innerText.toLowerCase();

      if (name.includes(value)) {
        product.style.display = "";
      } else {
        product.style.display = "none";
      }
    });
  });
}


// =======================
// 🍔 HAMBURGER MENU
// =======================
var hamburger = document.querySelector(".hamburger");
var sidenav = document.querySelector(".sidenavbar");

hamburger.addEventListener("click", () => {
  sidenav.style.display === "block" ? sidenav.style.display = "none" : sidenav.style.display = "block";
});

// =======================
// 🔔 TOAST NOTIFICATION
// =======================
function showToast(message) {
  let toast = document.createElement("div");
  toast.innerText = message;

  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "#333";
  toast.style.color = "#fff";
  toast.style.padding = "10px 20px";
  toast.style.borderRadius = "5px";
  toast.style.zIndex = "1000";

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}

 function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function renderCart() {
    let cart = getCart();
    let container = document.getElementById("cartContainer");
    let summary = document.getElementById("summary");

    container.innerHTML = "";

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty </p>";
      summary.innerText = "";
      return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
      totalItems += item.quantity;
      totalPrice += item.quantity *(Number(item.price) || 0 );

      let div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
       <div style="display: flex; align-items: center;">
          <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; margin-right: 20px;"></div>

        <div>
          <h3>${item.name}</h3>
          <p>Qty: ${item.quantity}</p>
          <p>Price: ₹${(Number(item.price) || 0).toFixed(2)}</p>
        </div>

        <div>
          <button onclick="decreaseQty(${index})">-</button>
          <button onclick="increaseQty(${index})">+</button>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      `;

      container.appendChild(div);
    });

    summary.innerText =
      `Total Items: ${totalItems} | Total Price: ₹${totalPrice.toFixed(2)}`;
  }

  function increaseQty(index) {
    let cart = getCart();
    cart[index].quantity += 1;
    saveCart(cart);
    renderCart();
  }

  function decreaseQty(index) {
    let cart = getCart();

    if (cart[index].quantity > 1) {
      cart[index].quantity -= 1;
    } else {
      cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
  }

  function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
  }

  renderCart();
    function goHome() {
        window.location.href = "index.html";
    }

    function clearCart() {
        localStorage.removeItem("cart");
        renderCart();
    }

    const checkout = () => {
        window.location.href = "checkout.html";
    }
 

    