// ==========================================
// DATA ARRAY: Struktur Menu Mee Series
// ==========================================
const meeSeriesData = [
    {
        category: "Mee Goreng",
        items: [
            { name: "Mee Goreng Telur", price: 7.00 },
            { name: "Mee Goreng Ayam", price: 9.00 },
            { name: "Mee Goreng Udang", price: 11.00 },
            { name: "Mee Goreng Sotong", price: 11.00 },
            { name: "Mee Goreng Seafood", price: 12.00 }
        ]
    },
    {
        category: "Mee Hoon Goreng",
        items: [
            { name: "Mee Hoon Goreng Telur", price: 7.00 },
            { name: "Mee Hoon Goreng Ayam", price: 8.00 },
            { name: "Mee Hoon Goreng Udang", price: 10.00 },
            { name: "Mee Hoon Goreng Sotong", price: 10.00 },
            { name: "Mee Hoon Goreng Seafood", price: 11.00 }
        ]
    },
    {
        category: "Kuey Teow Goreng",
        items: [
            { name: "Kuey Teow Goreng Telur", price: 7.00 },
            { name: "Kuey Teow Goreng Ayam", price: 9.00 },
            { name: "Kuey Teow Goreng Udang", price: 11.00 },
            { name: "Kuey Teow Goreng Sotong", price: 11.00 },
            { name: "Kuey Teow Goreng Seafood", price: 12.00 }
        ]
    },
    {
        category: "Specialty Mee",
        items: [
            { name: "Chinese Yee Mee", price: 12.00 },
            { name: "Kuey Teow Kungfu", price: 11.00 }
        ]
    }
];

// ==========================================
// FUNGSI RENDER UNTUK MEE SERIES
// ==========================================
function renderMeeMenu() {
    const mainContainer = document.getElementById('mee-series-container');
    const itemTemplate = document.getElementById('mee-item-template');

    if (!mainContainer || !itemTemplate) return;
    mainContainer.innerHTML = '';

    // 1. Loop setiap sub-kategori (Mee Goreng, Mee Hoon dll.)
    meeSeriesData.forEach(subCat => {
        // Bina blok/kolom bagi setiap sub-kategori baru
        const subCatBlock = document.createElement('div');
        subCatBlock.className = "space-y-4";
        
        // Letakkan tajuk sub-kategori (Contoh: MEE GORENG)
        subCatBlock.innerHTML = `
            <h3 class="text-xs font-bold uppercase tracking-widest text-orange-500 border-b border-orange-500/20 pb-2 mb-4">
                ${subCat.category}
            </h3>
            <div class="items-list-wrapper space-y-4"></div>
        `;

        const listWrapper = subCatBlock.querySelector('.items-list-wrapper');

        // 2. Loop setiap item makanan di bawah sub-kategori tersebut
        subCat.items.forEach(item => {
            const clone = itemTemplate.content.cloneNode(true);

            // Masukkan data nama dan harga
            clone.querySelector('.mee-name').textContent = item.name;
            clone.querySelector('.mee-price').textContent = `RM ${item.price.toFixed(2)}`;
            
            // DIPERBAIKI: Menggunakan addEventListener supaya fungsi klik mengikat data dengan betul
            const btn = clone.querySelector('.mee-btn');
            btn.setAttribute('aria-label', `Add ${item.name}`);
            
            btn.addEventListener('click', function() {
                if (typeof addToCart === 'function') {
                    addToCart(item.name, item.price);
                } else {
                    console.error("Fungsi addToCart tidak dijumpai!");
                }
            });

            // Masukkan baris menu ke dalam list wrapper sub-kategori
            listWrapper.appendChild(clone);
        });

        // Masukkan blok sub-kategori lengkap ke dalam grid utama di halaman web
        mainContainer.appendChild(subCatBlock);
    });
}

// ==========================================
// SELESAI & JALANKAN SEMUA LOGIK RENDER
// ==========================================
function initAllMenus() {
    // Jalankan fungsi render minuman jika ada
    if (typeof renderDrinksWithTemplate === 'function') {
        renderDrinksWithTemplate();
    }
    // Jalankan fungsi render mee
    renderMeeMenu();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllMenus);
} else {
    initAllMenus();
}