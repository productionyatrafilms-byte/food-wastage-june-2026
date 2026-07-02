var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    keyboard: true,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-custom-next",
        prevEl: ".swiper-button-custom-prev",
    },
    on: {
        init: function () {
            toggleNavigationButtons(this);
             loadActiveIframe(this);
        },
        slideChange: function () {
            toggleNavigationButtons(this);
             loadActiveIframe(this);
        },
        reachEnd: function () {
            toggleNavigationButtons(this);
        },
        reachBeginning: function () {
            toggleNavigationButtons(this);
             loadActiveIframe(this);
        },
    },
});
function loadActiveIframe(swiper) {
    const allFrames = document.querySelectorAll(".swiper-slide iframe");

    allFrames.forEach((frame) => {
        frame.src = ""; // unload all frames
    });

    // Get the active slide element
    const activeSlide = swiper.slides[swiper.activeIndex];

    // Get the iframe inside the active slide
    const activeIframe = activeSlide.querySelector("iframe");

    if (activeIframe) {
        const dataSrc = activeIframe.getAttribute("data-src");
        if (dataSrc && activeIframe.src !== dataSrc) {
            activeIframe.src = dataSrc; // load only this iframe
        }
    }
}




function toggleNavigationButtons(swiper) {
    const prevButton = document.querySelector('.swiper-button-custom-prev');
    const nextButton = document.querySelector('.swiper-button-custom-next');

    // Hide the previous button when on the first slide
    if (swiper.isBeginning) {
        prevButton.style.display = 'none';
    } else {
        prevButton.style.display = 'block';
    }

    // Hide the next button when on the last slide
    if (swiper.isEnd) {
        nextButton.style.display = 'none';
    } else {
        nextButton.style.display = 'block';
    }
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
            const disad = data[language].disad;
            const disad2 = data[language].disad2;
            const disad3 = data[language].disad3;
            const disad4 = data[language].disad4;
            const disad5 = data[language].disad5;

            // Update the DOM
            document.querySelector("h1").textContent = disad;
            document.querySelector(".p2").textContent = disad2;
            document.querySelector(".p3").textContent = disad3;
            document.querySelector(".p4").textContent = disad4;
            document.querySelector(".p5").textContent = disad5;

        })
        .catch((error) => console.error("Error fetching data:", error));
}