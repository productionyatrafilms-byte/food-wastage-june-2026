const main = document.querySelector('main')
const up = document.querySelector('.num2')
const right = document.querySelector('.num3')
const down = document.querySelector('.num4')
const downleft = document.querySelector('.num5')
const left = document.querySelector('.num1')
const img2 = document.querySelector('.img2')
const img3 = document.querySelector('.img3')
const img4 = document.querySelector('.img4')
const img5 = document.querySelector('.img5')
const img6 = document.querySelector('.img6')
const img7 = document.querySelector('.img7')
const arrows = document.querySelectorAll('span')
const h4 = document.querySelector('main h4')

up.addEventListener('click', function () {
    main.style.transform = "translate(-6.5%, 43%)"
    arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

right.addEventListener('click', function () {
    main.style.transform = "translate(-30.5%, 18%)"
     arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

down.addEventListener('click', function () {
    main.style.transform = "translate(-26.5%, -30%)"
     arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

downleft.addEventListener('click', function () {
    main.style.transform = "translate(23.5%, -38%)"
     arrows.forEach(arrow => {
        arrow.style.scale = '0'
    })
})

left.addEventListener('click', function () {
    main.style.transform = "translate(27.5%, 18%)"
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


h4.addEventListener('mouseenter', function () {
    arrows.forEach(arrow => {
        arrow.style.scale = '1'
    })
    img2.style.cursor = 'pointer'
})

function openvideo2() {
  const wrapper = document.querySelector(".video-wrapper");
  const video = wrapper.querySelector("video");

  wrapper.classList.remove("hidden");
  video.src = "assets/videos/do_not_waste_food.mp4"; // change to your T1 video
  video.play();
}


function openvideo() {
  const wrapper = document.querySelector(".video-wrapper");
  const video = wrapper.querySelector("video");

  // Set your video source
  video.src = "assets/videos/why_not_wastefood.mp4";

  wrapper.classList.remove("hidden");
  video.play();
}

function closevideo() {
  const wrapper = document.querySelector(".video-wrapper");
  const video = wrapper.querySelector("video");

  video.pause();
  video.currentTime = 0;
  video.src = "";  // prevents audio bug

  wrapper.classList.add("hidden");
}

// Close when clicking outside the video
const wrapper = document.querySelector(".video-wrapper");
const video = wrapper.querySelector("video");

wrapper.addEventListener("click", (event) => {
  if (!video.contains(event.target)) {
    closevideo();
  }
});





const englishButton = document.getElementById("englishButton");
const hindiButton = document.getElementById("hindiButton");
const gujaratiButton = document.getElementById("gujaratiButton");

// Default language is English
updateText("English");

// Event listeners for each language button
englishButton.addEventListener("click", () => {
    updateText("English");
      document.querySelector('#videobtn').src = 'assets/img/videobtn_eng.png';
});

hindiButton.addEventListener("click", () => {
    updateText("Hindi");
        document.querySelector('#videobtn').src = 'assets/img/videobtn_hindi.png';
});

gujaratiButton.addEventListener("click", () => {
    updateText("Gujrati");
    
});

function updateText(language) {
    fetch("json/data.json")
        .then((response) => response.json())
        .then((data) => {
            // Access the English title
            const title = data[language].title;
            const what = data[language].what;
            const stats = data[language].stats;
            const disad = data[language].disad;
            const diff = data[language].diff;
            const camp = data[language].camp;
            const num1 = data[language].num1;
            const num2 = data[language].num2;
            const num3 = data[language].num3;
            const num4 = data[language].num4;
            const num5 = data[language].num5;
            // Update the DOM
            document.querySelector("h4").textContent = title;
            document.querySelector(".t1").textContent = what;
            document.querySelector(".t2").textContent = stats;
            document.querySelector(".t3").textContent = disad;
            document.querySelector(".t4").textContent = diff;
            document.querySelector(".t5").textContent = camp;
            document.querySelector(".num1").textContent = num1;
            document.querySelector(".num2").textContent = num2;
            document.querySelector(".num3").textContent = num3;
            document.querySelector(".num4").textContent = num4;
            document.querySelector(".num5").textContent = num5;
        })
        .catch((error) => console.error("Error fetching data:", error));
}