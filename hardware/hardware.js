const projects = window.PORTFOLIO_DATA?.hardware?.projects || [];

const workspace = document.getElementById("workspace");
const deck = document.getElementById("deck");
const infoDrawer = document.getElementById("info-drawer");

let order = projects.map((_, i) => i);
let isAnimating = false;

function renderDeck() {
  deck.innerHTML = "";
  projects.forEach((proj, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.index = idx;

    card.innerHTML = `
      <div>
        <div class="card-tag">${proj.tag}</div>
        <h2>${proj.title}</h2>
        <p>${proj.brief}</p>
      </div>
      <div class="card-footer">
        <div class="btn-group">
          <button class="btn learn-more-btn" type="button">Learn More</button>
          <a class="btn btn-secondary" href="${proj.github}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <span class="swipe-hint">Next ↻</span>
      </div>
    `;

    card.querySelector(".learn-more-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openDrawer(proj);
    });

    card.querySelector("a").addEventListener("click", (e) => {
      e.stopPropagation();
    });

    card.addEventListener("click", () => {
      if (order[0] === idx) cycleCard();
    });

    deck.appendChild(card);
  });
  updatePositions();
}

function updatePositions() {
  const cards = deck.querySelectorAll(".card");
  cards.forEach((card) => {
    const idx = Number(card.dataset.index);
    const pos = order.indexOf(idx);
    card.dataset.pos = pos < 3 ? pos : "hidden";
  });

  // If the right-side info drawer is already open, update it to match the new front card
  if (workspace.classList.contains("drawer-open")) {
    openDrawer(projects[order[0]]);
  }
}

function cycleCard() {
  if (isAnimating || order.length < 2) return;
  isAnimating = true;

  const frontIdx = order[0];
  const frontCard = deck.querySelector(`.card[data-index="${frontIdx}"]`);
  frontCard.classList.add("swiping-out");

  setTimeout(() => {
    order.push(order.shift());
    frontCard.classList.remove("swiping-out");
    updatePositions();
    isAnimating = false;
  }, 360);
}

function openDrawer(proj) {
  if (!proj) return;
  document.getElementById("drawer-tag").textContent = proj.tag;
  document.getElementById("drawer-title").textContent = proj.title;
  document.getElementById("drawer-specs").textContent = proj.specs;
  document.getElementById("drawer-desc").textContent = proj.details;
  document.getElementById("drawer-github").href = proj.github;

  workspace.classList.add("drawer-open");
  infoDrawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  workspace.classList.remove("drawer-open");
  infoDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("drawer-close").addEventListener("click", closeDrawer);

renderDeck();

const startParam = new URLSearchParams(window.location.search).get("p");
if (startParam !== null) {
  const targetIdx = Number(startParam);
  const pos = order.indexOf(targetIdx);
  if (pos > 0) {
    order = [...order.slice(pos), ...order.slice(0, pos)];
    updatePositions();
  }
}