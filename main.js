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

// ============================================
// SUPER MARIO BROS - Plataforma Lateral Real
// ============================================

const canvas = document.getElementById('mario-game');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const coinsElement = document.getElementById('coins');
const btnStart = document.getElementById('btn-start');
const livesElement = document.getElementById('lives');

// Game constants
const GRAVITY = 0.5;
const JUMP_FORCE = -11;
const MOVE_SPEED = 4;
const TILE_SIZE = 32;

// Sprite sheets (pixel art data)
const SPRITE_SCALE = 2;

// Mario sprites (16x16 pixel art scaled)
const createMarioSprite = (frame, direction) => {
  const colors = {
    red: '#E52521',
    blue: '#0044BD',
    peach: '#FFCC99',
    brown: '#6B3F1C',
    black: '#000000',
    white: '#FFFFFF'
  };
  
  // Simplified 16x16 Mario sprite pattern
  const patterns = {
    idle: [
      '......RRRRRR......',
      '.....RRRRRRRRR....',
      '.....PPPPPPPBB....',
      '.....PPPPPPPBBB...',
      '......PPPPBBBBB...',
      '.......BBBBBBBB...',
      '.......BBBBBBBB...',
      '......BBBBBBBBB...',
      '......BBBBBBBBB...',
      '...R..BBBBBB..R...',
      '..RRR.BBBBBB.RRR..',
      '..RRR..BBBB..RRR..',
      '.RRRR...BB..RRRR..',
      '.RRR.........RRR..',
      '..R...........R...',
      '...............R..'
    ],
    run1: [
      '......RRRRRR......',
      '.....RRRRRRRRR....',
      '.....PPPPPPPBB....',
      '.....PPPPPPPBBB...',
      '......PPPPBBBBB...',
      '.......BBBBBBBB...',
      '.......BBBBBBBB...',
      '......BBBBBBBBB...',
      '......BBBBBBBBB...',
      '...R..BBBBBB..R...',
      '..RRR.BBBBBB.RRR..',
      '..RRR..BBBB..RRR..',
      '.RRRR...BB..RRRR..',
      '.RRR.........RRR..',
      '..R...R.......R...',
      '..........R.......'
    ],
    run2: [
      '......RRRRRR......',
      '.....RRRRRRRRR....',
      '.....PPPPPPPBB....',
      '.....PPPPPPPBBB...',
      '......PPPPBBBBB...',
      '.......BBBBBBBB...',
      '.......BBBBBBBB...',
      '......BBBBBBBBB...',
      '......BBBBBBBBB...',
      '...R..BBBBBB..R...',
      '..RRR.BBBBBB.RRR..',
      '..RRR..BBBB..RRR..',
      '.RRRR...BB..RRRR..',
      '.RRR.........RRR..',
      '..R.....R......R..',
      '.......R..........'
    ],
    jump: [
      '......RRRRRR......',
      '.....RRRRRRRRR....',
      '.....PPPPPPPBB....',
      '.....PPPPPPPBBB...',
      '......PPPPBBBBB...',
      '.......BBBBBBBB...',
      '.......BBBBBBBB...',
      '......BBBBBBBBB...',
      '......BBBBBBBBB...',
      '...R..BBBBBB..R...',
      '..RRR.BBBBBB.RRR..',
      '..RRR..BBBB..RRR..',
      '.RRRR...BB..RRRR..',
      '.RRR.........RRR..',
      '.R.............R..',
      'R...............R.'
    ]
  };
  
  return { patterns: patterns[frame] || patterns.idle, colors, direction };
};

