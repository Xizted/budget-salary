import './style.css';

// Salary Calculator Logic
const inputSalary = document.querySelector('#input-salary');
const input50 = document.querySelector('#input-50');
const input20 = document.querySelector('#input-20');
const input30 = document.querySelector('#input-30');

inputSalary.addEventListener('input', () => {
  const salary = inputSalary.value;
  
  if (salary > 0) {
    const value50 = salary * 0.5;
    const value30 = salary * 0.3;
    const value20 = salary * 0.2;

    input20.value = `$${value20.toFixed(2)}`;
    input30.value = `$${value30.toFixed(2)}`;
    input50.value = `$${value50.toFixed(2)}`;
  } else {
    input20.value = '';
    input30.value = '';
    input50.value = '';
  }
});

// Mario Bros Mini Game
const canvas = document.getElementById('mario-game');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const coinsElement = document.getElementById('coins');
const btnStart = document.getElementById('btn-start');

// Game constants
const GRAVITY = 0.6;
const JUMP_FORCE = -12;
const GROUND_HEIGHT = 50;
const MARIO_WIDTH = 40;
const MARIO_HEIGHT = 50;

// Game state
let gameRunning = false;
let score = 0;
let coins = 0;
let frameCount = 0;

// Mario object
const mario = {
  x: 50,
  y: 0,
  width: MARIO_WIDTH,
  height: MARIO_HEIGHT,
  velocityY: 0,
  isJumping: false,
  sprite: null
};

// Obstacles array
let obstacles = [];
let coinItems = [];

// Ground tiles
let groundTiles = [];

// Initialize ground
function initGround() {
  groundTiles = [];
  for (let i = 0; i < canvas.width / 40 + 1; i++) {
    groundTiles.push({ x: i * 40, y: canvas.height - GROUND_HEIGHT });
  }
}

// Draw Mario (pixel art style)
function drawMario() {
  // Body (red)
  ctx.fillStyle = '#e52521';
  ctx.fillRect(mario.x, mario.y, mario.width, mario.height);
  
  // Overalls (blue)
  ctx.fillStyle = '#0044bd';
  ctx.fillRect(mario.x + 5, mario.y + 25, mario.width - 10, mario.height - 25);
  
  // Face (peach)
  ctx.fillStyle = '#ffcc99';
  ctx.fillRect(mario.x + 5, mario.y + 5, mario.width - 10, 20);
  
  // Hat (red)
  ctx.fillStyle = '#e52521';
  ctx.fillRect(mario.x, mario.y, mario.width, 10);
  
  // Eyes (black)
  ctx.fillStyle = '#000';
  ctx.fillRect(mario.x + 25, mario.y + 10, 5, 5);
  
  // Mustache (black)
  ctx.fillRect(mario.x + 20, mario.y + 18, 12, 4);
}

// Draw obstacle (Goomba-like)
function drawObstacle(obs) {
  // Body (brown)
  ctx.fillStyle = '#8b4513';
  ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  
  // Head
  ctx.fillRect(obs.x + 5, obs.y - 10, obs.width - 10, 15);
  
  // Eyes (white)
  ctx.fillStyle = '#fff';
  ctx.fillRect(obs.x + 8, obs.y - 5, 6, 6);
  ctx.fillRect(obs.x + 20, obs.y - 5, 6, 6);
  
  // Pupils (black)
  ctx.fillStyle = '#000';
  ctx.fillRect(obs.x + 10, obs.y - 3, 3, 3);
  ctx.fillRect(obs.x + 22, obs.y - 3, 3, 3);
  
  // Feet
  ctx.fillStyle = '#000';
  ctx.fillRect(obs.x, obs.y + obs.height - 5, 10, 5);
  ctx.fillRect(obs.x + obs.width - 10, obs.y + obs.height - 5, 10, 5);
}

