const searchInput = document.getElementById("searchInput");
const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let allImages = [
    { name: "Кіт", src: "https://placekitten.com/300/200" },
    { name: "Собака", src: "https://placedog.net/300/200" },
    { name: "Місто", src: "https://picsum.photos/300/200?random=1" },
    { name: "Гори", src: "https://picsum.photos/300/200?random=2" },
    { name: "Ліс", src: "https://picsum.photos/300/200?random=3" },
    { name: "Море", src: "https://picsum.photos/300/200?random=4" },
    { name: "Пустеля", src: "https://picsum.photos/300/200?random=5" },
    { name: "Квітка", src: "https://picsum.photos/300/200?random=6" },
    { name: "Озеро", src: "https://picsum.photos/300/200?random=7" },
    { name: "Замок", src: "https://picsum.photos/300/200?random=8" }
];

let visibleCount = 6;

// Функція для відмалювання
function renderGallery(images) {
    gallery.innerHTML = "";
    images.slice(0, visibleCount).forEach(img => {
        const div = document.createElement("div");
        div.classList.add("gallery-item");
        div.innerHTML = `<img src="${img.src}" alt="${img.name}"><p>${img.name}</p>`;
        gallery.appendChild(div);
    });
}

// Фільтрація пошуком
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = allImages.filter(img => img.name.toLowerCase().includes(value));
    renderGallery(filtered);
});

// Кнопка "Показати ще"
loadMoreBtn.addEventListener("click", () => {
    visibleCount += 6;
    renderGallery(allImages);
});

// Старт
renderGallery(allImages);
