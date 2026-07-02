var swiper;
var isLastClick = false;  // detect 2nd click on last slide

function initSwiper() {
  swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    keyboard: true,
    loop: false, // IMPORTANT: loop must be OFF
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
        isLastClick = false; // reset click when user moves manually
      }
    }
  });

  addNextButtonLogic();
}



function toggleNavigationButtons(swiper) {
  const prevButton = document.querySelector(".swiper-button-custom-prev");
  const nextButton = document.querySelector(".swiper-button-custom-next");

  prevButton.style.display = swiper.isBeginning ? "none" : "block";
  nextButton.style.display = "block";
}



function addNextButtonLogic() {
  const nextButton = document.querySelector(".swiper-button-custom-next");

  nextButton.addEventListener("click", function () {
    if (swiper.isEnd) {

      if (!isLastClick) {
        // First click on last slide → do nothing (stay here)
        isLastClick = true;
      } else {
        // Second click → redirect to home page
        window.location.href = "home.html";
      }

    } else {
      isLastClick = false;
    }
  });
}

initSwiper();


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
            const respon = data[language].respon;
            const respon1 = data[language].respon1;
            const respon2 = data[language].respon2;
            const respon3 = data[language].respon3;
            // Update the DOM
            document.querySelector("h1").textContent = respon;
            document.querySelector(".p1").textContent = respon1;
            document.querySelector(".p2").textContent = respon2;
            document.querySelector(".p3").textContent = respon3;
        })
        .catch((error) => console.error("Error fetching data:", error));
}