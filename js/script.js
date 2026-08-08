
console.log("Imagination Restaurant Loaded");

const page = location.pathname.split("/").pop();

const menus = [
{
    id:1,
    name:"ビーフステーキ",
    price:1800,
    category:"Main",
    image:"images/steak.jpg",
    description:"肉汁たっぷりの人気No.1ステーキ"
},
{
    id:2,
    name:"カルボナーラ",
    price:1200,
    category:"Pasta",
    image:"images/carbonara.jpg",
    description:"濃厚クリームソースのパスタ"
},
{
    id:3,
    name:"マルゲリータ",
    price:1300,
    category:"Pizza",
    image:"images/pizza.jpg",
    description:"石窯で焼き上げた本格ピザ"
},
{
    id:4,
    name:"シーフードパエリア",
    price:1700,
    category:"Rice",
    image:"images/paella.jpg",
    description:"魚介の旨味が詰まった一皿"
},
{
    id:5,
    name:"シーザーサラダ",
    price:850,
    category:"Salad",
    image:"images/salad.jpg",
    description:"新鮮野菜を使用"
},
{
    id:6,
    name:"チーズケーキ",
    price:700,
    category:"Dessert",
    image:"images/cake.jpg",
    description:"自家製ベイクドチーズケーキ"
},
{
    id:7,
    name:"ティラミス",
    price:750,
    category:"Dessert",
    image:"images/tiramisu.jpg",
    description:"イタリア伝統の味"
},
{
    id:8,
    name:"アイスコーヒー",
    price:450,
    category:"Drink",
    image:"images/coffee.jpg",
    description:"香り豊かなブレンド"
}
];

const galleryImages=[
{
    image:"images/steak.jpg",
    title:"ビーフステーキ",
    category:"food"
},
{
    image:"images/carbonara.jpg",
    title:"カルボナーラ",
    category:"food"
},
{
    image:"images/pizza.jpg",
    title:"マルゲリータ",
    category:"food"
},
{
    image:"images/cake.jpg",
    title:"チーズケーキ",
    category:"dessert"
},
{
    image:"images/interior1.jpg",
    title:"店内",
    category:"interior"
},
{
    image:"images/interior2.jpg",
    title:"カウンター席",
    category:"interior"
}
];

function $(id){
    return document.getElementById(id);
}

function formatPrice(price){
    return "¥" + price.toLocaleString();
}

function getRandomMenu(){
    return menus[
        Math.floor(Math.random()*menus.length)
    ];
}

function createMenuCard(menu){
    return `
    <div class="menu-card">
        <img src="${menu.image}" alt="${menu.name}">
        <div class="menu-content">
            <h3>${menu.name}</h3>
            <p>${menu.description}</p>
            <p class="price">
                ${formatPrice(menu.price)}
            </p>
            <span class="category">
                ${menu.category}
            </span>
        </div>
    </div>
    `;
}

function createGalleryCard(item){
    return `
    <div class="gallery-item">
        <img src="${item.image}" alt="${item.title}" data-title="${item.title}">
    </div>
    `;
}
console.log("Data Loaded");
console.log(menus);
console.log(galleryImages);

function displayMenus(menuList) {
    const container = $("menuContainer");
    if (!container) return;
    container.innerHTML = "";
    menuList.forEach(menu => {
        container.insertAdjacentHTML(
            "beforeend",
            createMenuCard(menu)
        );
    });
    updateMenuCount(menuList.length);
}

function updateMenuCount(count) {
    const menuCount = $("menuCount");
    if (!menuCount) return;
    menuCount.textContent = `メニュー数：${count}件`;
}

function searchMenus() {
    const searchBox = $("searchBox");
    if (!searchBox) return;
    const keyword = searchBox.value.trim().toLowerCase();
    if (keyword === "") {
        displayMenus(menus);
        return;
    }
    const result = menus.filter(menu => {
        return (
            menu.name.toLowerCase().includes(keyword) ||
            menu.category.toLowerCase().includes(keyword) ||
            menu.description.toLowerCase().includes(keyword)
        );
    });
    displayMenus(result);
    console.log("検索:", keyword);
}

function resetSearch() {
    const searchBox = $("searchBox");
    if (!searchBox) return;
    searchBox.value = "";
    displayMenus(menus);
}

function showRandomMenu() {
    const area = $("randomMenu");
    if (!area) return;
    const menu = getRandomMenu();
    area.innerHTML = `
        <div class="menu-card">
            <img src="${menu.image}" alt="${menu.name}">
            <div class="menu-content">
                <h3>${menu.name}</h3>
                <p>${menu.description}</p>
                <p class="price">
                    ${formatPrice(menu.price)}
                </p>
            </div>
        </div>
    `;
}

function showTodayRecommendation() {
    const area = $("recommendArea");
    if (!area) return;
    const menu = getRandomMenu();
    area.innerHTML = `
        <h3>Today's Recommendation</h3>
        <br>
        <div class="menu-card">
            <img src="${menu.image}" alt="${menu.name}">
            <div class="menu-content">
                <h3>${menu.name}</h3>
                <p>${menu.description}</p>
                <p class="price">
                    ${formatPrice(menu.price)}
                </p>
            </div>
        </div>
        <br>
        <button id="recommendBtn" class="btn">
            別のおすすめを見る
        </button>
    `;
    const button = $("recommendBtn");
    button.addEventListener("click", showTodayRecommendation);
}

