let studyTime = 0;
let timer = null;

export function startTimer() {
    if (timer !== null) {
        return;
    }

    timer = setInterval(() => {
        studyTime++;

        document.getElementById("timer").textContent = `勉強時間：${studyTime}秒`;
    }, 1000);
}
