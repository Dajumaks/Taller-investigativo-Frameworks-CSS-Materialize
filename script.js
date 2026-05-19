

document.addEventListener('DOMContentLoaded', function() {
    // Inicialización de componentes MaterializeCSS
    initializeMaterializeComponents();
    
    // Configuración de navegación suave
    setupSmoothScrolling();
    
    // Configuración de animaciones al hacer scroll
    setupScrollAnimations();
    
    // Configuración de formularios
    setupFormValidation();
    
    // Configuración de efectos interactivos
    setupInteractiveEffects();
    
    // Configuración de utilidades
    setupUtilities();
});

// INICIALIZACIÓN DE COMPONENTES MATERIALIZECSS
function initializeMaterializeComponents() {
    // Sidenav (menú móvil)
    const sidenavElems = document.querySelectorAll('.sidenav');
    M.Sidenav.init(sidenavElems, {
        edge: 'left',
        draggable: true,
        inDuration: 250,
        outDuration: 200,
        onOpenStart: null,
        onOpenEnd: null,
        onCloseStart: null,
        onCloseEnd: null,
        preventScrolling: true
    });

    // Parallax
    const parallaxElems = document.querySelectorAll('.parallax');
    M.Parallax.init(parallaxElems, {
        threshold: 0,
        responsiveThreshold: 0
    });

    // Tooltips (si se agregan en el futuro)
    const tooltipElems = document.querySelectorAll('.tooltipped');
    M.Tooltip.init(tooltipElems, {
        exitDelay: 100,
        enterDelay: 200,
        inDuration: 250,
        outDuration: 200,
        position: 'bottom',
        transitionMovement: 10
    });

    // Floating Action Buttons (si se agregan en el futuro)
    const fabElems = document.querySelectorAll('.fixed-action-btn');
    M.FloatingActionButton.init(fabElems, {
        direction: 'top',
        hoverEnabled: true,
        toolbarEnabled: false
    });

    console.log('✅ Componentes MaterializeCSS inicializados');
}

// NAVEGACIÓN SUAVE
function setupSmoothScrolling() {
    // Smooth scrolling para enlaces ancla
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Cerrar sidenav si está abierto
                const sidenavInstance = M.Sidenav.getInstance(document.querySelector('.sidenav'));
                if (sidenavInstance) {
                    sidenavInstance.close();
                }
                
                // Scroll suave al objetivo
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Actualizar URL sin recargar
                history.pushState(null, null, targetId);
                
                // Efecto de resaltado en la sección
                highlightSection(targetElement);
            }
        });
    });
}

// ANIMACIONES AL HACER SCROLL
function setupScrollAnimations() {
    // Configuración del Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateElement(entry.target);
                observer.unobserve(entry.target); // Dejar de observar una vez animado
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.card, .demo-card, .code-example, .intro-card');
    animatedElements.forEach(element => {
        // Estado inicial
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Comenzar a observar
        observer.observe(element);
    });
    
    // Animación para elementos de texto
    const textElements = document.querySelectorAll('h2, h3, h4');
    textElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
}

// ANIMACIÓN INDIVIDUAL DE ELEMENTOS
function animateElement(element) {
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
    
    // Añadir clase para animaciones adicionales
    element.classList.add('fade-in-visible');
    
    // Efecto especial para cards
    if (element.classList.contains('card') || element.classList.contains('demo-card')) {
        setTimeout(() => {
            element.style.transform = 'translateY(0) scale(1)';
        }, 100);
    }
}

// RESALTADO DE SECCIÓN ACTIVA
function highlightSection(section) {
    // Remover clases anteriores
    document.querySelectorAll('section').forEach(s => {
        s.classList.remove('section-highlighted');
    });
    
    // Añadir clase a la sección actual
    section.classList.add('section-highlighted');
    
    // Quitar la clase después de la animación
    setTimeout(() => {
        section.classList.remove('section-highlighted');
    }, 2000);
}

// VALIDACIÓN DE FORMULARIOS
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                showNotification('Formulario enviado correctamente', 'success');
                form.reset();
                M.updateTextFields(); // Actualizar campos Materialize
            } else {
                showNotification('Por favor, completa todos los campos requeridos', 'error');
            }
        });
    });
    
    // Validación en tiempo real
    const inputs = document.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateField(this);
            }
        });
    });
}

