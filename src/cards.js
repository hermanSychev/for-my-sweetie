import { whiteFrog, light } from "./decorations.js";

export function CutiestCardEver(lockCard) {

  const card = document.createElement("div");
  card.classList.add("card");
  card.classList.add("Bigcard");
  card.classList.add("wait");
  document.body.appendChild(card);
  const p = document.createElement("p");
  p.textContent = `
    За эти девять месяцев ты меня изменила в лучшую сторону. Если честно, я бы никогда не поверил что могу любить кого-то, так сильно как люблю тебя. Уже больше чем полгода вместо всякого негатива, на уме только ты. Такой кайф на самом деле полдня ожидать твое "Доброе утро".

        Я так тебя сильно люблю,что мне просто не хватит памяти на ноуте выписать все в текстовом формате, и в принципе, такое сложно словами передать.

        Я восхищаюсь тобой: твоя доброта и открытость - это что-то неописуемое. Меня поражает твоя любовь ко мне, учитывая то, сколько лет я вел себя как тварь последняя.

        В Апреле этого года, я думал, мне не нужны не то что отношения, даже отношения,к тому же я был уверен, что никогда не найду того человека который меня будет любить. Я бы никогда не подумал что ты меня будешь любить так сильно...

        Реально на бумаге слова передать сложно, вот бы мы уже встретились, и я тебя хорошо расцелую

        В новом году ты сдашь все экзамены и добьешься своей цели!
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
  card.style.height = "80vh";
  return card;
}

export function lastCard(cutiestCard) {

  const card = document.createElement("div");
  card.classList.add("card");
  card.classList.add("firstCard");
  document.body.appendChild(card);
  card.appendChild(whiteFrog);
  card.appendChild(light);
  const form = document.createElement("form");
  const btn = document.createElement("button");
  btn.type = "submit";
  btn.classList.add("formBtn")
  btn.textContent = " след. страница";
  const label = document.createElement("label");
  label.htmlFor = "text";
  label.textContent = "ты знаешь что сюд6 написать)";
  const input = document.createElement("input");
  input.type = "text";
  input.id = "text";
  const pa = document.createElement("p");
  const para = document.createElement("p");
  para.textContent = `синхрофазатрон`;
  para.style.color = "#faddb7";
  form.append(label, input, pa, btn);
  card.append(form, para);

  const correctAnswer = [
    "лгзпкиоъвимкиз",
    "чоуыцфъёнфшцфу",
    "мы",
    "муж и жена",
    "мояшкин",
    "твояшкин",
    "мояшкина",
    "твояшкина",
    "муж",
    "жена",
    "любовь",
    "я тебя люблю",
    "любимый",
    "любимая",
  ];

  const youGotItWrongAgain = [
    "Ну Аминочка...",
    "сложно да?",
    "арюююю",
    "две минуты на загадку потратил",
    "люблю тебя",
    "лошарик",
    "лошпед",
    "ахахахахахах",
    "баляяяя",
  ];

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const userAnswer = input.value.trim().toLowerCase();

    if (correctAnswer.includes(userAnswer)) {
      card.classList.add("gone");
      cutiestCard.classList.remove("wait");
    } else {
      pa.textContent = getRandomItem(youGotItWrongAgain);
    }
  });

  return card;
}
