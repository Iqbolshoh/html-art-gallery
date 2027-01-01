'use strict';

/* ========== DATA ========== */
// All artworks, artists and quotes are fictional demo content.
// Images are original SVG illustrations stored in images/artworks/.

const CATEGORY_LABELS = {
    painting: 'Rasm',
    sculpture: 'Haykal',
    miniature: 'Miniatyura',
    calligraphy: 'Xattotlik',
    graphics: 'Grafika',
    applied: "Amaliy san'at"
};

const artworks = [
    { id: 1, title: 'Samarqand tongi', artist: 'Aziza Karimova', category: 'painting', image: 'samarkand-dawn', price: 2500, year: 2023, size: '100 × 80 sm', technique: 'Kanvas, moy', desc: "Registon ustida tong otişi: moviy gumbazlar quyoşning ilk nurlarida puşti va oltin ranglarga böyaladi." },
    { id: 2, title: "Buyuk ipak yöli", artist: 'Bekzod Rahimov', category: 'painting', image: 'silk-road', price: 3800, year: 2022, size: '120 × 90 sm', technique: 'Kanvas, akril', desc: "Qum barxanlari orasidan ötayotgan karvon — qadimiy savdo yölining jimjit va issiq keçasi." },
    { id: 3, title: 'Temur tafakkurda', artist: 'Jasur Aminov', category: 'sculpture', image: 'timur-thinking', price: 5200, year: 2021, size: '65 × 40 × 35 sm', technique: 'Marmar', desc: "Sarkardaning öyga tolgan qiyofasi. Oq marmardan qölda yönilgan byust, yoğoç poydevorda." },
    { id: 4, title: "Navröz bayrami", artist: 'Olimjon Usmonov', category: 'miniature', image: 'navruz', price: 1800, year: 2024, size: '40 × 30 sm', technique: "Qoğoz, guaş, oltin suv", desc: "Sumalak qozoni atrofida raqsga tuşgan qizlar. Hirot maktabi an'analarida işlangan miniatyura." },
    { id: 5, title: 'Bismillah', artist: 'Muhammadali Mirzayev', category: 'calligraphy', image: 'bismillah', price: 4500, year: 2020, size: '70 × 50 sm', technique: "Qölda işlangan qoğoz, siyoh", desc: "Suls xatida bitilgan kompozitsiya. Har bir harf bir nafasda, qamiş qalam bilan yozilgan." },
    { id: 6, title: 'Buxoro xotirasi', artist: 'Zarina Qosimova', category: 'painting', image: 'bukhara-memory', price: 2200, year: 2023, size: '90 × 70 sm', technique: 'Kanvas, moy', desc: "Şom paytidagi Minorai Kalon. Rassom bolaligidagi Buxoro keçalarini xotiradan çizgan." },
    { id: 7, title: 'Zamonaviy şahar', artist: "Dilmurod To'xtayev", category: 'painting', image: 'modern-city', price: 1900, year: 2024, size: '100 × 100 sm', technique: 'Kanvas, akril', desc: "Tungi Toşkent geometriyasi: binafşa bloklar va minglab yonib turgan derazalar." },
    { id: 8, title: 'Anor', artist: 'Gulnora Saidova', category: 'painting', image: 'pomegranate', price: 1500, year: 2022, size: '60 × 50 sm', technique: 'Kanvas, moy', desc: "Klassik natyurmort: yorilgan anor — möl-kölçilik va oila ramzi." },
    { id: 9, title: 'Alpomiş', artist: 'Sardor Mahmudov', category: 'sculpture', image: 'alpomish', price: 6000, year: 2021, size: '180 × 60 × 50 sm', technique: 'Bronza', desc: "Dostondagi botirning kamon tortgan lahzasi. Bronzadan quyilgan, çeklangan nusxa (3 dona)." },
    { id: 10, title: 'Çimyon çiziqlari', artist: 'Nilufar Ergasheva', category: 'graphics', image: 'mountain-lines', price: 900, year: 2024, size: '50 × 40 sm', technique: "Qoğoz, tuş", desc: "Çimyon toğlari bir neçta ingiçka çiziqda. Minimalistik grafika seriyasidan." },
    { id: 11, title: 'Rişton lagani', artist: 'Akmal Nazarov', category: 'applied', image: 'rishtan-plate', price: 750, year: 2023, size: 'Diametri 42 sm', technique: 'Sopol, işqor sir', desc: "Rişton ustalarining kök-moviy naqşlari. Qölda çizilgan va pişirilgan lagan." },
    { id: 12, title: "Şoirlar boği", artist: 'Olimjon Usmonov', category: 'miniature', image: 'poets-garden', price: 2100, year: 2022, size: '45 × 35 sm', technique: "Qoğoz, guaş", desc: "Boğda gilam ustida suhbatlaşayotgan ikki şoir. Nafis çegara naqşlari bilan." }
];

