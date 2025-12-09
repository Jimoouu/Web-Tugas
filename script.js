// Navigation Active Link Handler (DIPERBAIKI: Support multi-page + no preventDefault untuk external links)
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // 1. OTOMATIS SET ACTIVE BERDASARKAN HALAMAN SEKARANG (untuk multi-page seperti katalog.html)
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        link.classList.remove('active');
        if (href === currentPath || (currentPath === 'index.html' && href.startsWith('#'))) {
            link.classList.add('active');
        }
    });
    
    // 2. HANDLE CLICK: Smooth scroll untuk internal (#), tapi BIARIN pindah halaman untuk external (katalog.html)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // HANYA preventDefault kalau internal anchor (#)
            if (href.startsWith('#')) {
                e.preventDefault();
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Untuk external (katalog.html), biarin browser handle, tapi set active sementara
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // 3. UPDATE ACTIVE ON SCROLL (untuk single-page seperti index.html)
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // 4. CAROUSEL FUNCTIONALITY (DIPERBAIKI: Ganti gambar + auto-advance)
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const carouselImage = document.querySelector('.carousel-image');
    const images = [
        'https://cdn.pixabay.com/photo/2021/11/15/11/09/people-6797781_960_720.jpg',  // Slide 1
        'https://via.placeholder.com/1200x250?text=Masker+Medis+Promo',              // Slide 2
        'https://via.placeholder.com/1200x250?text=Masker+Kain+Diskon'               // Slide 3
    ];
    
    function updateCarousel() {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        if (carouselImage) {
            carouselImage.src = images[currentSlide];
        }
    }
    
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-slide'));
            updateCarousel();
        });
    });
    
    // Auto-advance carousel every 5 seconds
    setInterval(function() {
        currentSlide = (currentSlide + 1) % dots.length;
        updateCarousel();
    }, 5000);
    
    // 5. CONTACT SECTION TOGGLE (DIPERBAIKI: Rotate icon + smooth animasi)
    const contactHeader = document.querySelector('.contact-header');
    const contactContent = document.querySelector('.contact-content');
    const toggleIcon = document.querySelector('.toggle-icon');
    if (contactHeader && contactContent) {
        contactHeader.addEventListener('click', function() {
            this.classList.toggle('collapsed');
            contactContent.classList.toggle('hidden');
            if (toggleIcon) {
                toggleIcon.style.transform = this.classList.contains('collapsed') ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    }
    
    // 6. PRODUCT CARD INTERACTIONS (DIPERBAIKI: Lebih spesifik + bisa link ke detail)
    const productButtons = document.querySelectorAll('.product-button');
    productButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productTitle = this.closest('.product-card, .product-item-box').querySelector('.product-title').textContent;
            showNotification(`Viewing details for: ${productTitle}`);
            // Optional: Bisa tambah window.open('detail.html?product=' + productTitle);
        });
    });
    
    // 7. SOCIAL MEDIA LINKS (Udah bagus, cuma tambah console log lebih detail)
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.classList[1];  // Misal: instagram, whatsapp
            console.log(`Opening ${platform} profile in new tab`);
            // Href udah target="_blank", jadi auto new tab
        });
    });
    
    // 8. CART BUTTON (Baru: Handle cart-btn kalau ada, update count)
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            const countEl = document.querySelector('.cart-count');
            const count = parseInt(countEl.textContent) + 1;
            countEl.textContent = count;
            showNotification(`Keranjang updated! Total: ${count} item`);
        });
    }
    
    // 9. SEARCH BUTTON (Kalau masih ada di katalog.html)
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            showNotification('Search functionality: Type in search bar or coming soon!');
            // Optional: Buka modal search
        });
    }
});

// Notification helper function (DIPERBAIKI: Bisa ganti ke toast nanti)
function showNotification(message) {
    console.log(message);
    // Alert sementara, bisa ganti ke div toast
    alert(message);
}

// Smooth scroll fallback for older browsers (Udah bagus, cuma refine selector)
if (!CSS.supports('scroll-behavior', 'smooth')) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',  // Coba smooth dulu, fallback auto kalau ga support
                    block: 'start'
                });
            }
        });
    });
}

