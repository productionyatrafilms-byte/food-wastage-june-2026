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
            const respect = data[language].respect;
            const respect1 = data[language].respect1;
            const respect2 = data[language].respect2;
            const respect3 = data[language].respect3;
            const respect4 = data[language].respect4;
            const respect5 = data[language].respect5;
            const respect6 = data[language].respect6;
            // Update the DOM
            document.querySelector("h1").textContent = respect;
            document.querySelector(".p1").textContent = respect1;
            document.querySelector(".p2").textContent = respect2;
            document.querySelector(".p3").textContent = respect3;
            document.querySelector(".p4").textContent = respect4;
            document.querySelector(".p5").textContent = respect5;
            document.querySelector(".p6").textContent = respect6;
        })
        .catch((error) => console.error("Error fetching data:", error));
}