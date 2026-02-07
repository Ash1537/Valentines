/***********************
 * HAMBURGER MENU
 ***********************/
const hamburger = document.querySelector('.header_hamburger');
const header = document.querySelector('.header');

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle('open');
  header.classList.toggle('active');
});


/***********************
 * RELATIONSHIP TIMER
 * Start: 1 Aug 2025 12:00 AM
 ***********************/
const START_DATE = new Date(2025, 7, 1, 0, 0, 0);

const dy   = document.getElementById("y");
const dm   = document.getElementById("m");
const dw   = document.getElementById("w");
const d    = document.getElementById("d");
const dhr  = document.getElementById("hr");
const dmin = document.getElementById("min");
const dsec = document.getElementById("sec");

function pad(n) {
  return n < 10 ? "0" + n : n;
}

function updateTime() {
  const now = new Date();
  let diff = now - START_DATE;

  if (diff < 0) diff = 0;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours   = Math.floor(minutes / 60);
  const days    = Math.floor(hours / 24);

  const years  = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  const weeks  = Math.floor(((days % 365) % 30) / 7);
  const remDays = ((days % 365) % 30) % 7;

  dy.innerText  = pad(years);
  dm.innerText  = pad(months);
  dw.innerText  = pad(weeks);
  d.innerText   = pad(remDays);

  dhr.innerText  = pad(hours % 24);
  dmin.innerText = pad(minutes % 60);
  dsec.innerText = pad(seconds % 60);
}

setInterval(updateTime, 1000);
updateTime();


/***********************
 * SCROLL BUTTON
 ***********************/
const scrollBtn = document.querySelector(".scroll");

window.addEventListener('scroll', () => {
  const halfScreen = document.documentElement.clientHeight * 0.5;
  if (window.scrollY > halfScreen) {
    scrollBtn.classList.add('active-scroll');
    scrollBtn.classList.remove('inactive-scroll');
  } else {
    scrollBtn.classList.remove('active-scroll');
    scrollBtn.classList.add('inactive-scroll');
  }
});


/***********************
 * SPIN WHEEL
 ***********************/
const spinner = document.querySelector('.spinning');
const spinBtn = document.querySelector('.spin-con button');

let deg = 0;
let prize = 1;

spinBtn.addEventListener('click', spinWheel);

function spinWheel() {
  spinBtn.disabled = true;

  const rotateDeg = deg + Math.floor(Math.random() * 3000) + 3000;
  const finalDeg = rotateDeg % 360;

  prize = getPrize(finalDeg);

  spinner.style.transform = `rotate(${rotateDeg}deg)`;
  deg = rotateDeg;

  setTimeout(() => {
    const winner = document.querySelector(`.spin-con_content:nth-of-type(${prize})`);
    const infoSpin = document.querySelector('.spin-info');

    winner.classList.add('won');
    let text = winner.children[0].innerText;
    if (text.length < 6) text = 'a ' + text;

    infoSpin.innerText = `Congrats Bae, you will get ${text}!\n\tOr Yk what... Take All ;)`;
  }, 5000);
}

function getPrize(deg) {
  if (deg < 45) return 1;
  if (deg < 90) return 2;
  if (deg < 135) return 3;
  if (deg < 180) return 4;
  if (deg < 225) return 5;
  if (deg < 270) return 6;
  if (deg < 315) return 7;
  return 8;
}


/***********************
 * GALLERY ZOOM
 ***********************/
const photos = document.querySelectorAll('.gal-box span');
const galOverlay = document.querySelector('.gal-big');
const galImg = document.querySelector('.gal-big img');

galOverlay.addEventListener('click', (e) => {
  if (e.target === galOverlay) {
    galOverlay.classList.remove('show-galbig');
  }
});

photos.forEach(photo => {
  photo.addEventListener('click', () => {
    const src = photo.querySelector('img').src;
    galImg.src = src;
    galOverlay.classList.add('show-galbig');
  });
});

