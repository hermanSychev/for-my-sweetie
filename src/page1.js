import "./styles.css";

padlock();

function padlock() {
  const lock = document.createElement("div");
  lock.classList.add("lock");
  const lockingPart = document.createElement("div");
  lockingPart.classList.add("shackle");

  const card = document.createElement("div");

  const p = document.createElement("p");
  p.textContent = "Откроешь замок?";
  p.classList.add("para")
  card.appendChild(p)
  card.appendChild(lockingPart);
  card.appendChild(lock);
  card.classList.add("card");

  document.body.appendChild(card);

  for (let i = 0; i < 4; i++) {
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
  const secret = "4278";
  password.forEach((item) => (code += item.textContent));
  console.log(code);
  if (secret === code) {
    console.log("you are right");
  }
}
