// Menu Mobile
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu?.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu?.classList.remove('active');
        navLinks?.classList.remove('active');
    });
});

// Header transparente no scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#ffffff';
        header.style.backdropFilter = 'none';
    }
});

// Animação dos números das estatísticas
const statsNumbers = document.querySelectorAll('.stat-number');

const animateNumber = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.getAttribute('data-target') === '90' ? '%' : '%');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.getAttribute('data-target') === '90' ? '%' : '%');
        }
    }, 20);
};

// Intersection Observer para animar números quando entram na tela
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target;
            animateNumber(statNumber);
            statsObserver.unobserve(statNumber);
        }
    });
}, observerOptions);

statsNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Smooth Scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Botão "Saiba Mais" com alerta interativo
const showMessageBtn = document.getElementById('showMessageBtn');
if (showMessageBtn) {
    showMessageBtn.addEventListener('click', () => {
        // Criar elemento de alerta customizado
        const alertDiv = document.createElement('div');
        alertDiv.className = 'custom-alert';
        alertDiv.innerHTML = `
            <div class="alert-content">
                <h3>🌾 Agricultura de Precisão</h3>
                <p>Os drones pulverizadores representam um avanço significativo na agricultura sustentável. Para mais informações sobre implementação, consulte um especialista da sua região.</p>
                <button onclick="this.parentElement.parentElement.remove()">Fechar</button>
            </div>
        `;
        
        // Estilizar alerta
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '0';
        alertDiv.style.left = '0';
        alertDiv.style.width = '100%';
        alertDiv.style.height = '100%';
        alertDiv.style.backgroundColor = 'rgba(0,0,0,0.8)';
        alertDiv.style.display = 'flex';
        alertDiv.style.alignItems = 'center';
        alertDiv.style.justifyContent = 'center';
        alertDiv.style.zIndex = '2000';
        
        const alertContent = alertDiv.querySelector('.alert-content');
        alertContent.style.backgroundColor = 'white';
        alertContent.style.padding = '2rem';
        alertContent.style.borderRadius = '15px';
        alertContent.style.maxWidth = '400px';
        alertContent.style.textAlign = 'center';
        alertContent.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        
        const closeBtn = alertContent.querySelector('button');
        closeBtn.style.marginTop = '1rem';
        closeBtn.style.padding = '0.5rem 1.5rem';
        closeBtn.style.backgroundColor = '#4CAF50';
        closeBtn.style.color = 'white';
        closeBtn.style.border = 'none';
        closeBtn.style.borderRadius = '5px';
        closeBtn.style.cursor = 'pointer';
        
        document.body.appendChild(alertDiv);
    });
}

// Efeito de parallax suave no hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Adicionar classe de visibilidade para animações de scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.benefit-card, .problem-card, .solution-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
};

// Inicializar animações
animateOnScroll();

// Detectar se o usuário está em dispositivo mobile para otimizações
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if (isMobile) {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundAttachment = 'scroll';
    }
}
