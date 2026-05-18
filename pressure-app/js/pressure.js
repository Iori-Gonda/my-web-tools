import { pressureMessages } from "./messages.js";

export function pressureUser() {
    const randomIndex = Math.floor(Math.random() * pressureMessages.length);

    document.getElementById("message").textContent = pressureMessages[randomIndex];
}
