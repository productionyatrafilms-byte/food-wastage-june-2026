var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    on: {
        init: function () {
            loadActiveIframe(this);
        },
        slideChange: function () {
            loadActiveIframe(this);
        }
    },
});

function loadActiveIframe(swiper) {
    const slides = document.querySelectorAll(".swiper-slide iframe");

    slides.forEach((frame, index) => {
        const dataSrc = frame.getAttribute("data-src");
        if (!dataSrc) return;

        // FIX: use realIndex (works when loop = true)
        if (index === swiper.realIndex) {
            if (frame.src !== dataSrc) {
                frame.src = dataSrc;
            }
        } else {
            frame.src = "";
        }
    });
}





const englishButton = document.getElementById("englishButton");
const hindiButton = document.getElementById("hindiButton");
const gujaratiButton = document.getElementById("gujaratiButton");

// Default language is English
updateText("English");

// Event listeners for each language button
englishButton.addEventListener("click", () => {
    updateText("English");
});

hindiButton.addEventListener("click", () => {
    updateText("Hindi");
});

gujaratiButton.addEventListener("click", () => {
    updateText("Gujrati");
});

function updateText(language) {
    fetch("json/data.json")
        .then((response) => response.json())
        .then((data) => {
            // Access the English title
            const what = data[language].what;
            const what1 = data[language].what1;
            // Update the DOM
            document.querySelector("h1").textContent = what;
            document.querySelector(".swiper-slide p").textContent = what1;
        })
        .catch((error) => console.error("Error fetching data:", error));
}