// Course Schedule Data
const scheduleData = [
    {
        semana: 1,
        dia: 'Martes',
        fecha: '21/04/2026',
        curso: 'Excel Intermedio y Avanzado',
        tema: 'Funciones Avanzadas y Tablas Dinámicas',
        actividades: 'Apertura del aula virtual, publicación de materiales, foro de presentación. "Diagnostico de dudas en Excel" (7:00 A.M - 8:00 A.M).',
        entregables: 'Foro de presentación y Ejercicio 1',
        profesor: 'Francisco Arrieta y Mario Durango',
        categoria: 'excel'
    },
    {
        semana: 1,
        dia: 'Miércoles',
        fecha: '22/04/2026',
        curso: 'Power BI',
        tema: 'Introducción a Power BI y Conexión de Datos',
        actividades: 'Publicación de materiales, actividades prácticas. "Primeros pasos en Power BI" (7:00 A.M - 8:00 A.M).',
        entregables: 'Ejercicio 1: Conexión y transformación de datos',
        profesor: 'Juan Muskus',
        categoria: 'powerbi'
    },
    {
        semana: 1,
        dia: 'Jueves',
        fecha: '23/04/2026',
        curso: 'Office 365',
        tema: 'Introducción a Office 365 y Seguridad de la Información',
        actividades: 'Publicación de materiales, actividades prácticas. "Introducción al Programa y Herramientas" (7:00 A.M - 8:00 A.M).',
        entregables: 'Tarea 1: Colaboración en documentos',
        profesor: 'Iván Mejía',
        categoria: 'office365'
    },
    {
        semana: 1,
        dia: 'Viernes',
        fecha: '24/04/2026',
        curso: 'Curso de Fotografía',
        tema: 'Fundamentos de la Fotografía: Luz y Composición',
        actividades: 'Publicación de materiales, actividades prácticas. "Principios básicos de fotografía" (7:00 A.M - 8:00 A.M).',
        entregables: 'Ejercicio 1: Generación de contenido audiovisual',
        profesor: 'Luis Ferley Bader Arcia',
        categoria: 'fotografia'
    },
    {
        semana: 2,
        dia: 'Lunes',
        fecha: '27/04/2026',
        curso: 'Excel Intermedio y Avanzado',
        tema: 'Análisis de Datos con Excel: Gráficos y Herramientas',
        actividades: 'Publicación de materiales, actividades prácticas.',
        entregables: 'Ejercicio 2: Análisis de datos y gráficos',
        profesor: 'Francisco Arrieta y Mario Durango',
        categoria: 'excel'
    },
    {
        semana: 2,
        dia: 'Martes',
        fecha: '28/04/2026',
        curso: 'Power BI',
        tema: 'Modelado de Datos y Creación de Relaciones',
        actividades: 'Publicación de materiales, actividades prácticas.',
        entregables: 'Ejercicio 2: Modelado de datos',
        profesor: 'Juan Muskus',
        categoria: 'powerbi'
    },
    {
        semana: 2,
        dia: 'Miércoles',
        fecha: '29/04/2026',
        curso: 'Office 365',
        tema: 'Gestión de Documentos con OneDrive y SharePoint',
        actividades: 'Publicación de materiales, actividades prácticas.',
        entregables: 'Tarea 2: Configuración de Teams y Outlook',
        profesor: 'Iván Mejía',
        categoria: 'office365'
    },
    {
        semana: 2,
        dia: 'Jueves',
        fecha: '30/04/2026',
        curso: 'Curso de Fotografía',
        tema: 'Técnicas de Exposición y Enfoque',
        actividades: 'Publicación de materiales, actividades prácticas.',
        entregables: 'Ejercicio 2: Control de exposición',
        profesor: 'Luis Ferley Bader Arcia',
        categoria: 'fotografia'
    },
    {
        semana: 3,
        dia: 'Martes',
        fecha: '05/05/2026',
        curso: 'Excel Intermedio y Avanzado',
        tema: 'Automatización con Macros y VBA (Introducción)',
        actividades: 'Publicación de materiales, actividades prácticas. Sesión sincrónica opcional: "Introducción a Macros"',
        entregables: 'Tarea 3: Creación de Macro simple',
        profesor: 'Francisco Arrieta y Mario Durango',
        categoria: 'excel'
    },
    {
        semana: 3,
        dia: 'Miércoles',
        fecha: '06/05/2026',
        curso: 'Power BI',
        tema: 'Visualizaciones Interactivas y DAX (Introducción)',
        actividades: 'Publicación de materiales, actividades prácticas. Sesión sincrónica opcional: "Creación de Dashboards"',
        entregables: 'Tarea 3: Creación de informe interactivo',
        profesor: 'Juan Muskus',
        categoria: 'powerbi'
    },
    {
        semana: 3,
        dia: 'Jueves',
        fecha: '07/05/2026',
        curso: 'Office 365',
        tema: 'Comunicación y Colaboración con Teams y Outlook',
        actividades: 'Publicación de materiales, actividades prácticas. Sesión sincrónica opcional: "Uso eficiente de Teams"',
        entregables: 'Tarea 3: Configuración de Teams y Outlook',
        profesor: 'Iván Mejía',
        categoria: 'office365'
    },
    {
        semana: 3,
        dia: 'Viernes',
        fecha: '08/05/2026',
        curso: 'Curso de Fotografía',
        tema: 'Edición Básica de Imágenes y Flujo de Trabajo',
        actividades: 'Publicación de materiales, actividades prácticas. Sesión sincrónica opcional: "Retoque fotográfico"',
        entregables: 'Tarea 3: Edición de imágenes',
        profesor: 'Luis Ferley Bader Arcia',
        categoria: 'fotografia'
    },
    {
        semana: 4,
        dia: 'Martes',
        fecha: '12/05/2026',
        curso: 'Excel Intermedio y Avanzado',
        tema: 'Consolidación de Datos y Auditoría de Fórmulas',
        actividades: 'Publicación de materiales, evaluación final del curso.',
        entregables: 'Evaluación final Excel',
        profesor: 'Francisco Arrieta y Mario Durango',
        categoria: 'excel'
    },
    {
        semana: 4,
        dia: 'Miércoles',
        fecha: '13/05/2026',
        curso: 'Power BI',
        tema: 'Publicación y Compartición de Informes',
        actividades: 'Publicación de materiales, evaluación final del curso.',
        entregables: 'Evaluación final Power BI',
        profesor: 'Juan Muskus',
        categoria: 'powerbi'
    },
    {
        semana: 4,
        dia: 'Jueves',
        fecha: '14/05/2026',
        curso: 'Office 365',
        tema: 'Protección de Datos y Cumplimiento en Office 365',
        actividades: 'Publicación de materiales, evaluación final del curso.',
        entregables: 'Evaluación final Office 365',
        profesor: 'Iván Mejía',
        categoria: 'office365'
    },
    {
        semana: 4,
        dia: 'Viernes',
        fecha: '15/05/2026',
        curso: 'Curso de Fotografía',
        tema: 'Proyecto Final y Portafolio',
        actividades: 'Publicación de materiales, entrega del proyecto final.',
        entregables: 'Proyecto Final Curso de Fotografía',
        profesor: 'Luis Ferley Bader Arcia',
        categoria: 'fotografia'
    }
];

