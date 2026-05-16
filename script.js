const dashboard = window.TRAVEL_DASHBOARD_DATA;
const STORAGE_KEY = "travel-dashboard-checklist-v1";

const icons = {
  train: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8c2 0 3 1 3 3v8c0 2-1 3-3 3H8c-2 0-3-1-3-3V6c0-2 1-3 3-3Z"/><path d="M8 8h8M8 13h8M8 21l3-4M16 21l-3-4"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z"/><path d="M9 8v8"/></svg>',
  bus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12c1.2 0 2 1 2 2.2V15c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V6.2C4 5 4.8 4 6 4Z"/><path d="M7 17v2M17 17v2M4 10h16M8 14h.01M16 14h.01"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.2-1.2"/></svg>',
};

const byId = (id) => document.getElementById(id);
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const linkAttrs = 'target="_blank" rel="noreferrer"';

function renderQuickLinks() {
  const container = byId("quickLinks");
  container.innerHTML = dashboard.quickLinks
    .map(
      (item) => `
        <a class="quick-link" href="${escapeHtml(item.url)}" ${linkAttrs}>
          ${icons[item.icon] || icons.link}
          <span><strong>${escapeHtml(item.label)}</strong><br>${escapeHtml(item.note)}</span>
        </a>
      `,
    )
    .join("");
}

function renderRoute(routeId) {
  const route = dashboard.routes.find((item) => item.id === routeId) || dashboard.routes[0];
  byId("routeIntro").innerHTML = `
    <h3>${escapeHtml(route.title)}</h3>
    <p>${escapeHtml(route.summary)}</p>
  `;
  byId("routeList").innerHTML = route.items
    .map(
      (item) => `
        <article class="route-step">
          <div class="route-time">${escapeHtml(item.time)}</div>
          <div>
            <h3>${escapeHtml(item.place)}</h3>
            <p>${escapeHtml(item.memo)}</p>
            <div class="route-meta">
              <span>${escapeHtml(item.movement)}</span>
              <span>${escapeHtml(item.cost)}</span>
            </div>
          </div>
          <a class="route-link" href="${escapeHtml(item.link)}" ${linkAttrs}>${escapeHtml(item.action)}</a>
        </article>
      `,
    )
    .join("");

  document.querySelectorAll("[data-route-tab]").forEach((button) => {
    const active = button.dataset.routeTab === route.id;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function renderPlaces() {
  byId("placeGrid").innerHTML = dashboard.places
    .map(
      (place) => `
        <article class="place-card">
          <img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)} 대표 사진" loading="lazy">
          <div class="place-body">
            <p class="place-type">${escapeHtml(place.type)}</p>
            <h3>${escapeHtml(place.name)}</h3>
            <span class="place-score">${escapeHtml(place.score)} · ${escapeHtml(place.cost)}</span>
            <p>${escapeHtml(place.review)}</p>
            <p class="tip">${escapeHtml(place.tip)}</p>
            <div class="card-actions">
              <a class="place-link is-primary" href="${escapeHtml(place.map)}" ${linkAttrs}>네이버 지도</a>
              <a class="place-link" href="${escapeHtml(place.primary)}" ${linkAttrs}>${escapeHtml(place.primaryLabel)}</a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderStays() {
  byId("stayList").innerHTML = dashboard.stays
    .map(
      (stay) => `
        <article class="stay-card">
          <header>
            <div>
              <p class="stay-rank">${escapeHtml(stay.rank)}</p>
              <h3>${escapeHtml(stay.name)}</h3>
            </div>
            <span class="stay-price">${escapeHtml(stay.price)}</span>
          </header>
          <p>${escapeHtml(stay.why)}</p>
          <a class="stay-link" href="${escapeHtml(stay.url)}" ${linkAttrs}>${escapeHtml(stay.action)}</a>
        </article>
      `,
    )
    .join("");
}

function renderFoods() {
  byId("foodTable").innerHTML = dashboard.foods
    .map(
      (food) => `
        <article class="food-row">
          <div>
            <p class="food-area">${escapeHtml(food.area)}</p>
            <h3>${escapeHtml(food.name)}</h3>
          </div>
          <p>${escapeHtml(food.review)}</p>
          <span>${escapeHtml(food.cost)}</span>
          <a class="food-link" href="${escapeHtml(food.map)}" ${linkAttrs}>지도</a>
        </article>
      `,
    )
    .join("");
}

function renderBudget() {
  byId("budgetGrid").innerHTML = dashboard.budget
    .map(
      (budget) => `
        <article class="budget-card">
          <p class="budget-plan">${escapeHtml(budget.plan)}</p>
          <strong>${escapeHtml(budget.amount)}</strong>
          <p>${escapeHtml(budget.composition)}</p>
        </article>
      `,
    )
    .join("");
}

function readChecked() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function writeChecked(checked) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...checked]));
}

function renderChecklist() {
  const checked = readChecked();
  const completed = checked.size;
  const total = dashboard.checklist.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  byId("checklistItems").innerHTML = `
    <div class="checklist-header">
      <span class="check-count">완료 ${completed} / ${total}</span>
      <div class="progress" aria-hidden="true"><span style="width: ${percent}%"></span></div>
    </div>
    ${dashboard.checklist
      .map((item, index) => {
        const id = `check-${index}`;
        return `
          <label class="check-item" for="${id}">
            <input id="${id}" type="checkbox" data-check-index="${index}" ${checked.has(index) ? "checked" : ""}>
            <span>${escapeHtml(item)}</span>
          </label>
        `;
      })
      .join("")}
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-route-tab]").forEach((button) => {
    button.addEventListener("click", () => renderRoute(button.dataset.routeTab));
  });

  byId("checklistItems").addEventListener("change", (event) => {
    const input = event.target.closest("[data-check-index]");
    if (!input) return;
    const checked = readChecked();
    const index = Number(input.dataset.checkIndex);
    if (input.checked) checked.add(index);
    else checked.delete(index);
    writeChecked(checked);
    renderChecklist();
  });
}

function init() {
  document.title = dashboard.meta.title;
  renderQuickLinks();
  renderRoute("day1");
  renderPlaces();
  renderStays();
  renderFoods();
  renderBudget();
  renderChecklist();
  bindEvents();
}

init();
