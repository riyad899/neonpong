// Neon Pong (Mouse Controlled Paddle)

const canvas = document.getElementById("pongCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 500;

const paddle = {
  x: canvas.width / 2 - 60,
  y: canvas.height - 20,
  width: 120,
  height: 10,
  color: "#00ffff",
};

const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: 10,
  dx: 4,
  dy: -4,
  color: "#ffff00",
};

let score = 0;
let gameRunning = false;

const scoreEl = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

// Draw paddle
function drawPaddle() {
  ctx.fillStyle = paddle.color;
  ctx.shadowColor = paddle.color;
  ctx.shadowBlur = 15;
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

// Draw ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = ball.color;
  ctx.shadowColor = ball.color;
  ctx.shadowBlur = 15;
  ctx.fill();
  ctx.closePath();
}

// Move paddle with mouse
canvas.addEventListener("mousemove", (e) => {
  let rect = canvas.getBoundingClientRect();
  let mouseX = e.clientX - rect.left;
  paddle.x = mouseX - paddle.width / 2;

  // Prevent paddle from going outside canvas
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > canvas.width)
    paddle.x = canvas.width - paddle.width;
});

// Reset game
function resetGame() {
  score = 0;
  scoreEl.textContent = score;
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.dx = 4 * (Math.random() > 0.5 ? 1 : -1);
  ball.dy = -4;
  gameRunning = true;
}

// Update game
function update() {
  if (!gameRunning) return;

  // Move ball
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Wall collision
  if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
    ball.dx *= -1;
  }
  if (ball.y - ball.radius < 0) {
    ball.dy *= -1;
  }

  // Paddle collision
  if (
    ball.y + ball.radius >= paddle.y &&
    ball.x >= paddle.x &&
    ball.x <= paddle.x + paddle.width
  ) {
    ball.dy *= -1;
    score++;
    scoreEl.textContent = score;
  }

  // Game over if ball touches bottom
  if (ball.y + ball.radius > canvas.height) {
    gameRunning = false;
    alert("Game Over! Your Score: " + score);
  }
}

// Draw all
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPaddle();
  drawBall();
}

// Game loop
function gameLoop() {
  draw();
  update();
  requestAnimationFrame(gameLoop);
}

startBtn.addEventListener("click", resetGame);

// Start animation loop
gameLoop();