// DOM Elements
const scheduleBody = document.getElementById('scheduleBody');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const courseCards = document.querySelectorAll('.course-card');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderScheduleTable(scheduleData);
    setupEventListeners();
    setupSmoothScrolling();
    setupHeaderScroll();
    animateOnScroll();
});

// Render schedule table
function renderScheduleTable(data) {
    scheduleBody.innerHTML = '';
    
    data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.className = `schedule-row ${item.categoria}`;
        row.innerHTML = `
            <td><span class="course-tag course-${item.categoria}">Semana ${item.semana}</span></td>
            <td>${item.dia}</td>
            <td>${item.fecha}</td>
            <td>
                <strong>${item.curso}</strong><br>
                <small class="text-muted">${item.tema}</small>
            </td>
            <td>${item.actividades}</td>
            <td>${item.entregables}</td>
            <td>${item.profesor}</td>
        `;
        
        // Add animation delay
        row.style.animationDelay = `${index * 0.05}s`;
        row.classList.add('fade-in-up');
        
        scheduleBody.appendChild(row);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilter);
    });
    
    // Mobile navigation toggle
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Course cards
    courseCards.forEach(card => {
        card.addEventListener('click', handleCourseCardClick);
    });
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.schedule-row');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
    
    // Update active filter button
    if (searchTerm) {
        filterButtons.forEach(btn => btn.classList.remove('active'));
    }
}

// Filter functionality
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    const rows = document.querySelectorAll('.schedule-row');
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Clear search
    searchInput.value = '';
    
    // Filter rows
    rows.forEach(row => {
        if (filter === 'all' || row.classList.contains(filter)) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Handle navigation link clicks
function handleNavLinkClick(e) {
    const href = e.target.getAttribute('href');
    
    if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Update active link
            navLinks.forEach(link => link.classList.remove('active'));
            e.target.classList.add('active');
            
            // Close mobile menu
            navMenu.classList.remove('active');
        }
    }
}

// Handle course card clicks
function handleCourseCardClick(e) {
    const card = e.currentTarget;
    const course = card.dataset.course;
    
    // Scroll to schedule section and filter by course
    const scheduleSection = document.getElementById('cronograma');
    if (scheduleSection) {
        const offsetTop = scheduleSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Filter by course after scroll
        setTimeout(() => {
            const filterButton = document.querySelector(`[data-filter="${course}"]`);
            if (filterButton) {
                filterButton.click();
            }
        }, 500);
    }
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send the data to a server
    console.log('Form submitted:', data);
    
    // Show success message
    showNotification('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
    
    // Reset form
    e.target.reset();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Setup smooth scrolling
function setupSmoothScrolling() {
    // This is handled by handleNavLinkClick
}

// Setup header scroll effect
function setupHeaderScroll() {
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.course-card, .stat-card, .contact-method').forEach(el => {
        observer.observe(el);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scheduleData,
        renderScheduleTable,
        handleSearch,
        handleFilter
    };
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
    
    // Ctrl/Cmd + K focuses search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Add print functionality
function printSchedule() {
    const printButton = document.createElement('button');
    printButton.textContent = '🖨️ Imprimir Cronograma';
    printButton.className = 'btn btn-outline';
    printButton.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 1000; color: #10b981; border-color: #10b981; background-color: transparent;';
    printButton.addEventListener('click', () => {
        window.print();
    });
    
    document.body.appendChild(printButton);
}

// Initialize print button
printSchedule();
