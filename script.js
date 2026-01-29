// Global State
let currentLand = null;
let currentCrop = null;
let currentSeason = 'MONSOON';
let currentLang = localStorage.getItem('lang') || 'en';

function tUI(k) { return (translations[currentLang]?.ui?.[k] ?? translations.en?.ui?.[k]) || k; }
function tLand(key, f) { const L = translations[currentLang]?.lands?.[key]; return (L?.[f] ?? landData[key]?.[f]) || ''; }
function tSeason(s) { return (translations[currentLang]?.seasons?.[s] ?? translations.en?.seasons?.[s]) || s; }
function tCrop(k) { return (cropNames[currentLang]?.[k] ?? cropNames.en?.[k] ?? k) || k; }

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    const langLabels = { en: 'English', hi: 'हिंदी', te: 'తెలుగు' };
    const btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = (langLabels[lang] || 'English') + ' ▾';
    document.querySelectorAll('.lang-option').forEach(o => { o.classList.toggle('active', o.dataset.lang === lang); });
    updateUIText();
    if (document.getElementById('home-page')?.classList.contains('active')) renderLandCards();
    else if (currentLand) {
        document.getElementById('land-breadcrumb').textContent = tLand(currentLand, 'name');
        document.getElementById('land-title').textContent = tLand(currentLand, 'name');
        document.getElementById('land-description').textContent = tLand(currentLand, 'description');
        document.getElementById('land-image').src = landData[currentLand].image;
        ['MONSOON','WINTER','SUMMER'].forEach((s, i) => {
            const tab = document.querySelectorAll('.season-tab')[i];
            if (tab) tab.textContent = tSeason(s);
        });
        renderCropsByLand(currentLand, currentSeason);
    }
    if (currentCrop && document.getElementById('crop-page')?.classList.contains('active')) {
        const land = landData[currentLand];
        const crops = land?.crops[currentSeason] || [];
        const crop = crops.find(c => c.name === currentCrop);
        if (crop) openCrop(currentCrop, currentSeason);
    }
}

function updateUIText() {
    const h = id => document.getElementById(id);
    if (h('btn-home')) h('btn-home').textContent = tUI('home');
    if (h('hero-title')) h('hero-title').textContent = tUI('discoverTitle');
    if (h('hero-subtitle')) h('hero-subtitle').textContent = tUI('discoverSubtitle');
    if (h('crops-by-season')) h('crops-by-season').textContent = tUI('cropsBySeason');
    ['tab-monsoon','tab-winter','tab-summer'].forEach((id, i) => {
        const t = h(id);
        if (t) t.textContent = tSeason(['MONSOON','WINTER','SUMMER'][i]);
    });
    if (h('crop-details-heading')) h('crop-details-heading').textContent = tUI('cropDetails');
    if (h('footer-text')) h('footer-text').textContent = tUI('footer');
}

document.addEventListener('DOMContentLoaded', () => {
    renderLandCards();
    updateUIText();
    const langBtn = document.getElementById('lang-btn');
    const langDrop = document.getElementById('lang-dropdown');
    if (langBtn && langDrop) {
        langBtn.addEventListener('click', e => { e.stopPropagation(); langDrop.classList.toggle('open'); });
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.addEventListener('click', () => { setLanguage(opt.dataset.lang); langDrop.classList.remove('open'); });
        });
    }
    document.addEventListener('click', () => { const d = document.getElementById('lang-dropdown'); if (d) d.classList.remove('open'); });
});

function renderLandCards() {
    const container = document.getElementById('land-container');
    container.innerHTML = '';
    Object.keys(landData).forEach(key => {
        const land = landData[key];
        const name = tLand(key, 'name');
        const desc = tLand(key, 'description');
        const card = document.createElement('div');
        card.className = 'land-card';
        card.innerHTML = `
            <img src="${land.image}" alt="${name}" class="land-card-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22250%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22300%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2220%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage not found%3C/text%3E%3C/svg%3E'">
            <div class="land-card-content">
                <h3>${name}</h3>
                <p>${(desc || land.description || '').substring(0, 100)}...</p>
            </div>`;
        card.addEventListener('click', () => openLand(key));
        container.appendChild(card);
    });
}

