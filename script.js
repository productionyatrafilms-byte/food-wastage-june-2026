const englishButton = document.getElementById("englishButton");
const hindiButton = document.getElementById("hindiButton");
const gujaratiButton = document.getElementById("gujaratiButton");

const DATA_PATH = "./json/data.json";

let translations = {};

fetch(DATA_PATH)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`JSON file not found: ${DATA_PATH}`);
    }
    return response.json();
  })
  .then((data) => {
    translations = data;

    const savedLanguage = localStorage.getItem("selectedLanguage") || "English";
    updateText(savedLanguage);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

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
  if (!translations[language]) return;

  localStorage.setItem("selectedLanguage", language);

  document.querySelector("h1").textContent = translations[language].title;
  document.querySelector(".card h2").textContent = translations[language].problem;
  document.querySelector(".card2 h2").textContent = translations[language].solution;

  englishButton.classList.remove("active");
  hindiButton.classList.remove("active");
  gujaratiButton.classList.remove("active");

  if (language === "English") {
    englishButton.classList.add("active");
  } else if (language === "Hindi") {
    hindiButton.classList.add("active");
  } else if (language === "Gujrati") {
    gujaratiButton.classList.add("active");
  }
}