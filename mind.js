function generateCoverImage(title, category) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 600;
    let color1, color2;
    switch(category) {
        case 'ديني': color1 = '#2c5530'; color2 = '#1a3a1a'; break;
        case 'فانتازيا': color1 = '#4a2e6b'; color2 = '#2a1a3a'; break;
        case 'تنميه بشريه': color1 = '#2a6b6b'; color2 = '#1a3a3a'; break;
        case 'رعب': color1 = '#5e2a2a'; color2 = '#3a1a1a'; break;
        case 'رومانسي': color1 = '#8b4c6b'; color2 = '#5a2a3a'; break;
        case 'غموض': color1 = '#3a5e6b'; color2 = '#1a3a4a'; break;
        default: color1 = '#4a6b3a'; color2 = '#2a3a1a';
    }
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#d2a679';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    ctx.strokeStyle = '#f3d382';
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
    ctx.fillStyle = '#f3d382';
    ctx.font = `400 ${title.length > 20 ? '26px' : '32px'} 'Cairo'`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let lines = [];
    if (title.length > 18) {
        let mid = Math.floor(title.length / 2);
        let splitIndex = title.lastIndexOf(' ', mid);
        if (splitIndex === -1) splitIndex = mid;
        lines.push(title.substring(0, splitIndex));
        lines.push(title.substring(splitIndex + 1));
    } else {
        lines.push(title);
    }
    if (lines.length === 1) {
        ctx.fillText(lines[0], canvas.width/2, canvas.height/2 - 20);
        ctx.font = '40px "Font Awesome 6 Free"';
        ctx.fillStyle = '#d2a679';
        ctx.fillText('📖', canvas.width/2, canvas.height/2 + 40);
    } else {
        ctx.font = `400 26px 'Cairo'`;
        ctx.fillText(lines[0], canvas.width/2, canvas.height/2 - 25);
        ctx.fillText(lines[1], canvas.width/2, canvas.height/2 + 15);
        ctx.font = '36px "Font Awesome 6 Free"';
        ctx.fillStyle = '#d2a679';
        ctx.fillText('📚', canvas.width/2, canvas.height/2 + 65);
    }
    ctx.font = `18px 'Cairo'`;
    ctx.fillStyle = '#bcae8b';
    ctx.fillText(category, canvas.width/2, canvas.height - 50);
    return canvas.toDataURL();
}

const booksData = [
    { title: "رسائل من القرآن", category: "ديني", desc: "تأملات روحية ورسائل خالدة من آيات الذكر الحكيم." },
    { title: "لعلهم يتفكرون", category: "ديني", desc: "دعوة للتفكر في خلق الله وآياته." },
    { title: "علمتني آية", category: "ديني", desc: "قصص وعبر مستوحاة من آيات قرآنية." },
    { title: "مع النبي", category: "ديني", desc: "سيرة نبوية عطرة بأسلوب محبب." },
    { title: "كوني صحابية", category: "ديني", desc: "قصص الصحابيات ونماذج العزة والإيمان." },
    { title: "واحة اليعقوب", category: "فانتازيا", desc: "رحلة سحرية إلى واحة مفقودة." },
    { title: "فتاة الياقوت الزرقاء", category: "فانتازيا", desc: "قصة فتاة تمتلك جوهرة خارقة." },
    { title: "أرض زيكولا", category: "فانتازيا", desc: "ملحمة خيالية عن مملكة غامضة." },
    { title: "تروفانتس", category: "فانتازيا", desc: "أساطير شعبية ممزوجة بالخيال." },
    { title: "ايكادولى", category: "فانتازيا", desc: "سلسلة خيالية ملحمية." },
    { title: "جلسات نفسية", category: "تنميه بشريه", desc: "تقنيات العلاج النفسي." },
    { title: "عقدك النفسية سجنك الأبدي", category: "تنميه بشريه", desc: "تحرر من قيودك النفسية." },
    { title: "قوة عقلك", category: "تنميه بشريه", desc: "استراتيجيات لتسخير طاقة عقلك." },
    { title: "وهم الإختيار", category: "تنميه بشريه", desc: "تحليل فلسفي لحرية الإرادة." },
    { title: "محاط بالمرضى النفسيين", category: "تنميه بشريه", desc: "دليل التعامل مع الشخصيات السامة." },
    { title: "Atomic Habits", category: "تنميه بشريه", desc: "العادات الذرية: تغييرات صغيرة نتائج هائلة." },
    { title: "The Power of Now", category: "تنميه بشريه", desc: "قوة الحاضر: درب عقلك على العيش في اللحظة." },
    { title: "Rich Dad Poor Dad", category: "تنميه بشريه", desc: "أسرار الغنى والثقافة المالية." },
    { title: "The 7 Habits of Highly Effective People", category: "تنميه بشريه", desc: "سبع عادات للأشخاص الأكثر فعالية." },
    { title: "Think and Grow Rich", category: "تنميه بشريه", desc: "فكر تصبح غنياً .. قوة العقل في صناعة الثروة." },
    { title: "Dracula", category: "رعب", desc: "رواية مصاص الدماء دراكولا." },
    { title: "Frankenstein", category: "رعب", desc: "مأساة العالم الذي خلق وحشاً." },
    { title: "The Woman in Black", category: "رعب", desc: "قصة أشباح مثيرة." },
    { title: "The Shining", category: "رعب", desc: "فندق مسكون وكابوس الجنون." },
    { title: "Coraline", category: "رعب", desc: "عالم موازٍ مخيف." },
    { title: "أحلام الياسمين", category: "رومانسي", desc: "قصة حب مؤثرة." },
    { title: "لغز القصر المهجور", category: "غموض", desc: "تشويق وألغاز." }
];

