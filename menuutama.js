// ==========================================
// 1. DATA ARRAY: Menu Tersusun mengikut Kategori & Jenis Layout
// ==========================================
const menuData = [
    {
        categoryTitle: "Penyet / Geprek",
        categoryAccent: "Series",
        layout: "card-normal", 
        items: [
            { name: "Nasi Ayam Penyet", desc: "NASI PUTIH, AYAM PENYET, SUP KOSONG, SAMBAL CICAH", price: 12.00 },
            { name: "Nasi Ayam Geprek", desc: "NASI PUTIH, AYAM GEPREK, SAMBAL CICAH, SUP KOSONG", price: 12.00 },
            { name: "Indomie Geprek", desc: "INDOMIE, AYAM GEPREK, SAMBAL CICAH, SUP KOSONG", price: 14.00 }
        ]
    },
    {
        categoryTitle: "Lalap",
        categoryAccent: "Series",
        layout: "lalap-mixed", 
        items: [
            { name: "Nasi Sotong Lalap", desc: "NASI PUTIH, SOTONG GORENG TEPUNG, SAMBAL CICAH , SUP KOSONG", price: 11.00 },
            { name: "Nasi Ayam Lalap", desc: "NASI PUTIH, AYAM GORENG TEPUNG , SAMBAL CICAH, SUP KOSONG", price: 10.00 }
        ]
    },
    {
        categoryTitle: "Goreng-Goreng",
        categoryAccent: "Series",
        layout: "list-border", 
        items: [
            { name: "Nasi Goreng Telur", price: 7.00 },
            { name: "Nasi Goreng Ayam", price: 9.00 },
            { name: "Nasi Goreng Udang", price: 11.00 },
            { name: "Nasi Goreng Sotong", price: 11.00 },
            { name: "Nasi Goreng Seafood", price: 12.00 },
            { 
                name: "Nasi Ikan Bolu Tanpa Tulang", 
                desc: "NASI PUTIH, IKAN BOULU TANPA TULANG GORENG TEPUNG, SAMBAL CICAH, SAYUR HARIAN", 
                price: 15.00,
                isSpecialDesc: true 
            }
        ]
    },
    {
        categoryTitle: "Soup",
        categoryAccent: "Series",
        layout: "soup-special", 
        items: [
            { name: "Coto Ayam", desc: "MEEHON, ISI AYAM , BERGEDIL KENTANG, TELUR REBUS", price: 7.00 }
        ]
    },
    {
        categoryTitle: "Ikan Bakar",
        categoryAccent: "Series",
        layout: "fish-bake", 
        items: [
            { 
                name: "Set Ikan Putih", 
                desc: "NASI PUTIH, IKAN PUTIH, SAMBAL CICAH, SAYUR", 
                priceA: 20.00, 
                priceB: 25.00, 
                nameA: "Set Ikan Putih (A)", 
                nameB: "Set Ikan Putih (B)",
                bumbuOptions: ["Kemiri", "Merah", "Biasa"]
            },
            { 
                name: "Set Ikan Arut", 
                desc: "NASI PUTIH, IKAN ARUT, SAMBAL CICAH, SAYUR", 
                priceA: 20.00, 
                priceB: 25.00, 
                nameA: "Set Ikan Arut (A)", 
                nameB: "Set Ikan Arut (B)",
                bumbuOptions: ["Kemiri", "Merah", "Biasa"]
            },
            { 
                name: "Set Ikan Merah", 
                desc: "NASI PUTIH, IKAN MERAH, SAMBAL, CICAH, SAYUR", 
                priceA: 25.00, 
                priceB: 30.00, 
                nameA: "Set Ikan Merah (A)", 
                nameB: "Set Ikan Merah (B)",
                bumbuOptions: ["Kemiri", "Merah", "Biasa"]
            },
            { 
                name: "Set Ikan Belawis", 
                desc: "NASI PUTIH, IKAN BELAWIS, SAMBAL CICAH, SAYUR", 
                priceA: 20.00, 
                priceB: 25.00, 
                nameA: "Set Ikan Belawis (A)", 
                nameB: "Set Ikan Belawis (B)",
                bumbuOptions: ["Kemiri", "Merah", "Biasa"]
            },
            { 
                name: "Set Ikan Kobal-Kobal", 
                desc: "NASI PUTIH, IKAN KOBAL-KOBAL, SAMBAL CICAH, SAYUR", 
                priceA: 25.00, 
                priceB: 20.00, 
                nameA: "Set Ikan Kobal (A)", 
                nameB: "Set Ikan Kobal (B)",
                bumbuOptions: ["Kemiri", "Merah", "Biasa"]
            }
        ]
    }
];

