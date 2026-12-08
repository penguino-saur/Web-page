const fadeOverlay = document.getElementById('fadeOverlay');
const plane = document.getElementById('plane');
const trailLayer = document.getElementById('trailLayer');
const statusPill = document.getElementById('statusPill');

// Read destination passed from home.js (e.g., dest=personal/index.html&name=Personal Projects)
const params = new URLSearchParams(window.location.search);
const rawDest = params.get('dest');
const validDest = rawDest && rawDest !== 'null' && rawDest !== 'undefined' ? rawDest : null;
const destName = params.get('name') || 'Hardware';

const destinationUrl = validDest ? `../${validDest}` : '../hardware/index.html';

// Update the loading pill text to match whichever card was clicked
statusPill.innerHTML = `<span class="dot"></span> Cruising to ${destName}...`;

let isTransitioning = false;

// Spawn pixel cloud puffs behind the plane's engines/tail
const puffInterval = setInterval(() => {
  const rect = plane.getBoundingClientRect();

  if (rect.right > 0 && rect.left < window.innerWidth) {
    const puff = document.createElement('div');
    puff.className = 'cloud-puff';

    const offsetX = rect.left + rect.width * 0.12;
    const offsetY = rect.top + rect.height * 0.52 + (Math.random() * 10 - 5);

    puff.style.left = `${offsetX}px`;
    puff.style.top = `${offsetY}px`;

    trailLayer.appendChild(puff);

    setTimeout(() => puff.remove(), 1400);
  }
}, 140);

function goToDestination() {
  if (isTransitioning) return;
  isTransitioning = true;
  clearInterval(puffInterval);

  fadeOverlay.classList.add('active');

  setTimeout(() => {
    window.location.href = destinationUrl;
  }, 600);
}

// Automatically transition when flight completes
const flightTimer = setTimeout(goToDestination, 5200);

// Click anywhere to skip immediately
document.addEventListener('click', () => {
  clearTimeout(flightTimer);
  goToDestination();
});