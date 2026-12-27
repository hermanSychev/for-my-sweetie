import photo from "./img/noFilter.png";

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
  const room = window.innerWidth - imgLeft - 90;
  const words = [];
  const count = 45;
  const size = Math.min(
    10,
    room / 16,
    (imgTop - 30) / 12,
    (window.innerHeight - imgTop - 30) / 17,
  );
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.classList.add("love");
    heart.textContent = "Я Люблю Тебя";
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
    word.style.top = `calc(${imgTop}px + ${-y * size}px)`;
    word.style.left = `calc(${imgLeft}px + ${x * size}px)`;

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