// VALIDACIÓN DE CAMPO INDIVIDUAL
function validateField(field) {
    const value = field.value.trim();
    const fieldContainer = field.closest('.input-field');
    
    if (!value) {
        field.classList.add('invalid');
        field.classList.remove('valid');
        if (fieldContainer) {
            fieldContainer.classList.add('has-error');
        }
        return false;
    } else {
        field.classList.remove('invalid');
        field.classList.add('valid');
        if (fieldContainer) {
            fieldContainer.classList.remove('has-error');
        }
        return true;
    }
}

// VALIDACIÓN COMPLETA DE FORMULARIO
function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// SISTEMA DE NOTIFICACIONES
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="material-icons left">${getNotificationIcon(type)}</i>
        <span>${message}</span>
        <i class="material-icons right close-notification">close</i>
    `;
    
    // Añadir al DOM
    const container = document.querySelector('body');
    container.appendChild(notification);
    
    // Posicionar notificación
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '400px';
    
    // Cerrar automáticamente
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // Cerrar manualmente
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
}

// OBTENER ICONO DE NOTIFICACIÓN
function getNotificationIcon(type) {
    const icons = {
        success: 'check_circle',
        error: 'error',
        warning: 'warning',
        info: 'info'
    };
    return icons[type] || 'info';
}

// CERRAR NOTIFICACIÓN
function closeNotification(notification) {
    notification.style.animation = 'slideOutUp 0.3s ease forwards';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// EFECTOS INTERACTIVOS
function setupInteractiveEffects() {
    // Efecto hover en cards
    const cards = document.querySelectorAll('.card, .demo-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto ripple personalizado en botones
    const buttons = document.querySelectorAll('.btn, .btn-large, .btn-floating');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Efecto de escritura para títulos
    const titles = document.querySelectorAll('h1, h2');
    titles.forEach((title, index) => {
        if (title.classList.contains('typing-effect')) {
            typewriterEffect(title, title.textContent, 50);
        }
    });
}

// EFECTO RIPPLE PERSONALIZADO
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple-custom');
    
    // Añadir estilos si no existen
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            .ripple-custom {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

// EFECTO DE MÁQUINA DE ESCRIBIR
function typewriterEffect(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// UTILIDADES VARIAS
function setupUtilities() {
    // Actualizar año en footer
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
    
    // Detectar dispositivo móvil
    if (isMobileDevice()) {
        document.body.classList.add('mobile-device');
    }
    
    // Configurar lazy loading para imágenes (si se necesita)
    setupLazyLoading();
    
    // Configurar modo oscuro (si se implementa)
    setupDarkMode();
}

// DETECCIÓN DE DISPOSITIVO MÓVIL
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// LAZY LOADING PARA IMÁGENES
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy-load');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy-load');
        imageObserver.observe(img);
    });
}

// CONFIGURACIÓN MODO OSCURO (FUTURO)
function setupDarkMode() {
    // Esta función está preparada para implementación futura
    // de modo oscuro en el sitio
    
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // Cargar preferencia guardada
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    showNotification(
        isDarkMode ? 'Modo oscuro activado' : 'Modo claro activado',
        'info'
    );
}

// MANEJO DE ERRORES
window.addEventListener('error', function(e) {
    console.error('❌ Error en JavaScript:', e.error);
    showNotification('Ha ocurrido un error en la aplicación', 'error');
});

// PERFORMANCE MONITORING
window.addEventListener('load', function() {
    // Medir tiempo de carga
    const loadTime = performance.now();
    console.log(`⏱️ Tiempo de carga: ${loadTime.toFixed(2)}ms`);
    
    // Optimizar imágenes si es necesario
    optimizeImages();
    
    // Preparar para navegación offline (si se necesita)
    setupOfflineSupport();
});

// OPTIMIZACIÓN DE IMÁGENES
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Añir loading="lazy" a imágenes que no estén en el viewport
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
}

// SOPORTE OFFLINE (FUTURO)
function setupOfflineSupport() {
    // Preparado para implementación futura de Service Worker
    if ('serviceWorker' in navigator) {
        console.log('📡 Service Worker disponible para implementación offline');
    }
}

// EXPORTAR FUNCIONES ÚTILES
window.MaterializeDemo = {
    showNotification,
    highlightSection,
    validateForm,
    typewriterEffect,
    isMobileDevice,
    toggleDarkMode
};

console.log('🚀 JavaScript de MaterializeCSS Demo cargado correctamente');