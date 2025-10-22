// Moneda global para usar en el renderizado
const CURRENCY_SYMBOL = 'Q';
const SHIPPING_COST = 45.00; // Costo de envío en Quetzales

// --- DATA STORE (Simulación de base de datos) ---
const storeData = {
    products: [
        // Productos de la captura original
        { id: 1, name: 'Calzado de tenis Barricade 13 S', category: 'tenis', subcategory: 'tennis', price: 200, oldPrice: 600, tag: 'Más Vendido', description: 'Controla las pistas.', image: 'https://placehold.co/300x200/cccccc/333333?text=Tenis+Barricade', sizes: ['37', '40'], filter_color: 'BLANCO' },
        { id: 2, name: 'Tenis Adizero Cybersonic', category: 'tenis', subcategory: 'run', price: 700, oldPrice: 900, tag: 'Más Vendido', description: 'Aumenta la velocidad.', image: 'https://placehold.co/300x200/A0FF00/1C3C00?text=Tenis+Adizero', sizes: ['36', '39'], filter_color: 'VERDE' },
        { id: 3, name: 'Consola de Juegos Xbox Series S', category: 'gamers', subcategory: 'consola', price: 390, oldPrice: 500, tag: 'Gamer', description: 'Nueva generación de juegos.', image: 'https://placehold.co/400x300/1f2937/ffffff?text=Consola+Xbox', sizes: ['N/A'], filter_color: 'NEGRO' },
        // PRODUCTOS DE ROPA/TECNOLOGÍA
        { id: 4, name: 'Camiseta de Running Adizero', category: 'ropa', subcategory: 'run', price: 140, oldPrice: 299, tag: 'Oferta', description: 'Camiseta de alto rendimiento.', image: 'https://placehold.co/300x300/F0F0F0/000000?text=Camiseta+Run', sizes: ['S', 'M', 'L'], filter_color: 'BLANCO' },
        { id: 5, name: 'Conjunto Sportswear Azul', category: 'ropa', subcategory: 'training', price: 320, oldPrice: 390, tag: 'Nuevo', description: 'Conjunto deportivo completo.', image: 'https://placehold.co/300x300/1010A0/FFFFFF?text=Conjunto+Azul', sizes: ['M', 'L', 'XL'], filter_color: 'AZUL' },
        { id: 6, name: 'Conjunto Sports Dark', category: 'ropa', subcategory: 'training', price: 320, oldPrice: 450, tag: 'Cool', description: 'Conjunto deportivo oscuro.', image: 'https://placehold.co/300x300/333333/FFFFFF?text=Conjunto+Dark', sizes: ['S', 'M', 'L'], filter_color: 'NEGRO' },
        { id: 7, name: 'iPhone 15 128 GB', category: 'tecnologia', subcategory: 'movil', price: 100, oldPrice: 190, tag: 'Por si acaso', description: 'Lo último en tecnología móvil.', image: 'https://placehold.co/300x300/000000/F0F0F0?text=iPhone+15', sizes: ['N/A'], filter_color: 'NEGRO' },
        { id: 8, name: 'Camiseta Estampada', category: 'ropa', subcategory: 'casual', price: 71, oldPrice: 129.90, tag: 'Popular', description: 'Camiseta casual estampada.', image: 'https://placehold.co/300x300/D0D0D0/333333?text=Camiseta+Casual', sizes: ['S', 'M'], filter_color: 'GRIS' },
        // Productos para el slider de Más Vendidos
        { id: 9, name: 'Laptop Apple 2025 M...', category: 'tecnologia', subcategory: 'laptop', price: 190, oldPrice: 390, tag: 'Más Vendido', description: 'Diseñada para Apple Intellig.', image: 'https://placehold.co/300x200/333333/FFFFFF?text=Laptop+M', sizes: ['N/A'], filter_color: 'NEGRO' },
        { id: 10, name: 'Consola PlayStation 5 Slim', category: 'gamers', subcategory: 'consola', price: 55, oldPrice: 100, tag: 'Más Vendido', description: 'Lo que tienes que saber de.', image: 'https://placehold.co/300x200/006699/FFFFFF?text=PS5+Slim', sizes: ['N/A'], filter_color: 'BLANCO' },
        { id: 11, name: 'Combo Crown Pizza', category: 'restaurante', subcategory: 'pizza', price: 56, oldPrice: 70, tag: 'Más Vendido', description: 'Combo Crown Pizza 2 Ing +.', image: 'https://placehold.co/300x200/FF5733/FFFFFF?text=Pizza', sizes: ['Mediana', 'Grande'], filter_color: 'ROJO' },
        { id: 12, name: 'Hamburguesa Sweet...', category: 'restaurante', subcategory: 'hamburguesa', price: 20000, oldPrice: 25000, tag: 'Más Vendido', description: 'Pan brioche coronado con.', image: 'https://placehold.co/300x200/5A3626/FFFFFF?text=Hamburguesa', sizes: ['Normal'], filter_color: 'MARRON' },
        { id: 13, name: 'Netflix 1 Pantalla Básic..', category: 'streaming', subcategory: 'suscripcion', price: 14000, oldPrice: 16000, tag: 'Más Vendido', description: 'PLAN BÁSICO 1 Pantalla Ult.', image: 'https://placehold.co/300x200/000000/FF0000?text=Netflix', sizes: ['Mensual'], filter_color: 'NEGRO' },
        { id: 14, name: 'Celular SAMSUNG S2...', category: 'tecnologia', subcategory: 'movil', price: 120, oldPrice: 160, tag: 'Tecnología', description: 'Características destacadas.', image: 'https://placehold.co/300x200/0000ff/ffffff?text=Samsung+S2', filter_color: 'AZUL' },
        { id: 15, name: 'Computador Portatil...', category: 'tecnologia', subcategory: 'laptop', price: 60, oldPrice: 80, tag: 'Tecnología', description: 'Características destacadas R.', image: 'https://placehold.co/300x200/808080/ffffff?text=ASUS+Laptop', filter_color: 'GRIS' },
    ],
    cart: [{ productId: 1, quantity: 1, size: '40' }],
    categories: [
        { key: 'todo', name: 'Todo', subcats: ['all'] },
        { key: 'gamers', name: 'GAMERS', subcats: ['consola', 'accesorio', 'laptop'] },
        { key: 'ropa', name: 'ROPA DEPORTIVA', subcats: ['run', 'training', 'casual'] },
        { key: 'tenis', name: 'TENIS', subcats: ['tennis', 'run'] },
        { key: 'tecnologia', name: 'TECNOLOGÍA', subcats: ['movil', 'accesorio', 'laptop'] },
        { key: 'hombre', name: 'HOMBRE', subcats: ['all'] },
        { key: 'mujer', name: 'MUJER', subcats: ['all'] },
        { key: 'restaurante', name: 'RESTAURANT', subcats: ['pizza', 'hamburguesa'] },
        { key: 'streaming', name: 'STREAMING', subcats: ['suscripcion'] },
    ],
    subcategories: {
        all: 'Todo',
        tennis: 'Tennis',
        run: 'Running',
        consola: 'Consolas',
        accesorio: 'Accesorios',
        training: 'Training',
        casual: 'Casual',
        movil: 'Móviles',
        laptop: 'Laptops',
        pizza: 'Pizzas',
        hamburguesa: 'Hamburguesas',
        suscripcion: 'Suscripciones',
    },
    filters: {
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'US 6.5', 'US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10'],
        colors: ['NEGRO', 'BLANCO', 'AZUL', 'ROJO', 'VERDE', 'GRIS', 'PLATEADO', 'SKYBLUE', 'MIDNIGHT'],
    }
};

