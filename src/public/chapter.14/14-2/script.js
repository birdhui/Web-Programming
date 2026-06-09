// 이미지 파일명은 아무렇게나 egg.png, dog.png로 사용 (캡쳐사진과 동일하게)
const ROWS = 4;
const COLS = 6;
const TOTAL = ROWS * COLS;
const DOG_COUNT = 8;
const TIME_LIMIT = 20;

let dogPositions = [];
let revealed = [];
let remainCount = DOG_COUNT;
let failCount = 0;
let timer = TIME_LIMIT;
let timerId = null;
let gameStarted = false;
let showPhase = false;

const gameBoard = document.getElementById('gameBoard');
const remainSpan = document.getElementById('remainCount');
const failSpan = document.getElementById('failCount');
const timerSpan = document.getElementById('timer');
const info = document.getElementById('info');
const startBtn = document.getElementById('startBtn');
const gameOverDiv = document.getElementById('gameOver');

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function resetGame() {
    dogPositions = Array(TOTAL).fill(false);
    revealed = Array(TOTAL).fill(false);
    let indices = Array.from({length: TOTAL}, (_, i) => i);
    shuffle(indices);
    for (let i = 0; i < DOG_COUNT; i++) {
        dogPositions[indices[i]] = true;
    }
    remainCount = DOG_COUNT;
    failCount = 0;
    timer = TIME_LIMIT;
    gameStarted = false;
    showPhase = false;
    remainSpan.textContent = remainCount;
    failSpan.textContent = failCount;
    timerSpan.textContent = 0;
    info.textContent = "게임이 진행될 예정입니다.";
    gameOverDiv.classList.add('hidden');
    renderBoard();
}

function renderBoard(showDogs = false, showAll = false) {
    gameBoard.innerHTML = '';
    for (let i = 0; i < TOTAL; i++) {
        const btn = document.createElement('button');
        btn.className = 'egg';
        if (revealed[i] || (showDogs && dogPositions[i]) || (showAll && dogPositions[i])) {
            btn.classList.add('revealed');
        }
        if (showAll && dogPositions[i]) {
            btn.classList.add('fail');
        }
        btn.disabled = !gameStarted || revealed[i] || showPhase;
        btn.addEventListener('click', () => handleClick(i));
        gameBoard.appendChild(btn);
    }
}

function handleClick(idx) {
    if (!gameStarted || revealed[idx] || showPhase) return;
    revealed[idx] = true;
    if (dogPositions[idx]) {
        remainCount--;
        remainSpan.textContent = remainCount;
        if (remainCount === 0) {
            endGame(true);
            return;
        }
    } else {
        failCount++;
        failSpan.textContent = failCount;
    }
    renderBoard();
}

function showDogsBriefly() {
    showPhase = true;
    renderBoard(true);
    info.textContent = "숨은 그림을 보여줍니다.";
    timerSpan.textContent = TIME_LIMIT - 4;
    setTimeout(() => {
        showPhase = false;
        info.textContent = "정답을 찾으세요";
        timerSpan.textContent = timer;
        gameStarted = true;
        renderBoard();
        startTimer();
    }, 4000);
}

function startTimer() {
    timerId = setInterval(() => {
        timer--;
        timerSpan.textContent = timer;
        if (timer <= 0) {
            clearInterval(timerId);
            endGame(false);
        }
    }, 1000);
}

function endGame(success) {
    gameStarted = false;
    clearInterval(timerId);
    if (success) {
        info.textContent = "성공!";
    } else {
        info.textContent = "실패";
        gameOverDiv.classList.remove('hidden');
        renderBoard(false, true);
    }
}

startBtn.addEventListener('click', () => {
    resetGame();
    setTimeout(() => {
        showDogsBriefly();
    }, 300);
});

resetGame();
