// Sample Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Pizza, Italian",
        image: "https://via.placeholder.com/300x200/FF6B6B/ffffff?text=Pizza+Palace",
        rating: 4.5,
        reviews: 1200,
        deliveryTime: "30 mins",
        price: "$$",
        category: "pizza"
    },
    {
        id: 2,
        name: "Burger Barn",
        cuisine: "Burgers, American",
        image: "https://via.placeholder.com/300x200/FFA500/ffffff?text=Burger+Barn",
        rating: 4.3,
        reviews: 890,
        deliveryTime: "25 mins",
        price: "$",
        category: "burger"
    },
    {
        id: 3,
        name: "Dragon's Kitchen",
        cuisine: "Chinese, Asian",
        image: "https://via.placeholder.com/300x200/FF1744/ffffff?text=Dragon's+Kitchen",
        rating: 4.6,
        reviews: 1450,
        deliveryTime: "35 mins",
        price: "$$",
        category: "chinese"
    },
    {
        id: 4,
        name: "Spice of India",
        cuisine: "Indian, Curry",
        image: "https://via.placeholder.com/300x200/FFC107/ffffff?text=Spice+of+India",
        rating: 4.7,
        reviews: 2100,
        deliveryTime: "40 mins",
        price: "$$",
        category: "indian"
    },
    {
        id: 5,
        name: "Sushi Supreme",
        cuisine: "Sushi, Japanese",
        image: "https://via.placeholder.com/300x200/00BCD4/ffffff?text=Sushi+Supreme",
        rating: 4.8,
        reviews: 980,
        deliveryTime: "45 mins",
        price: "$$$",
        category: "sushi"
    },
    {
        id: 6,
        name: "Cheesy Bites",
        cuisine: "Pizza, Italian",
        image: "https://via.placeholder.com/300x200/FF69B4/ffffff?text=Cheesy+Bites",
        rating: 4.4,
        reviews: 750,
        deliveryTime: "28 mins",
        price: "$$",
        category: "pizza"
    },
    {
        id: 7,
        name: "Grill Master",
        cuisine: "Burgers, BBQ",
        image: "https://via.placeholder.com/300x200/8B4513/ffffff?text=Grill+Master",
        rating: 4.5,
        reviews: 1100,
        deliveryTime: "30 mins",
        price: "$$",
        category: "burger"
    },
    {
        id: 8,
        name: "Fortune Wok",
        cuisine: "Chinese, Noodles",
        image: "https://via.placeholder.com/300x200/DC143C/ffffff?text=Fortune+Wok",
        rating: 4.2,
        reviews: 620,
        deliveryTime: "32 mins",
        price: "$",
        category: "chinese"
    },
    {
        id: 9,
        name: "Tandoor Express",
        cuisine: "Indian, Biryani",
        image: "https://via.placeholder.com/300x200/FF8C00/ffffff?text=Tandoor+Express",
        rating: 4.6,
        reviews: 1850,
        deliveryTime: "38 mins",
        price: "$$",
        category: "indian"
    }
];

let currentFilter = 'all';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayRestaurants(restaurants);
    setupFilterButtons();
    setupSearchBar();
    setupContactForm();
});

// Display restaurants
function displayRestaurants(restaurantList) {
    const grid = document.getElementById('restaurantGrid');
    grid.innerHTML = '';

    restaurantList.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image">
            <div class="restaurant-info">
                <div class="restaurant-name">${restaurant.name}</div>
                <div class="restaurant-cuisine">${restaurant.cuisine}</div>
                <div class="restaurant-details">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${restaurant.rating} (${restaurant.reviews})</span>
                    </div>
                    <div class="delivery-time">
                        <i class="fas fa-clock"></i>
                        ${restaurant.deliveryTime}
                    </div>
                    <div class="price-range">${restaurant.price}</div>
                </div>
                <button class="order-btn" onclick="orderFood('${restaurant.name}')">Order Now</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter restaurants by cuisine
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            currentFilter = button.getAttribute('data-filter');
            filterRestaurants();
        });
    });
}

function filterRestaurants() {
    let filtered = restaurants;

    if (currentFilter !== 'all') {
        filtered = restaurants.filter(r => r.category === currentFilter);
    }

    displayRestaurants(filtered);
}

// Search functionality
function setupSearchBar() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.btn-search');

    searchBtn.addEventListener('click', searchRestaurants);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchRestaurants();
        }
    });
}

function searchRestaurants() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = restaurants.filter(restaurant => {
        return restaurant.name.toLowerCase().includes(searchInput) ||
               restaurant.cuisine.toLowerCase().includes(searchInput);
    });

    displayRestaurants(filtered);
}

// Order food
function orderFood(restaurantName) {
    alert(`Order placed from ${restaurantName}! Your food will be delivered soon.`);
}

// Contact form submission
function setupContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
}