// جلب الصور من Google Books API
async function fetchCoverFromGoogle(title, category, idx) {
    const query = encodeURIComponent(title);
    const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=1`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.items && data.items[0]?.volumeInfo?.imageLinks?.thumbnail) {
            let img = data.items[0].volumeInfo.imageLinks.thumbnail;
            if (img.startsWith('http://')) img = 'https://' + img.slice(7);
            booksData[idx].img = img;
        } else {
            booksData[idx].img = generateCoverImage(title, category);
        }
    } catch(e) {
        booksData[idx].img = generateCoverImage(title, category);
    }
    filterAndRender();
}

// تحميل جميع الأغلفة
async function loadAllCovers() {
    for (let i = 0; i < booksData.length; i++) {
        if (!booksData[i].img) {
            await fetchCoverFromGoogle(booksData[i].title, booksData[i].category, i);
        }
    }
}

const categories = ["الكل", ...new Set(booksData.map(b => b.category))];
let currentCategory = "الكل";
let currentSearch = "";

function renderCategories() {
    const container = document.getElementById("categoriesContainer");
    if (!container) return;
    container.innerHTML = "";
    categories.forEach(cat => {
        const btn = document.createElement("div");
        btn.classList.add("category-btn");
        if (cat === currentCategory) btn.classList.add("active");
        btn.textContent = cat;
        btn.addEventListener("click", () => {
            currentCategory = cat;
            renderCategories();
            filterAndRender();
        });
        container.appendChild(btn);
    });
}

function filterAndRender() {
    let filtered = booksData.filter(book => {
        const matchCat = currentCategory === "الكل" || book.category === currentCategory;
        const matchSearch = book.title.toLowerCase().includes(currentSearch.toLowerCase()) || book.desc.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCat && matchSearch;
    });
    const grid = document.getElementById("bookGrid");
    if (!grid) return;
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results">📭 لا توجد كتب مطابقة</div>`;
        return;
    }
    grid.innerHTML = "";
    filtered.forEach((book, idx) => {
        const imgSrc = book.img || generateCoverImage(book.title, book.category);
        const card = document.createElement("div");
        card.className = "book-card";
        card.innerHTML = `
            <div class="image-box">
                <img src="${imgSrc}" alt="${book.title}" loading="lazy">
                <span class="tag">${book.category}</span>
            </div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-meta">
                    <button class="details-btn" data-index="${idx}">📖 التفاصيل</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    document.querySelectorAll('.details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(btn.getAttribute('data-index'));
            if (filtered[index]) openModal(filtered[index]);
        });
    });
}

function openModal(book) {
    const modal = document.getElementById("bookModal");
    if (!modal) return;
    document.getElementById("modalTitle").innerText = book.title;
    document.getElementById("modalDesc").innerHTML = book.desc;
    document.getElementById("modalCategory").innerHTML = `<i class="fas fa-tag"></i> ${book.category}`;
    modal.style.display = "flex";
}

function closeModal() {
    const modal = document.getElementById("bookModal");
    if (modal) modal.style.display = "none";
}

// تسجيل الخروج
function logout() {
    localStorage.removeItem("library_user");
    window.location.href = "login.html";
}

// التحقق من تسجيل الدخول
function checkAuth() {
    const user = localStorage.getItem("library_user");
    if (!user && window.location.pathname.includes("index.html")) {
        window.location.href = "login.html";
    }
    const welcomeSpan = document.getElementById("welcomeUser");
    if (welcomeSpan && user) welcomeSpan.innerHTML = `<i class="fas fa-user"></i> مرحباً ${user}`;
}

document.addEventListener("DOMContentLoaded", () => {
    checkAuth();
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", logout);
    renderCategories();
    filterAndRender();
    loadAllCovers();
    
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value.trim();
            filterAndRender();
        });
    }
    const closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.onclick = closeModal;
    window.onclick = (e) => {
        const modal = document.getElementById("bookModal");
        if (e.target === modal) closeModal();
    };
});