const pages = document.querySelectorAll('.page');
const navPills = document.querySelectorAll('.nav-pill');
const mainHeader = document.getElementById('mainHeader');
const navMenu = document.getElementById('navMenu');
const mobileToggle = document.getElementById('mobileToggle');
const progressFill = document.getElementById('progressFill');
const bgPhotoLayer = document.getElementById('bgPhotoLayer');

let currentPage = 0;
const totalContentPages = pages.length - 1;

// უკანა ფონის ფოტოები შენი ლინკებით
const pageBackgrounds = {
    0: "url('https://upload.wikimedia.org/wikipedia/commons/b/b7/Greater_Ritsa_Lake.jpg?utm_source=ka.wikipedia.org&utm_campaign=index&utm_content=original')",
    1: "url('https://jam-news.net/app/uploads/2025/07/original.jpg')",
    2: "url('https://jam-news.net/app/uploads/2025/07/original.jpg')",
    3: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsf3b2m57xogblEKsSBJt80XRvkhtR9RHzyG5E2085EKN9y8_ZKkDMewUR&s=10')",
    4: "url('https://cdn.georgiantravelguide.com/storage/files/afkhazeti-abkhazia-1.jpg')",
    5: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw7R4WYz3o__CDvqeDvDAGt9gpIkS7qNklMXHK8u0BjjGcPk7Grm7taGUw&s=10')",
    6: "url('https://upload.wikimedia.org/wikipedia/commons/c/c7/Novoafonsky_monastyr.jpg?utm_source=ka.wikipedia.org&utm_campaign=index&utm_content=original')",
    7: "url('https://upload.wikimedia.org/wikipedia/commons/c/c7/Novoafonsky_monastyr.jpg?utm_source=ka.wikipedia.org&utm_campaign=index&utm_content=original')"
};

function updateBackground(pageNumber) {
    if (pageBackgrounds[pageNumber]) {
        bgPhotoLayer.style.backgroundImage = pageBackgrounds[pageNumber];
    }
}

function goToPage(pageNumber) {
    if (pageNumber < 0 || pageNumber > totalContentPages) return;
    currentPage = pageNumber;

    pages.forEach(page => page.classList.remove('active'));
    const targetPageEl = document.getElementById(`page-${pageNumber}`);
    if (targetPageEl) {
        targetPageEl.classList.add('active');
    }

    updateBackground(pageNumber);

    if (pageNumber === 0) {
        mainHeader.classList.add('hidden');
        progressFill.style.width = '0%';
    } else {
        mainHeader.classList.remove('hidden');
        const percent = (pageNumber / totalContentPages) * 100;
        progressFill.style.width = `${percent}%`;
    }

    navPills.forEach(pill => {
        pill.classList.remove('active');
        if (Number(pill.dataset.page) === pageNumber) {
            pill.classList.add('active');
        }
    });

    navMenu.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navPills.forEach(pill => {
    pill.addEventListener('click', () => {
        goToPage(Number(pill.dataset.page));
    });
});

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        goToPage(currentPage + 1);
    } else if (e.key === 'ArrowLeft') {
        goToPage(currentPage - 1);
    }
});

// საწყისი ფონის დაყენება ჩატვირთვისას
updateBackground(0);