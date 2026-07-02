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

function checkOrientation() {
    if (window.innerHeight > window.innerWidth) {
        const message = "For the best experience, please rotate your device to landscape mode.";
        alert(message);
    }
}

checkOrientation();

window.addEventListener('resize', checkOrientation);
window.addEventListener('orientationchange', checkOrientation);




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
            const camp = data[language].camp;
            const camp1 = data[language].camp1;
            const camp2 = data[language].camp2;
            const camp3 = data[language].camp3;
            const camp4 = data[language].camp4;
            const camp5 = data[language].camp5;
            const camp6 = data[language].camp6;
            const camp7 = data[language].camp7;
            const camp8 = data[language].camp8;
            // Update the DOM
            document.querySelector("h1").textContent = camp;
            document.querySelector(".p1").textContent = camp1;
            document.querySelector(".p2").textContent = camp2;
            document.querySelector(".p3").textContent = camp3;
            document.querySelector(".p4").textContent = camp4;
            document.querySelector(".p5").textContent = camp5;
            document.querySelector(".p6").textContent = camp6;
            document.querySelector(".p7").textContent = camp7;
            document.querySelector(".p8").textContent = camp8;
        })
        .catch((error) => console.error("Error fetching data:", error));
}