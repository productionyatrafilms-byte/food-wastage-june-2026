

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
        },
        slideChange: function () {
            toggleNavigationButtons(this);
        },
        reachEnd: function () {
            toggleNavigationButtons(this);
        },
        reachBeginning: function () {
            toggleNavigationButtons(this);
        },
    },
});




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
            const why = data[language].why;
            const why1 = data[language].why1;
            const why2 = data[language].why2;
            const why3 = data[language].why3;
            const why4 = data[language].why4;
            // Update the DOM
            document.querySelector("h1").textContent = why;
            document.querySelector(".p1").textContent = why1;
            document.querySelector(".p2").textContent = why2;
            document.querySelector(".p3").textContent = why3;
            document.querySelector(".p4").textContent = why4;
        })
        .catch((error) => console.error("Error fetching data:", error));
}