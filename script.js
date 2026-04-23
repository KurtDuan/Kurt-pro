const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const parallaxTarget = document.querySelector("[data-parallax]");
const timeTabs = Array.from(document.querySelectorAll("[data-time-tab]"));
const timeContent = document.querySelector("[data-time-content]");

function createInfoCard(item) {
  return `
    <article class="glass-panel info-card">
      <p class="card-label">${item.label}</p>
      <h2>${item.title}</h2>
      <p>${item.body}</p>
    </article>
  `;
}

function renderTimeView(view) {
  if (!timeContent || !window.timeViews || !window.timeViews[view]) {
    return;
  }

  const items = window.timeViews[view];

  const swapContent = () => {
    timeContent.innerHTML = items.map(createInfoCard).join("");
    requestAnimationFrame(() => {
      timeContent.classList.remove("is-transitioning");
    });
  };

  if (prefersReducedMotion) {
    swapContent();
    return;
  }

  timeContent.classList.add("is-transitioning");
  window.setTimeout(swapContent, 180);
}

window.addEventListener("DOMContentLoaded", () => {
  renderTimeView("present");

  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });
});

timeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const view = tab.dataset.timeTab;

    timeTabs.forEach((item) => {
      item.setAttribute("aria-selected", String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });

    renderTimeView(view);
  });
});

if (parallaxTarget && !prefersReducedMotion) {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;

  const animate = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    parallaxTarget.style.transform =
      `perspective(1200px) rotateX(${currentY}deg) rotateY(${currentX}deg) translate3d(${currentX * 1.4}px, ${currentY * -1.2}px, 0)`;

    window.requestAnimationFrame(animate);
  };

  window.addEventListener("pointermove", (event) => {
    const xRatio = event.clientX / window.innerWidth - 0.5;
    const yRatio = event.clientY / window.innerHeight - 0.5;
    targetX = xRatio * 7;
    targetY = yRatio * -7;
  });

  window.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });

  animate();
}