// Goomba sprite
const createGoombaSprite = (frame) => {
  const colors = {
    brown: '#8B4513',
    lightBrown: '#A0522D',
    white: '#FFFFFF',
    black: '#000000',
    peach: '#FFE4C4'
  };
  
  const patterns = {
    walk1: [
      '......BBBBBB......',
      '.....BBBBBBBB.....',
      '....BBBBBBBBBB....',
      '...BBBBLLLLBBBB...',
      '..BBBB.LLL.LBBBB..',
      '.BBBB..LLL..BBBB..',
      '.BBBB..LLL..BBBB..',
      '.BBBBB.LLL.BBBBB..',
      '..BBBB.LLLLBBBB...',
      '...BBB.LLLLBBB....',
      '....BB......BB....',
      '...BB........BB...',
      '..BB..........BB..',
      '.BB............BB.',
      'BB..............BB',
      '..................'
    ],
    walk2: [
      '......BBBBBB......',
      '.....BBBBBBBB.....',
      '....BBBBBBBBBB....',
      '...BBBBLLLLBBBB...',
      '..BBBB.LLL.LBBBB..',
      '.BBBB..LLL..BBBB..',
      '.BBBB..LLL..BBBB..',
      '.BBBBB.LLL.BBBBB..',
      '..BBBB.LLLLBBBB...',
      '...BBB.LLLLBBB....',
      '....BB......BB....',
      '.....BB......BB...',
      '......BB......BB..',
      '.......BB......BB.',
      '........BB......BB',
      '..................'
    ]
  };
  
  return { patterns: patterns[frame % 2 === 0 ? 'walk1' : 'walk2'], colors };
};

// Block sprites
const blockSprites = {
  brick: [
    'RRRRRRRRRRRRRRRR',
    'R..............R',
    'R..RRRR..RRRR..R',
    'R..RRRR..RRRR..R',
    'R..RRRR..RRRR..R',
    'R..............R',
    'R.RRRR..RRRR.R.R',
    'R.RRRR..RRRR.R.R',
    'R.RRRR..RRRR.R.R',
    'R..............R',
    'R..RRRR..RRRR..R',
    'R..RRRR..RRRR..R',
    'R..RRRR..RRRR..R',
    'R..............R',
    'RRRRRRRRRRRRRRRR',
    '................'
  ],
  question: [
    'GGGGGGGGGGGGGGGG',
    'G..............G',
    'G..QQQQQQQQQQ..G',
    'G..Q........Q..G',
    'G..Q..????..Q..G',
    'G..Q..????..Q..G',
    'G..Q..????..Q..G',
    'G..Q........Q..G',
    'G..Q..????..Q..G',
    'G..Q..????..Q..G',
    'G..Q..????..Q..G',
    'G..Q........Q..G',
    'G..QQQQQQQQQQ..G',
    'G..............G',
    'GGGGGGGGGGGGGGGG',
    '................'
  ],
  ground: [
    'GGGGGGGGGGGGGGGG',
    'G..............G',
    'G..XX....XX....G',
    'G..XX....XX....G',
    'G......XX......G',
    'G......XX......G',
    'G..XX....XX....G',
    'G..XX....XX....G',
    'G..............G',
    'G..XX....XX....G',
    'G..XX....XX....G',
    'G......XX......G',
    'G......XX......G',
    'G..XX....XX....G',
    'G..XX....XX....G',
    'GGGGGGGGGGGGGGGG'
  ],
  pipe: [
    'DDDDDDDDDDDDDDDD',
    'D..............D',
    'D..PPPPPPPPPP..D',
    'D..PPPPPPPPPP..D',
    'D..PPPPPPPPPP..D',
    'D..PPPPPPPPPP..D',
    'D..PPPPPPPPPP..D',
    'DDDDDDDDDDDDDDDD',
    'D..............D',
    'D.PP........PP.D',
    'D.PP........PP.D',
    'D.PP........PP.D',
    'D.PP........PP.D',
    'D.PP........PP.D',
    'D.PP........PP.D',
    'D.PP........PP.D'
  ]
};

// Coin sprite
const coinSprite = [
  '....YYYYYYYY....',
  '..YYYYYYYYYYYY..',
  '.YYYYYY..YYYYYY.',
  '.YYYYY....YYYYY.',
  '.YYYY......YYYY.',
  'YYYY........YYYY',
  'YYYY..$...$.YYYY',
  'YYYY..$...$.YYYY',
  'YYYY..$...$.YYYY',
  'YYYY........YYYY',
  '.YYYY......YYYY.',
  '.YYYYY....YYYYY.',
  '.YYYYYY..YYYYYY.',
  '..YYYYYYYYYYYY..',
  '....YYYYYYYY....',
  '................'
];

