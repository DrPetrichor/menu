/* ==========================================================================
   Gusto Bistro & Bar - Premium Modern JS Controller
   ========================================================================== */

// --- Comprehensive Menu Dataset ---
const menuData = [
    {
        id: 1,
        title: "Burrata & Heirloom Tomatoes",
        price: 21000,
        category: "starters",
        description: "Creamy Italian burrata served over a bed of marinated heirloom cherry tomatoes, drizzled with aged balsamic glaze, wild basil pesto, and served with toasted rustic sourdough bread.",
        tags: ["vegetarian"],
        image: "images/starter.png",
        preptime: "10 mins",
        calories: "480 kcal",
        allergens: "Dairy, Gluten, Nuts (Pine nuts)",
        ingredients: "Burrata cheese, heirloom tomatoes, olive oil, basil pesto, pine nuts, garlic, aged balsamic vinegar, toasted sourdough slices."
    },
    {
        id: 2,
        title: "Pan-Seared Atlantic Scallops",
        price: 25000,
        category: "starters",
        description: "Sweet Atlantic scallops pan-seared to golden perfection, served over a silky cauliflower purée, crispy smoked pancetta crumbles, and a drizzle of chive-infused olive oil.",
        tags: ["gf"],
        image: "images/starter.png",
        preptime: "12 mins",
        calories: "320 kcal",
        allergens: "Molluscs, Dairy",
        ingredients: "Sea scallops, cauliflower, cream, butter, smoked pancetta, chives, extra virgin olive oil, sea salt."
    },
    {
        id: 3,
        title: "Crispy Truffle Fries",
        price: 15000,
        category: "starters",
        description: "Double-cooked crispy Russet potatoes tossed in premium white truffle oil, shaved Pecorino Romano cheese, and fresh Italian parsley. Served with a side of house-made garlic aioli.",
        tags: ["vegetarian"],
        image: "images/starter.png",
        preptime: "8 mins",
        calories: "450 kcal",
        allergens: "Dairy, Eggs (Aioli)",
        ingredients: "Russet potatoes, white truffle oil, Pecorino Romano, flat-leaf parsley, garlic, mayonnaise, lemon juice."
    },
    {
        id: 4,
        title: "Slow-Cooked Ribeye Steak",
        price: 55000,
        category: "mains",
        description: "45-day dry-aged 14oz prime ribeye steak cooked to your liking, glazed in fresh rosemary-garlic butter, served with charred asparagus stalks and buttery roasted fingerling potatoes.",
        tags: ["gf"],
        image: "images/main.png",
        preptime: "25 mins",
        calories: "920 kcal",
        allergens: "Dairy (Butter)",
        ingredients: "Prime dry-aged ribeye steak, fresh rosemary, garlic, butter, organic asparagus, fingerling potatoes, black pepper, sea salt."
    },
    {
        id: 5,
        title: "Pan-Roasted Wild Salmon",
        price: 48000,
        category: "mains",
        description: "Sustainably caught wild salmon fillet with a crispy skin, resting on a bed of warm quinoa salad with asparagus, sweet cherry tomatoes, and a light lemon-dill cream reduction.",
        tags: ["gf"],
        image: "images/main.png",
        preptime: "20 mins",
        calories: "620 kcal",
        allergens: "Fish, Dairy",
        ingredients: "Wild salmon fillet, organic quinoa, asparagus, cherry tomatoes, heavy cream, fresh dill, lemon zest, olive oil."
    },
    {
        id: 6,
        title: "Handmade Gnocchi & Truffle Mushroom",
        price: 38000,
        category: "mains",
        description: "Pillow-soft potato gnocchi tossed with a delicious medley of sautéed wild chanterelle and cremini mushrooms, bathed in a rich black truffle cream sauce, finished with shaved aged Pecorino Romano.",
        tags: ["vegetarian"],
        image: "images/main.png",
        preptime: "15 mins",
        calories: "710 kcal",
        allergens: "Dairy, Gluten, Eggs",
        ingredients: "Potato gnocchi, chanterelle mushrooms, cremini mushrooms, black truffle paste, cream, garlic, shallots, Pecorino Romano cheese."
    },
    {
        id: 7,
        title: "Decadent Chocolate Lava Cake",
        price: 18000,
        category: "desserts",
        description: "Rich Belgian dark chocolate cake with a warm, liquid chocolate center. Served with a scoop of Madagascar vanilla bean gelato and a fresh, tart raspberry coulis.",
        tags: ["vegetarian"],
        image: "images/dessert.png",
        preptime: "12 mins",
        calories: "540 kcal",
        allergens: "Dairy, Gluten, Eggs",
        ingredients: "Belgian dark chocolate, butter, eggs, sugar, flour, vanilla bean gelato, fresh raspberries."
    },
    {
        id: 8,
        title: "Artisanal Pistachio Tiramisu",
        price: 17000,
        category: "desserts",
        description: "A modern twist on the classic Italian dessert. Espresso-soaked ladyfingers layered with a luxurious pistachio mascarpone cream, topped with crushed Sicilian pistachios.",
        tags: ["vegetarian"],
        image: "images/dessert.png",
        preptime: "5 mins",
        calories: "490 kcal",
        allergens: "Dairy, Gluten, Eggs, Nuts (Pistachio)",
        ingredients: "Mascarpone cheese, pistachio paste, espresso, ladyfingers, sugar, eggs, crushed Sicilian pistachios."
    },
    {
        id: 9,
        title: "Smoked Rosemary Old Fashioned",
        price: 24000,
        category: "drinks",
        description: "Premium single-barrel bourbon whiskey, Angostura bitters, and a touch of demerara sugar syrup. Smoked tableside with applewood chips and served over a crystal clear ice sphere, garnished with a singed rosemary sprig.",
        tags: ["vegan"],
        image: "images/drink.png",
        preptime: "4 mins",
        calories: "150 kcal",
        allergens: "None",
        ingredients: "Bourbon whiskey, Angostura aromatic bitters, demerara sugar syrup, fresh rosemary, applewood smoke."
    },
    {
        id: 10,
        title: "Passionfruit Coconut Mocktail",
        price: 13000,
        category: "drinks",
        description: "A refreshing tropical blend of fresh passionfruit purée, organic coconut milk cream, fresh lime juice, and organic agave nectar. Shaken and served cold over crushed ice with a fresh mint sprig.",
        tags: ["vegan", "gf"],
        image: "images/drink.png",
        preptime: "3 mins",
        calories: "110 kcal",
        allergens: "Coconut",
        ingredients: "Passionfruit purée, coconut milk, lime juice, agave nectar, sparkling mineral water, fresh mint leaves."
    }
];

