let canvas, ctx;
let player = { x: 280, y: 350, width: 40, height: 40, speed: 8 };
let bullets = [];
let asteroids = [];
let stars = [];
let score = 0;
let lives = 3;
let level = 1;
let gameRunning = false;
let gamePaused = false;
let animationId = null;
let keys = { left: false, right: false };

function initGame() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('pauseBtn').addEventListener('click', togglePause);
    
    createStars();
}

function createStars() {
    stars = [];
    for (let i = 0; i < 100; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 2 + 1
        });
    }
}

function handleKeyDown(e) {
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowRight') keys.right = true;
    if (e.key === ' ' && gameRunning && !gamePaused) {
        e.preventDefault();
        shoot();
    }
}

function handleKeyUp(e) {
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowRight') keys.right = false;
}

function shoot() {
    bullets.push({
        x: player.x + player.width / 2 - 3,
        y: player.y,
        width: 6,
        height: 15,
        speed: 10
    });
}

function createAsteroid() {
    const size = Math.random() * 20 + 20;
    asteroids.push({
        x: Math.random() * (canvas.width - size),
        y: -size,
        width: size,
        height: size,
        speed: Math.random() * 2 + 1 + level * 0.5,
        rotation: 0,
        rotationSpeed: Math.random() * 0.1 - 0.05
    });
}

function startGame() {
    if (gameRunning) return;
    
    gameRunning = true;
    gamePaused = false;
    score = 0;
    lives = 3;
    level = 1;
    bullets = [];
    asteroids = [];
    player.x = 280;
    
    updateUI();
    document.getElementById('gameOver').classList.remove('active');
    
    gameLoop();
}

function togglePause() {
    if (!gameRunning) return;
    gamePaused = !gamePaused;
    document.getElementById('pauseBtn').textContent = gamePaused ? '继续' : '暂停';
    if (!gamePaused) gameLoop();
}

function restartGame() {
    cancelAnimationFrame(animationId);
    startGame();
}

function update() {
    if (keys.left && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys.right && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }
    
    bullets = bullets.filter(bullet => {
        bullet.y -= bullet.speed;
        return bullet.y > -bullet.height;
    });
    
    asteroids = asteroids.filter(asteroid => {
        asteroid.y += asteroid.speed;
        asteroid.rotation += asteroid.rotationSpeed;
        return asteroid.y < canvas.height;
    });
    
    if (Math.random() < 0.02 + level * 0.005) {
        createAsteroid();
    }
    
    checkCollisions();
    updateStars();
    
    if (score >= level * 500) {
        level++;
        updateUI();
    }
}

function updateStars() {
    stars.forEach(star => {
        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
}

function checkCollisions() {
    bullets.forEach((bullet, bulletIndex) => {
        asteroids.forEach((asteroid, asteroidIndex) => {
            if (isColliding(bullet, asteroid)) {
                bullets.splice(bulletIndex, 1);
                asteroids.splice(asteroidIndex, 1);
                score += 100;
                updateUI();
            }
        });
    });
    
    asteroids.forEach((asteroid, index) => {
        if (isColliding(player, asteroid)) {
            asteroids.splice(index, 1);
            lives--;
            updateUI();
            
            if (lives <= 0) {
                gameOver();
            }
        }
    });
}

function isColliding(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.5})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    drawPlayer();
    drawBullets();
    drawAsteroids();
}

function drawPlayer() {
    ctx.save();
    ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
    
    ctx.fillStyle = '#6366F1';
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(-15, 15);
    ctx.lineTo(-8, 10);
    ctx.lineTo(0, 18);
    ctx.lineTo(8, 10);
    ctx.lineTo(15, 15);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#A5B4FC';
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.moveTo(-5, 15);
    ctx.lineTo(0, 25 + Math.random() * 5);
    ctx.lineTo(5, 15);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
}

function drawBullets() {
    bullets.forEach(bullet => {
        ctx.fillStyle = '#FBBF24';
        ctx.shadowColor = '#FBBF24';
        ctx.shadowBlur = 10;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        ctx.shadowBlur = 0;
    });
}

function drawAsteroids() {
    asteroids.forEach(asteroid => {
        ctx.save();
        ctx.translate(asteroid.x + asteroid.width / 2, asteroid.y + asteroid.height / 2);
        ctx.rotate(asteroid.rotation);
        
        ctx.fillStyle = '#6B7280';
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        const points = 8;
        for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const radius = asteroid.width / 2 * (0.8 + Math.random() * 0.4);
            if (i === 0) ctx.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
            else ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        ctx.restore();
    });
}

function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('lives').textContent = '❤️'.repeat(lives);
    document.getElementById('level').textContent = level;
}

function gameOver() {
    gameRunning = false;
    cancelAnimationFrame(animationId);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').classList.add('active');
}

function gameLoop() {
    if (!gameRunning || gamePaused) return;
    
    update();
    draw();
    
    animationId = requestAnimationFrame(gameLoop);
}

window.initGame = initGame;
window.startGame = startGame;
window.restartGame = restartGame;
