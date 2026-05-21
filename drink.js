// ==========================================
// 1. DATA ARRAY GABUNGAN (TRADITIONAL, BREWED & SOFT DRINKS)
// ==========================================
const menuMinuman = [
    // Section Baru: Traditional & Brewed (Menggunakan type: 'traditional_brewed')
    { type: 'traditional_brewed', name: "Cendol Bugis Ibunda", price: 7.00 },

    // Jenis Tradisional Asal (Ada hotPrice & icePrice)
    { type: 'double', name: "Kopi O", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Kopi C", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Kopi Nai", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Kopi Tarik", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Koplo", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Teh Tarik", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Teh O", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Teh C", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Teh Nai", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Nescafe O", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Nescafe Tarik", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Milo Nai", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Milo O", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Milo Tabur", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Milo Cincau", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Sirap Bandung", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Bandung Cincau", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Bandung Lychee", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Lemon Tea", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Limau Kasturi", hotPrice: 3.00, icePrice: 4.00 },
    { type: 'double', name: "Neslo", hotPrice: 3.50, icePrice: 4.50 },
    { type: 'double', name: "Sirap Ais", hotPrice: 3.00, icePrice: 3.50 },
    { type: 'double', name: "Sirap Limau", hotPrice: 3.00, icePrice: 3.50 },
    
    // Jenis Soft Drinks (Hanya ada satu harga 'price')
    { type: 'single', name: "Coca-Cola", price: 3.00 },
    { type: 'single', name: "100 Plus", price: 3.00 },
    { type: 'single', name: "Air Mineral", price: 1.00 },
    { type: 'single', name: "Green Tea", price: 6.00 },
    { type: 'single', name: "Thai Tea", price: 6.00 },
    { type: 'single', name: "Air Kelapa Biasa", price: 5.00 },
    { type: 'single', name: "Air Kelapa Susu", price: 6.00 },
    { type: 'single', name: "Chinese Tea Tea", price: 1.50 }
];

// ==========================================
// 2. FUNGSI HANDLE BELI (CART BRIDGE)
// ==========================================
function dispatchToCart(itemName, itemPrice) {
    if (typeof addToCart === 'function') {
        addToCart(itemName, itemPrice);
    } else if (typeof window.parent.addToCart === 'function') {
        window.parent.addToCart(itemName, itemPrice);
    } else {
        console.error("Fungsi 'addToCart' tidak dijumpai.");
    }
}

// ==========================================
// 3. LOGIK RENDER GABUNGAN KE GRID DOM
// ==========================================
function renderMenuMinuman() {
    const traditionalContainer = document.getElementById('traditional-brewed-container');
    const allDrinksContainer = document.getElementById('all-drinks-container');
    const doubleTemplate = document.getElementById('drink-double-template');
    const singleTemplate = document.getElementById('drink-single-template');
    
    // Semakan keselamatan elemen DOM dasar
    if (!doubleTemplate || !singleTemplate) return;
    
    // Bersihkan kontainer jika wujud di dalam DOM
    if (traditionalContainer) traditionalContainer.innerHTML = '';
    if (allDrinksContainer) allDrinksContainer.innerHTML = '';
    
    // Gunakan fragment berasingan untuk mengelakkan re-flow berkali-kali
    const traditionalFragment = document.createDocumentFragment();
    const allDrinksFragment = document.createDocumentFragment();

    menuMinuman.forEach(drink => {
        if (drink.type === 'traditional_brewed') {
            // Cendol menggunakan reka bentuk satu harga (Sejuk sahaja)
            const clone = singleTemplate.content.cloneNode(true);
            clone.querySelector('.drink-name').textContent = drink.name;
            clone.querySelector('.drink-price').textContent = `RM ${drink.price.toFixed(2)}`;
            
            clone.querySelector('.drink-btn').addEventListener('click', () => dispatchToCart(drink.name, drink.price));
            traditionalFragment.appendChild(clone);
        } 
        else if (drink.type === 'double') {
            // Gunakan template dua harga (Panas/Sejuk)
            const clone = doubleTemplate.content.cloneNode(true);
            clone.querySelector('.drink-name').textContent = drink.name;
            clone.querySelector('.hot-price').textContent = `RM ${drink.hotPrice.toFixed(2)}`;
            clone.querySelector('.ice-price').textContent = `RM ${drink.icePrice.toFixed(2)}`;
            
            clone.querySelector('.hot-btn').addEventListener('click', () => dispatchToCart(`${drink.name} (Panas)`, drink.hotPrice));
            clone.querySelector('.ice-btn').addEventListener('click', () => dispatchToCart(`${drink.name} (Sejuk)`, drink.icePrice));
            allDrinksFragment.appendChild(clone);
        } 
        else if (drink.type === 'single') {
            // Gunakan template satu harga (Air Tin / Kelapa)
            const clone = singleTemplate.content.cloneNode(true);
            clone.querySelector('.drink-name').textContent = drink.name;
            clone.querySelector('.drink-price').textContent = `RM ${drink.price.toFixed(2)}`;
            
            clone.querySelector('.drink-btn').addEventListener('click', () => dispatchToCart(drink.name, drink.price));
            allDrinksFragment.appendChild(clone);
        }
    });

    // Masukkan hasil fragment ke dalam DOM kontainer masing-masing
    if (traditionalContainer) traditionalContainer.appendChild(traditionalFragment);
    if (allDrinksContainer) allDrinksContainer.appendChild(allDrinksFragment);
}

// ==========================================
// 4. MENGAKTIFKAN RENDER SEBAIK DOM SEDIA
// ==========================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMenuMinuman);
} else {
    renderMenuMinuman();
}