import './flower.css';

const span = document.querySelectorAll("span");

  span.forEach((item) => {
    const randomX = Math.floor(Math.random() * window.innerWidth);
    const randomY = Math.floor(Math.random() * window.innerHeight);
    item.style.display = "inline-block";

    const spot = item.getBoundingClientRect();
    const moveX = randomX - spot.left;
    const moveY = randomY - spot.top;

    item.style.transform = `translate(${moveX}px, ${moveY}px)`;

    setTimeout(() => {
      item.style.transform = "translate(0px)";
      item.style.transition = "all 2s ease 2s"
    }, 1000);
  })



const para = document.createElement("p");
para.classList.add("text");
para.textContent = `Моя дорогая Аминочка, люблю тебя очень очень сильно!
  `;
document.body.appendChild(para);

para.style.opacity = "0";
para.style.color = "white";
setTimeout(() => {
  para.style.animation = "fadeAway 1s ease-out forwards";
}, 6000);
