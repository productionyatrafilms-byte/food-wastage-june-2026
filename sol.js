const main = document.querySelector('main')
const up = document.querySelector('.num2')
const right = document.querySelector('.num3')
const down = document.querySelector('.num4')
const downleft = document.querySelector('.num5')
const num6 = document.querySelector('.num6')
const left = document.querySelector('.num1')
const img2 = document.querySelector('.img2')
const img3 = document.querySelector('.img3')
const img4 = document.querySelector('.img4')
const img5 = document.querySelector('.img5')
const img6 = document.querySelector('.img6')
const img7 = document.querySelector('.img7')
const img8 = document.querySelector('.img8')
const arrows = document.querySelectorAll('span')
const h4 = document.querySelector('main h4')

up.addEventListener('click', function () {
    main.style.transform = "translate(-21%, 33%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

right.addEventListener('click', function () {
    main.style.transform = "translate(18%, -32%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

down.addEventListener('click', function () {
    main.style.transform = "translate(-23%, -30%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

downleft.addEventListener('click', function () {
    main.style.transform = "translate(-28%, -1%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

left.addEventListener('click', function () {
    main.style.transform = "translate(19%, 28%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

num6.addEventListener('click', function () {
    main.style.transform = "translate(26%, 0%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

img2.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img2.style.cursor = 'pointer'
})

img3.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img3.style.cursor = 'pointer'
})

img4.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img4.style.cursor = 'pointer'
})

img5.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img5.style.cursor = 'pointer'
})

img6.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img6.style.cursor = 'pointer'
})

img7.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img7.style.cursor = 'pointer'
})

img8.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img8.style.cursor = 'pointer'
})


h4.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img2.style.cursor = 'pointer'
})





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
            const title = data[language].thali;
            const mean = data[language].mean;
            const why = data[language].why;
            const benefits = data[language].benefits;
            const respect = data[language].respect;
            const hygiene = data[language].hygiene;
            const respon = data[language].respon;
            const num1 = data[language].num1;
            const num2 = data[language].num2;
            const num3 = data[language].num3;
            const num4 = data[language].num4;
            const num5 = data[language].num5;
            const num6 = data[language].num6;
            // Update the DOM
            document.querySelector("h4").textContent = title;
            document.querySelector(".t1").textContent = mean;
            document.querySelector(".t2").textContent = why;
            document.querySelector(".t3").textContent = benefits;
            document.querySelector(".t4").textContent = respect;
            document.querySelector(".t5").textContent = hygiene;
            document.querySelector(".t6").textContent = respon;
            document.querySelector(".num1").textContent = num1;
            document.querySelector(".num2").textContent = num2;
            document.querySelector(".num3").textContent = num3;
            document.querySelector(".num4").textContent = num4;
            document.querySelector(".num5").textContent = num5;
            document.querySelector(".num6").textContent = num6;
        })
        .catch((error) => console.error("Error fetching data:", error));
}