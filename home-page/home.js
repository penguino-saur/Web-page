const dynamicContainer = document.getElementById('dynamicDestinations');
const confirmOverlay = document.getElementById('confirmOverlay');
const confirmText = document.getElementById('confirmText');
const confirmCancel = document.getElementById('confirmCancel');
const confirmGo = document.getElementById('confirmGo');
const runwayArea = document.querySelector('.runway-area');
const homeCard = document.querySelector('.dest-card.active');

let pendingHref = '';
let pendingName = '';
let isLaunching = false;

// 1. Build collapsible ☰ Hardware / ☰ Software groups dynamically
function buildFlightBoard() {
  if (!dynamicContainer || !window.PORTFOLIO_DATA) return;
  dynamicContainer.innerHTML = '';

  Object.entries(window.PORTFOLIO_DATA).forEach(([key, category]) => {
    const group = document.createElement('div');
    group.className = 'nav-group open';
    group.dataset.group = key;

    const projectItemsHtml = category.projects
      .map(
        (proj, idx) => `
          <li>
            <button
              class="project-link-btn"
              type="button"
              data-name="${proj.title}"
              data-href="${category.href}?p=${idx}">
              - ${proj.title}
            </button>
          </li>
        `
      )
      .join('');

    group.innerHTML = `
      <div class="nav-group-header">
        <button class="collapse-btn" type="button" aria-expanded="true" title="Collapse/Expand">☰</button>
        <button class="group-title-btn" type="button" data-name="${category.label}" data-href="${category.href}">
          <span class="dest-code">${category.code}</span>
          <strong>${category.label}</strong>
          <small>${category.subtitle}</small>
        </button>
      </div>
      <ul class="project-sublist">
        ${projectItemsHtml}
      </ul>
    `;

    dynamicContainer.appendChild(group);
  });

  // Wire up ☰ collapse/expand buttons
  dynamicContainer.querySelectorAll('.collapse-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const group = btn.closest('.nav-group');
      const isOpen = group.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
    });
  });

  // Wire up category & individual project boarding triggers
  dynamicContainer.querySelectorAll('.group-title-btn, .project-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const href = btn.getAttribute('data-href');
      const name = btn.getAttribute('data-name');
      if (!href) return;

      pendingHref = href;
      pendingName = name || 'Destination';
      confirmText.textContent = `Ready to fly to ${pendingName}?`;
      confirmOverlay.classList.add('open');
    });
  });
}

// 2. Modal Cancel / Takeoff with 2.8s Runway Animation
confirmCancel.addEventListener('click', () => {
  confirmOverlay.classList.remove('open');
});

confirmOverlay.addEventListener('click', (e) => {
  if (e.target === confirmOverlay) {
    confirmOverlay.classList.remove('open');
  }
});

confirmGo.addEventListener('click', () => {
  if (!pendingHref || isLaunching) return;
  isLaunching = true;

  // Hide modal
  confirmOverlay.classList.remove('open');

  // Trigger your exact .runway-area.taking-off CSS animation (2.8s)
  if (runwayArea) {
    runwayArea.classList.add('taking-off');
  }

  // Wait 2.8s for plane to lift off screen, then go to takeoff.html
  setTimeout(() => {
    window.location.href = `takeoff/takeoff.html?dest=${encodeURIComponent(pendingHref)}&name=${encodeURIComponent(pendingName)}`;
  }, 2800);
});

// 3. Optional Day/Night toggle when clicking the HOME card
if (homeCard) {
  homeCard.addEventListener('click', () => {
    document.body.classList.toggle('night-mode');
  });
}

// 4. Floating daytime bubbles
const bubblesContainer = document.getElementById('bubbles');
if (bubblesContainer) {
  for (let i = 0; i < 14; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = Math.random() * 34 + 14;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);
    b.style.animationDuration = `${Math.random() * 8 + 7}s`;
    b.style.animationDelay = `${Math.random() * 6}s`;
    bubblesContainer.appendChild(b);
  }
}

buildFlightBoard();