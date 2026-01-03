// Burger Menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.navbar nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Sticky Header
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fetch products from local JSON
fetch('data.json')
    .then(res => res.json())
    .then(data => {
        const grid = document.getElementById('product-grid');
        const products = data.products.slice();

        const colorCheckboxes = document.querySelectorAll('.filter-color');
        const sizeCheckboxes = document.querySelectorAll('.filter-size');
        const priceRange = document.getElementById('price-range');
        const priceLabel = document.getElementById('price-label');
        const sortButtons = document.querySelectorAll('.sort button');

        function renderProducts(items) {
            grid.innerHTML = '';
            items.forEach(p => {
                const card = document.createElement('div');
                card.classList.add('card');
                card.innerHTML = `
                  <div class="img"><img src="${p.image}" alt="${p.title}"></div>
                  <p>${p.title}</p>
                  <strong>${p.price}</strong>
              `;
                grid.appendChild(card);
            });
        }

        function applyFilters() {
            let filtered = products;

            // Color
            const selectedColors = Array.from(colorCheckboxes).filter(c => c.checked).map(c => c.value);
            if(selectedColors.length>0) filtered = filtered.filter(p=>selectedColors.includes(p.color));

            // Size
            const selectedSizes = Array.from(sizeCheckboxes).filter(s=>s.checked).map(s=>s.value);
            if(selectedSizes.length>0) filtered = filtered.filter(p=>selectedSizes.includes(p.size));

            // Price
            const maxPrice = parseFloat(priceRange.value);
            filtered = filtered.filter(p => parseFloat(p.price.slice(1)) <= maxPrice);

            renderProducts(filtered);
        }

        // Event listeners
        colorCheckboxes.forEach(c => c.addEventListener('change', applyFilters));
        sizeCheckboxes.forEach(s => s.addEventListener('change', applyFilters));
        priceRange.addEventListener('input', () => {
            priceLabel.textContent = `$0 - $${priceRange.value}`;
            applyFilters();
        });

        // Sorting
        sortButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                sortButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const type = btn.dataset.sort;

                let sorted = products.slice();

                if(type === 'asc') sorted.sort((a,b)=>parseFloat(a.price.slice(1))-parseFloat(b.price.slice(1)));
                else if(type === 'desc') sorted.sort((a,b)=>parseFloat(b.price.slice(1))-parseFloat(a.price.slice(1)));

                // Apply current filters after sorting
                let filtered = sorted;

                const selectedColors = Array.from(colorCheckboxes).filter(c => c.checked).map(c => c.value);
                if(selectedColors.length>0) filtered = filtered.filter(p=>selectedColors.includes(p.color));

                const selectedSizes = Array.from(sizeCheckboxes).filter(s => s.checked).map(s => s.value);
                if(selectedSizes.length>0) filtered = filtered.filter(p=>selectedSizes.includes(p.size));

                const maxPrice = parseFloat(priceRange.value);
                filtered = filtered.filter(p => parseFloat(p.price.slice(1)) <= maxPrice);

                renderProducts(filtered);
            });
        });

        // Initial render
        renderProducts(products);
    })
    .catch(err=>console.error(err));
