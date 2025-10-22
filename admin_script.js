// Variables globales para los gráficos
let salesChartInstance;
let productsChartInstance;
const primaryColor = '#2563EB'; // Blue-600
const accentColor = '#EC4899'; // Pink-500

// --- Data de ejemplo para el gráfico de Ventas ---
const salesData = {
    day: {
        labels: ['29/8/2025', '30/8/2025'],
        data: [30000, 2000] // Simula la caída de la imagen
    },
    week: {
        labels: ['Semana 40', 'Semana 41', 'Semana 42', 'Semana 43', 'Semana 44'],
        data: [31000, 31000, 31000, 31000, 31000] // Simula la línea recta
    },
    month: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        data: [25000, 28000, 26000, 32000, 30000, 35000]
    }
};

// --- Configuración inicial del gráfico de Ventas (Area/Line Chart) ---
function createSalesChart(type) {
    const dataSet = salesData[type];
    const ctx = document.getElementById('salesChart').getContext('2d');

    // Gradiente para el área sombreada
    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, 'rgba(236, 72, 153, 0.5)'); // Rosa fuerte (Accent Pink)
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.0)'); // Transparente

    if (salesChartInstance) {
        salesChartInstance.destroy();
    }

    salesChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dataSet.labels,
            datasets: [{
                label: 'Ventas por ' + type.charAt(0).toUpperCase() + type.slice(1),
                data: dataSet.data,
                backgroundColor: gradient,
                borderColor: accentColor,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: accentColor,
                fill: true, // Esto crea el área sombreada
                tension: 0.2 // Suaviza la línea
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        boxWidth: 10,
                        usePointStyle: true,
                    }
                },
                tooltip: {
                   mode: 'index',
                   intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 40000,
                    ticks: {
                        callback: function(value, index, values) {
                            return value.toLocaleString('es-CO'); // Formato de miles
                        }
                    },
                    grid: {
                        color: '#e5e7eb' // Color de las líneas de la cuadrícula
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// --- Función para cambiar las pestañas (tabs) del gráfico de Ventas ---
function switchChart(type) {
    // 1. Actualizar el estado de la línea azul de las pestañas
    document.querySelectorAll('#tab-day, #tab-week, #tab-month').forEach(tab => {
        tab.classList.remove('tab-line-active');
        tab.classList.remove('text-gray-700');
        tab.classList.add('text-gray-500');
    });

    const activeTab = document.getElementById('tab-' + type);
    activeTab.classList.add('tab-line-active');
    activeTab.classList.add('text-gray-700');
    activeTab.classList.remove('text-gray-500');

    // 2. Redibujar el gráfico con la nueva data
    createSalesChart(type);
}

// --- Configuración del gráfico de Productos más Vendidos (Polar Area Chart) ---
function createProductsChart() {
    const ctx = document.getElementById('productsChart').getContext('2d');

    const data = {
        labels: ['Producto A', 'Producto B', 'Producto C'],
        datasets: [{
            label: 'Cantidad Vendida',
            data: [8, 7, 4], // Datos simulados para la forma de la imagen
            backgroundColor: [
                'rgba(236, 72, 153, 0.7)', // Pink-500 con transparencia
                'rgba(248, 113, 133, 0.7)', // Red-400 con transparencia
                'rgba(190, 18, 60, 0.7)' // Pink-800 con transparencia
            ],
            borderColor: accentColor,
            borderWidth: 1
        }]
    };

    productsChartInstance = new Chart(ctx, {
        type: 'polarArea',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // La leyenda se muestra fuera del gráfico en el HTML
                },
                tooltip: {
                    callbacks: {
                        label: function(tooltipItem) {
                            return tooltipItem.label + ': ' + tooltipItem.raw;
                        }
                    }
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: true,
                        color: '#e5e7eb'
                    },
                    grid: {
                        color: '#e5e7eb'
                    },
                    pointLabels: {
                        display: false
                    },
                    ticks: {
                        stepSize: 1,
                        max: 8,
                        backdropColor: 'rgba(255, 255, 255, 0.8)'
                    }
                }
            }
        }
    });
}

// --- Lógica del Sidebar y Dropdown ---
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const tiendaDropdownToggle = document.getElementById('tienda-dropdown-toggle');
    const tiendaDropdown = document.getElementById('tienda-dropdown');
    const sidebarToggleMobile = document.getElementById('sidebar-toggle-mobile'); // Botón de menú hamburguesa
    const menuToggleBtn = document.querySelector('.menu-toggle-btn'); // Botón de menú en el sidebar

    // Función para activar/desactivar el modo expandido del sidebar (para pantallas grandes)
    function toggleSidebarExpand(isExpanded) {
        if (window.innerWidth >= 1024) { // Solo en desktop/lg screens
            if (isExpanded) {
                mainContent.classList.remove('ml-16');
                mainContent.classList.add('ml-64');
            } else {
                mainContent.classList.remove('ml-64');
                mainContent.classList.add('ml-16');
            }
        }
    }

    // Expandir sidebar al pasar el ratón
    if (window.innerWidth >= 1024) { // Solo activar hover para desktop
        sidebar.addEventListener('mouseenter', () => toggleSidebarExpand(true));
        sidebar.addEventListener('mouseleave', () => toggleSidebarExpand(false));
    }

    // Manejo del dropdown "Tienda"
    tiendaDropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        tiendaDropdown.classList.toggle('hidden');
        tiendaDropdown.classList.toggle('active');
        const chevron = tiendaDropdownToggle.querySelector('.chevron-icon');
        if (chevron) {
            chevron.classList.toggle('rotate-180'); // Opcional: rotar el icono de chevron
        }
    });

    // Manejo de la navegación móvil (hamburguesa)
    sidebarToggleMobile.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        // Opcional: para un overlay
        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden'; // Evita scroll en el body
        } else {
            document.body.style.overflow = '';
        }
    });

    // Cerrar sidebar móvil al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 1024 && sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !sidebarToggleMobile.contains(e.target)) {
                sidebar.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // Cierra el sidebar móvil si la ventana se redimensiona a desktop mientras está abierto
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            document.body.style.overflow = '';
            toggleSidebarExpand(false); // Asegura que el main-content se ajuste
        }
    });

    // Activar item de sidebar (ejemplo simple)
    sidebarItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // e.preventDefault(); // Descomenta si no quieres que los enlaces naveguen
            sidebarItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // --- Inicialización al cargar la página ---
    createSalesChart('day');
    createProductsChart();
    console.log("Dashboard cargado. Gráficos y Sidebar inicializados.");
});