function initializeMenuPage() {
    if (!$("menuContainer")) return;
    displayMenus(menus);
    const searchButton = $("searchBtn");
    if (searchButton) {
        searchButton.addEventListener(
            "click",
            searchMenus
        );
    }
    const resetButton = $("resetBtn");
    if (resetButton) {
        resetButton.addEventListener(
            "click",
            resetSearch
        );
    }
    const randomButton = $("randomMenuBtn");
    if (randomButton) {
        randomButton.addEventListener(
            "click",
            showRandomMenu
        );
    }
    const searchBox = $("searchBox");
    if (searchBox) {
        searchBox.addEventListener(
            "keyup",
            searchMenus
        );
    }
}

function initializeIndexPage() {
    if (!$("recommendArea")) return;
    showTodayRecommendation();
}
console.log("Part2 Loaded");

function displayGallery(imageList) {
    const container = $("galleryContainer");
    if (!container) return;
    container.innerHTML = "";
    imageList.forEach(item => {
        container.insertAdjacentHTML(
            "beforeend",
            createGalleryCard(item)
        );
    });
}

function filterGallery(category) {
    let result = galleryImages;
    if (category !== "all") {
        result = galleryImages.filter(item => {
            return item.category === category;
        });
    }
    displayGallery(result);
    registerGalleryEvents();
}

function initializeGalleryFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    if (buttons.length === 0) return;
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            buttons.forEach(btn => {
                btn.classList.remove("active");
            });
            button.classList.add("active");
            const category = button.dataset.category;
            filterGallery(category);
        });
    });
}

function initializeGalleryPage() {
    if (!$("galleryContainer")) return;
displayGallery(galleryImages);
registerGalleryEvents();
initializeGalleryFilter();
initializeModal();
}
console.log("Gallery Ready");

function openModal(imageSrc, title) {
    const modal = $("imageModal");
    const modalImage = $("modalImage");
    const caption = $("modalCaption");
    if (!modal || !modalImage || !caption) return;
    modal.style.display = "block";
    modalImage.src = imageSrc;
    modalImage.alt = title;
    caption.textContent = title;
}

function closeModal() {
    const modal = $("imageModal");
    if (!modal) return;
    modal.style.display = "none";
}
// 画像クリックイベント
function registerGalleryEvents() {
    const images = document.querySelectorAll(".gallery-item img");
    images.forEach(image => {
        image.addEventListener("click", () => {
            openModal(
                image.src,
                image.dataset.title
            );
        });
    });
}

function initializeModal() {
    const modal = $("imageModal");
    const closeButton = $("closeModal");
    if (!modal) return;
    if (closeButton) {
        closeButton.addEventListener(
            "click",
            closeModal
        );
    }
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
}
console.log("Gallery Modal Ready");

let currentSlideIndex = 0;
function updateSlide() {
    const slideImage = $("slideImage");
    if (!slideImage) return;
    slideImage.src = galleryImages[currentSlideIndex].image;
    slideImage.alt = galleryImages[currentSlideIndex].title;
}
function nextSlide() {
    currentSlideIndex++;
    if (currentSlideIndex >= galleryImages.length) {
        currentSlideIndex = 0;
    }
    updateSlide();
}
function previousSlide() {
    currentSlideIndex--;
    if (currentSlideIndex < 0) {
        currentSlideIndex = galleryImages.length - 1;
    }
    updateSlide();
}
function initializeSlideShow() {
    if (!$("slideImage")) return;
    updateSlide();
    const nextButton = $("nextBtn");
    const prevButton = $("prevBtn");
    if (nextButton) {
        nextButton.addEventListener(
            "click",
            nextSlide
        );
    }
    if (prevButton) {
        prevButton.addEventListener(
            "click",
            previousSlide
        );
    }

    setInterval(nextSlide, 5000);
}
/*ダークモード関連*/
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark =
        document.body.classList.contains("dark-mode");
    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
}
function initializeDarkMode() {
    const button = $("themeBtn");
    if (!button) return;
    const savedTheme =
        localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
    button.addEventListener(
        "click",
        toggleDarkMode
    );
}

function initializeCommonEvents() {
    initializeDarkMode();
    initializeSlideShow();
}
console.log("Part4 Loaded");

/* お問い合わせフォーム関連*/

function validateContactForm() {
    const name = $("name");
    const email = $("email");
    const message = $("message");
    if (!name || !email || !message) return false;
    if (name.value.trim() === "") {
        alert("お名前を入力してください。");
        name.focus();
        return false;
    }
    if (email.value.trim() === "") {
        alert("メールアドレスを入力してください。");
        email.focus();
        return false;
    }
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        alert("メールアドレスの形式が正しくありません。");
        email.focus();
        return false;
    }
    if (message.value.trim() === "") {
        alert("お問い合わせ内容を入力してください。");
        message.focus();
        return false;
    }
    return true;
}

function submitContactForm(event) {
    event.preventDefault();
    if (!validateContactForm()) return;
    alert("お問い合わせありがとうございました。");
    const form = $("contactForm");
    if (form) {
        form.reset();
    }
}
/* お問い合わせページ初期化*/ 
function initializeContactPage() {
    const form = $("contactForm");
    if (!form) return;
    form.addEventListener(
        "submit",
        submitContactForm
    );
}
/* ページ初期化関連 */
function initializePage() {
    initializeCommonEvents();
    switch (page) {
        case "index.html":
        case "":
            initializeIndexPage();
            break;
        case "menu.html":
            initializeMenuPage();
            break;
        case "gallery.html":
            initializeGalleryPage();
            break;
        case "contact.html":
            initializeContactPage();
            break;
    }
}
document.addEventListener(
    "DOMContentLoaded",
    () => {
        initializePage();

        console.log("All Initialize Complete");
    }
);

console.log("Part5 Loaded");