// ==========================================
// 2. FUNGSI UTAMA UNTUK 'RENDER' HTML
// ==========================================
function renderMenu() {
    const container = document.getElementById('menu-container');
    if (!container) return; 
    
    let htmlOutput = '';

    menuData.forEach(section => {
        htmlOutput += `
            <div class="mb-24 max-w-7xl mx-auto px-4">
                <h2 class="menu-category-title text-3xl font-serif italic text-white mb-8">
                    ${section.categoryTitle} <span class="accent-orange not-italic">${section.categoryAccent}</span>
                </h2>
        `;

        // Tentukan grid wrapper mengikut jenis layout
        if (section.layout === 'card-normal' || section.layout === 'lalap-mixed' || section.layout === 'fish-bake' || section.layout === 'soup-special') {
            htmlOutput += `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">`;
        } else if (section.layout === 'list-border') {
            htmlOutput += `<div class="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-2">`;
        }

        // Loop setiap item dalam kategori
        section.items.forEach((item, index) => {
            
            // LAYOUT A: Kad Biasa (Penyet & sebahagian Lalap)
            if (section.layout === 'card-normal' || (section.layout === 'lalap-mixed' && !item.isSizeSelection)) {
                const safeName = encodeURIComponent(item.name);
                htmlOutput += `
                    <div class="card-dark p-8 rounded-3xl flex justify-between items-center bg-[#1a1a1a] text-white">
                        <div>
                            <h3 class="font-bold text-xl">${item.name}</h3>
                            <p class="text-sm text-gray-400 mb-2 uppercase">${item.desc || ''}</p>
                            <p class="text-orange-500 font-serif text-lg">RM ${item.price.toFixed(2)}</p>
                        </div>
                        <button onclick="handleMenuCartClick('${safeName}', ${item.price})" 
                            class="bg-white text-black w-12 h-12 rounded-full font-bold hover:bg-orange-500 hover:text-white transition flex-shrink-0 ml-4">
                            +
                        </button>
                    </div>
                `;
            }

            // LAYOUT B: Lalap Bersaiz (Pilihan Small, Medium, Big)
            else if (section.layout === 'lalap-mixed' && item.isSizeSelection) {
                htmlOutput += `
                    <div class="card-dark p-8 rounded-3xl flex flex-col gap-4 border border-white/10 bg-[#1a1a1a] text-white">
                        <div class="flex justify-between items-start">
                            <div>
                                <h3 class="font-bold text-xl">${item.name}</h3>
                                <p class="text-sm text-gray-400 mb-2 uppercase">${item.desc}</p>
                            </div>
                            <span class="text-orange-500 font-serif text-sm flex-shrink-0">Pilih Saiz:</span>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            ${item.sizes.map(s => {
                                const fullSizeName = `${item.name}${s.nameSuffix}`;
                                const safeSizeName = encodeURIComponent(fullSizeName);
                                return `
                                    <button onclick="handleMenuCartClick('${safeSizeName}', ${s.price})" 
                                        class="border border-white/20 py-2 rounded-xl text-xs hover:bg-orange-500 hover:border-orange-500 transition uppercase">
                                        ${s.label}<br><span class="text-[10px] text-gray-400">RM ${s.price.toFixed(0)}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }

            // LAYOUT C: Goreng-Goreng (Gaya Senarai/List)
            else if (section.layout === 'list-border') {
                const descHtml = item.desc 
                    ? `<p class="text-[10px] text-gray-500 leading-relaxed uppercase tracking-wider my-2">${item.desc}</p>` 
                    : '';
                const widthClass = item.isSpecialDesc ? 'max-w-[75%]' : '';
                const safeName = encodeURIComponent(item.name);

                htmlOutput += `
                    <div class="flex justify-between items-center border-b border-white/5 py-5">
                        <div class="${widthClass}">
                            <h3 class="text-white font-bold">${item.name}</h3>
                            ${descHtml}
                            <p class="text-orange-500 font-serif">RM ${item.price.toFixed(2)}</p>
                        </div>
                        <button onclick="handleMenuCartClick('${safeName}', ${item.price})" 
                            class="bg-white text-black w-10 h-10 rounded-full font-bold hover:bg-orange-500 hover:text-white transition flex-shrink-0 ml-4">
                            +
                        </button>
                    </div>
                `;
            }

            // LAYOUT D: Soup Series
            else if (section.layout === 'soup-special') {
                const safeName = encodeURIComponent(item.name);
                htmlOutput += `
                    <div class="card-dark p-8 rounded-3xl max-w-md flex justify-between items-center bg-[#1a1a1a] text-white">
                        <div>
                            <h3 class="font-bold text-xl">${item.name}</h3>
                            <p class="text-[10px] text-gray-400 uppercase mt-1 mb-2">${item.desc}</p>
                            <p class="text-orange-500 font-serif text-lg">RM ${item.price.toFixed(2)}</p>
                        </div>
                        <button onclick="handleMenuCartClick('${safeName}', ${item.price})" 
                            class="bg-white text-black w-10 h-10 rounded-full font-bold hover:bg-orange-500 hover:text-white transition flex-shrink-0 ml-4">
                            +
                        </button>
                    </div>
                `;
            }

            // LAYOUT E: Ikan Bakar Series (Pilihan Bumbu guna Butang / Pilihan Aktif)
            else if (section.layout === 'fish-bake') {
                const safeNameA = encodeURIComponent(item.nameA);
                const safeNameB = encodeURIComponent(item.nameB);
                
                // Group name unik untuk data atribut butang bumbu
                const fishGroupId = `fish-group-${index}`;

                htmlOutput += `
                    <div class="card-dark p-8 rounded-3xl flex flex-col justify-between bg-[#1a1a1a] border border-white/5 text-white gap-4">
                        <div class="flex justify-between items-start gap-2">
                            <div>
                                <h3 class="font-bold text-lg">${item.name}</h3>
                                <p class="text-[10px] text-gray-500 mt-1 uppercase">${item.desc}</p>
                            </div>
                        </div>
                        
                        <!-- Pilihan Bumbu (Gaya Butang Pilihan) -->
                        <div class="flex flex-col gap-2 w-full">
                            <span class="text-[11px] text-gray-400 uppercase tracking-wider">Pilih Bumbu:</span>
                            <div class="grid grid-cols-3 gap-2" id="${fishGroupId}">
                                ${item.bumbuOptions.map((bumbu, bIndex) => {
                                    // Secara lalai, kita set bumbu pertama (Kemiri) sebagai aktif awal-awal
                                    const isActive = bIndex === 0;
                                    const activeClass = isActive ? 'bg-orange-500 border-orange-500 text-white font-semibold' : 'border-white/20 text-gray-300 hover:border-white/50';
                                    return `
                                        <button type="button" 
                                            onclick="selectBumbuBtn(this, '${fishGroupId}')"
                                            data-bumbu="${bumbu}"
                                            class="bumbu-btn border py-2 rounded-xl text-xs transition uppercase ${activeClass}">
                                            ${bumbu}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <!-- Butang Pilihan Set -->
                        <div class="flex justify-end gap-6 mt-2 border-t border-white/5 pt-4">
                            <div class="text-center">
                                <button onclick="handleFishBakeClick('${safeNameA}', ${item.priceA}, '${fishGroupId}')" 
                                    class="w-12 h-12 bg-white text-black rounded-full font-bold hover:bg-orange-500 hover:text-white transition shadow-lg">A</button>
                                <p class="text-orange-500 font-serif text-xs mt-2 italic">RM ${item.priceA.toFixed(2)}</p>
                            </div>
                            <div class="text-center">
                                <button onclick="handleFishBakeClick('${safeNameB}', ${item.priceB}, '${fishGroupId}')" 
                                    class="w-12 h-12 border border-white/20 text-white rounded-full font-bold hover:bg-white hover:text-black transition">B</button>
                                <p class="text-gray-500 font-serif text-xs mt-2 italic">RM ${item.priceB.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                `;
            }

        });

        htmlOutput += `
                </div>
            </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// ==========================================
// 3. FUNGSI INTERAKTIF BUTANG BUMBU (AKSI TUKAR AKTIF)
// ==========================================
function selectBumbuBtn(clickedBtn, groupId) {
    const container = document.getElementById(groupId);
    if (!container) return;

    // Padamkan kelas aktif pada semua butang dalam kumpulan ikan yang sama
    const buttons = container.querySelectorAll('.bumbu-btn');
    buttons.forEach(btn => {
        btn.classList.remove('bg-orange-500', 'border-orange-500', 'text-white', 'font-semibold');
        btn.classList.add('border-white/20', 'text-gray-300');
    });

    // Tambah semula kelas aktif ke butang yang baru di-klik
    clickedBtn.classList.remove('border-white/20', 'text-gray-300');
    clickedBtn.classList.add('bg-orange-500', 'border-orange-500', 'text-white', 'font-semibold');
}

// ==========================================
// 4. FUNGSI JAMBATAN KHAS UNTUK IKAN BAKAR
// ==========================================
function handleFishBakeClick(encodedName, price, groupId) {
    const decodedName = decodeURIComponent(encodedName);
    const container = document.getElementById(groupId);
    let selectedBumbu = 'Kemiri'; // backup jika tidak jumpa

    if (container) {
        // Cari butang mana yang ada kelas 'bg-orange-500' (tanda aktif)
        const activeBtn = container.querySelector('.bg-orange-500');
        if (activeBtn) {
            selectedBumbu = activeBtn.getAttribute('data-bumbu');
        }
    }
    
    // Gabungkan nama ikan bersama jenis bumbu pilihan semasa klik Set A/B
    const finalMenuName = `${decodedName} [Bumbu: ${selectedBumbu}]`;
    const safeFinalName = encodeURIComponent(finalMenuName);
    
    handleMenuCartClick(safeFinalName, price);
}

// ==========================================
// 5. FUNGSI JAMBATAN ASAL (MENGELAKKAN STRING BREAK & CAPAI BAKUL GLOBAL)
// ==========================================
function handleMenuCartClick(encodedName, price) {
    const decodedName = decodeURIComponent(encodedName);
    
    if (typeof addToCart === "function") {
        addToCart(decodedName, price);
    } else if (typeof window.addToCart === "function") {
        window.addToCart(decodedName, price);
    } else if (typeof window.parent.addToCart === "function") {
        window.parent.addToCart(decodedName, price);
    } else {
        console.error("Fungsi penambahan troli utama tidak dijumpai!");
    }
}

// Jalankan fungsi render sebaik sahaja DOM sedia
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMenu);
} else {
    renderMenu();
}