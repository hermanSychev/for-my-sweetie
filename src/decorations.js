import her from "./img/Amina.png";
import mine from "./img/Dom.png";
import bic from "./img/bic.png";
import frog from "./img/frog.png";
import raspberryJack from "./img/raspberry.png";
import headphones from "./img/airpods.png";

const myPend = document.createElement("img");
myPend.src = mine;
myPend.classList.add("pendant");
myPend.classList.add("myPart");

const herPend = document.createElement("img");
herPend.src = her;
herPend.classList.add("pendant");
herPend.classList.add("herPart");

export const light = document.createElement("img");
light.src = bic;
light.classList.add("light");

export const whiteFrog = document.createElement("img");
whiteFrog.src = frog;
whiteFrog.classList.add("frog");

const maxJackBerry = document.createElement("img");
maxJackBerry.src = raspberryJack;
maxJackBerry.classList.add("raspb");

const yingAndYang = document.createElement("div");
yingAndYang.classList.add("yinyang");
yingAndYang.append(myPend, herPend);

const pods = document.createElement("img");
pods.src = headphones;
pods.classList.add("pods");

document.body.appendChild(pods);
document.body.appendChild(maxJackBerry);
document.body.appendChild(yingAndYang);
