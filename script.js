document.addEventListener('DOMContentLoaded', () => {
    
    // --- Loading Screen ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }, 2000);

    // --- Audio Control ---
    const audioToggle = document.getElementById('audio-toggle');
    const bgAudio = document.getElementById('bg-audio');
    let isPlaying = false;

    audioToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgAudio.pause();
            audioToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        } else {
            bgAudio.play().catch(e => console.log("Audio play prevented:", e));
            audioToggle.innerHTML = '<i class="fa-solid fa-volume-high" style="color: #f06292;"></i>';
        }
        isPlaying = !isPlaying;
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        if (mobileMenu.classList.contains('active')) {
            mobileBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        } else {
            mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
        observer.observe(el);
    });

    // --- Parallax Effect ---
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        if (scroll < window.innerHeight) {
            heroBg.style.transform = `translateY(${scroll * 0.4}px)`;
        }
    });

    // --- Floating Petals ---
    const petalsContainer = document.getElementById('petals-container');
    const petalColors = ['#f8c3d3', '#f06292', '#e6a8d7', '#ffffff'];

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random properties
        const size = Math.random() * 15 + 8; // 8px to 23px
        const left = Math.random() * 100; // 0 to 100vw
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];

        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}vw`;
        petal.style.background = color;
        petal.style.animation = `drift ${duration}s linear infinite`;
        petal.style.animationDelay = `${Math.random() * 10}s`;

        petalsContainer.appendChild(petal);

        // Remove after animation completes to avoid DOM bloat, though infinite handles it.
        // For infinite, we just keep them. Let's cap at 30 petals.
    }

    for (let i = 0; i < 25; i++) {
        createPetal();
    }
});
