document.addEventListener("DOMContentLoaded", () => {

    /* =========================
        BURGER MENU
    ========================== */

    const burger = document.querySelector(".header__burger");
    const menu = document.querySelector(".header__menu");

    if (burger && menu) {
        burger.addEventListener("click", () => {
            menu.classList.toggle("is-open");
            burger.classList.toggle("is-active");
        });
    }

    /* =========================
        SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: "smooth"
                });
            }

            if (menu) menu.classList.remove("is-open");
            if (burger) burger.classList.remove("is-active");
        });
    });

    /* =========================
        SWIPER
    ========================== */

    const gallerySwiper = new Swiper(".gallerySwiper", {
        slidesPerView: 1,
        centeredSlides: true,
        loop: true,
        speed: 900,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },

        pagination: {
            el: ".gallery-pagination",
            clickable: true,
        },

        keyboard: {
            enabled: true,
        }
    });

    const testimonialsSwiper = new Swiper(".testimonialsSwiper", {
        slidesPerView: 1,
        loop: true,
        speed: 700,
        spaceBetween: 24,

        pagination: {
            el: ".testimonials-pagination",
            clickable: true,
        },

        navigation: {
            nextEl: ".testimonials-button-next",
            prevEl: ".testimonials-button-prev",
        },

        autoplay: {
            delay: 100000,
            disableOnInteraction: false,
        }
    });

    /* =========================
        EXHIBITION LAYOUT (ADAPTIVE)
    ========================== */

    document.querySelectorAll(".gallery-card").forEach((card, index) => {

        const imgs = card.querySelectorAll("img");

        const w = card.offsetWidth;

        const layouts = [
            [
                { x: w * 0.05, y: 40 },
                { x: w * 0.25, y: 140 },
                { x: w * 0.45, y: 60 },
                { x: w * 0.65, y: 180 },
                { x: w * 0.82, y: 90 }
            ],
            [
                { x: w * 0.05, y: 40 },
                { x: w * 0.25, y: 140 },
                { x: w * 0.45, y: 60 },
                { x: w * 0.65, y: 180 },
                { x: w * 0.82, y: 90 }
            ]
        ];

        const layout = layouts[index % layouts.length];

        imgs.forEach((img, i) => {

            const pos = layout[i];
            if (!pos) return;

            const offsetX = (Math.random() * 16 - 8);
            const offsetY = (Math.random() * 16 - 8);
            const rot = (Math.random() * 6 - 3);

            img.style.left = (pos.x + offsetX) + "px";
            img.style.top = (pos.y + offsetY) + "px";

            img.style.transform = `rotate(${rot}deg)`;
        });
    });

    const imageLightbox = document.createElement("div");
    imageLightbox.className = "image-lightbox";
    document.body.appendChild(imageLightbox);

    imageLightbox.addEventListener("click", () => {
        imageLightbox.classList.remove("is-open");
        imageLightbox.innerHTML = "";
    });

    document.querySelectorAll(".gallery-card img").forEach(image => {
        image.addEventListener("click", event => {
            event.stopPropagation();
            const preview = document.createElement("img");
            preview.src = image.src;
            preview.alt = image.alt || "Photo";
            imageLightbox.innerHTML = "";
            imageLightbox.appendChild(preview);
            imageLightbox.classList.add("is-open");
        });
    });

});

document.querySelectorAll(".faq__item").forEach(item => {

    const button = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer");

    if (!button || !answer) return;

    button.addEventListener("click", () => {

        const isOpen = item.classList.contains("is-open");

        document.querySelectorAll(".faq__item").forEach(el => {
            el.classList.remove("is-open");
            const ans = el.querySelector(".faq__answer");
            if (ans) ans.style.maxHeight = null;
        });

        if (!isOpen) {
            item.classList.add("is-open");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

