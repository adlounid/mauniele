// Faktiska produkter från mauniele.se/collections/all
const maunieleProducts = [
    { id: 1, name: "Cherry Fusion", cat: "dam", price: "349 kr", img: "https://mauniele.se/cdn/shop/files/598467B2-3B68-4AA0-86D3-B297005E19C7.jpg?v=1768572522&width=3840" },
    { id: 2, name: "Vanilla candy", cat: "dam", price: "349 kr", img: "https://mauniele.se/cdn/shop/files/5369030687.jpg?v=1768374413&width=1920" },
    { id: 3, name: "Tobaco Angels", cat: "herr", price: "349 kr", img: "https://mauniele.se/cdn/shop/files/5E203F49-91E6-4ADA-9F2C-AE2147090C4A.jpg?v=1768572632&width=1920" },
    { id: 4, name: "De’ Valmont", cat: "herr", price: "349 kr", img: "https://mauniele.se/cdn/shop/files/87607390-F116-49A9-8989-E6D7E09348F5.jpg?v=1768572612&width=1920" }
];

document.addEventListener('DOMContentLoaded', () => {

    // 1. Svart Intro Animation
    const intro = anime.timeline({ easing: 'easeInOutQuad' });

    intro
    .add({
        targets: '.loader-logo',
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 1200
    })
    .add({
        targets: '.progress-line',
        width: '100%',
        duration: 1000
    })
    .add({
        targets: '.loader',
        translateY: '-100%',
        duration: 800,
        delay: 500
    });

    // 2. Renderings-funktion
    const grid = document.getElementById('product-grid');

    function renderProducts(list) {
        grid.innerHTML = list.map(p => `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p class="price">${p.price}</p>
                <button class="buy-button" onclick="addToCart()">LÄGG I VARUKORG</button>
            </div>
        `).join('');

        anime({
            targets: '.product-card',
            opacity: [0, 1],
            translateY: [40, 0],
            delay: anime.stagger(100),
            easing: 'easeOutExpo'
        });
    }

    renderProducts(maunieleProducts);

    // 3. Filter-logik
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            const filtered = filter === 'all' ? maunieleProducts : maunieleProducts.filter(p => p.cat === filter);
            renderProducts(filtered);
        });
    });
});

function addToCart() {
    const qty = document.getElementById('cart-qty');
    qty.innerText = parseInt(qty.innerText) + 1;
    anime({
        targets: '.cart-wrapper',
        scale: [1, 1.4, 1],
        duration: 400
    });
}