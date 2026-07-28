let grid = [];
let score = 0;
let bestScore = 0;
let gameOver = false;
let tileId = 0;

function init2048Game() {
    document.addEventListener('keydown', handle2048KeyPress);
    document.getElementById('newGame2048').addEventListener('click', start2048Game);
    
    bestScore = parseInt(localStorage.getItem('bestScore2048') || '0');
    document.getElementById('bestScore').textContent = bestScore;
}

function start2048Game() {
    grid = Array(4).fill(null).map(() => Array(4).fill(0));
    score = 0;
    gameOver = false;
    tileId = 0;
    
    document.getElementById('score2048').textContent = score;
    document.getElementById('game2048Over').classList.remove('active');
    
    addRandomTile();
    addRandomTile();
    renderGrid();
}

function addRandomTile() {
    const emptyCells = [];
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (grid[i][j] === 0) {
                emptyCells.push({ row: i, col: j });
            }
        }
    }
    
    if (emptyCells.length > 0) {
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        grid[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
    }
}

function renderGrid() {
    const tileContainer = document.getElementById('tile-container');
    tileContainer.innerHTML = '';
    
    const tileSize = 68;
    const gap = 10;
    
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (grid[i][j] !== 0) {
                const tile = document.createElement('div');
                tile.className = `tile tile-${grid[i][j]}`;
                tile.textContent = grid[i][j];
                tile.style.left = `${j * (tileSize + gap)}px`;
                tile.style.top = `${i * (tileSize + gap)}px`;
                tileContainer.appendChild(tile);
            }
        }
    }
}

function handle2048KeyPress(e) {
    if (gameOver) return;
    
    let moved = false;
    
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            moved = moveUp();
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            moved = moveDown();
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            moved = moveLeft();
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            moved = moveRight();
            break;
    }
    
    if (moved) {
        e.preventDefault();
        addRandomTile();
        renderGrid();
        updateScore();
        checkGameOver();
    }
}

function moveLeft() {
    let moved = false;
    for (let i = 0; i < 4; i++) {
        let row = grid[i].filter(x => x !== 0);
        for (let j = 0; j < row.length - 1; j++) {
            if (row[j] === row[j + 1]) {
                row[j] *= 2;
                score += row[j];
                row.splice(j + 1, 1);
            }
        }
        while (row.length < 4) row.push(0);
        if (grid[i].join(',') !== row.join(',')) moved = true;
        grid[i] = row;
    }
    return moved;
}

function moveRight() {
    let moved = false;
    for (let i = 0; i < 4; i++) {
        let row = grid[i].filter(x => x !== 0);
        for (let j = row.length - 1; j > 0; j--) {
            if (row[j] === row[j - 1]) {
                row[j] *= 2;
                score += row[j];
                row.splice(j - 1, 1);
                j--;
            }
        }
        while (row.length < 4) row.unshift(0);
        if (grid[i].join(',') !== row.join(',')) moved = true;
        grid[i] = row;
    }
    return moved;
}

function moveUp() {
    let moved = false;
    for (let j = 0; j < 4; j++) {
        let col = [];
        for (let i = 0; i < 4; i++) col.push(grid[i][j]);
        col = col.filter(x => x !== 0);
        for (let i = 0; i < col.length - 1; i++) {
            if (col[i] === col[i + 1]) {
                col[i] *= 2;
                score += col[i];
                col.splice(i + 1, 1);
            }
        }
        while (col.length < 4) col.push(0);
        
        for (let i = 0; i < 4; i++) {
            if (grid[i][j] !== col[i]) moved = true;
            grid[i][j] = col[i];
        }
    }
    return moved;
}

function moveDown() {
    let moved = false;
    for (let j = 0; j < 4; j++) {
        let col = [];
        for (let i = 0; i < 4; i++) col.push(grid[i][j]);
        col = col.filter(x => x !== 0);
        for (let i = col.length - 1; i > 0; i--) {
            if (col[i] === col[i - 1]) {
                col[i] *= 2;
                score += col[i];
                col.splice(i - 1, 1);
                i--;
            }
        }
        while (col.length < 4) col.unshift(0);
        
        for (let i = 0; i < 4; i++) {
            if (grid[i][j] !== col[i]) moved = true;
            grid[i][j] = col[i];
        }
    }
    return moved;
}

function updateScore() {
    document.getElementById('score2048').textContent = score;
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bestScore2048', bestScore.toString());
        document.getElementById('bestScore').textContent = bestScore;
    }
}

function checkGameOver() {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (grid[i][j] === 0) return;
        }
    }
    
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (j < 3 && grid[i][j] === grid[i][j + 1]) return;
            if (i < 3 && grid[i][j] === grid[i + 1][j]) return;
        }
    }
    
    gameOver = true;
    document.getElementById('finalScore2048').textContent = score;
    document.getElementById('game2048Over').classList.add('active');
}

window.init2048Game = init2048Game;
window.start2048Game = start2048Game;
