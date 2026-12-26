import "./styles.css";
import photo from "./img/noFilter.png";

padlock();

function padlock() {
  const lock = document.createElement("div");
  lock.classList.add("lock");
  const lockingPart = document.createElement("div");
  lockingPart.classList.add("shackle");

  const card = document.createElement("div");

  const p = document.createElement("p");
  p.textContent = "Откроешь меня?";
  p.classList.add("para");
  card.appendChild(p);
  card.appendChild(lockingPart);
  card.appendChild(lock);
  card.classList.add("card");

  document.body.appendChild(card);

  for (let i = 0; i < 5; i++) {
    const wheel = document.createElement("div");
    wheel.classList.add("wheel");

    let middle = 0;

    const top = document.createElement("div");
    top.classList.add("top_wheel");
    top.classList.add("numWheel");

    const center = document.createElement("div");
    center.classList.add("center_wheel");
    center.classList.add("numWheel");

    const bottom = document.createElement("div");
    bottom.classList.add("bottom_wheel");
    bottom.classList.add("numWheel");

    function drawingMiddle() {
      top.textContent = (middle + 9) % 10;
      center.textContent = middle;
      bottom.textContent = (middle + 1) % 10;
    }

    wheel.appendChild(top);
    wheel.appendChild(center);
    wheel.appendChild(bottom);

    lock.appendChild(wheel);
    drawingMiddle();

    bottom.addEventListener("click", () => {
      middle = (middle + 1) % 10;
      drawingMiddle();
      checkPassword();
    });

    top.addEventListener("click", () => {
      middle = (middle + 9) % 10;
      drawingMiddle();
      checkPassword();
    });
  }
}

function checkPassword() {
  const password = document.querySelectorAll(".center_wheel");
  let code = "";
  const secret = "58293";
  password.forEach((item) => (code += item.textContent));
  console.log(code);
  if (secret === code) {
    window.location.href = "letter.html";
  }
}

const img = document.createElement("img");
img.src = photo;
img.alt = "";
img.classList.add("present");
document.body.appendChild(img);

const heartContainer = document.querySelector("#heartContainer");
document.body.appendChild(heartContainer);

function showLove() {
  const imgLocation = img.getBoundingClientRect();
  const imgTop = imgLocation.top + imgLocation.height / 2;
  const imgLeft = imgLocation.left + imgLocation.width / 2;
  const words = [];
  const count = 45;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.classList.add("love");
    heart.textContent = "Люблю Тебя";
    heartContainer.appendChild(heart);

    words.push(heart);
  }
  function placeWord(word, t) {
    const x = 16 * Math.sin(t) ** 3;
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    word.style.top = `calc(${imgTop}px + ${-y * 10}px)`;
    word.style.left = `calc(${imgLeft}px + ${x * 10}px)`;

    word.style.transform = `translate(-50%, -50%) rotate(30deg)`;
  }
  let offset = 0;
  function animate() {
    offset += 0.003;
    words.forEach((word, i) => {
      const t = (i / count) * 2 * Math.PI + offset;
      placeWord(word, t);
    });
    requestAnimationFrame(animate);
  }
  animate();
}

img.addEventListener(
  "click",
  () => {
    showLove();
    img.style.visibility = "hidden";
  },
  { once: true },
);
