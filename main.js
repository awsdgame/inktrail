const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let drawing = false;
let paths = [];
let currentPath = [];
let ball = { x: 50, y: 50, radius: 10, speed: 2, targetIndex: 0 };

const goal = { x: 700, y: 500, radius: 15 };

// Mouse events for drawing paths
canvas.addEventListener('mousedown', () => {
  drawing = true;
  currentPath = [];
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  currentPath.push({ x, y });
});

canvas.addEventListener('mouseup', () => {
  drawing = false;
  if (currentPath.length > 0) paths.push(currentPath);
});

// Reset button
document.getElementById('resetBtn').addEventListener('click', () => {
  paths = [];
  ball.x = 50;
  ball.y = 50;
  ball.targetIndex = 0;
});

// Game loop
function update() {
  moveBall();
  draw();
  requestAnimationFrame(update);
}

// Move ball along drawn paths
function moveBall() {
  if (paths.length === 0) return;
  const path = paths[0];
  if (ball.targetIndex >= path.length) return;

  const target = path[ball.targetIndex];
  const dx = target.x - ball.x;
  const dy = target.y - ball.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < ball.speed) {
    ball.x = target.x;
    ball.y = target.y;
    ball.targetIndex++;
  } else {
    ball.x += (dx / distance) * ball.speed;
    ball.y += (dy / distance) * ball.speed;
  }

  // Check if ball reached goal
  const gx = goal.x - ball.x;
  const gy = goal.y - ball.y;
  const gDist = Math.sqrt(gx * gx + gy * gy);
  if (gDist < goal.radius) {
    alert('You guided the ball to the goal!');
    paths = [];
    ball.x = 50;
    ball.y = 50;
    ball.targetIndex = 0;
  }
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw paths
  ctx.strokeStyle = 'blue';
  ctx.lineWidth = 3;
  paths.forEach(path => drawPath(path));
  if (currentPath.length > 0) drawPath(currentPath);

  // Draw ball
  ctx.fillStyle = 'red';
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();

  // Draw goal
  ctx.fillStyle = 'green';
  ctx.beginPath();
  ctx.arc(goal.x, goal.y, goal.radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawPath(path) {
  ctx.beginPath();
  path.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
}

update();