// --- DOM Selectors ---
const menuGrid = document.getElementById('menu-grid');
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');
const categoryTabs = document.querySelectorAll('.category-tab');
const noResultsContainer = document.getElementById('no-results');

// Theme Elements
const themeToggleBtn = document.getElementById('theme-toggle');

// --- State Variables ---
let currentCategory = 'all';
let searchQuery = '';

// ==========================================================================
// Initialization & Mounting
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Theme
    initTheme();

    // Initial Menu Render
    renderMenu(menuData);

    // Event Listeners
    setupEventListeners();
});

// ==========================================================================
// Theme Management (Light / Dark Mode)
// ==========================================================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // Default to dark mode if no saved preference exists
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// ==========================================================================
// Event Listeners Configuration
// ==========================================================================
function setupEventListeners() {
    // Theme Toggle
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Search Input Event
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        
        // Show/Hide search clear button
        if (searchQuery.length > 0) {
            clearSearchBtn.style.display = 'block';
        } else {
            clearSearchBtn.style.display = 'none';
        }
        
        filterMenu();
    });

    // Clear Search Input
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        searchInput.focus();
        filterMenu();
    });

    // Category Tabs Events
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update Active Class
            categoryTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Update Category State
            currentCategory = tab.getAttribute('data-category');
            filterMenu();
        });
    });
}

// ==========================================================================
// Menu Rendering & Filtering Logic
// ==========================================================================
function renderMenu(items) {
    menuGrid.innerHTML = '';
    
    if (items.length === 0) {
        noResultsContainer.style.display = 'flex';
        return;
    }
    
    noResultsContainer.style.display = 'none';

    items.forEach(item => {
        // Create card element
        const card = document.createElement('article');
        card.className = 'menu-card';
        card.setAttribute('aria-label', `${item.title}, Price: ${item.price.toLocaleString()} IQD`);
        
        // Generate Dietary Tags Markup
        const tagsMarkup = item.tags.map(tag => {
            let tagLabel = tag.toUpperCase();
            if (tag === 'gf') tagLabel = 'Gluten-Free';
            return `<span class="diet-tag ${tag}">${tagLabel}</span>`;
        }).join('');

        card.innerHTML = `
            <div class="card-img-container">
                <img class="menu-card-img" src="${item.image}" alt="${item.title}" loading="lazy">
                <span class="price-tag">${item.price.toLocaleString()} IQD</span>
            </div>
            <div class="card-body">
                <div class="card-header-row">
                    <div class="card-tags">
                        ${tagsMarkup}
                    </div>
                    <h2 class="card-title">${item.title}</h2>
                </div>
                <p class="card-desc">${item.description}</p>
                <div class="card-footer">
                    <span class="card-category">${item.category}</span>
                </div>
            </div>
        `;

        menuGrid.appendChild(card);
    });
}

function filterMenu() {
    // Filter by Category and Search Query simultaneously
    const filteredItems = menuData.filter(item => {
        const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || 
                              item.description.toLowerCase().includes(searchQuery) ||
                              item.ingredients.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Apply smooth fade animation during list transition
    menuGrid.style.opacity = '0';
    menuGrid.style.transform = 'translateY(10px)';
    menuGrid.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    
    setTimeout(() => {
        renderMenu(filteredItems);
        menuGrid.style.opacity = '1';
        menuGrid.style.transform = 'translateY(0)';
    }, 200);
}

