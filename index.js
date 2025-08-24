  // INDEX.JS
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-img');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// ขนาดที่เลือก
let selectedSize = 'S';
// ราคาพื้นฐาน
const basePrice = 299;

function selectSize(size) {
    selectedSize = size;
    document.querySelectorAll('.selection p').forEach(p => p.classList.remove('selected'));
    const selected = Array.from(document.querySelectorAll('.selection p')).find(p => p.textContent === size);
    if (selected) selected.classList.add('selected');
    console.log(selectedSize.toUpperCase());
    let extra = 0;
    switch(selectedSize.toUpperCase()) {
        case 'S':
            extra = 0;
            break;
        case 'M':
            extra = 0;
            break;
        case 'L':
            extra = 0;
            break;
        case 'XL':
            extra = 10;
            break;
        case '2XL':
            extra = 20;
            break;
        case '3XL':
            extra = 30;
            break;
        case '4XL':
            extra = 40;
            break;
    }
    const priceElement = document.querySelector('.product-price');
    priceElement.textContent = `฿${basePrice + extra}`;

}



// Add to cart พร้อมคำนวณราคาเพิ่มตามขนาด
function addToCart() {
  const qty = parseInt(document.getElementById('quantity').value);
  let extra = 0;

  switch(selectedSize.toUpperCase()) {
    case 'XL': extra = 10; break;
    case '2XL': extra = 20; break;
    case '3XL': extra = 30; break;
    case '4XL': extra = 40; break;
  }

  const price = basePrice + extra;

  // ดึง cart เดิม
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // ถ้ามี item แบบเดียวกันอยู่แล้ว
  const existing = cart.find(item => item.size === selectedSize);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ name: "Polo Paramedic Student", size: selectedSize, qty });
  }

  localStorage.setItem('cart', JSON.stringify(cart));

  // Update cart count
  const cartCount = document.getElementById('cart-count');
  cartCount.textContent = parseInt(cartCount.textContent) + qty;
}


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let count = 0;
  cart.forEach(item => count += item.qty);
  document.getElementById('cart-count').textContent = count;
}

// อัปเดตจำนวนตอนเปิดหน้า
updateCartCount();