// Cloud sprite
const cloudSprite = [
  '................',
  '....WWWWW.......',
  '..WWWWWWWWW.....',
  '.WWWWWWWWWWWW...',
  '.WWWWWWWWWWWW...',
  '..WWWWWWWWWWW...',
  '...WWWWWWWWW....',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................'
];

// Hill sprite
const hillSprite = [
  '................',
  '................',
  '................',
  '.......GGG......',
  '......GGGGG.....',
  '.....GGGGGGG....',
  '....GGGGGGGGG...',
  '...GGGGGGGGGGG..',
  '..GGGGGGGGGGGGG.',
  '.GGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  '................'
];

// Game state
let gameRunning = false;
let score = 0;
let coins = 0;
let lives = 3;
let frameCount = 0;
let cameraX = 0;
let levelLength = 3000;

// Level data
let platforms = [];
let enemies = [];
let coinObjects = [];
let questionBlocks = [];
let pipes = [];
let flagPole = null;

// Mario object
const mario = {
  x: 100,
  y: 0,
  width: 32,
  height: 32,
  velocityX: 0,
  velocityY: 0,
  isJumping: false,
  isOnGround: false,
  direction: 1, // 1 = right, -1 = left
  spriteFrame: 'idle',
  animationFrame: 0,
  isInvincible: false,
  invincibleTimer: 0
};

// Input handling
const keys = {
  left: false,
  right: false,
  up: false,
  down: false
};

// Color mapping for sprites
const colorMap = {
  'R': '#E52521', // Red
  'B': '#0044BD', // Blue
  'P': '#FFCC99', // Peach
  'L': '#6B3F1C', // Light brown
  'G': '#228B22', // Green
  'Y': '#FFD700', // Yellow/Gold
  'W': '#FFFFFF', // White
  'Q': '#FFA500', // Orange (question block)
  'D': '#00AA00', // Dark green (pipe)
  'X': '#8B4513', // Brown (ground detail)
  '$': '#B8860B'  // Dark gold (coin symbol)
};

// Draw pixel sprite
function drawPixelSprite(spriteData, x, y, scale = SPRITE_SCALE, flip = false) {
  const size = 16;
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const char = spriteData[row][flip ? size - 1 - col : col];
      if (char !== '.' && colorMap[char]) {
        ctx.fillStyle = colorMap[char];
        ctx.fillRect(
          x + col * scale,
          y + row * scale,
          scale,
          scale
        );
      }
    }
  }
}

// Draw Mario with proper sprite
function drawMario() {
  let spriteFrame = 'idle';
  if (mario.isJumping) {
    spriteFrame = 'jump';
  } else if (Math.abs(mario.velocityX) > 0.5) {
    spriteFrame = Math.floor(frameCount / 8) % 2 === 0 ? 'run1' : 'run2';
  }
  
  const sprite = createMarioSprite(spriteFrame, mario.direction);
  drawPixelSprite(sprite.patterns, mario.x - cameraX, mario.y, SPRITE_SCALE, mario.direction === -1);
}

// Draw Goomba enemy
function drawGoomba(goomba) {
  const sprite = createGoombaSprite(Math.floor(frameCount / 10));
  drawPixelSprite(sprite.patterns, goomba.x - cameraX, goomba.y, SPRITE_SCALE);
}

// Draw brick block
function drawBrick(x, y) {
  drawPixelSprite(blockSprites.brick, x - cameraX, y, SPRITE_SCALE / 2);
}

// Draw question block
function drawQuestionBlock(block) {
  const sprite = block.questionHit ? 
    ['................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................',
     '................'] : 
    blockSprites.question;
  drawPixelSprite(sprite, block.x - cameraX, block.y, SPRITE_SCALE / 2);
}

// Draw ground
function drawGround(x, y) {
  drawPixelSprite(blockSprites.ground, x - cameraX, y, SPRITE_SCALE / 2);
}

// Draw pipe
function drawPipe(pipe) {
  drawPixelSprite(blockSprites.pipe, pipe.x - cameraX, pipe.y, SPRITE_SCALE / 2);
}

