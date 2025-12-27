let step = 0;
let currentSlide = 0;
let autoSlide;

const messages = [
  "Hai kamu 🤍\n\nTak terasa, sudah dua tahun kita berjalan bersama.\nTerima kasih sudah memilih bertahan,\nmeski tidak selalu mudah.",

  "Dalam dua tahun ini,\nada tawa yang tulus,\nada air mata yang diam-diam,\ndan banyak hal yang kita pelajari bersama.",

  "Kita pernah berbeda pendapat,\npernah lelah,\nbahkan hampir menyerah.\nTapi nyatanya,\nkita masih di sini.\nBersama.",

  "Terima kasih karena tidak pergi.\nTerima kasih karena tetap menggenggam,\nsaat dunia rasanya berat.",

  "Siap-siap yaa...\n\nIni bukan sekadar foto.\nIni potongan cerita tentang kita 💖"
];

function nextStep() {
  step++;

  if (step === 1) {
    document.getElementById("gift").style.display = "none";
    document.getElementById("message").classList.remove("hidden");
    document.getElementById("text").innerText = messages[0];
    document.getElementById("music").play();
  } 
  else if (step === 2) {
    document.getElementById("text").innerText = messages[1];
  } 
  else if (step === 3) {
    document.getElementById("text").innerText = messages[2];
  }
  else if (step === 4) {
    document.getElementById("text").innerText = messages[3];
  }
  else if (step === 5) {
    document.getElementById("text").innerText = messages[4];
  }
  else if (step === 6) {
    document.getElementById("message").style.display = "none";
    document.getElementById("gallery").classList.remove("hidden");
    startSlider();
    enableSwipe();
  }
}

/* ===== AUTO SLIDE ===== */
function startSlider() {
  const slides = document.querySelector(".slides");
  const totalSlides = document.querySelectorAll(".slide").length;

  autoSlide = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlide(slides);
  }, 3000);
}

function updateSlide(slides) {
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

/* ===== SWIPE SLIDE ===== */
function enableSwipe() {
  const slider = document.querySelector(".slider");
  const slides = document.querySelector(".slides");
  const totalSlides = document.querySelectorAll(".slide").length;

  let startX = 0;
  let endX = 0;

  slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    clearInterval(autoSlide);
  });

  slider.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe(slides, totalSlides);
    startSlider();
  });

  slider.addEventListener("mousedown", (e) => {
    startX = e.clientX;
    clearInterval(autoSlide);
  });

  slider.addEventListener("mouseup", (e) => {
    endX = e.clientX;
    handleSwipe(slides, totalSlides);
    startSlider();
  });

  function handleSwipe(slides, total) {
    if (startX - endX > 50) {
      currentSlide = (currentSlide + 1) % total;
    } else if (endX - startX > 50) {
      currentSlide = (currentSlide - 1 + total) % total;
    }
    updateSlide(slides);
  }
}
