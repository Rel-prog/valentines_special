const meadow = document.getElementById("meadow");
const body = document.body;
const screenWidth = window.innerWidth;
let stemHeight;
const imagePaths = [
  "assets/img1.jpg",
  "assets/img2.jpg",
  "assets/img3.jpg",
  "assets/img4.jpg",
  "assets/img5.jpg",
  "assets/img6.jpg",
  "assets/img7.jpg",
  "assets/img9.jpg",
  "assets/img11.jpg"
];

// Floating images like hearts
function addFloatingImages() {
  for (let i = 0; i < imagePaths.length; i++) {
    const img = document.createElement("img");
    img.src = imagePaths[i];
    img.className = "floating-image";

    // Random horizontal position
    img.style.left = Math.random() * 100 + "vw";
    img.style.bottom = "-50px"; // start below the screen

    // Random animation duration and delay
    const duration = Math.random() * 10 + 7 + "s"; // 5–10s
    const delay = Math.random() *  20 + "s";
    img.style.animationDuration = duration;
    img.style.animationDelay = delay;

    body.appendChild(img);
  }
}


const colors = [
  "#e74c3c",
  "#f1c40f",
  "#e67e22",
  "#fd79a8",
  "#a29bfe",
  "#55efc4",
];

// Reference scroll content
const scrollContent = document.getElementById("scrollContent");
let scrollSpeed = 0.5; // pixels per frame

// Create audio element
const music = new Audio(
  "assets/Earl Agustin - Pag Ibig ng ikaw at ako (Lyrics).mp3"
);
music.loop = true;
music.volume = 0.3;

// Smooth scroll function
function smoothScroll() {
  const currentBottom = parseFloat(getComputedStyle(scrollContent).bottom);
  scrollContent.style.bottom = currentBottom + scrollSpeed + "px";

  const containerHeight = scrollContent.parentElement.offsetHeight;
  const contentHeight = scrollContent.offsetHeight;

  if (currentBottom + contentHeight > containerHeight + contentHeight) {
    scrollContent.style.bottom = -contentHeight + "px";
  }

  requestAnimationFrame(smoothScroll);
}

// Generate flowers and hearts (but don’t animate yet)
function initScene() {
  // 1. Generate 20 Wind-blown Tulips
  for (let i = 0; i < 20; i++) {
    const flower = document.createElement("div");
    flower.className = "flower";

    // Spread across screen
    flower.style.left = Math.random() * 90 + 5 + "vw";

    // Vary the speed of the wind for each flower so it looks natural
    const swayDuration = Math.random() * 2 + 3 + "s";
    flower.style.animationDuration = `1.2s, ${swayDuration}`;
    flower.style.animationDelay = `${Math.random() * 2}s`;

    const color = colors[Math.floor(Math.random() * colors.length)];
    if (screenWidth <= 300) {
      stemHeight = Math.floor(Math.random() * 50) + 100; // 100–150px
    } else if (screenWidth <= 768) {
      stemHeight = Math.floor(Math.random() * 100) + 150; // 150–250px
    } else {
      stemHeight = Math.floor(Math.random() * 250) + 250; // 250–500px
    }

    flower.innerHTML = `
      <div class="tulip-head">
          <div class="petal left" style="background: ${color}"></div>
          <div class="petal center" style="background: ${color}"></div>
          <div class="petal right" style="background: ${color}"></div>
      </div>
      <div class="stem" style="height: ${stemHeight}px;">
          <div class="leaf left"></div>
          <div class="leaf right"></div>
      </div>
    `;

    meadow.appendChild(flower);
  }

  // 2. Background Hearts
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.animationDelay = Math.random() * 10 + "s";
    body.appendChild(heart);
  }

  // Initialize scroll position
  scrollContent.style.bottom = -scrollContent.offsetHeight + "px";
}

// Wait for user click to start everything
const startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", () => {
  // Hide overlay
  document.getElementById("overlay").style.display = "none";

  // Play music
  music.play().catch((err) => console.log("Playback blocked:", err));

  // Initialize flowers, hearts, and scroll
  initScene();
  smoothScroll();
  addFloatingImages();
});