function openLand(landKey) {
    currentLand = landKey;
    currentSeason = 'MONSOON';
    const land = landData[landKey];
    document.getElementById('land-breadcrumb').textContent = tLand(landKey, 'name');
    document.getElementById('land-image').src = land.image;
    document.getElementById('land-title').textContent = tLand(landKey, 'name');
    document.getElementById('land-description').textContent = tLand(landKey, 'description');
    renderCropsByLand(landKey, 'MONSOON');
    document.querySelectorAll('.season-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.season-tab')[0].classList.add('active');
    ['MONSOON','WINTER','SUMMER'].forEach((s, i) => {
        const tab = document.querySelectorAll('.season-tab')[i];
        if (tab) tab.textContent = tSeason(s);
    });
    switchPage('land-page');
}

function renderCropsByLand(landKey, season) {
    const container = document.getElementById('crops-container');
    container.innerHTML = '';
    const crops = (landData[landKey]?.crops?.[season]) || [];
    if (crops.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>' + tUI('noCrops') + '</p></div>';
        return;
    }
    crops.forEach(crop => {
        const card = document.createElement('div');
        card.className = 'crop-card';
        const dispName = tCrop(crop.name);
        card.innerHTML = `
            <img src="${crop.image}" alt="${dispName}" class="crop-card-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22250%22 height=%22200%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22250%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage not found%3C/text%3E%3C/svg%3E'">
            <div class="crop-card-content">
                <h3>${dispName}</h3>
                <p>${crop.details}</p>
            </div>`;
        card.addEventListener('click', () => openCrop(crop.name, season));
        container.appendChild(card);
    });
}

function showSeason(season) {
    currentSeason = season;
    document.querySelectorAll('.season-tab').forEach(t => t.classList.remove('active'));
    if (event?.target) event.target.classList.add('active');
    renderCropsByLand(currentLand, season);
}

function openCrop(cropName, season) {
    currentCrop = cropName;
    const land = landData[currentLand];
    const crops = land?.crops[season] || [];
    const crop = crops.find(c => c.name === cropName);
    document.getElementById('crop-land-link').textContent = tLand(currentLand, 'name');
    document.getElementById('crop-breadcrumb').textContent = tCrop(cropName);
    if (crop) {
        document.getElementById('crop-image').src = crop.image;
        document.getElementById('crop-title').textContent = tCrop(cropName);
        document.getElementById('crop-season-badge').textContent = tSeason(season);
        const description = cropDescriptions[cropName] || crop.details;
        document.getElementById('crop-details').innerHTML = `
            <div class="detail-item"><span class="detail-label">${tUI('cropName')}:</span><p>${tCrop(cropName)}</p></div>
            <div class="detail-item"><span class="detail-label">${tUI('growingSeason')}:</span><p>${tSeason(season)}</p></div>
            <div class="detail-item"><span class="detail-label">${tUI('landType')}:</span><p>${tLand(currentLand, 'name')}</p></div>
            <div class="detail-item"><span class="detail-label">${tUI('description')}:</span><p>${description}</p></div>
            <div class="detail-item"><span class="detail-label">${tUI('cultivationNotes')}:</span><p>${crop.details}</p></div>`;
    }
    switchPage('crop-page');
}

function goBackToLand() { switchPage('land-page'); }

function goHome() {
    currentLand = null;
    currentCrop = null;
    currentSeason = 'MONSOON';
    switchPage('home-page');
}

function switchPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageId);
    if (page) { page.classList.add('active'); window.scrollTo(0, 0); }
}

function getLandKeyByName(name) {
    for (const key in landData) { if (landData[key].name === name) return key; }
    return null;
}

function handleImageError(img) {
    img.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3ENo Image%3C/text%3E%3C/svg%3E';
}