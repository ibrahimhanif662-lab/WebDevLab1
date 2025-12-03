const canvas = document.getElementById('drawCanvas');
const ctx = canvas.getContext('2d');
let drawing = false;
let lastPos = { x: 0, y: 0 };
let brushColor = document.getElementById('colorPicker').value;
let brushSize = parseInt(document.getElementById('sizeRange').value, 10);
const bgColor = '#ffffff';

// initialize canvas background
ctx.fillStyle = bgColor;
ctx.fillRect(0, 0, canvas.width, canvas.height);

// helpers
const getPointerPos = (e, element) => {
  const rect = element.getBoundingClientRect();
  if (e.touches && e.touches[0]) {
    return {
      x: (e.touches[0].clientX - rect.left) * (element.width / rect.width),
      y: (e.touches[0].clientY - rect.top) * (element.height / rect.height)
    };
  }
  return {
    x: (e.clientX - rect.left) * (element.width / rect.width),
    y: (e.clientY - rect.top) * (element.height / rect.height)
  };
};

const drawLine = (from, to, color, size) => {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.lineWidth = size;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
};

// pointer events
const pointerDown = (e) => {
  e.preventDefault();
  drawing = true;
  lastPos = getPointerPos(e, canvas);
};

const pointerMove = (e) => {
  if (!drawing) return;
  e.preventDefault();
  const pos = getPointerPos(e, canvas);
  drawLine(lastPos, pos, brushColor, brushSize);
  lastPos = pos;
};

const pointerUp = (e) => {
  if (!drawing) return;
  drawing = false;
};

// mouse events
canvas.addEventListener('mousedown', pointerDown);
canvas.addEventListener('mousemove', pointerMove);
window.addEventListener('mouseup', pointerUp);

// touch events
canvas.addEventListener('touchstart', pointerDown, { passive: false });
canvas.addEventListener('touchmove', pointerMove, { passive: false });
window.addEventListener('touchend', pointerUp);

// controls
document.getElementById('colorPicker').addEventListener('input', (e) => {
  brushColor = e.target.value;
});

document.getElementById('sizeRange').addEventListener('input', (e) => {
  brushSize = parseInt(e.target.value, 10);
});

document.getElementById('eraser').addEventListener('click', () => {
  brushColor = bgColor;
});

document.getElementById('clearBtn').addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

document.getElementById('saveBtn').addEventListener('click', () => {
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `drawing-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
});

/* --------------------------
   SVG animation (requestAnimationFrame)
   simple bouncing circle horizontally
   -------------------------- */
const svg = document.getElementById('demoSvg');
const movingCircle = document.getElementById('movingCircle');
const startBtn = document.getElementById('startAnim');
const stopBtn = document.getElementById('stopAnim');
const speedControl = document.getElementById('speedRange');

let animRunning = false;
let lastTime = 0;
let x = 40;
let vx = 120; // pixels per second (logical svg units)
const minX = 20;
let maxX; // will compute from SVG width
const radius = parseFloat(movingCircle.getAttribute('r')) || 18;

const updateSvgBounds = () => {
  // derive width from viewBox (0 0 800 150)
  const viewBox = svg.viewBox.baseVal;
  const svgWidth = viewBox.width || svg.clientWidth;
  maxX = svgWidth - 20;
};

updateSvgBounds();
window.addEventListener('resize', updateSvgBounds);

const step = (t) => {
  if (!animRunning) return;
  if (!lastTime) lastTime = t;
  const dt = (t - lastTime) / 1000;
  lastTime = t;
  const speedFactor = parseFloat(speedControl.value) || 1;

  x += vx * dt * speedFactor;
  if (x > maxX) {
    x = maxX;
    vx = -Math.abs(vx);
  } else if (x < minX) {
    x = minX;
    vx = Math.abs(vx);
  }
  movingCircle.setAttribute('cx', x);
  requestAnimationFrame(step);
};

startBtn.addEventListener('click', () => {
  if (animRunning) return;
  animRunning = true;
  lastTime = 0;
  requestAnimationFrame(step);
});

stopBtn.addEventListener('click', () => {
  animRunning = false;
  lastTime = 0;
});
