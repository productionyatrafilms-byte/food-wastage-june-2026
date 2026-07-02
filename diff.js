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

function openvideo() {
  const wrapper = document.querySelector(".video-wrapper");
  const video = wrapper.querySelector("video");

  // Set your video source
  video.src = "assets/videos/food_waste_sol.mp4";

  wrapper.classList.remove("hidden");
  video.play();
}

function closevideo1() {
  const wrapper = document.querySelector(".video-wrapper");
  const video = wrapper.querySelector("video");

  video.pause();
  video.src = "";
  wrapper.classList.add("hidden");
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
            const diff = data[language].diff;
            const diff1 = data[language].diff1;
            const diff2 = data[language].diff2;
            const diff3 = data[language].diff3;
            const diff4 = data[language].diff4;
            const diff5 = data[language].diff5;
           

            // Update the DOM
            document.querySelector("h1").textContent = diff;
            document.querySelector(".p1").textContent = diff1;
            document.querySelector(".p2").textContent = diff2;
            document.querySelector(".p3").textContent = diff3;
            document.querySelector(".p4").textContent = diff4;
            document.querySelector(".p5").textContent = diff5;

        })
        .catch((error) => console.error("Error fetching data:", error));
}