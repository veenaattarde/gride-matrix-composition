let numElements = 15;
let spacing = 40;
let pattern1Index = 0;
let pattern2Pulse = 0;

let pattern1X = 0;
let pattern2X = 0;

let pattern3Circles = [];

function setup() {
  createCanvas(700, 300);
  frameRate(30);

  // Initialize floating circles for pattern 3
  for (let i = 0; i < numElements; i++) {
    pattern3Circles.push({
      x: random(width),
      y: random(height, height + 100),
      size: random(20, 35),
      speed: random(0.5, 1.5),
      blueShade: random(100, 255)
    });
  }
}

function draw() {
  background(255);

  // Draw all patterns
  drawPattern1(pattern1X, 50);
  drawPattern2(pattern2X, 150);
  drawPattern3();

  // Animate Pattern 1: Scanning red circle, moving right
  if (frameCount % 15 === 0) {
    pattern1Index = (pattern1Index + 1) % numElements;
  }
  pattern1X += 0.5;
  if (pattern1X > width) pattern1X = -numElements * spacing;

  // Animate Pattern 2: Slowly moves right, pulsing center
  pattern2X += 0.2;
  if (pattern2X > width) pattern2X = -numElements * spacing;

  pattern2Pulse = sin(frameCount * 0.1) * 5;

  // Animate Pattern 3: Floating random circles
  for (let c of pattern3Circles) {
    c.y -= c.speed;
    if (c.y < -50) {
      c.y = height + random(50);
      c.x = random(width);
      c.size = random(20, 35);
      c.speed = random(0.5, 1.5);
      c.blueShade = random(100, 255);
    }
  }
}

// Pattern 1: Scanning red circle
function drawPattern1(startX, y) {
  for (let i = 0; i < numElements; i++) {
    fill(i === pattern1Index ? 'red' : 'blue');
    circle(startX + i * spacing, y, 30);
  }
}

// Pattern 2: Subtle pulsing one, row moves
function drawPattern2(startX, y) {
  for (let i = 0; i < numElements; i++) {
    fill('blue');
    let size = (i === floor(numElements / 2)) ? 30 + pattern2Pulse : 30;
    circle(startX + i * spacing, y, size);
  }
}

// Pattern 3: Random animated floating variation
function drawPattern3() {
  for (let c of pattern3Circles) {
    fill(50, 50, c.blueShade);
    circle(c.x, c.y, c.size);
  }
}