// Draw coin object
function drawCoinObject(coin) {
  const bounce = Math.sin(frameCount * 0.1) * 3;
  drawPixelSprite(coinSprite, coin.x - cameraX, coin.y + bounce, SPRITE_SCALE / 2);
}

// Draw cloud
function drawCloud(cloud) {
  drawPixelSprite(cloudSprite, cloud.x - cameraX * 0.5, cloud.y, SPRITE_SCALE);
}

// Draw hill
function drawHill(hill) {
  drawPixelSprite(hillSprite, hill.x - cameraX * 0.3, hill.y, SPRITE_SCALE * 2);
}

// Draw flag pole
function drawFlagPole() {
  if (!flagPole) return;
  
  // Pole
  ctx.fillStyle = '#00AA00';
  ctx.fillRect(flagPole.x - cameraX, flagPole.y, 8, 200);
  
  // Ball on top
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.arc(flagPole.x - cameraX + 4, flagPole.y, 12, 0, Math.PI * 2);
  ctx.fill();
  
  // Flag
  ctx.fillStyle = '#E52521';
  ctx.beginPath();
  ctx.moveTo(flagPole.x - cameraX + 8, flagPole.y + 20);
  ctx.lineTo(flagPole.x - cameraX + 60, flagPole.y + 40);
  ctx.lineTo(flagPole.x - cameraX + 8, flagPole.y + 60);
  ctx.closePath();
  ctx.fill();
}

// Generate level
function generateLevel() {
  platforms = [];
  enemies = [];
  coinObjects = [];
  questionBlocks = [];
  pipes = [];
  
  // Ground platform (full length)
  for (let i = 0; i < levelLength; i += TILE_SIZE) {
    platforms.push({
      x: i,
      y: canvas.height - TILE_SIZE * 2,
      width: TILE_SIZE,
      height: TILE_SIZE * 2,
      type: 'ground'
    });
  }
  
  // Add some gaps
  const gaps = [400, 900, 1500, 2200];
  gaps.forEach(gapX => {
    platforms = platforms.filter(p => !(p.x >= gapX && p.x < gapX + TILE_SIZE * 2));
  });
  
  // Add platforms
  const platformPositions = [
    { x: 300, y: canvas.height - 120, width: TILE_SIZE * 3 },
    { x: 500, y: canvas.height - 180, width: TILE_SIZE * 2 },
    { x: 700, y: canvas.height - 120, width: TILE_SIZE * 4 },
    { x: 1100, y: canvas.height - 150, width: TILE_SIZE * 3 },
    { x: 1400, y: canvas.height - 200, width: TILE_SIZE * 2 },
    { x: 1700, y: canvas.height - 120, width: TILE_SIZE * 5 },
    { x: 2000, y: canvas.height - 180, width: TILE_SIZE * 3 },
    { x: 2400, y: canvas.height - 150, width: TILE_SIZE * 4 },
    { x: 2700, y: canvas.height - 200, width: TILE_SIZE * 2 }
  ];
  
  platformPositions.forEach(pos => {
    platforms.push({
      x: pos.x,
      y: pos.y,
      width: pos.width,
      height: TILE_SIZE,
      type: 'brick'
    });
  });
  
  // Add question blocks
  const questionBlockPositions = [350, 550, 750, 1150, 1450, 1750, 2050, 2450];
  questionBlockPositions.forEach(x => {
    questionBlocks.push({
      x: x,
      y: canvas.height - 250,
      width: TILE_SIZE,
      height: TILE_SIZE,
      questionHit: false,
      contains: Math.random() > 0.5 ? 'coin' : 'mushroom'
    });
  });
  
  // Add pipes
  const pipePositions = [600, 1200, 1900, 2500];
  pipePositions.forEach(x => {
    pipes.push({
      x: x,
      y: canvas.height - TILE_SIZE * 4,
      width: TILE_SIZE * 2,
      height: TILE_SIZE * 3
    });
  });
  
  // Add enemies (Goombas)
  const enemyPositions = [450, 800, 1300, 1600, 2100, 2600];
  enemyPositions.forEach(x => {
    enemies.push({
      x: x,
      y: canvas.height - TILE_SIZE * 3,
      width: 32,
      height: 32,
      speed: 1.5,
      direction: -1,
      patrolStart: x - 100,
      patrolEnd: x + 100
    });
  });
  
  // Add collectible coins
  const coinPositions = [
    { x: 320, y: canvas.height - 220 },
    { x: 350, y: canvas.height - 220 },
    { x: 380, y: canvas.height - 220 },
    { x: 720, y: canvas.height - 160 },
    { x: 750, y: canvas.height - 160 },
    { x: 780, y: canvas.height - 160 },
    { x: 1120, y: canvas.height - 200 },
    { x: 1150, y: canvas.height - 200 },
    { x: 1720, y: canvas.height - 160 },
    { x: 1750, y: canvas.height - 160 },
    { x: 1780, y: canvas.height - 160 },
    { x: 2420, y: canvas.height - 200 },
    { x: 2450, y: canvas.height - 200 },
    { x: 2480, y: canvas.height - 200 }
  ];
  
  coinPositions.forEach(pos => {
    coinObjects.push({
      x: pos.x,
      y: pos.y,
      width: 24,
      height: 24,
      collected: false
    });
  });
  
  // Add flag pole at end
  flagPole = {
    x: levelLength - 200,
    y: canvas.height - TILE_SIZE * 8
  };
  
  // Add decorative elements
  window.decorativeClouds = [
    { x: 100, y: 50 },
    { x: 400, y: 80 },
    { x: 700, y: 40 },
    { x: 1000, y: 70 },
    { x: 1300, y: 50 },
    { x: 1600, y: 90 },
    { x: 1900, y: 40 },
    { x: 2200, y: 70 },
    { x: 2500, y: 50 },
    { x: 2800, y: 80 }
  ];
  
  window.decorativeHills = [
    { x: 0, y: canvas.height - TILE_SIZE * 2 - 80 },
    { x: 500, y: canvas.height - TILE_SIZE * 2 - 100 },
    { x: 1000, y: canvas.height - TILE_SIZE * 2 - 80 },
    { x: 1500, y: canvas.height - TILE_SIZE * 2 - 100 },
    { x: 2000, y: canvas.height - TILE_SIZE * 2 - 80 },
    { x: 2500, y: canvas.height - TILE_SIZE * 2 - 100 }
  ];
}

