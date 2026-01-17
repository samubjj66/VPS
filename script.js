// ===================================
// VARIÁVEIS GLOBAIS
// ===================================

let cartCount = 0;
let currentSlide = 0;
let slideInterval;
const slideDelay = 5000; // 5 segundos

// ===================================
// HEADER SCROLL
// ===================================

const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===================================
// MENU MOBILE
// ===================================

const menuToggle = document.getElementById('menuToggle');
const headerNav = document.getElementById('headerNav');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    headerNav.classList.toggle('active');
});

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        headerNav.classList.remove('active');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !headerNav.contains(e.target)) {
        menuToggle.classList.remove('active');
        headerNav.classList.remove('active');
    }
});

// ===================================
// HERO SLIDER
// ===================================

const slides = document.querySelectorAll('.hero-slide');
const heroIndicators = document.getElementById('heroIndicators');
const heroPrev = document.getElementById('heroPrev');
const heroNext = document.getElementById('heroNext');

// Criar indicadores
slides.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.classList.add('hero-indicator');
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(index));
    heroIndicators.appendChild(indicator);
});

const indicators = document.querySelectorAll('.hero-indicator');

function goToSlide(n) {
    // Remover classe active de todos os slides e indicadores
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // Adicionar classe active ao slide e indicador corretos
    currentSlide = n;
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Resetar o intervalo
    resetSlideInterval();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function startSlideInterval() {
    slideInterval = setInterval(nextSlide, slideDelay);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
}

// Event listeners para os controles
heroNext.addEventListener('click', nextSlide);
heroPrev.addEventListener('click', prevSlide);

// Pausar slider ao passar o mouse
const heroSection = document.getElementById('hero');
heroSection.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

heroSection.addEventListener('mouseleave', () => {
    startSlideInterval();
});

// Navegação por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Iniciar o slider automático
startSlideInterval();

// ===================================
// CARRINHO
// ===================================

const cartBtn = document.getElementById('cartBtn');
const cartCountElement = document.getElementById('cartCount');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function updateCartCount() {
    cartCountElement.textContent = cartCount;
    
    // Animação de bounce
    cartCountElement.style.animation = 'none';
    setTimeout(() => {
        cartCountElement.style.animation = 'cartBounce 0.5s ease';
    }, 10);
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productName = button.getAttribute('data-product');
        
        // Incrementar contador
        cartCount++;
        updateCartCount();
        
        // Mostrar toast
        showToast(`${productName} adicionado ao carrinho!`);
        
        // Efeito visual no botão
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    });
});

cartBtn.addEventListener('click', () => {
    if (cartCount > 0) {
        showToast(`Você tem ${cartCount} ${cartCount === 1 ? 'item' : 'itens'} no carrinho`);
    } else {
        showToast('Seu carrinho está vazio');
    }
});

// Adicionar animação de bounce ao CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes cartBounce {
        0%, 100% { transform: scale(1); }
        25% { transform: scale(1.3); }
        50% { transform: scale(0.9); }
        75% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorar links vazios ou apenas "#"
        if (!href || href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMAÇÃO DE ENTRADA
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos para animar
const animatedElements = document.querySelectorAll(`
    .category-card,
    .product-card,
    .institutional-card,
    .brand-card,
    .application-card,
    .technical-card
`);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// FORM NEWSLETTER
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value;
        
        if (email) {
            showToast('Obrigado por se inscrever! Em breve você receberá nossas novidades.');
            emailInput.value = '';
        }
    });
}

// ===================================
// PARALLAX SUAVE NO HERO
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSlides = document.querySelectorAll('.hero-bg');
    
    heroSlides.forEach(slide => {
        const speed = 0.5;
        slide.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===================================
// PREVENÇÃO DE SCROLL HORIZONTAL
// ===================================

document.body.style.overflowX = 'hidden';
document.documentElement.style.overflowX = 'hidden';

// ===================================
// LAZY LOADING PARA IMAGENS (se adicionadas)
// ===================================

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback para navegadores antigos
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// CONSOLE LOG (remover em produção)
// ===================================

console.log('%c🔧 Commercial VPS', 'font-size: 24px; font-weight: bold; color: #FFC400;');
console.log('%cSite desenvolvido com as melhores práticas de UX/UI', 'font-size: 14px; color: #2E2E2E;');
console.log('%c25 anos de excelência em soluções industriais', 'font-size: 12px; color: #666;');

// ===================================
// PERFORMANCE MONITORING
// ===================================

window.addEventListener('load', () => {
    // Performance API
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Página carregada em ${pageLoadTime}ms`);
    }
});

// ===================================
// TOUCH SUPPORT PARA MOBILE
// ===================================

let touchStartX = 0;
let touchEndX = 0;

heroSection.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

heroSection.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - próximo slide
            nextSlide();
        } else {
            // Swipe right - slide anterior
            prevSlide();
        }
    }
}

// ===================================
// ACESSIBILIDADE - SKIP TO CONTENT
// ===================================

const skipLink = document.createElement('a');
skipLink.href = '#produtos';
skipLink.className = 'skip-link';
skipLink.textContent = 'Pular para o conteúdo principal';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--yellow);
    color: var(--black);
    padding: 8px 16px;
    text-decoration: none;
    font-weight: bold;
    z-index: 9999;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.prepend(skipLink);

// ===================================
// INICIALIZAÇÃO COMPLETA
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Site totalmente carregado e inicializado');
    
    // Adicionar classe para indicar que JS está ativo
    document.documentElement.classList.add('js-enabled');
    
    // Remover loading se houver
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
});