// --- VARIABLES GLOBALES DE ESTADO ---
let currentPage = 'home';
let currentCategory = 'todo';
let currentSubcategory = 'all';
let currentProductId = null;
let searchKeyword = '';
// Los valores min/max se calculan una sola vez al inicio
const allPrices = storeData.products.map(p => p.price);
let maxFilterPrice = Math.max(...allPrices); 
let minFilterPrice = Math.min(...allPrices); 

// --- REFERENCIAS DOM Y UTILIDADES ---
const SIDE_MENU = document.getElementById('side-menu');
const OVERLAY = document.getElementById('side-menu-overlay');
const MAIN_CONTENT = document.getElementById('main-content');
const ALERT_MODAL = document.getElementById('custom-alert-modal');
const ALERT_CONTENT = document.getElementById('alert-message-content');
const NAV_BUTTONS = document.querySelectorAll('.nav-button');
const CART_COUNT_SPAN = document.getElementById('cart-count');

// Función de formato de moneda (maneja precios grandes para el ejemplo)
function formatCurrency(amount) {
    // Usamos Intl.NumberFormat para manejar la separación de miles y decimales correctamente
    return `${CURRENCY_SYMBOL} ${new Intl.NumberFormat('es-GT', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount)}`;
}

// --- FUNCIONES DE ALERTA Y MENÚ ---
function alertMessage(message) {
    ALERT_CONTENT.textContent = message;
    ALERT_MODAL.classList.remove('hidden');
    setTimeout(() => {
        ALERT_MODAL.querySelector('div').classList.remove('opacity-0', 'scale-95');
        ALERT_MODAL.querySelector('div').classList.add('opacity-100', 'scale-100');
    }, 10);
}

function hideAlertModal() {
    ALERT_MODAL.querySelector('div').classList.remove('opacity-100', 'scale-100');
    ALERT_MODAL.querySelector('div').classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
        ALERT_MODAL.classList.add('hidden');
    }, 300);
}

function openSideMenu() {
    SIDE_MENU.classList.remove('-translate-x-full');
    OVERLAY.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeSideMenu() {
    SIDE_MENU.classList.add('-translate-x-full');
    OVERLAY.classList.add('hidden');
    document.body.style.overflow = '';
}

// --- FUNCIONES DE SLIDER AUTOMÁTICO ---
let sliderInterval = null;
const SLIDE_DURATION = 1000; // 1.0 SEGUNDO para más velocidad

function startSlider(sliderId) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    // Limpiar cualquier intervalo anterior
    if (sliderInterval) {
        clearInterval(sliderInterval);
    }

    sliderInterval = setInterval(() => {
        const itemWidth = slider.querySelector('.slider-item')?.offsetWidth + 16 || slider.offsetWidth; // Ancho de item + gap 1rem = 16px
        
        if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 1) { // -1 para manejar precisión decimal
            // Si llega al final, regresa al inicio sin transición (instantáneo), simulando un loop
            slider.scrollLeft = 0;
            slider.scrollTo({ left: 0, behavior: 'instant' }); // Asegurar el reinicio instantáneo
        } else {
            // Desplaza un paso hacia la derecha con transición suave
            slider.scrollTo({ left: slider.scrollLeft + itemWidth, behavior: 'smooth' });
        }
    }, SLIDE_DURATION);
}

// --- FUNCIONES DE BANNER AUTOMÁTICO ---
let bannerInterval = null;
let currentBannerIndex = 0;
const BANNER_DURATION = 3000; // 3 SEGUNDOS
const TOTAL_BANNERS = 3; // Suponemos 3 banners para la simulación de puntos

