// Weather data simulation
const datosClima = {
    ciudades: [
        {
            id: 1,
            nombre: "Madrid",
            pais: "España",
            temperatura: 28,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 45,
            velocidadViento: 12,
            sensacion: 30,
            pronostico: [
                { dia: "Lunes", temperatura: 28, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 26, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Miércoles", temperatura: 24, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Jueves", temperatura: 25, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Viernes", temperatura: 27, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Sábado", temperatura: 29, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 30, icono: "bi-brightness-high", descripcion: "Muy soleado" }
            ]
        },
        {
            id: 2,
            nombre: "Barcelona",
            pais: "España",
            temperatura: 26,
            descripcion: "Parcialmente nublado",
            icono: "bi-cloud-sun",
            humedad: 65,
            velocidadViento: 18,
            sensacion: 27,
            pronostico: [
                { dia: "Lunes", temperatura: 26, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Martes", temperatura: 25, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Miércoles", temperatura: 23, icono: "bi-cloud-rain", descripcion: "Lluvia ligera" },
                { dia: "Jueves", temperatura: 24, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Viernes", temperatura: 26, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Sábado", temperatura: 27, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 28, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" }
            ]
        },
        {
            id: 3,
            nombre: "Valencia",
            pais: "España",
            temperatura: 30,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 55,
            velocidadViento: 10,
            sensacion: 32,
            pronostico: [
                { dia: "Lunes", temperatura: 30, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 31, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Miércoles", temperatura: 29, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Jueves", temperatura: 28, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Viernes", temperatura: 27, icono: "bi-cloud-rain", descripcion: "Lluvia ligera" },
                { dia: "Sábado", temperatura: 29, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Domingo", temperatura: 31, icono: "bi-sun", descripcion: "Soleado" }
            ]
        },
        {
            id: 4,
            nombre: "Sevilla",
            pais: "España",
            temperatura: 35,
            descripcion: "Muy soleado",
            icono: "bi-brightness-high",
            humedad: 30,
            velocidadViento: 8,
            sensacion: 38,
            pronostico: [
                { dia: "Lunes", temperatura: 35, icono: "bi-brightness-high", descripcion: "Muy soleado" },
                { dia: "Martes", temperatura: 36, icono: "bi-brightness-high", descripcion: "Muy soleado" },
                { dia: "Miércoles", temperatura: 34, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Jueves", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Viernes", temperatura: 32, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Sábado", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 35, icono: "bi-brightness-high", descripcion: "Muy soleado" }
            ]
        },
        {
            id: 5,
            nombre: "Bilbao",
            pais: "España",
            temperatura: 22,
            descripcion: "Nublado",
            icono: "bi-cloud",
            humedad: 75,
            velocidadViento: 20,
            sensacion: 21,
            pronostico: [
                { dia: "Lunes", temperatura: 22, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Martes", temperatura: 20, icono: "bi-cloud-rain", descripcion: "Lluvia" },
                { dia: "Miércoles", temperatura: 19, icono: "bi-cloud-rain-heavy", descripcion: "Tormentas" },
                { dia: "Jueves", temperatura: 21, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Viernes", temperatura: 23, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Sábado", temperatura: 24, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 22, icono: "bi-cloud", descripcion: "Nublado" }
            ]
        },
        {
            id: 6,
            nombre: "Málaga",
            pais: "España",
            temperatura: 32,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 50,
            velocidadViento: 15,
            sensacion: 34,
            pronostico: [
                { dia: "Lunes", temperatura: 32, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Miércoles", temperatura: 31, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Jueves", temperatura: 30, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Viernes", temperatura: 29, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Sábado", temperatura: 31, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" }
            ]
        },
        {
            id: 7,
            nombre: "Murcia",
            pais: "España",
            temperatura: 34,
            descripcion: "Muy soleado",
            icono: "bi-brightness-high",
            humedad: 40,
            velocidadViento: 12,
            sensacion: 36,
            pronostico: [
                { dia: "Lunes", temperatura: 34, icono: "bi-brightness-high", descripcion: "Muy soleado" },
                { dia: "Martes", temperatura: 35, icono: "bi-brightness-high", descripcion: "Muy soleado" },
                { dia: "Miércoles", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Jueves", temperatura: 32, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Viernes", temperatura: 31, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Sábado", temperatura: 33, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 35, icono: "bi-brightness-high", descripcion: "Muy soleado" }
            ]
        },
        {
            id: 8,
            nombre: "Alicante",
            pais: "España",
            temperatura: 31,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 60,
            velocidadViento: 14,
            sensacion: 33,
            pronostico: [
                { dia: "Lunes", temperatura: 31, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 32, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Miércoles", temperatura: 30, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Jueves", temperatura: 28, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Viernes", temperatura: 27, icono: "bi-cloud-rain", descripcion: "Lluvia ligera" },
                { dia: "Sábado", temperatura: 29, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Domingo", temperatura: 32, icono: "bi-sun", descripcion: "Soleado" }
            ]
        },
        {
            id: 9,
            nombre: "Zaragoza",
            pais: "España",
            temperatura: 29,
            descripcion: "Parcialmente nublado",
            icono: "bi-cloud-sun",
            humedad: 48,
            velocidadViento: 16,
            sensacion: 31,
            pronostico: [
                { dia: "Lunes", temperatura: 29, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Martes", temperatura: 28, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Miércoles", temperatura: 26, icono: "bi-cloud-rain", descripcion: "Lluvia ligera" },
                { dia: "Jueves", temperatura: 27, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Viernes", temperatura: 30, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Sábado", temperatura: 31, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 32, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" }
            ]
        },
        {
            id: 10,
            nombre: "Valladolid",
            pais: "España",
            temperatura: 27,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 42,
            velocidadViento: 11,
            sensacion: 29,
            pronostico: [
                { dia: "Lunes", temperatura: 27, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 28, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Miércoles", temperatura: 26, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Jueves", temperatura: 25, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Viernes", temperatura: 24, icono: "bi-cloud-rain", descripcion: "Lluvia ligera" },
                { dia: "Sábado", temperatura: 26, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Domingo", temperatura: 28, icono: "bi-sun", descripcion: "Soleado" }
            ]
        },
        {
            id: 11,
            nombre: "Santander",
            pais: "España",
            temperatura: 21,
            descripcion: "Nublado",
            icono: "bi-cloud",
            humedad: 78,
            velocidadViento: 22,
            sensacion: 20,
            pronostico: [
                { dia: "Lunes", temperatura: 21, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Martes", temperatura: 19, icono: "bi-cloud-rain", descripcion: "Lluvia" },
                { dia: "Miércoles", temperatura: 18, icono: "bi-cloud-rain-heavy", descripcion: "Tormentas" },
                { dia: "Jueves", temperatura: 20, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Viernes", temperatura: 22, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Sábado", temperatura: 23, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 21, icono: "bi-cloud", descripcion: "Nublado" }
            ]
        },
        {
            id: 12,
            nombre: "Las Palmas",
            pais: "España",
            temperatura: 28,
            descripcion: "Soleado",
            icono: "bi-sun",
            humedad: 68,
            velocidadViento: 25,
            sensacion: 30,
            pronostico: [
                { dia: "Lunes", temperatura: 28, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Martes", temperatura: 29, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Miércoles", temperatura: 27, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Jueves", temperatura: 26, icono: "bi-cloud-sun", descripcion: "Parcialmente nublado" },
                { dia: "Viernes", temperatura: 25, icono: "bi-cloud", descripcion: "Nublado" },
                { dia: "Sábado", temperatura: 27, icono: "bi-sun", descripcion: "Soleado" },
                { dia: "Domingo", temperatura: 29, icono: "bi-sun", descripcion: "Soleado" }
            ]
        }
    ]
};

// DOM elements
const homePage = document.getElementById('homePage');
const detailPage = document.getElementById('detailPage');
const aboutPage = document.getElementById('aboutPage');
const citiesGrid = document.getElementById('citiesGrid');
const homeLink = document.getElementById('homeLink');
const detailLink = document.getElementById('detailLink');
const aboutLink = document.getElementById('aboutLink');
const backBtn = document.getElementById('backBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadCities();
    setupEventListeners();
});

// Load cities on home page
function loadCities() {
    citiesGrid.innerHTML = '';
    
    datosClima.ciudades.forEach(city => {
        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4 col-xl-3';
        card.innerHTML = `
            <div class="card weather-card h-100 border-0 shadow" data-city-id="${city.id}">
                <div class="card-body text-center">
                    <h5 class="card-title">${city.nombre}</h5>
                    <p class="card-text text-muted small">${city.pais}</p>
                    <div class="weather-icon text-primary mb-3">
                        <i class="bi ${city.icono}"></i>
                    </div>
                    <div class="temp-display text-primary">${city.temperatura}°C</div>
                    <p class="card-text text-muted">${city.descripcion}</p>
                    <div class="d-flex justify-content-between text-center small text-muted">
                        <div>
                            <i class="bi bi-droplet"></i>
                            <span>${city.humedad}%</span>
                        </div>
                        <div>
                            <i class="bi bi-wind"></i>
                            <span>${city.velocidadViento} km/h</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        citiesGrid.appendChild(card);
    });
}

// Setup event listeners
function setupEventListeners() {
    // City card clicks
    citiesGrid.addEventListener('click', function(e) {
        const card = e.target.closest('.weather-card');
        if (card) {
            const cityId = parseInt(card.dataset.cityId);
            showCityDetail(cityId);
        }
    });
    
    // Navigation links
    homeLink.addEventListener('click', function(e) {
        e.preventDefault();
        showHome();
    });
    
    aboutLink.addEventListener('click', function(e) {
        e.preventDefault();
        showAbout();
    });
    
    detailLink.addEventListener('click', function(e) {
        e.preventDefault();
        // This will be handled by the back button functionality
    });
    
    backBtn.addEventListener('click', function() {
        showHome();
    });
}

// Show home page
function showHome() {
    homePage.style.display = 'block';
    detailPage.style.display = 'none';
    aboutPage.style.display = 'none';
    
    homeLink.classList.add('active');
    detailLink.classList.remove('active');
    aboutLink.classList.remove('active');
    
    detailLink.style.display = 'none';
}

// Show city detail
function showCityDetail(cityId) {
    const city = datosClima.ciudades.find(c => c.id === cityId);
    if (!city) return;
    
    // Update detail page content
    document.getElementById('cityName').textContent = `${city.nombre}, ${city.pais}`;
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('es-ES', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    document.getElementById('mainWeatherIcon').innerHTML = `<i class="bi ${city.icono}"></i>`;
    document.getElementById('mainTemp').textContent = `${city.temperatura}°C`;
    document.getElementById('weatherDescription').textContent = city.descripcion;
    document.getElementById('humidity').textContent = `${city.humedad}%`;
    document.getElementById('windSpeed').textContent = `${city.velocidadViento} km/h`;
    document.getElementById('feelsLike').textContent = `${city.sensacion}°C`;
    
    // Load weekly forecast
    const weeklyForecast = document.getElementById('weeklyForecast');
    weeklyForecast.innerHTML = '';
    
    // Create a row for the grid
    const forecastRow = document.createElement('div');
    forecastRow.className = 'row g-3';
    
    city.pronostico.forEach((day, index) => {
        const forecastCard = document.createElement('div');
        forecastCard.className = 'col-6 col-md-4 col-lg-3';
        forecastCard.innerHTML = `
            <div class="card border-0 shadow-sm h-100">
                <div class="card-body text-center forecast-day">
                    <h6 class="card-title mb-2">${day.dia}</h6>
                    <div class="weather-icon text-primary mb-2">
                        <i class="bi ${day.icono}"></i>
                    </div>
                    <p class="card-text mb-1 fw-bold">${day.temperatura}°C</p>
                    <p class="card-text small text-muted">${day.descripcion}</p>
                </div>
            </div>
        `;
        forecastRow.appendChild(forecastCard);
    });
    
    weeklyForecast.appendChild(forecastRow);
    
    // Show detail page
    homePage.style.display = 'none';
    detailPage.style.display = 'block';
    aboutPage.style.display = 'none';
    
    homeLink.classList.remove('active');
    detailLink.classList.add('active');
    aboutLink.classList.remove('active');
    
    detailLink.style.display = 'block';
}

// Show about page
function showAbout() {
    homePage.style.display = 'none';
    detailPage.style.display = 'none';
    aboutPage.style.display = 'block';
    
    homeLink.classList.remove('active');
    detailLink.classList.remove('active');
    aboutLink.classList.add('active');
    
    detailLink.style.display = 'none';
}
