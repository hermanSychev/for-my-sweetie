import "./styles.css";
import photo from "./img/noFilter.png";
import her from "./img/Amina.png";
import mine from "./img/Dom.png";
import bic from "./img/bic.png";
import frog from "./img/frog.png";
import raspberryJack from "./img/raspberry.png";

const myPend = document.createElement("img");
myPend.src = mine;
myPend.classList.add("pendant");
myPend.classList.add("myPart");

const herPend = document.createElement("img");
herPend.src = her;
herPend.classList.add("pendant");
herPend.classList.add("herPart");

const light = document.createElement("img");
light.src = bic;
light.classList.add("light");

const whiteFrog = document.createElement("img");
whiteFrog.src = frog;
whiteFrog.classList.add("frog");

const maxJackBerry = document.createElement("img");
maxJackBerry.src = raspberryJack;
maxJackBerry.classList.add("raspb");

const yingAndYang = document.createElement("div");
yingAndYang.classList.add("yinyang");
yingAndYang.append(myPend, herPend);

document.body.appendChild(maxJackBerry);
document.body.appendChild(whiteFrog);
document.body.appendChild(light);
document.body.appendChild(yingAndYang);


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
  card.classList.add("wait");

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
  return card;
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
const lockCard = padlock();
function CutiestCardEver() {
  const card = document.createElement("div");
  card.classList.add("card");
  card.classList.add("Bigcard");
  card.classList.add("wait");
  document.body.appendChild(card);
  const p = document.createElement("p");
  p.textContent = `
    За эти девять месяцев ты меня изменила в лучшую сторону. Если честно, я бы никогда не поверил что могу любить кого-то, так сильно как люблю тебя. Уже больше чем пол года вместо всякого негатива, на уме только ты. Такой кайф на самом деле пол дня ожидать твое "Доброе утро".

        Я так тебя сильно люблю,что мне просто не хватит памяти на ноуте выписать все в текстовом формате, и в принципе, такое сложно словами передать.

        В новом году ты сдашь все экзамены, и добьешься своей цели!
    `;
  const p1 = document.createElement("p");
  p1.textContent = "Я так сильно по тебе скучаю...";
  p.classList.add("para");
  p1.classList.add("para");
  card.appendChild(p);
  card.appendChild(p1);
  card.addEventListener("click", () => {
    card.classList.add("gone");
    lockCard.classList.remove("wait");
  });

  card.style.width = "535px";
  card.style.height = "500px";
  return card;
}

const CutiestCard = CutiestCardEver();

function lastCard() {
  const card = document.createElement("div");
  card.classList.add("card");
  card.classList.add("firstCard");
  document.body.appendChild(card);

  const form = document.createElement("form");
  const btn = document.createElement("button");
  btn.type = "submit";
  btn.textContent = " след. страница";
  const label = document.createElement("label");
  label.htmlFor = "text";
  label.textContent = "ты знаешь что сюда написать)";
  const input = document.createElement("input");
  input.type = "text";
  input.id = "text";
  const pa = document.createElement("p");

  form.append(label, input, pa, btn);
  card.appendChild(form);

  const correctAnswer = ["девять месяцев", "пол года", "мы", "любовь", "муж", "жена", "любимый", "любимая", "полгода", "муж и жена", "я тебя люблю"];

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const userAnswer = input.value.trim().toLowerCase();

    if (correctAnswer.includes(userAnswer)) {
      card.classList.add("gone");
      CutiestCard.classList.remove("wait");
      light.style.visibility = "hidden";
    } else {
      pa.textContent = "Ну Аминочка...";
    }
  });
}

lastCard();