// Draw coin
function drawCoin(coin) {
  ctx.fillStyle = '#ffd700';
  ctx.beginPath();
  ctx.arc(coin.x + coin.size / 2, coin.y + coin.size / 2, coin.size / 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Shine effect
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(coin.x + coin.size / 2 - 3, coin.y + coin.size / 2 - 3, coin.size / 6, 0, Math.PI * 2);
  ctx.fill();
  
  // Dollar sign
  ctx.fillStyle = '#b8860b';
  ctx.font = 'bold 16px Arial';
  ctx.fillText('$', coin.x + coin.size / 2 - 4, coin.y + coin.size / 2 + 5);
}

// Draw ground
function drawGround() {
  // Ground blocks
  groundTiles.forEach(tile => {
    // Brown top
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(tile.x, tile.y, 40, 10);
    
    // Green grass
    ctx.fillStyle = '#228b22';
    ctx.fillRect(tile.x, tile.y, 40, 5);
    
    // Dirt
    ctx.fillStyle = '#654321';
    ctx.fillRect(tile.x, tile.y + 10, 40, GROUND_HEIGHT - 10);
  });
  
  // Question blocks decoration
  ctx.fillStyle = '#ffd700';
  for (let i = 0; i < canvas.width; i += 150) {
    ctx.fillRect(i + 100, canvas.height - GROUND_HEIGHT - 80, 30, 30);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 20px "Press Start 2P"';
    ctx.fillText('?', i + 108, canvas.height - GROUND_HEIGHT - 58);
    ctx.fillStyle = '#ffd700';
  }
}

// Draw background (clouds and hills)
function drawBackground() {
  // Sky gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#5c94fc');
  gradient.addColorStop(1, '#85b4ff');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.beginPath();
  ctx.arc(100, 50, 20, 0, Math.PI * 2);
  ctx.arc(125, 50, 25, 0, Math.PI * 2);
  ctx.arc(150, 50, 20, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.beginPath();
  ctx.arc(400, 80, 20, 0, Math.PI * 2);
  ctx.arc(425, 80, 25, 0, Math.PI * 2);
  ctx.arc(450, 80, 20, 0, Math.PI * 2);
  ctx.fill();
  
  // Hills
  ctx.fillStyle = '#228b22';
  ctx.beginPath();
  ctx.moveTo(0, canvas.height - GROUND_HEIGHT);
  ctx.quadraticCurveTo(100, canvas.height - GROUND_HEIGHT - 60, 200, canvas.height - GROUND_HEIGHT);
  ctx.lineTo(0, canvas.height - GROUND_HEIGHT);
  ctx.fill();
  
  ctx.beginPath();
  ctx.moveTo(300, canvas.height - GROUND_HEIGHT);
  ctx.quadraticCurveTo(400, canvas.height - GROUND_HEIGHT - 80, 500, canvas.height - GROUND_HEIGHT);
  ctx.lineTo(300, canvas.height - GROUND_HEIGHT);
  ctx.fill();
}

// Spawn obstacle
function spawnObstacle() {
  const height = 30 + Math.random() * 20;
  obstacles.push({
    x: canvas.width,
    y: canvas.height - GROUND_HEIGHT - height,
    width: 35,
    height: height,
    speed: 5 + Math.random() * 3
  });
}

// Spawn coin
function spawnCoin() {
  const y = canvas.height - GROUND_HEIGHT - 60 - Math.random() * 80;
  coinItems.push({
    x: canvas.width,
    y: y,
    size: 25,
    speed: 5
  });
}

// Update game state
function update() {
  if (!gameRunning) return;
  
  frameCount++;
  
  // Apply gravity to Mario
  mario.velocityY += GRAVITY;
  mario.y += mario.velocityY;
  
  // Ground collision
  const groundLevel = canvas.height - GROUND_HEIGHT - mario.height;
  if (mario.y >= groundLevel) {
    mario.y = groundLevel;
    mario.velocityY = 0;
    mario.isJumping = false;
  }
  
  // Move ground tiles (for scrolling effect)
  groundTiles.forEach(tile => {
    tile.x -= 3;
    if (tile.x + 40 < 0) {
      tile.x = canvas.width;
    }
  });
  
  // Spawn obstacles
  if (frameCount % 120 === 0) {
    spawnObstacle();
  }
  
  // Spawn coins
  if (frameCount % 80 === 0) {
    spawnCoin();
  }
  
  // Update obstacles
  obstacles.forEach((obs, index) => {
    obs.x -= obs.speed;
    
    // Remove off-screen obstacles
    if (obs.x + obs.width < 0) {
      obstacles.splice(index, 1);
      score += 10;
      scoreElement.textContent = score;
    }
    
    // Collision detection with Mario
    if (
      mario.x < obs.x + obs.width &&
      mario.x + mario.width > obs.x &&
      mario.y < obs.y + obs.height &&
      mario.y + mario.height > obs.y
    ) {
      gameOver();
    }
  });
  
  // Update coins
  coinItems.forEach((coin, index) => {
    coin.x -= coin.speed;
    
    // Remove off-screen coins
    if (coin.x + coin.size < 0) {
      coinItems.splice(index, 1);
    }
    
    // Collision detection with Mario
    if (
      mario.x < coin.x + coin.size &&
      mario.x + mario.width > coin.x &&
      mario.y < coin.y + coin.size &&
      mario.y + mario.height > coin.y
    ) {
      coinItems.splice(index, 1);
      coins++;
      coinsElement.textContent = coins;
      score += 50;
      scoreElement.textContent = score;
    }
  });
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  drawBackground();
  drawGround();
  
  coinItems.forEach(drawCoin);
  obstacles.forEach(drawObstacle);
  drawMario();
  
  // Game over screen
  if (!gameRunning && frameCount > 0) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#fff';
    ctx.font = '30px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 20);
    
    ctx.font = '16px "Press Start 2P"';
    ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText(`Coins: ${coins}`, canvas.width / 2, canvas.height / 2 + 50);
    
    ctx.font = '12px "Press Start 2P"';
    ctx.fillText('Presiona Iniciar para jugar de nuevo', canvas.width / 2, canvas.height / 2 + 90);
  }
}

// Game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Jump function
function jump() {
  if (!mario.isJumping && gameRunning) {
    mario.velocityY = JUMP_FORCE;
    mario.isJumping = true;
  }
}

// Start game
function startGame() {
  gameRunning = true;
  score = 0;
  coins = 0;
  frameCount = 0;
  obstacles = [];
  coinItems = [];
  mario.y = canvas.height - GROUND_HEIGHT - mario.height;
  mario.velocityY = 0;
  scoreElement.textContent = score;
  coinsElement.textContent = coins;
  btnStart.textContent = '🔄 Reiniciar';
}

// Game over
function gameOver() {
  gameRunning = false;
}

// Event listeners
btnStart.addEventListener('click', startGame);

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    if (!gameRunning && frameCount === 0) {
      startGame();
    } else {
      jump();
    }
  }
});

canvas.addEventListener('click', () => {
  if (gameRunning) {
    jump();
  }
});

canvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (gameRunning) {
    jump();
  }
});

// Initialize
initGround();
gameLoop();