function startBannerSlider() {
    const dotContainer = document.getElementById('banner-dots');
    if (!dotContainer) return;

    if (bannerInterval) {
        clearInterval(bannerInterval);
    }

    const updateDots = () => {
        const dots = dotContainer.querySelectorAll('span');
        dots.forEach((dot, index) => {
            if (index === currentBannerIndex) {
                dot.classList.add('opacity-100');
                dot.classList.remove('opacity-50');
            } else {
                dot.classList.remove('opacity-100');
                dot.classList.add('opacity-50');
            }
        });
    };

    updateDots();

    bannerInterval = setInterval(() => {
        currentBannerIndex = (currentBannerIndex + 1) % TOTAL_BANNERS;
        updateDots();
    }, BANNER_DURATION);
}
    
// --- FUNCIONES DE NAVEGACIÓN PRINCIPAL ---
function navigateTo(target, id = null) {
    // Detener ambos sliders al cambiar de vista
    if (sliderInterval) {
        clearInterval(sliderInterval);
    }
    if (bannerInterval) {
        clearInterval(bannerInterval);
    }

    closeSideMenu();
    currentPage = target;
    currentProductId = id;
    
    // Ocultar el botón flotante de WhatsApp en la vista de chat simulado
    const floatButton = document.getElementById('whatsapp-float');
    if (floatButton) {
        floatButton.style.display = target === 'business' ? 'none' : 'flex';
    }

    // Actualizar resaltado de la barra inferior
    NAV_BUTTONS.forEach(btn => {
        const isTarget = btn.getAttribute('data-target') === target && target !== 'detail';
        // También resaltar 'home' o 'products' si la vista actual es 'detail'
        const isDetailHomeOrProducts = target === 'detail' && ['home', 'products'].includes(btn.getAttribute('data-target'));
        
        if (isTarget || isDetailHomeOrProducts) {
            btn.classList.add('text-primary-blue');
            btn.classList.remove('text-gray-500');
        } else {
            btn.classList.remove('text-primary-blue');
            btn.classList.add('text-gray-500');
        }
    });

    // Lógica de reseteo de filtro para asegurar la vista correcta
    if (target === 'home') {
        currentCategory = 'todo';
        currentSubcategory = 'all';
    }
    
    renderContent();
    window.scrollTo(0, 0); // Ir al inicio de la página
}

function renderContent() {
    // Ajustar el padding del main para la vista de chat
    MAIN_CONTENT.classList.toggle('p-3', currentPage !== 'business');
    MAIN_CONTENT.classList.toggle('p-0', currentPage === 'business');

    MAIN_CONTENT.innerHTML = ''; // Limpiar contenido
    
    // Esconder/Mostrar la búsqueda de la cabecera (visible en modo escritorio/catálogo)
    const headerSearch = document.getElementById('header-search-container');
    if (headerSearch) {
        headerSearch.classList.toggle('hidden', currentPage !== 'products');
    }
    
    // Asegurarse de que el input de búsqueda en el header (si existe) esté sincronizado
    const headerSearchInput = document.getElementById('header-search');
    if (headerSearchInput) {
        headerSearchInput.value = searchKeyword;
    }
    
    // Asegurarse de que el input de búsqueda en el filtro (si existe) esté sincronizado
    const filterSearchInput = document.getElementById('search-input');
    if (filterSearchInput) {
        filterSearchInput.value = searchKeyword;
    }

    switch (currentPage) {
        case 'home':
        case 'products':
            renderProductView();
            // El slider y el banner se inician si estamos en la vista de HOME
            if (currentPage === 'home') {
                startSlider('mas-vendido-slider');
                startBannerSlider();
            }
            // Los listeners para los inputs de búsqueda/filtro se añaden en renderProductView() si es necesario
            break;
        case 'cart':
            renderCartView();
            break;
        case 'detail':
            renderProductDetailView(currentProductId);
            break;
        case 'business':
            renderBusinessView(); // Vista de chat simulado
            break;
        default:
            MAIN_CONTENT.innerHTML = '<div class="text-center p-8 text-red-500">Error: Página no encontrada.</div>';
    }
}

// --- FUNCIÓN DE RENDERIZADO DE UN SOLO PRODUCTO (para reutilizar) ---
function renderProductCard(p) {
    const categoryName = storeData.categories.find(c => c.key === p.category)?.name || 'Producto';
    return `
        <div class="bg-white rounded-xl shadow-md overflow-hidden p-3 product-card-grid hover:shadow-lg transition cursor-pointer relative" onclick="navigateTo('detail', ${p.id})">
            <div class="w-full h-48 mb-3 flex-shrink-0 relative">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover rounded-lg">
                <span class="absolute top-2 left-2 px-2 py-0.5 bg-red-sale text-white text-xs font-bold rounded-full">${p.tag}</span>
            </div>
            <div class="flex flex-col flex-grow p-1">
                <h3 class="text-sm font-semibold text-gray-800 line-clamp-2">${p.name}</h3>
                <p class="text-xs text-gray-500 mt-0.5 uppercase">${categoryName}</p>
                <div class="flex items-end mt-2">
                    <span class="text-lg font-bold text-primary-blue mr-2">${formatCurrency(p.price)}</span>
                    <span class="text-xs line-through text-gray-400">${formatCurrency(p.oldPrice)}</span>
                </div>
            </div>
        </div>
    `;
}
    
// Función para manejar el filtro de rango de precios
function handlePriceRangeChange(value) {
    maxFilterPrice = parseInt(value, 10);
    // Para renderizar el cambio en el DOM, debemos volver a llamar a renderContent.
    renderContent();
}

