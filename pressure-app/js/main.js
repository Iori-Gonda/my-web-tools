import { pressureUser } from "./pressure.js";

import { startTimer } from "./timer.js";

const pressureBtn = document.getElementById("pressureBtn");

const studyBtn = document.getElementById("studyBtn");

pressureBtn.addEventListener("click", pressureUser);

studyBtn.addEventListener("click", startTimer);
