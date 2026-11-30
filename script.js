// 1. Konfigurasi Tailwind CSS Custom
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                dark: {
                    950: '#090D16',
                    900: '#0F172A',
                    800: '#1E293B',
                    700: '#334155',
                }
            }
        }
    }
};

// 2. Inisialisasi Ikon Lucide
lucide.createIcons();

// 3. Set Tahun Otomatis di Footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// 4. Toggle Menu Mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Tutup menu mobile otomatis saat link diklik
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 5. Fitur Salin Email ke Clipboard
const copyBtn = document.getElementById('copy-email-btn');
const copyText = document.getElementById('copy-text');

copyBtn.addEventListener('click', () => {
    const email = copyBtn.getAttribute('data-email');
    navigator.clipboard.writeText(email).then(() => {
        const originalText = copyText.textContent;
        copyText.textContent = 'Email Tersalin!';
        copyBtn.classList.add('border-indigo-500', 'text-indigo-300');
        
        setTimeout(() => {
            copyText.textContent = originalText;
            copyBtn.classList.remove('border-indigo-500', 'text-indigo-300');
        }, 2000);
    });
});

// 6. Animasi Muncul Halus saat Scroll (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});