const categories = [
    { key: 'painting', icon: 'fa-palette', count: 40 },
    { key: 'sculpture', icon: 'fa-monument', count: 18 },
    { key: 'miniature', icon: 'fa-image', count: 30 },
    { key: 'calligraphy', icon: 'fa-pen-nib', count: 22 },
    { key: 'graphics', icon: 'fa-pencil', count: 16 },
    { key: 'applied', icon: 'fa-jar', count: 24 }
];

const exhibitions = [
    { date: '2027-03-15', title: "Zamonaviy özbek san'ati", location: 'Toşkent, Durdona Gallery', time: '18:00', desc: "30 dan ortiq yoş rassomlarning yangi asarlari bir zalda." },
    { date: '2027-04-05', title: 'Miniatyura keçasi', location: 'Samarqand, Registon', time: '19:00', desc: "Usta sinfi va Hirot maktabi miniatyuralari körgazmasi." },
    { date: '2027-04-20', title: 'Haykaltaroşlik festivali', location: 'Buxoro, Labi hovuz', time: '10:00', desc: "Oçiq osmon ostida jonli haykaltaroşlik va bronza asarlar." }
];

const artists = [
    { name: 'Aziza Karimova', specialty: 'Rassom', experience: '20 yil', icon: 'fa-paintbrush', desc: "Samarqand manzaralari va me'moriy yodgorliklar ustasi." },
    { name: 'Zarina Qosimova', specialty: 'Rassom', experience: '15 yil', icon: 'fa-palette', desc: "Buxoro mavzusidagi impressionistik asarlar muallifi." },
    { name: 'Jasur Aminov', specialty: 'Haykaltaroş', experience: '15 yil', icon: 'fa-monument', desc: "Marmar va bronza bilan işlaydi, tarixiy obrazlar yaratadi." },
    { name: 'Olimjon Usmonov', specialty: 'Miniatyura ustasi', experience: '30+ yil', icon: 'fa-feather', desc: "Hirot va Buxoro miniatyura maktabi an'analarining davomçisi." }
];

const testimonials = [
    { text: "Durdona galereyasidagi asarlar hayratlanarli. Har bir taşrifimda yangi kaşfiyot qilaman.", name: 'Dilnoza Rahimova', role: "San'atşunos" },
    { text: "Özbekistonning eng yaxşi zamonaviy san'at galereyalaridan biri. Rassomlar tanlovi ajoyib.", name: 'Timur Qosimov', role: 'Kolleksioner' },
    { text: "Miniatyura usta sinfida qatnaşdim — ustozlar juda sabrli va bilimli. Albatta yana kelaman.", name: 'Madina Yusupova', role: 'Talaba' }
];

const MONTHS = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

/* ========== HELPERS ========== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function icon(name, prefix = 'fas') {
    const i = el('i', `${prefix} ${name}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
}

function formatPrice(value) {
    return '$' + value.toLocaleString('en-US').replace(/,/g, ' ');
}

function imagePath(slug) {
    return `images/artworks/${slug}.svg`;
}

function showMessage(box, type, text) {
    box.className = `form-message ${type}`;
    box.textContent = text;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ========== RENDERING ========== */
