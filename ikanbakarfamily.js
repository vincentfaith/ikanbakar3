// ==========================================
// DATA ARRAY: Ikan Bakar Family Set
// ==========================================
const ikanBakarData = [
    { name: "Set Ikan Putih", description: "NASI PUTIH, IKAN PUTIH, SAMBAL CICAH, SAYUR" },
    { name: "Set Ikan Arut", description: "NASI PUTIH, IKAN ARUT, SAMBAL CICAH, SAYUR" },
    { name: "Set Ikan Merah", description: "NASI PUTIH, IKAN MERAH, SAMBAL CICAH, SAYUR" },
    { name: "Set Ikan Belawis", description: "NASI PUTIH, IKAN BELAWIS, SAMBAL CICAH, SAYUR" },
    { name: "Set Ikan Kobal-Kobal", description: "NASI PUTIH, IKAN KOBAL-KOBAL, SAMBAL CICAH, SAYUR" }
];

// Konfigurasi Pilihan (Senang tukar harga global di sini sahaja)
const setOptionsConfig = [
    { label: "SET A (RM45)", setName: "Set A", pax: "4-5 PAX", price: 45.00, default: true },
    { label: "SET B (RM40)", setName: "Set B", pax: "3-4 PAX", price: 40.00, default: false },
    { label: "SET C (RM35)", setName: "Set C", pax: "2-3 PAX", price: 35.00, default: false }
];

const bumbuOptionsConfig = ["KEMIRI", "MERAH", "CAMPUR"];

// ==========================================
// FUNGSI RENDER IKAN BAKAR
// ==========================================
function renderIkanBakarMenu() {
    const container = document.getElementById('ikan-bakar-container');
    const template = document.getElementById('ikan-bakar-template');
    
    if (!container || !template) return;
    container.innerHTML = '';

    ikanBakarData.forEach((ikan, index) => {
        const clone = template.content.cloneNode(true);
        const cardElement = clone.querySelector('.ikan-card');
        
        // Letakkan ID unik pada setiap kad bagi mengelakkan isu bertindih
        const uniqueId = `menu-ikan-bakar-${index}`;
        cardElement.id = uniqueId;

        // Isi maklumat teks asas
        clone.querySelector('.ikan-title').textContent = ikan.name;
        clone.querySelector('.ikan-pax').textContent = ikan.description;

        // 1. GENERATE BUTANG SET OPTIONS
        const setContainer = clone.querySelector('.set-options');
        setContainer.innerHTML = ''; // Bersihkan default HTML template
        
        setOptionsConfig.forEach(opt => {
            const btn = document.createElement('button');
            btn.textContent = opt.label;
            
            // Gaya butang (aktif vs tidak aktif)
            if (opt.default) {
                btn.className = "text-[9px] border border-orange-500 bg-orange-500 text-white px-3 py-1 rounded-full transition";
                // Set data atribut awal pada kontainer
                setContainer.setAttribute('data-selected-set', opt.setName);
                setContainer.setAttribute('data-selected-price', opt.price.toFixed(2));
            } else {
                btn.className = "text-[9px] border border-white/10 px-3 py-1 rounded-full text-gray-400 hover:border-orange-500 transition";
            }

            // Fungsi klik set
            btn.onclick = function() {
                // Tukar style butang aktif di dalam group ini sahaja
                setContainer.querySelectorAll('button').forEach(b => {
                    b.className = "text-[9px] border border-white/10 px-3 py-1 rounded-full text-gray-400 hover:border-orange-500 transition";
                });
                btn.className = "text-[9px] border border-orange-500 bg-orange-500 text-white px-3 py-1 rounded-full transition";
                
                // Kemaskini data atribut & paparan harga
                setContainer.setAttribute('data-selected-set', opt.setName);
                setContainer.setAttribute('data-selected-price', opt.price.toFixed(2));
                
                if (typeof selectSet === 'function') {
                    selectSet(btn, opt.setName, opt.pax, opt.price);
                }
                
                // Kemaskini teks harga kad
                cardElement.querySelector('.ikan-price-display').textContent = `RM ${opt.price.toFixed(2)}`;
            };

            setContainer.appendChild(btn);
        });

        // 2. GENERATE BUTANG BUMBU OPTIONS
        const bumbuContainer = clone.querySelector('.bumbu-options');
        bumbuContainer.innerHTML = ''; // Bersihkan default HTML template
        bumbuContainer.setAttribute('data-selected-bumbu', ''); // Set kosong pada mulanya

        bumbuOptionsConfig.forEach(bumbu => {
            const btn = document.createElement('button');
            btn.textContent = bumbu;
            btn.className = "text-[9px] border border-white/10 px-3 py-1 rounded-full text-gray-400 hover:border-orange-500 transition";
            
            btn.onclick = function() {
                bumbuContainer.querySelectorAll('button').forEach(b => {
                    b.className = "text-[9px] border border-white/10 px-3 py-1 rounded-full text-gray-400 hover:border-orange-500 transition";
                });
                btn.className = "text-[9px] border border-orange-500 bg-orange-500 text-white px-3 py-1 rounded-full transition";
                
                bumbuContainer.setAttribute('data-selected-bumbu', bumbu);
                
                if (typeof selectBumbu === 'function') {
                    selectBumbu(btn, bumbu);
                }
            };
            
            bumbuContainer.appendChild(btn);
        });

        // 3. SET CONTEXT BUTANG ADD TO CART
        const addToCartBtn = clone.querySelector('.add-to-cart-btn');
        addToCartBtn.onclick = function() {
            if (typeof handleDynamicAddToCart === 'function') {
                // Diubah daripada 'Ikan Bakar Family' kepada ikan.name (supaya keluar nama set ikan yang betul)
                handleDynamicAddToCart(uniqueId, ikan.name); 
            }
        };

        container.appendChild(clone);
    });
}

// ==========================================
// KEMASKINI MASTER INITIALIZER
// ==========================================
function initAllMenus() {
    if (typeof renderDrinksWithTemplate === 'function') renderDrinksWithTemplate();
    if (typeof renderMeeMenu === 'function') renderMeeMenu();
    
    // Jalankan render ikan bakar
    renderIkanBakarMenu();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllMenus);
} else {
    initAllMenus();
}