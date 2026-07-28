let snakeCanvas, snakeCtx;
let snake = [];
let food = {};
let direction = 'right';
let gameLoop = null;
let snakeScore = 0;
let snakeBestScore = 0;
let snakeSpeed = 1;
let isSnakeRunning = false;
let isSnakePaused = false;
let gridSize = 20;
let tileCount = 20;

function initSnakeGame() {
    snakeCanvas = document.getElementById('snakeCanvas');
    snakeCtx = snakeCanvas.getContext('2d');
    
    document.addEventListener('keydown', handleSnakeKey);
    document.getElementById('snakeStartBtn').addEventListener('click', startSnakeGame);
    document.getElementById('snakePauseBtn').addEventListener('click', toggleSnakePause);
    
    snakeBestScore = parseInt(localStorage.getItem('snakeBestScore') || '0');
    document.getElementById('snakeBestScore').textContent = snakeBestScore;
    
    drawSnakeBackground();
}

function drawSnakeBackground() {
    snakeCtx.fillStyle = '#0a0a1a';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    snakeCtx.strokeStyle = 'rgba(100, 200, 255, 0.1)';
    snakeCtx.lineWidth = 1;
    for (let i = 0; i <= tileCount; i++) {
        snakeCtx.beginPath();
        snakeCtx.moveTo(i * gridSize, 0);
        snakeCtx.lineTo(i * gridSize, snakeCanvas.height);
        snakeCtx.stroke();
        
        snakeCtx.beginPath();
        snakeCtx.moveTo(0, i * gridSize);
        snakeCtx.lineTo(snakeCanvas.width, i * gridSize);
        snakeCtx.stroke();
    }
    
    const stars = [
        {x: 50, y: 80, size: 2},
        {x: 150, y: 120, size: 1},
        {x: 300, y: 50, size: 2},
        {x: 350, y: 200, size: 1},
        {x: 100, y: 300, size: 2},
        {x: 250, y: 350, size: 1}
    ];
    
    stars.forEach(star => {
        snakeCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        snakeCtx.beginPath();
        snakeCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        snakeCtx.fill();
    });
}

function handleSnakeKey(e) {
    if (!isSnakeRunning) return;
    
    if (e.key === ' ') {
        e.preventDefault();
        toggleSnakePause();
        return;
    }
    
    if (isSnakePaused) return;
    
    switch(e.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
}

function startSnakeGame() {
    snake = [
        {x: 10, y: 10},
        {x: 9, y: 10},
        {x: 8, y: 10}
    ];
    
    direction = 'right';
    snakeScore = 0;
    snakeSpeed = 1;
    isSnakeRunning = true;
    isSnakePaused = false;
    
    updateSnakeUI();
    placeFood();
    
    document.getElementById('snakeGameOver').classList.remove('active');
    
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(snakeGameLoop, 150 / snakeSpeed);
}

function toggleSnakePause() {
    if (!isSnakeRunning) return;
    
    isSnakePaused = !isSnakePaused;
    document.getElementById('snakePauseBtn').textContent = isSnakePaused ? '继续' : '暂停';
    
    if (isSnakePaused) {
        clearInterval(gameLoop);
    } else {
        gameLoop = setInterval(snakeGameLoop, 150 / snakeSpeed);
    }
}

function placeFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
    } while (snake.some(s => s.x === newFood.x && s.y === newFood.y));
    
    food = newFood;
}

function snakeGameLoop() {
    if (isSnakePaused) return;
    
    const head = {x: snake[0].x, y: snake[0].y};
    
    switch(direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }
    
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        snakeGameOver();
        return;
    }
    
    if (snake.some(s => s.x === head.x && s.y === head.y)) {
        snakeGameOver();
        return;
    }
    
    snake.unshift(head);
    
    if (head.x === food.x && head.y === food.y) {
        snakeScore += 10;
        if (snakeScore % 50 === 0) {
            snakeSpeed = Math.min(snakeSpeed + 0.5, 3);
        }
        placeFood();
    } else {
        snake.pop();
    }
    
    updateSnakeUI();
    drawSnake();
}

function drawSnake() {
    drawSnakeBackground();
    
    snakeCtx.shadowColor = '#00FF7F';
    snakeCtx.shadowBlur = 15;
    snakeCtx.fillStyle = '#00FF7F';
    snakeCtx.beginPath();
    snakeCtx.arc(
        snake[0].x * gridSize + gridSize / 2,
        snake[0].y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    snakeCtx.fill();
    
    snakeCtx.fillStyle = '#FFFFFF';
    snakeCtx.beginPath();
    snakeCtx.arc(
        snake[0].x * gridSize + gridSize / 2 + 3,
        snake[0].y * gridSize + gridSize / 2 - 3,
        3,
        0,
        Math.PI * 2
    );
    snakeCtx.fill();
    
    snakeCtx.shadowBlur = 10;
    snakeCtx.fillStyle = '#32CD32';
    for (let i = 1; i < snake.length; i++) {
        snakeCtx.beginPath();
        snakeCtx.arc(
            snake[i].x * gridSize + gridSize / 2,
            snake[i].y * gridSize + gridSize / 2,
            gridSize / 2 - 3,
            0,
            Math.PI * 2
        );
        snakeCtx.fill();
    }
    
    snakeCtx.shadowColor = '#FF6B6B';
    snakeCtx.shadowBlur = 15;
    snakeCtx.fillStyle = '#FF6B6B';
    snakeCtx.beginPath();
    snakeCtx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    snakeCtx.fill();
    
    snakeCtx.fillStyle = '#FF0000';
    snakeCtx.beginPath();
    snakeCtx.arc(
        food.x * gridSize + gridSize / 2 - 2,
        food.y * gridSize + gridSize / 2 - 2,
        2,
        0,
        Math.PI * 2
    );
    snakeCtx.fill();
    
    snakeCtx.shadowBlur = 0;
}

function updateSnakeUI() {
    document.getElementById('snakeScore').textContent = snakeScore;
    document.getElementById('snakeSpeed').textContent = snakeSpeed.toFixed(1);
    
    if (snakeScore > snakeBestScore) {
        snakeBestScore = snakeScore;
        localStorage.setItem('snakeBestScore', snakeBestScore.toString());
        document.getElementById('snakeBestScore').textContent = snakeBestScore;
    }
}

function snakeGameOver() {
    isSnakeRunning = false;
    clearInterval(gameLoop);
    document.getElementById('snakeFinalScore').textContent = snakeScore;
    document.getElementById('snakeGameOver').classList.add('active');
}

function restartSnakeGame() {
    if (gameLoop) clearInterval(gameLoop);
    startSnakeGame();
}

window.initSnakeGame = initSnakeGame;
window.startSnakeGame = startSnakeGame;
window.restartSnakeGame = restartSnakeGame;
