document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', () => {
            navList.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Sticky Header Scroll Effect (Optional polish)
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
    });

    console.log("ksiiiri.rent Scripts Loaded");

    // Fetch and Display Featured Cars
    fetchFeaturedCars();
});

async function fetchFeaturedCars() {
    const grid = document.getElementById('featured-cars-grid');
    if (!grid) return; // Only run on pages with the grid

    try {
        const response = await fetch('http://localhost:3000/api/cars');
        const cars = await response.json();

        // Clear loading state or placeholder
        grid.innerHTML = '';

        // Filter for featured cars (if property exists, otherwise take first 3)
        const featuredCars = cars.filter(car => car.featured).slice(0, 3);

        featuredCars.forEach(car => {
            const carCard = document.createElement('div');
            carCard.className = 'car-card';
            carCard.innerHTML = `
                <div class="car-image">
                    <img src="${car.image}" alt="${car.make} ${car.model}">
                </div>
                <div class="car-info">
                    <h3>${car.make} ${car.model}</h3>
                    <p class="price">${car.price_per_day} DH / Day</p>
                    <div class="car-specs">
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel_type}</span>
                        <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                    </div>
                    <a href="https://wa.me/212600000000?text=I%20am%20interested%20in%20${encodeURIComponent(car.make + ' ' + car.model)}" 
                       class="btn btn-primary btn-block">Rent Now</a>
                </div>
            `;
            grid.appendChild(carCard);
        });
    } catch (error) {
        console.error('Error fetching cars:', error);
        grid.innerHTML = '<p class="no-results">Unable to load cars at the moment. Please try again later.</p>';
    }
}
