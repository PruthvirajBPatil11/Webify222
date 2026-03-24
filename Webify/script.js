const books = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin", price: 599, rating: 5, image: "images/clean code.jpg" },
    { id: 2, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 399, rating: 5, image: "images/rich dad poor dad.jpg" },
    { id: 3, title: "Atomic Habits", author: "James Clear", price: 449, rating: 5, image: "images/atmoic habits.webp" },
    { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", price: 549, rating: 4, image: "images/briefhistory.jpeg" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedQty = {};

const booksGrid = document.getElementById('booksGrid');
const searchInput = document.getElementById('searchInput');
const cartCount = document.querySelector('.cart-count');
const countdown = document.getElementById('countdown');

function renderBooks(list) {
    booksGrid.innerHTML = list.map(book => {
        const qty = selectedQty[book.id] || 0;
        const btn = qty === 0 
            ? `<button class="btn-add" onclick="selectQty(${book.id})">Add to Cart</button>`
            : `<div class="qty-selector">
                <button onclick="decQty(${book.id})">−</button>
                <span>${qty}</span>
                <button onclick="incQty(${book.id})">+</button>
                <button class="btn-confirm" onclick="addCart(${book.id})">Add</button>
            </div>`;
        return `
            <div class="book-card">
                <img src="${book.image}" alt="${book.title}">
                <h3>${book.title}</h3>
                <p>by ${book.author}</p>
                <div class="rating">${'⭐'.repeat(book.rating)}</div>
                <div class="price">₹${book.price}</div>
                ${btn}
            </div>
        `;
    }).join('');
}

function filterBooks() {
    const term = searchInput.value.toLowerCase();
    const filtered = books.filter(b => b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term));
    renderBooks(filtered);
}

function selectQty(id) {
    selectedQty[id] = 1;
    renderBooks(books);
}

function decQty(id) {
    if (selectedQty[id] > 1) selectedQty[id]--;
    else delete selectedQty[id];
    renderBooks(books);
}

function incQty(id) {
    selectedQty[id]++;
    renderBooks(books);
}

function addCart(id) {
    const qty = selectedQty[id];
    const book = books.find(b => b.id === id);
    for (let i = 0; i < qty; i++) {
        const exist = cart.find(item => item.id === id);
        if (exist) exist.quantity++;
        else cart.push({ ...book, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    delete selectedQty[id];
    updateCart();
    renderBooks(books);
    showAlert(`${qty}× "${book.title}" added!`);
}

function updateCart() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = total;
}

function startCountdown() {
    let left = 24 * 60 * 60;
    function update() {
        const h = Math.floor(left / 3600);
        const m = Math.floor((left % 3600) / 60);
        const s = left % 60;
        countdown.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        left--;
        if (left < 0) left = 24 * 60 * 60;
    }
    update();
    setInterval(update, 1000);
}

const style = document.createElement('style');
style.textContent = `
    .alert {
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        font-weight: bold;
    }
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    renderBooks(books);
    updateCart();
    startCountdown();
});
