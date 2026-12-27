import "./styles.css";
import "./heart.js";
import {padlock} from "./padlock.js";
import {  CutiestCardEver, lastCard } from "./cards.js";

const lockCard= padlock();

const cutiest = CutiestCardEver(lockCard);
lastCard(cutiest);