// --- VISTA: Home / Productos (Catálogo/Inicio) ---
function renderProductView() {
    let html = '';

    // 1. Banner Principal (Común a ambas vistas, pero solo visible al inicio)
    if (currentPage === 'home') {
        html += `
            <div class="banner-bg w-full h-48 sm:h-80 rounded-xl mb-6 flex items-end p-4 shadow-xl relative overflow-hidden">
                <div class="absolute inset-0 bg-black opacity-40 rounded-xl"></div>
                <div class="relative z-10 text-white">
                    <h2 class="text-xl sm:text-3xl font-extrabold mb-1">EL FUTURO DEL RENDIMIENTO</h2>
                    <p class="text-sm sm:text-base font-light mb-4">TECNOLOGÍA PARA EL MOVIMIENTO</p>
                    <div class="flex flex-wrap gap-3">
                        <button class="bg-white text-primary-blue text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition" onclick="alertMessage('Navegando a la Nueva Colección.')">NUEVA COLECCIÓN</button>
                        <button class="border-2 border-white bg-transparent text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg hover:bg-white hover:text-primary-blue transition" onclick="alertMessage('Redireccionando a la sección de Blog/Información extendida.')">DESCUBRE MÁS</button>
                    </div>
                </div>
                <div class="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2" id="banner-dots">
                    <span class="w-2 h-2 bg-white rounded-full opacity-100"></span>
                    <span class="w-2 h-2 bg-white rounded-full opacity-50"></span>
                    <span class="w-2 h-2 bg-white rounded-full opacity-50"></span>
                </div>
            </div>
        `;
    } else if (currentPage === 'products') {
         html += `
            <div class="bg-primary-blue text-white p-6 mb-6 rounded-xl shadow-lg lg:h-40 flex flex-col justify-center relative overflow-hidden">
                <div class="flex items-center space-x-2 text-sm font-medium absolute top-4 left-4">
                    <span class="opacity-70 cursor-pointer" onclick="navigateTo('home')">Inicio</span>
                    <span>|</span>
                    <span class="font-bold">Productos</span>
                </div>
                <h1 class="text-3xl font-bold mt-8 lg:mt-0 text-center">Catálogo de Productos</h1>
            </div>
        `;
    }

    // 2. Navegación de Categorías Horizontal (Filtros)
    html += '<div class="flex space-x-3 overflow-x-auto whitespace-nowrap pb-3 mb-4 no-scrollbar">';
    storeData.categories.forEach(cat => {
        const isActive = cat.key === currentCategory;
        html += `<button class="category-btn px-5 py-2 text-sm rounded-full ${isActive ? 'bg-primary-blue text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} flex-shrink-0" data-category="${cat.key}" onclick="filterByCategory('${cat.key}')">${cat.name}</button>`;
    });
    html += '</div>';

    // --- RENDERIZADO CONDICIONAL DE CONTENIDO ---
    
    // VISTA DE INICIO (HOME) - Muestra slider y secciones fijas
    if (currentPage === 'home' && currentCategory === 'todo') { 
        
        const bestSellers = storeData.products.filter(p => p.tag === 'Más Vendido').slice(0, 8); // Limitar items
        
        // 3. SLIDER AUTOMÁTICO DE PRODUCTOS MÁS VENDIDOS
        html += `
            <h3 class="text-xl font-bold text-gray-800 mb-3 mt-4">⭐ Más Vendidos</h3>
            <div id="mas-vendido-slider" class="horizontal-slider no-scrollbar mb-8">
        `;
        bestSellers.forEach(p => {
            html += `<div class="slider-item flex-shrink-0">${renderProductCard(p)}</div>`;
        });
        html += `</div>`;
        
        // 4. SECCIONES FIJAS POR CATEGORÍA
        ['gamers', 'ropa', 'tecnologia'].forEach(catKey => {
            const catData = storeData.categories.find(c => c.key === catKey);
            if (!catData) return;

            const catProducts = storeData.products.filter(p => p.category === catKey).slice(0, 4); 

            if (catProducts.length > 0) {
                html += `
                    <div class="flex justify-between items-center mt-6 mb-3">
                        <h3 class="text-xl font-bold text-gray-800 uppercase">${catData.name}</h3>
                        <button class="text-sm font-semibold text-primary-blue hover:text-secondary-blue" onclick="filterByCategory('${catKey}')">Ver más</button>
                    </div>
                    <div class="product-grid mb-8">
                        ${catProducts.map(renderProductCard).join('')}
                    </div>
                `;
            }
        });
        
    } 
    
    // VISTA DE CATÁLOGO COMPLETO (PRODUCTS) o cuando se selecciona una categoría
    if (currentPage === 'products' || currentCategory !== 'todo') { 
        
        // Si la categoría no es 'todo' y no estamos en 'products', la vista cambia a catálogo completo (pero el HTML ya se renderizó arriba)
        if (currentPage !== 'products') {
            currentPage = 'products';
        }

        // Estructura de layout con barra lateral de filtros (si la vista actual es 'products')
        // En el HTML original esta estructura de layout se re-renderizaba completamente. Para mantener la lógica del original:
        if (currentPage === 'products') {
             
            // Filtrado de Productos
            const filteredProducts = storeData.products.filter(p => {
                const matchesCategory = currentCategory === 'todo' || p.category === currentCategory;
                const matchesSubcategory = currentSubcategory === 'all' || p.subcategory === currentSubcategory;
                const matchesSearch = p.name.toLowerCase().includes(searchKeyword.toLowerCase());
                const matchesPrice = p.price <= maxFilterPrice;
                
                return matchesCategory && matchesSubcategory && matchesSearch && matchesPrice;
            });
            
            // Inyectar el resto del HTML para la vista de catálogo
            html += `
                <div class="lg:flex lg:space-x-6">
                    <div class="lg:w-64 bg-white p-4 rounded-xl shadow-lg mb-6 lg:mb-0 flex-shrink-0">
                        <h3 class="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Filtros</h3>

                        <div class="mb-4">
                            <label for="search-input" class="text-sm font-medium text-gray-700 block mb-1">Buscar...</label>
                            <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                <input type="text" id="search-input" placeholder="Buscar..." value="${searchKeyword}" class="w-full p-2 text-sm focus:outline-none">
                                <svg class="w-5 h-5 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <label for="category-select" class="text-sm font-medium text-gray-700 block mb-1">Categorías</label>
                            <select id="category-select" class="w-full border border-gray-300 p-2 rounded-lg text-sm appearance-none bg-white">
                                ${storeData.categories.map(cat => `<option value="${cat.key}" ${cat.key === currentCategory ? 'selected' : ''}>${cat.name}</option>`).join('')}
                            </select>
                        </div>

                        <div class="mb-4">
                            <label for="item-select" class="text-sm font-medium text-gray-700 block mb-1">Items (Tallas/Colores)</label>
                            <select id="item-select" class="w-full border border-gray-300 p-2 rounded-lg text-sm appearance-none bg-white" onchange="alertMessage('Filtro aplicado para: ' + this.value)">
                                ${storeData.filters.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                                <optgroup label="COLORES">
                                    ${storeData.filters.colors.map(color => `<option value="${color}">${color}</option>`).join('')}
                                </optgroup>
                            </select>
                        </div>

                        <div class="mb-4 pt-4 border-t">
                            <label class="text-sm font-medium text-gray-700 block mb-2">Rango de Precio</label>
                            <div class="text-lg font-bold text-primary-blue mb-2" id="price-range-value">${formatCurrency(maxFilterPrice)}</div>
                            
                            <input type="range" id="price-range-input" min="${minFilterPrice}" max="${Math.max(...allPrices)}" value="${maxFilterPrice}" 
                                   class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg">
                                   
                            <div class="flex justify-between text-xs text-gray-500 mt-1">
                                <span>${formatCurrency(minFilterPrice)}</span>
                                <span>${formatCurrency(Math.max(...allPrices))}</span>
                            </div>
                        </div>
                    </div>

                    <div class="lg:flex-1">
                        
                        <div class="flex border-b border-gray-200 mb-4 overflow-x-auto whitespace-nowrap no-scrollbar" id="subcategory-tabs">
                            </div>
                        
                        <div class="product-grid product-grid-catalog" id="product-list-container">
                            ${filteredProducts.map(renderProductCard).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    // Renderizar el HTML al contenedor principal
    MAIN_CONTENT.innerHTML = html;
    
    // LÓGICA POST-RENDERIZADO (Solo para la vista 'products')
    if (currentPage === 'products') {
        
        // 4.1. Agregar event listeners para filtros
        document.getElementById('search-input')?.addEventListener('input', (e) => {
            searchKeyword = e.target.value;
            // Sincronizar el campo de búsqueda del header
            document.getElementById('header-search').value = searchKeyword;
            renderContent();
        });
        document.getElementById('header-search')?.addEventListener('input', (e) => {
            searchKeyword = e.target.value;
            // Sincronizar el campo de búsqueda del filtro lateral
            document.getElementById('search-input').value = searchKeyword;
            renderContent();
        });
        document.getElementById('category-select')?.addEventListener('change', (e) => {
            filterByCategory(e.target.value);
        });
        document.getElementById('price-range-input')?.addEventListener('input', (e) => {
            handlePriceRangeChange(e.target.value);
        });

        // 4.2. Inyectar Subcategorías
        const activeCat = storeData.categories.find(c => c.key === currentCategory);
        const subcategoryTabs = document.getElementById('subcategory-tabs');

        if (subcategoryTabs && activeCat && activeCat.subcats) {
            subcategoryTabs.innerHTML = activeCat.subcats.map(subcatKey => {
                const subcatName = storeData.subcategories[subcatKey] || subcatKey.toUpperCase();
                const isActive = subcatKey === currentSubcategory;
                return `<button class="subcat-btn px-4 py-2 text-sm font-medium border-b-2 ${isActive ? 'border-primary-blue text-primary-blue font-semibold' : 'border-transparent text-gray-500 hover:text-primary-blue'}" data-subcat="${subcatKey}" onclick="selectSubcategory('${subcatKey}')">${subcatName}</button>`;
            }).join('');
        }
    }
}

// --- VISTA: Carrito de Compras ---
function renderCartView() {
    const items = storeData.cart;
    const cartProductDetails = items.map(item => ({
        ...item,
        product: storeData.products.find(p => p.id === item.productId)
    })).filter(item => item.product); // Filtra productos no encontrados
    
    const subtotal = cartProductDetails.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    let html = `
        <div class="p-3">
            <h2 class="text-2xl font-bold text-primary-blue mb-6 border-b pb-2">Tu Carrito de Compras (${items.length} artículos)</h2>
            <div class="space-y-4 mb-8">
    `;

    if (items.length === 0) {
        html += '<div class="text-center p-10 bg-white rounded-xl shadow-md"><p class="text-gray-500">Tu carrito está vacío.</p><button class="mt-4 bg-primary-blue text-white font-semibold py-2 px-4 rounded-xl hover:bg-secondary-blue transition" onclick="navigateTo(\'home\')">Explorar Productos</button></div>';
    } else {
        cartProductDetails.forEach((item, index) => {
            html += `
                <div class="flex bg-white rounded-xl shadow-md p-4 items-center">
                    <img src="${item.product.image}" alt="${item.product.name}" class="w-16 h-16 object-cover rounded-lg mr-4 flex-shrink-0">
                    <div class="flex-grow">
                        <h3 class="font-semibold text-gray-800">${item.product.name}</h3>
                        <p class="text-sm text-gray-500">Talla: ${item.size} | Cantidad: ${item.quantity}</p>
                        <p class="text-lg font-bold text-primary-blue">${formatCurrency(item.product.price * item.quantity)}</p>
                    </div>
                    <div class="flex flex-col items-end space-y-2 flex-shrink-0">
                        <button class="text-red-500 hover:text-red-700 text-sm" onclick="removeFromCart(${index})">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                        <div class="flex items-center space-x-1 border rounded-lg">
                            <button class="px-2 py-0.5 text-lg text-gray-600" onclick="updateCartQuantity(${index}, -1)">-</button>
                            <span class="text-sm">${item.quantity}</span>
                            <button class="px-2 py-0.5 text-lg text-gray-600" onclick="updateCartQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                </div>
            `;
        });

        html += `
            </div>
            <div class="bg-white rounded-xl shadow-md p-4 border-t-4 border-primary-blue">
                <div class="flex justify-between font-semibold text-gray-700">
                    <span>Subtotal:</span>
                    <span>${formatCurrency(subtotal)}</span>
                </div>
                <div class="flex justify-between font-semibold text-gray-700 mt-1">
                    <span>Envío:</span>
                    <span>${formatCurrency(SHIPPING_COST)}</span>
                </div>
                <div class="flex justify-between text-xl font-bold text-primary-blue mt-4 pt-2 border-t">
                    <span>Total:</span>
                    <span>${formatCurrency(subtotal + SHIPPING_COST)}</span>
                </div>
                <button class="w-full mt-4 bg-whatsapp-green text-white font-bold py-3 rounded-xl hover:bg-green-600 transition flex items-center justify-center space-x-2" onclick="alertMessage('¡Procesando pedido y enviando a WhatsApp!')">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.407 0 0 5.407 0 12.031c0 2.224.621 4.312 1.834 6.113L0.267 23.363l6.556-1.742c1.789 0.976 3.821 1.51 5.208 1.51 6.624 0 12.031-5.407 12.031-12.031S18.655 0 12.031 0zM12.031 22.253c-1.411 0-2.822-0.344-4.04-1.002l-0.288-0.169l-3.003 0.797l0.806-3.09l-0.201-0.311c-0.675-1.045-1.036-2.264-1.036-3.578c0-5.597 4.545-10.142 10.142-10.142c5.597 0 10.142 4.545 10.142 10.142S17.628 22.253 12.031 22.253zM17.625 14.881c-0.309-0.155-1.834-0.902-2.118-1.002c-0.284-0.101-0.491-0.155-0.701 0.155c-0.211 0.309-0.806 1.002-0.988 1.205c-0.183 0.201-0.37 0.222-0.681 0.082c-0.313-0.14-1.328-0.489-2.527-1.554c-0.93-0.819-1.559-1.834-1.742-2.144c-0.183-0.309-0.019-0.478 0.136-0.633c0.147-0.155 0.309-0.39 0.463-0.587c0.155-0.199 0.201-0.334 0.309-0.556c0.109-0.222 0.054-0.415-0.031-0.587c-0.086-0.173-0.701-1.685-0.963-2.316c-0.259-0.631-0.521-0.547-0.718-0.559c-0.188-0.013-0.407-0.013-0.627-0.013c-0.219 0-0.573 0.082-0.865 0.407c-0.29 0.324-1.109 1.08-1.109 2.624c0 1.545 1.137 3.047 1.292 3.25c0.155 0.201 2.22 3.4 5.394 4.706c0.806 0.334 1.442 0.536 1.93 0.686c0.849 0.259 1.621 0.222 2.235 0.136c0.675-0.098 1.834-0.749 2.083-1.472c0.247-0.722 0.247-1.341 0.173-1.474C18.17 15.064 17.935 15.033 17.625 14.881z"/></svg>
                    <span>Comprar por WhatsApp</span>
                </button>
            </div>
            `;
    }

    MAIN_CONTENT.innerHTML = html;
}

function renderProductDetailView(id) {
    const product = storeData.products.find(p => p.id === id);
    if (!product) {
        MAIN_CONTENT.innerHTML = '<div class="text-center p-8 text-red-500">Producto no encontrado.</div>';
        return;
    }

    // Simulación del estado de selección de talla y cantidad
    let selectedSize = product.sizes[0];
    let quantity = 1;

    const updateDetailView = () => {
        const sizeOptionsContainer = document.getElementById('size-options');
        const quantitySpan = document.getElementById('detail-quantity');
        
        // Re-renderizar botones de talla para actualizar la clase activa
        if (sizeOptionsContainer) {
            sizeOptionsContainer.innerHTML = product.sizes.map(size => {
                const isActive = size === selectedSize;
                return `<button class="size-option px-4 py-2 text-sm border-2 rounded-lg font-semibold transition ${isActive ? 'bg-primary-blue text-white border-primary-blue' : 'bg-white text-gray-700 border-gray-300'}" data-size="${size}" onclick="setSize('${size}')">${size}</button>`;
            }).join('');
        }
        
        if (quantitySpan) quantitySpan.textContent = quantity;
    };

    // Funciones locales que deben ser accesibles globalmente (exportadas al final)
    window.setSize = (size) => {
        selectedSize = size;
        updateDetailView();
    };

    window.setQuantity = (delta) => {
        quantity = Math.max(1, quantity + delta);
        updateDetailView();
    };

    window.addToCart = () => {
        const existingItemIndex = storeData.cart.findIndex(item => item.productId === product.id && item.size === selectedSize);

        if (existingItemIndex > -1) {
            storeData.cart[existingItemIndex].quantity += quantity;
        } else {
            storeData.cart.push({ productId: product.id, quantity: quantity, size: selectedSize });
        }
        updateCartBadge();
        alertMessage(`¡${quantity} unidad(es) de ${product.name} (Talla: ${selectedSize}) añadidas al carrito!`);
    };

    // RENDERIZADO HTML
    let html = `
        <div class="p-3">
            <button class="text-primary-blue font-semibold mb-4 flex items-center" onclick="navigateTo('products')">
                <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Volver al Catálogo
            </button>

            <div class="bg-white rounded-xl shadow-2xl p-4 md:p-8 lg:flex lg:space-x-8">
                <div class="lg:w-1/2">
                    <img src="${product.image.replace('300x200', '600x400')}" alt="${product.name}" class="w-full h-auto object-cover rounded-xl mb-6 shadow-lg">
                    <div class="flex space-x-3 overflow-x-auto no-scrollbar pb-3">
                        <img src="${product.image}" class="w-16 h-16 rounded-lg object-cover border-2 border-primary-blue cursor-pointer">
                        <img src="${product.image.replace('300x200', '100x100').replace('333333', '999999')}" class="w-16 h-16 rounded-lg object-cover border-2 border-gray-200 cursor-pointer">
                        <img src="${product.image.replace('300x200', '100x100').replace('333333', '111111')}" class="w-16 h-16 rounded-lg object-cover border-2 border-gray-200 cursor-pointer">
                    </div>
                </div>

                <div class="lg:w-1/2 mt-6 lg:mt-0">
                    <h1 class="text-3xl font-extrabold text-gray-900">${product.name}</h1>
                    <p class="text-base text-gray-600 mt-2">${product.description}</p>
                    <span class="inline-block mt-3 px-3 py-1 bg-primary-blue text-white text-sm font-bold rounded-full">${product.tag}</span>

                    <div class="flex items-center space-x-3 mt-4">
                        <span class="text-4xl font-bold text-red-sale">${formatCurrency(product.price)}</span>
                        <span class="text-xl line-through text-gray-400">${formatCurrency(product.oldPrice)}</span>
                        <span class="text-sm font-semibold text-red-sale ml-4">(-${Math.round((product.oldPrice - product.price) / product.oldPrice * 100)}% OFF)</span>
                    </div>

                    <div class="mt-6">
                        <p class="font-semibold text-gray-800 mb-2">Selecciona Talla:</p>
                        <div id="size-options" class="flex flex-wrap gap-2">
                            </div>
                        <p class="text-xs text-gray-500 mt-2">Guía de Tallas <span class="text-primary-blue underline cursor-pointer">aquí</span>.</p>
                    </div>

                    <div class="mt-8 flex flex-col space-y-4">
                        <div class="flex items-center space-x-3">
                            <p class="font-semibold text-gray-800">Cantidad:</p>
                            <div class="flex items-center border rounded-xl overflow-hidden">
                                <button id="qty-minus" class="bg-primary-blue text-white w-8 h-8 flex items-center justify-center text-xl font-bold" onclick="setQuantity(-1)">-</button>
                                <span id="detail-quantity" class="w-12 text-center font-semibold text-lg">1</span>
                                <button id="qty-plus" class="bg-primary-blue text-white w-8 h-8 flex items-center justify-center text-xl font-bold" onclick="setQuantity(1)">+</button>
                            </div>
                        </div>
                        <div class="flex flex-col sm:flex-row gap-3">
                            <button id="add-to-cart-btn" class="flex-1 bg-primary-blue text-white font-bold py-3 rounded-xl hover:bg-secondary-blue transition shadow-lg flex items-center justify-center space-x-2" onclick="addToCart()">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                <span>Agregar</span>
                            </button>
                            <a href="https://wa.me/XXXXXXXXXX" target="_blank" class="flex-1 bg-whatsapp-green text-white font-bold py-3 rounded-xl hover:bg-green-600 transition shadow-lg flex items-center justify-center space-x-2">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.407 0 0 5.407 0 12.031c0 2.224.621 4.312 1.834 6.113L0.267 23.363l6.556-1.742c1.789 0.976 3.821 1.51 5.208 1.51 6.624 0 12.031-5.407 12.031-12.031S18.655 0 12.031 0zM12.031 22.253c-1.411 0-2.822-0.344-4.04-1.002l-0.288-0.169l-3.003 0.797l0.806-3.09l-0.201-0.311c-0.675-1.045-1.036-2.264-1.036-3.578c0-5.597 4.545-10.142 10.142-10.142c5.597 0 10.142 4.545 10.142 10.142S17.628 22.253 12.031 22.253zM17.625 14.881c-0.309-0.155-1.834-0.902-2.118-1.002c-0.284-0.101-0.491-0.155-0.701 0.155c-0.211 0.309-0.806 1.002-0.988 1.205c-0.183 0.201-0.37 0.222-0.681 0.082c-0.313-0.14-1.328-0.489-2.527-1.554c-0.93-0.819-1.559-1.834-1.742-2.144c-0.183-0.309-0.019-0.478 0.136-0.633c0.147-0.155 0.309-0.39 0.463-0.587c0.155-0.199 0.201-0.334 0.309-0.556c0.109-0.222 0.054-0.415-0.031-0.587c-0.086-0.173-0.701-1.685-0.963-2.316c-0.259-0.631-0.521-0.547-0.718-0.559c-0.188-0.013-0.407-0.013-0.627-0.013c-0.219 0-0.573 0.082-0.865 0.407c-0.29 0.324-1.109 1.08-1.109 2.624c0 1.545 1.137 3.047 1.292 3.25c0.155 0.201 2.22 3.4 5.394 4.706c0.806 0.334 1.442 0.536 1.93 0.686c0.849 0.259 1.621 0.222 2.235 0.136c0.675-0.098 1.834-0.749 2.083-1.472c0.247-0.722 0.247-1.341 0.173-1.474C18.17 15.064 17.935 15.033 17.625 14.881z"/></svg>
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `;

    MAIN_CONTENT.innerHTML = html;

    // Inicializar la vista de detalles (para renderizar botones de talla y cantidad)
    updateDetailView();
}

function renderBusinessView() {
    // Estructura que simula la interfaz de chat de WhatsApp
    const html = `
        <div id="chat-container" class="w-full h-full flex flex-col pt-4 pb-4 bg-chat-bg">
            <div class="flex-grow overflow-y-auto p-4 space-y-4">
                <div class="flex justify-start">
                    <div class="bg-message-light p-3 rounded-xl max-w-xs shadow-md">
                        <p class="text-sm font-semibold text-primary-blue mb-1">Tienda Catálogo</p>
                        <p class="text-gray-800">Hola, ¿en qué podemos ayudarte? 👋</p>
                    </div>
                </div>

                <div class="flex justify-start">
                    <div class="bg-gray-200 p-3 rounded-xl max-w-xs shadow-md border-l-4 border-gray-400">
                        <p class="text-gray-600 italic">¡Hola! Estoy interesado en...</p>
                        <p class="text-xs mt-1 text-gray-500">Haz clic en 'Enviar Mensaje' para continuar en WhatsApp.</p>
                    </div>
                </div>
            </div>

            <div class="w-full p-4 bg-white shadow-inner flex items-center justify-center">
                <button class="w-full bg-whatsapp-green text-white font-bold py-3 rounded-full hover:bg-green-600 transition shadow-lg flex items-center justify-center space-x-2" onclick="window.open('https://wa.me/XXXXXXXXXX', '_blank'); alertMessage('Abriendo WhatsApp para enviar mensaje.')">
                    <span>Enviar Mensaje</span>
                    <svg class="w-5 h-5 ml-2 transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </button>
            </div>
        </div>
    `;
    MAIN_CONTENT.innerHTML = html;
}

// --- MANEJO DE ESTADO Y FILTROS ---

function filterByCategory(category) {
    
    // 1. Si estamos en 'home' y el usuario selecciona cualquier categoría que no sea 'todo', 
    // navegamos a la vista de 'products' (catálogo completo) y aplicamos el filtro.
    if (currentPage === 'home' && category !== 'todo') {
            currentPage = 'products';
    }
    
    currentCategory = category;
    
    // Si la categoría es 'todo', la subcategoría es 'all'.
    if (category === 'todo') {
        currentSubcategory = 'all';
    } else {
        // Para cualquier otra categoría, establecemos la primera subcategoría como activa.
        const activeCat = storeData.categories.find(c => c.key === category);
        currentSubcategory = activeCat && activeCat.subcats.includes('all') ? 'all' : (activeCat.subcats[0] || 'all');
    }

    renderContent();
}

function selectSubcategory(subcat) {
    currentSubcategory = subcat;
    renderContent();
}

// --- MANEJO DEL CARRITO ---
function updateCartBadge() {
    const totalItems = storeData.cart.reduce((sum, item) => sum + item.quantity, 0);
    CART_COUNT_SPAN.textContent = totalItems;
    CART_COUNT_SPAN.style.display = totalItems > 0 ? 'flex' : 'none';
}

function removeFromCart(index) {
    storeData.cart.splice(index, 1);
    updateCartBadge();
    renderContent();
    alertMessage('Artículo eliminado del carrito.');
}

function updateCartQuantity(index, delta) {
    const item = storeData.cart[index];
    item.quantity = Math.max(1, item.quantity + delta);
    updateCartBadge();
    renderContent();
}


// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('menu-button').addEventListener('click', openSideMenu);
    document.getElementById('side-menu-overlay').addEventListener('click', closeSideMenu);
    document.getElementById('search-button').addEventListener('click', () => alertMessage('Abriendo campo de búsqueda.'));
    document.getElementById('favorites-button').addEventListener('click', () => alertMessage('Accediendo a la lista de Favoritos.'));

    NAV_BUTTONS.forEach(button => {
        button.addEventListener('click', () => {
            navigateTo(button.getAttribute('data-target'));
        });
    });

    // Listener para la barra de búsqueda del encabezado (solo para sincronizar la variable global)
    document.getElementById('header-search')?.addEventListener('input', (e) => {
        searchKeyword = e.target.value;
        // Si estamos en la vista de productos, re-renderiza con el nuevo filtro
        if (currentPage === 'products') {
             // Sincronizar el campo de búsqueda del filtro lateral
            document.getElementById('search-input').value = searchKeyword;
            renderContent();
        }
    });


    updateCartBadge();
    navigateTo('home');
});

// Exportar funciones globales para el DOM (necesario ya que están en un archivo separado)
window.navigateTo = navigateTo;
window.filterByCategory = filterByCategory;
window.selectSubcategory = selectSubcategory;
window.alertMessage = alertMessage;
window.hideAlertModal = hideAlertModal;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.closeSideMenu = closeSideMenu;
window.openSideMenu = openSideMenu;
window.startSlider = startSlider; 
window.startBannerSlider = startBannerSlider; 
window.handlePriceRangeChange = handlePriceRangeChange;