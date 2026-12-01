// 1. Konfigurasi Tailwind CSS Custom
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['DM Sans', 'sans-serif'],
                heading: ['Space Grotesk', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                base: {
                    950: '#0A0A0B',
                    900: '#121214',
                    800: '#1C1C20',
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
        copyBtn.classList.add('border-emerald-500', 'text-emerald-400');
        
        setTimeout(() => {
            copyText.textContent = originalText;
            copyBtn.classList.remove('border-emerald-500', 'text-emerald-400');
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