let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

const square = document.getElementById("square");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameArea = document.getElementById("gameArea");

function startGame() {
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    square.style.display = "block";

    moveSquare();

    gameInterval = setInterval(moveSquare, 800);

    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function moveSquare() {
    const maxX = gameArea.clientWidth - square.clientWidth;
    const maxY = gameArea.clientHeight - square.clientHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    square.style.left = randomX + "px";
    square.style.top = randomY + "px";

    square.style.background = getRandomColor();
}

square.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    moveSquare();
});

function endGame() {
    clearInterval(gameInterval);
    clearInterval(timerInterval);
    square.style.display = "none";
    alert("⏰ Tempo acabou! Sua pontuação foi: " + score);
}

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