function renderArtworks() {
    const grid = $('#artworksGrid');
    grid.replaceChildren(...artworks.map((art) => {
        const card = el('article', 'artwork-card');
        card.dataset.category = art.category;
        card.dataset.id = art.id;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${art.title} — ${art.artist}`);

        const media = el('div', 'artwork-image');
        const img = el('img');
        img.src = imagePath(art.image);
        img.alt = art.title;
        img.loading = 'lazy';
        img.width = 600;
        img.height = 450;
        media.append(img, el('span', 'artwork-category', CATEGORY_LABELS[art.category]));

        const body = el('div', 'artwork-content');
        const meta = el('div', 'artwork-meta');
        meta.append(el('span', 'artwork-price', formatPrice(art.price)), el('span', 'artwork-year', String(art.year)));
        body.append(el('h3', 'artwork-title', art.title), el('p', 'artwork-artist', art.artist), meta);

        card.append(media, body);
        return card;
    }));
    const empty = el('p', 'empty-state', "Bu yönalişda hozirça asar yöq.");
    empty.id = 'artworksEmpty';
    empty.hidden = true;
    grid.append(empty);
}

function renderCategories() {
    $('#categoriesGrid').replaceChildren(...categories.map((cat) => {
        const card = el('div', 'category-card');
        card.dataset.filter = cat.key;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        const iconBox = el('div', 'category-icon');
        iconBox.append(icon(cat.icon));
        card.append(iconBox, el('div', 'category-title', CATEGORY_LABELS[cat.key]), el('div', 'category-count', `${cat.count} ta asar`));
        return card;
    }));
}

function renderExhibitions() {
    $('#exhibitionsGrid').replaceChildren(...exhibitions.map((ex) => {
        const [year, month, day] = ex.date.split('-').map(Number);
        const card = el('article', 'exhibition-card');
        const date = el('div', 'exhibition-date');
        date.append(el('span', 'day', String(day)), el('span', 'month', `${MONTHS[month - 1]} ${year}`));
        const body = el('div', 'exhibition-content');
        const location = el('p', 'exhibition-location');
        location.append(icon('fa-location-dot'), ` ${ex.location} · ${ex.time}`);
        body.append(el('h3', 'exhibition-title', ex.title), location, el('p', 'exhibition-desc', ex.desc));
        card.append(date, body);
        return card;
    }));
}

function renderArtists() {
    $('#artistsGrid').replaceChildren(...artists.map((artist) => {
        const card = el('article', 'artist-card');
        const avatar = el('div', 'artist-avatar');
        avatar.append(icon(artist.icon));
        card.append(
            avatar,
            el('h3', 'artist-name', artist.name),
            el('p', 'artist-specialty', `${artist.specialty} · ${artist.experience} tajriba`),
            el('p', 'artist-desc', artist.desc)
        );
        return card;
    }));
}

function renderTestimonials() {
    $('#testimonialsGrid').replaceChildren(...testimonials.map((item) => {
        const card = el('article', 'testimonial-card');
        const stars = el('div', 'testimonial-stars');
        stars.setAttribute('aria-label', '5 yulduz');
        for (let i = 0; i < 5; i++) stars.append(icon('fa-star'));
        card.append(stars, el('p', 'testimonial-text', `“${item.text}”`), el('div', 'testimonial-name', item.name), el('div', 'testimonial-role', item.role));
        return card;
    }));
}

/* ========== FILTER ========== */
function applyFilter(filter) {
    $$('.filter-btn').forEach((btn) => {
        const active = btn.dataset.filter === filter;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    $$('.artwork-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
        if (show) visible++;
    });
    $('#artworksEmpty').hidden = visible > 0;
}

function initFilter() {
    $$('.filter-btn').forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

    const grid = $('#categoriesGrid');
    const openCategory = (card) => {
        applyFilter(card.dataset.filter);
        $('#artworks').scrollIntoView({ behavior: 'smooth' });
    };
    grid.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (card) openCategory(card);
    });
    grid.addEventListener('keydown', (e) => {
        const card = e.target.closest('.category-card');
        if (card && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openCategory(card);
        }
    });
}

/* ========== MODAL ========== */
let lastFocused = null;

function openModal(art) {
    const modal = $('#artModal');
    $('#modalImage').src = imagePath(art.image);
    $('#modalImage').alt = art.title;
    $('#modalTitle').textContent = art.title;
    $('#modalArtist').textContent = `${art.artist} · ${CATEGORY_LABELS[art.category]}`;
    const meta = $('#modalMeta');
    meta.replaceChildren();
    [['fa-calendar', String(art.year)], ['fa-ruler-combined', art.size], ['fa-brush', art.technique]].forEach(([name, text]) => {
        const item = el('span');
        item.append(icon(name), ` ${text}`);
        meta.append(item);
    });
    $('#modalDesc').textContent = art.desc;
    $('#modalPrice').textContent = formatPrice(art.price);
    $('#modalBuy').dataset.title = art.title;

    lastFocused = document.activeElement;
    modal.hidden = false;
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    $('#modalClose').focus();
}

function closeModal() {
    const modal = $('#artModal');
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus();
}

function initModal() {
    const grid = $('#artworksGrid');
    const openFromCard = (card) => {
        const art = artworks.find((a) => a.id === Number(card.dataset.id));
        if (art) openModal(art);
    };
    grid.addEventListener('click', (e) => {
        const card = e.target.closest('.artwork-card');
        if (card) openFromCard(card);
    });
    grid.addEventListener('keydown', (e) => {
        const card = e.target.closest('.artwork-card');
        if (card && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openFromCard(card);
        }
    });

    const modal = $('#artModal');
    $('#modalClose').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // "Ask about this artwork" prefills the contact form.
    $('#modalBuy').addEventListener('click', (e) => {
        const title = e.currentTarget.dataset.title;
        closeModal();
        const message = $('#message');
        if (title && !message.value.trim()) {
            message.value = `Assalomu alaykum! "${title}" asari haqida batafsil ma'lumot olmoqçiman.`;
        }
        lastFocused = null;
        setTimeout(() => $('#name').focus({ preventScroll: true }), 400);
    });
}

