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
  },
});

function loadActiveIframe(swiper) {
  const allFrames = document.querySelectorAll(".swiper-slide iframe");

  allFrames.forEach((frame) => {
    frame.src = "";
  });

  const activeSlide = swiper.slides[swiper.activeIndex];
  const activeIframe = activeSlide.querySelector("iframe");

  if (activeIframe) {
    const dataSrc = activeIframe.getAttribute("data-src");

    if (dataSrc) {
      activeIframe.src = dataSrc;
    }
  }
}

function toggleNavigationButtons(swiper) {
  const prevButton = document.querySelector(".swiper-button-custom-prev");
  const nextButton = document.querySelector(".swiper-button-custom-next");

  if (!prevButton || !nextButton) return;

  // Because loop is true, both buttons should stay visible
  prevButton.style.display = "block";
  nextButton.style.display = "block";
}

const englishButton = document.getElementById("englishButton");
const hindiButton = document.getElementById("hindiButton");
const gujaratiButton = document.getElementById("gujaratiButton");

let currentLanguage = "English";

updateText(currentLanguage);

englishButton.addEventListener("click", () => {
  currentLanguage = "English";
  updateText(currentLanguage);
  setActiveButton(englishButton);
});

hindiButton.addEventListener("click", () => {
  currentLanguage = "Hindi";
  updateText(currentLanguage);
  setActiveButton(hindiButton);
});

gujaratiButton.addEventListener("click", () => {
  currentLanguage = "Gujarati";
  updateText(currentLanguage);
  setActiveButton(gujaratiButton);
});

function setActiveButton(activeButton) {
  const buttons = document.querySelectorAll(".translate-button");

  buttons.forEach((button) => {
    button.classList.remove("active");
  });

  activeButton.classList.add("active");
}

function setAllText(selector, text) {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element) => {
    element.textContent = text || "";
  });
}

function updateText(language) {
  fetch("json/data.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("JSON file not found");
      }

      return response.json();
    })
    .then((data) => {
      let langData = data[language];

      // This handles both spellings: Gujarati and Gujrati
      if (!langData && language === "Gujarati") {
        langData = data["Gujrati"];
      }

      if (!langData) {
        throw new Error(`${language} content not found in JSON`);
      }

      document.querySelector("h1").textContent = langData.stats || "";

      setAllText(".p2", langData.stats2);
      setAllText(".p3", langData.stats3);
      setAllText(".p4", langData.stats4);
      setAllText(".p5", langData.stats5);
      setAllText(".p6", langData.stats6);
      setAllText(".p7", langData.stats7);

      if (swiper) {
        swiper.update();
      }
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
}