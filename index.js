const card = document.querySelector('.card');

let currentX = 0;
let currentY = 0;
let targetX = 0;
let targetY = 0;

const MAX_TILT = 35;       // Max degrees for tilt
const SMOOTH_FACTOR = 0.1; // Lower = slower/lighter feel

card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  targetY = ((x - centerX) / centerX) * MAX_TILT;
  targetX = ((y - centerY) / centerY) * -MAX_TILT;

  card.style.setProperty('--cursor-x', `${x}px`);
  card.style.setProperty('--cursor-y', `${y}px`);
});

function animate() {
  currentX += (targetX - currentX) * SMOOTH_FACTOR;
  currentY += (targetY - currentY) * SMOOTH_FACTOR;

  card.style.setProperty('--tilt-x', `${currentX}deg`);
  card.style.setProperty('--tilt-y', `${currentY}deg`);

  requestAnimationFrame(animate);
}

animate();

card.addEventListener('mouseleave', () => {
  targetX = 0;
  targetY = 0;
});