/* ========== NAVIGATION ========== */
function initNavigation() {
    const hamburger = $('#hamburger');
    const menu = $('#navMenu');
    const navbar = $('.navbar');

    const setMenu = (open) => {
        menu.classList.toggle('active', open);
        hamburger.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Menyuni yopiş' : 'Menyuni oçiş');
    };

    hamburger.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
    $$('.nav-link').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (e) => {
        if (menu.classList.contains('active') && !menu.contains(e.target) && !hamburger.contains(e.target)) setMenu(false);
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setMenu(false);
    });

    // Highlight the menu link of the section in view.
    const links = $$('.nav-link');
    const sections = links.map((link) => $(link.getAttribute('href'))).filter(Boolean);
    const updateActive = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
        const offset = window.scrollY + navbar.offsetHeight + 40;
        let current = sections[0];
        sections.forEach((section) => {
            if (section.offsetTop <= offset) current = section;
        });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = sections[sections.length - 1];
        links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`));
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}

/* ========== STAT COUNTERS ========== */
function animateCounter(node) {
    const target = Number(node.dataset.target) || 0;
    const duration = 1600;
    const start = performance.now();
    const format = (value) => value.toLocaleString('en-US').replace(/,/g, ' ');
    const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = format(Math.round(target * eased)) + (progress === 1 ? '+' : '');
        if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function initCounters() {
    const counters = $$('.stat-number[data-target]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        counters.forEach((node) => { node.textContent = Number(node.dataset.target).toLocaleString('en-US').replace(/,/g, ' ') + '+'; });
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach((node) => observer.observe(node));
}

/* ========== FORMS ========== */
// There is no backend: submissions are validated in the browser and
// kept in localStorage so the demo behaves like a real form.
function saveLocally(key, entry) {
    try {
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        list.push({ ...entry, date: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(list));
    } catch (err) {
        // Storage can be disabled (private mode); the form still works.
    }
}

function initContactForm() {
    const form = $('#contactForm');
    const box = $('#formMessage');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('#name').value.trim();
        const email = $('#email').value.trim();
        const phone = $('#phone').value.trim();
        const message = $('#message').value.trim();

        if (name.length < 2) return showMessage(box, 'error', 'Iltimos, ismingizni kiriting.');
        if (!EMAIL_RE.test(email)) return showMessage(box, 'error', "Email manzil notöğri.");
        if (phone && !/^\+?[\d\s()-]{7,20}$/.test(phone)) return showMessage(box, 'error', "Telefon raqam notöğri.");
        if (message.length < 5) return showMessage(box, 'error', 'Iltimos, xabaringizni yozing.');

        saveLocally('durdona-contact', { name, email, phone, message });
        showMessage(box, 'success', `Rahmat, ${name}! Xabaringiz qabul qilindi, tez orada boğlanamiz.`);
        form.reset();
    });
}

function initNewsletter() {
    const form = $('#newsletterForm');
    const input = $('#newsletterEmail');
    const box = $('#newsletterMessage');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim().toLowerCase();
        if (!EMAIL_RE.test(email)) return showMessage(box, 'error', "Email manzil notöğri.");
        let subscribed = [];
        try { subscribed = JSON.parse(localStorage.getItem('durdona-newsletter') || '[]').map((s) => s.email); } catch (err) { /* ignore */ }
        if (subscribed.includes(email)) return showMessage(box, 'success', "Siz allaqaçon obuna bölgansiz.");
        saveLocally('durdona-newsletter', { email });
        showMessage(box, 'success', "Obuna uçun rahmat!");
        form.reset();
    });
}

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
    renderArtworks();
    renderCategories();
    renderExhibitions();
    renderArtists();
    renderTestimonials();
    initFilter();
    applyFilter('all');
    initModal();
    initNavigation();
    initCounters();
    initContactForm();
    initNewsletter();
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
});
