const translations = {
    en: {
        "nav-home": "Home",
        "nav-categories": "Find Communities",
        "nav-networking": "What is Networking?",
        "hero-title": "Find your community – grow your network!",
        "hero-subtitle": "Connect with like-minded people and organizations in your area.",
        "btn-explore": "Explore Communities",
        "btn-networking": "What does networking mean?",
        "section-featured": "Featured Categories",
        "footer-text": "© 2024 Community Finder. All rights reserved."
    },
    fi: {
        "nav-home": "Etusivu",
        "nav-categories": "Löydä Yhteisöjä",
        "nav-networking": "Mitä verkostoituminen on?",
        "hero-title": "Löydä yhteisösi – kasvata verkostoasi!",
        "hero-subtitle": "Yhdistä samanhenkisten ihmisten ja organisaatioiden kanssa alueellasi.",
        "btn-explore": "Selaa Yhteisöjä",
        "btn-networking": "Mitä verkostoituminen tarkoittaa?",
        "section-featured": "Suositut Kategoriat",
        "footer-text": "© 2024 Yhteisöhakuri. Kaikki oikeudet pidätetään."
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fi' : 'en';
    updateContent();
    document.getElementById('lang-btn').textContent = currentLang === 'en' ? 'FI' : 'EN';
}

function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

function toggleMobileMenu() {
    const nav = document.getElementById('nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    if (nav.style.display === 'flex') {
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '60px';
        nav.style.left = '0';
        nav.style.right = '0';
        nav.style.background = 'white';
        nav.style.padding = '20px';
        nav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }
}

function filterItems(category) {
    const items = document.querySelectorAll('.filter-item');
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) btn.classList.add('active');
    });
}


document.addEventListener('DOMContentLoaded', () => {
    // Initialize if needed
});