// Draw background
function drawBackground() {
  // Sky gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#5C94FC');
  gradient.addColorStop(1, '#85B4FF');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw clouds (parallax)
  if (window.decorativeClouds) {
    window.decorativeClouds.forEach(drawCloud);
  }
  
  // Draw hills (parallax)
  if (window.decorativeHills) {
    window.decorativeHills.forEach(drawHill);
  }
}

// Check collision between two rectangles
function checkCollision(rect1, rect2) {
  return rect1.x < rect2.x + rect2.width &&
         rect1.x + rect1.width > rect2.x &&
         rect1.y < rect2.y + rect2.height &&
         rect1.y + rect1.height > rect2.y;
}

// Update game state
function update() {
  if (!gameRunning) return;
  
  frameCount++;
  
  // Handle input
  if (keys.left) {
    mario.velocityX = -MOVE_SPEED;
    mario.direction = -1;
  } else if (keys.right) {
    mario.velocityX = MOVE_SPEED;
    mario.direction = 1;
  } else {
    mario.velocityX = 0;
  }
  
  // Apply gravity
  mario.velocityY += GRAVITY;
  
  // Move Mario
  mario.x += mario.velocityX;
  mario.y += mario.velocityY;
  
  // Keep Mario in bounds
  if (mario.x < 0) mario.x = 0;
  if (mario.x > levelLength - mario.width) mario.x = levelLength - mario.width;
  
  // Camera follow Mario
  cameraX = mario.x - canvas.width / 3;
  if (cameraX < 0) cameraX = 0;
  if (cameraX > levelLength - canvas.width) cameraX = levelLength - canvas.width;
  
  // Platform collision
  mario.isOnGround = false;
  platforms.forEach(platform => {
    if (checkCollision(mario, platform)) {
      // Landing on top
      if (mario.velocityY > 0 && 
          mario.y + mario.height - mario.velocityY <= platform.y + 5) {
        mario.y = platform.y - mario.height;
        mario.velocityY = 0;
        mario.isOnGround = true;
        mario.isJumping = false;
      }
      // Hitting from below
      else if (mario.velocityY < 0 && 
               mario.y - mario.velocityY >= platform.y + platform.height - 5) {
        mario.y = platform.y + platform.height;
        mario.velocityY = 0;
        
        // Hit question block
        if (platform.type === 'question') {
          const block = questionBlocks.find(b => 
            b.x === platform.x && b.y === platform.y && !b.questionHit);
          if (block) {
            block.questionHit = true;
            if (block.contains === 'coin') {
              coins++;
              score += 100;
              coinsElement.textContent = coins;
              scoreElement.textContent = score;
            }
          }
        }
      }
      // Side collision
      else if (mario.velocityX > 0) {
        mario.x = platform.x - mario.width;
      } else if (mario.velocityX < 0) {
        mario.x = platform.x + platform.width;
      }
    }
  });
  
  // Pipe collision
  pipes.forEach(pipe => {
    if (checkCollision(mario, pipe)) {
      if (mario.velocityY > 0 && 
          mario.y + mario.height - mario.velocityY <= pipe.y + 5) {
        mario.y = pipe.y - mario.height;
        mario.velocityY = 0;
        mario.isOnGround = true;
        mario.isJumping = false;
      } else if (mario.velocityX > 0) {
        mario.x = pipe.x - mario.width;
      } else if (mario.velocityX < 0) {
        mario.x = pipe.x + pipe.width;
      }
    }
  });
  
  // Enemy collision and AI
  enemies.forEach((enemy, index) => {
    // Patrol behavior
    enemy.x += enemy.speed * enemy.direction;
    if (enemy.x <= enemy.patrolStart || enemy.x >= enemy.patrolEnd) {
      enemy.direction *= -1;
    }
    
    // Check collision with Mario
    if (checkCollision(mario, enemy)) {
      // Stomp enemy (landing on top)
      if (mario.velocityY > 0 && 
          mario.y + mario.height - mario.velocityY <= enemy.y + enemy.height / 2) {
        enemies.splice(index, 1);
        mario.velocityY = -JUMP_FORCE / 2;
        score += 200;
        scoreElement.textContent = score;
      }
      // Mario gets hit
      else if (!mario.isInvincible) {
        lives--;
        livesElement.textContent = lives;
        if (lives <= 0) {
          gameOver();
        } else {
          mario.isInvincible = true;
          mario.invincibleTimer = 120; // 2 seconds at 60fps
          mario.velocityY = -JUMP_FORCE;
        }
      }
    }
  });
  
  // Invincibility timer
  if (mario.isInvincible) {
    mario.invincibleTimer--;
    if (mario.invincibleTimer <= 0) {
      mario.isInvincible = false;
    }
  }
  
  // Coin collection
  coinObjects.forEach((coin, index) => {
    if (!coin.collected && checkCollision(mario, coin)) {
      coin.collected = true;
      coins++;
      score += 50;
      coinsElement.textContent = coins;
      scoreElement.textContent = score;
    }
  });
  
  // Check if Mario fell off the world
  if (mario.y > canvas.height) {
    lives--;
    livesElement.textContent = lives;
    if (lives <= 0) {
      gameOver();
    } else {
      // Reset position
      mario.x = 100;
      mario.y = 0;
      mario.velocityY = 0;
      cameraX = 0;
    }
  }
  
  // Check if reached flag pole (win condition)
  if (flagPole && mario.x >= flagPole.x - 20 && mario.x <= flagPole.x + 20) {
    victory();
  }
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  drawBackground();
  
  // Draw platforms
  platforms.forEach(platform => {
    if (platform.type === 'ground') {
      drawGround(platform.x, platform.y);
    } else if (platform.type === 'brick') {
      drawBrick(platform.x, platform.y);
    }
  });
  
  // Draw pipes
  pipes.forEach(drawPipe);
  
  // Draw question blocks
  questionBlocks.forEach(drawQuestionBlock);
  
  // Draw coins
  coinObjects.forEach(coin => {
    if (!coin.collected) {
      drawCoinObject(coin);
    }
  });
  
  // Draw enemies
  enemies.forEach(drawGoomba);
  
  // Draw flag pole
  drawFlagPole();
  
  // Draw Mario
  if (!mario.isInvincible || Math.floor(frameCount / 4) % 2 === 0) {
    drawMario();
  }
  
  // UI overlay
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '16px "Press Start 2P"';
  ctx.textAlign = 'left';
  ctx.fillText(`MARIO`, 20, 30);
  ctx.fillText(`${score.toString().padStart(6, '0')}`, 20, 55);
  ctx.textAlign = 'center';
  ctx.fillText(`COINS`, canvas.width / 2, 30);
  ctx.fillText(`x ${coins.toString().padStart(2, '0')}`, canvas.width / 2, 55);
  ctx.textAlign = 'right';
  ctx.fillText(`LIVES`, canvas.width - 20, 30);
  ctx.fillText(`x ${lives}`, canvas.width - 20, 55);
  
  // Game over screen
  if (!gameRunning && frameCount > 0 && lives <= 0) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#E52521';
    ctx.font = '40px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 30);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '20px "Press Start 2P"';
    ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText(`Coins: ${coins}`, canvas.width / 2, canvas.height / 2 + 50);
    
    ctx.font = '14px "Press Start 2P"';
    ctx.fillText('Presiona INICIAR para jugar de nuevo', canvas.width / 2, canvas.height / 2 + 100);
  }
  
  // Victory screen
  if (!gameRunning && frameCount > 0 && mario.x >= levelLength - 220) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FFD700';
    ctx.font = '35px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText('¡NIVEL COMPLETADO!', canvas.width / 2, canvas.height / 2 - 30);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '18px "Press Start 2P"';
    ctx.fillText(`Score Final: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText(`Monedas: ${coins}`, canvas.width / 2, canvas.height / 2 + 50);
    
    ctx.font = '12px "Press Start 2P"';
    ctx.fillText('¡Gracias por jugar!', canvas.width / 2, canvas.height / 2 + 90);
  }
  
  // Start screen
  if (!gameRunning && frameCount === 0) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '20px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText('¡Presiona INICIAR para comenzar!', canvas.width / 2, canvas.height / 2);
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
  if (mario.isOnGround && gameRunning) {
    mario.velocityY = JUMP_FORCE;
    mario.isJumping = true;
    mario.isOnGround = false;
  }
}

// Start game
function startGame() {
  gameRunning = true;
  score = 0;
  coins = 0;
  lives = 3;
  frameCount = 0;
  cameraX = 0;
  
  mario.x = 100;
  mario.y = 0;
  mario.velocityX = 0;
  mario.velocityY = 0;
  mario.isJumping = false;
  mario.isOnGround = false;
  mario.isInvincible = false;
  mario.direction = 1;
  
  scoreElement.textContent = score;
  coinsElement.textContent = coins;
  livesElement.textContent = lives;
  btnStart.textContent = '🔄 Reiniciar';
  
  generateLevel();
}

// Game over
function gameOver() {
  gameRunning = false;
}

// Victory
function victory() {
  gameRunning = false;
}

// Event listeners
btnStart.addEventListener('click', startGame);

document.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
    keys.left = true;
  }
  if (e.code === 'ArrowRight' || e.code === 'KeyD') {
    keys.right = true;
  }
  if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
    e.preventDefault();
    if (!gameRunning && frameCount === 0) {
      startGame();
    } else {
      jump();
    }
  }
  if (e.code === 'ArrowDown' || e.code === 'KeyS') {
    keys.down = true;
  }
});

document.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
    keys.left = false;
  }
  if (e.code === 'ArrowRight' || e.code === 'KeyD') {
    keys.right = false;
  }
  if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
    keys.up = false;
  }
  if (e.code === 'ArrowDown' || e.code === 'KeyS') {
    keys.down = false;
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
generateLevel();
gameLoop();
