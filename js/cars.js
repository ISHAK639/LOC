document.addEventListener('DOMContentLoaded', function () {

    // Mock Data for Cars
    const cars = [
        {
            id: 1,
            brand: 'Dacia',
            model: 'Logan',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 300,
            image: 'https://www.dacia.m-automotiv.ma/storage/modeles/July2024/JiRNGocgD2jqDjNSvDk3.webp' // Placeholder filename
        },
        {
            id: 2,
            brand: 'Dacia',
            model: 'Duster',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 400,
            image: 'https://s3-eu-west-1.amazonaws.com/staticeu.izmocars.com/toolkit/commonassets/2025/25dacia/25daciadusterhevextremesu3bfr/25daciadusterhevextremesu3bfr_animations/colorpix/fr/640x480/dacia_25dusterhevextremesu3bfr_grisschiste_angular-front.webp'
        },
        {
            id: 3,
            brand: 'Dacia',
            model: 'Sandero',
            fuel: 'Petrol',
            transmission: 'Manual',
            price: 300,
            image: 'https://www.dacia.m-automotiv.ma/storage/modeles/July2024/cqIoY1of8TmMNxpyfq2E.webp'
        },
        {
            id: 4,
            brand: 'Renault',
            model: 'Clio 5',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 300,
            image: 'https://autohub.ma/wp-content/uploads/2024/05/renault-clio-maroc.webp'
        },
        {
            id: 5,
            brand: 'Renault',
            model: 'Megane',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 300,
            image: 'https://images.caradisiac.com/logos-ref/modele/modele--renault-megane-4/S0-modele--renault-megane-4.jpg'
        },
        {
            id: 6,
            brand: 'Renault',
            model: 'Kadjar',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 400,
            image: 'https://labelcars.net/wp-content/uploads/2019/09/renault-Kadjar-3.jpg'
        },
        {
            id: 7,
            brand: 'Volkswagen',
            model: 'Golf 8',
            fuel: 'Petrol',
            transmission: 'Automatic',
            price: 700,
            image: 'https://luxtimecars.com/wp-content/uploads/2024/05/image00002.png'
        },
        {
            id: 8,
            brand: 'Volkswagen',
            model: 'Tiguan',
            fuel: 'Petrol',
            transmission: 'Automatic',
            price: 700,
            image: 'https://www.autorigoldi.it/images/vehicles/4569503/0/large?width=450&height=250&mode=crop'
        },
        {
            id: 9,
            brand: 'Volkswagen',
            model: 'Touareg',
            fuel: 'Petrol',
            transmission: 'Automatic',
            price: 750,
            image: 'https://www.dubicars.com/images/bd235f/r_960x540/generations/generation_691314722d789_volkswagen-touareg.jpg?6'
        },
        {
            id: 10,
            brand: 'Peugeot',
            model: '208',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 300,
            image: 'https://www.peugeot.ma/content/dam/peugeot/master/b2c/our-range/showroom/208/2023-10-new-208/mobile/208_ALLUREEV_M.jpg?imwidth=768'
        },
        {
            id: 11,
            brand: 'Peugeot',
            model: '308',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 300,
            image: 'https://www.peugeot.ma/content/dam/peugeot/master/b2c/open/desk/308/trims/1PP5A5P_0MM50NVH_vue002_1230x750_MOBILE.jpg?imwidth=768'
        },
        {
            id: 12,
            brand: 'Peugeot',
            model: '301',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 400,
            image: 'https://s1.cdn.autoevolution.com/images/gallery/PEUGEOT301-4622_8.jpg'
        },
        {
            id: 13,
            brand: 'Toyota',
            model: 'Corolla',
            fuel: 'Diesel',
            transmission: 'Automatic',
            price: 300,
            image: 'https://th.bing.com/th/id/R.95cea4be910b867a89414449b9a527a4?rik=AdbOhMLncJT3GA&riu=http%3a%2f%2fwww.puromotor.com%2fwp-content%2fuploads%2f2017%2f01%2fexterna_5.jpeg&ehk=Z8KbAyP1Y668tuSKU60chrmZRWGQthxaNLBZnkaA6wU%3d&risl=&pid=ImgRaw&r=0'
        },
        {
            id: 14,
            brand: 'Toyota',
            model: 'Land Cruiser',
            fuel: 'Diesel',
            transmission: 'Automatic',
            price: 600,
            image: 'https://deinfa.com/wp-content/uploads/2024/06/Toyota_Land-Cruiser-Featured-Image.jpg'
        },
        {
            id: 15,
            brand: 'Toyota',
            model: 'Yaris',
            fuel: 'Diesel',
            transmission: 'Manual',
            price: 400,
            image: 'https://th.bing.com/th/id/R.41fa8555aa30bebc66cd3459733008b9?rik=rYa9qpk7D5Kd7Q&pid=ImgRaw&r=0'
        },
        {
            id: 16,
            brand: 'Hyundai',
            model: 'Tucson',
            fuel: 'Diesel',
            transmission: 'Automatic',
            price: 600,
            image: 'https://www.thecleanmove.es/imagenes/modelos/68-1.png'
        },
        {
            id: 17,
            brand: 'Hyundai',
            model: 'Creta',
            fuel: 'Diesel',
            transmission: 'Automatic',
            price: 550,
            image: 'https://ymimg1.b8cdn.com/resized/car_model/8200/logo/mobile_listing_main_2023_Hyundai_Creta_Exterior_01.jpg'
        },
        {
            id: 18,
            brand: 'Hyundai',
            model: 'Accent',
            fuel: 'Diesel',
            transmission: 'Automatic',
            price: 400,
            image: 'https://th.bing.com/th/id/R.7470a7e4fff4c0947ed219e1b5e81164?rik=cZ3%2biw7aaYbCPg&riu=http%3a%2f%2fhyundaibinhthuan.com%2fwp-content%2fuploads%2fHyundai-Accent-trang-3.png&ehk=EoFDvpRC4tuo8bncMnH%2frcq1OP%2fRFmxdlFpx1BGfyVg%3d&risl=&pid=ImgRaw&r=0'
        },
    ];

    const carsGrid = document.getElementById('cars-grid');
    const brandFilter = document.getElementById('brand-filter');
    const transmissionFilter = document.getElementById('transmission-filter');
    const priceFilter = document.getElementById('price-filter');
    const noResults = document.getElementById('no-results');

    // Function to render cars
    function renderCars(carsToRender) {
        if (!carsGrid) return; // Guard clause if we are not on the cars page

        carsGrid.innerHTML = '';

        if (carsToRender.length === 0) {
            noResults.style.display = 'block';
            return;
        } else {
            noResults.style.display = 'none';
        }

        carsToRender.forEach(car => {
            const carCard = document.createElement('div');
            carCard.classList.add('car-card');

            // Animation for appearance
            carCard.style.animation = 'fadeIn 0.5s ease-in-out';

            carCard.innerHTML = `
                <div class="car-image">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" onerror="this.src='images/placeholder.jpg'; this.parentElement.style.display='flex'; this.parentElement.innerHTML='<div class=\'placeholder-img\'>${car.brand} ${car.model}</div>'">
                </div>
                <div class="car-info">
                    <h3>${car.brand} ${car.model}</h3>
                    <p class="price">${car.price} DH / Day</p>
                    <div class="car-specs">
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                        <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                        <span><i class="far fa-calendar-alt"></i> ${car.year}</span>
                    </div>
                    <a href="https://wa.me/212600000000?text=I%20am%20interested%20in%20renting%20${car.brand}%20${car.model}" class="btn btn-primary btn-block" target="_blank">Book via WhatsApp</a>
                </div>
            `;
            carsGrid.appendChild(carCard);
        });
    }

    // Filter Logic
    function filterCars() {
        const selectedBrand = brandFilter.value;
        const selectedTransmission = transmissionFilter.value;
        const selectedPrice = priceFilter.value;

        const filtered = cars.filter(car => {
            const matchBrand = selectedBrand === 'all' || car.brand === selectedBrand;
            const matchTransmission = selectedTransmission === 'all' || car.transmission === selectedTransmission;

            let matchPrice = true;
            if (selectedPrice !== 'all') {
                if (selectedPrice === '1000') {
                    matchPrice = car.price >= 1000;
                } else {
                    matchPrice = car.price <= parseInt(selectedPrice);
                }
            }

            return matchBrand && matchTransmission && matchPrice;
        });

        renderCars(filtered);
    }

    // Helper to get URL params
    function getUrlParameter(name) {
        name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
        var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        var results = regex.exec(location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    }

    // Initialization with URL params
    const urlBrand = getUrlParameter('brand');

    if (urlBrand && brandFilter) {
        // Check if the brand exists in the options to avoid setting invalid value
        const options = Array.from(brandFilter.options).map(opt => opt.value);
        if (options.includes(urlBrand)) {
            brandFilter.value = urlBrand;
        }
    }

    // Event Listeners
    if (brandFilter && transmissionFilter && priceFilter) {
        brandFilter.addEventListener('change', filterCars);
        transmissionFilter.addEventListener('change', filterCars);
        priceFilter.addEventListener('change', filterCars);
    }

    // Initial Render
    if (carsGrid) {
        filterCars(); // Run filter to apply potential URL param
    }
});
