// Introens tilstand og adgang til indhold holdes adskilt fra selve 3D-scenen.
const intro = document.querySelector(".camera-intro");
const site = document.querySelector("#site-content");
const recordButton = intro?.querySelector(".record-button");
const skipLink = intro?.querySelector(".intro-skip");
const status = intro?.querySelector(".intro-status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let state = "loading";
let scene;
let loadTimer;
let loadController;
const sessionKey = "tobias-portfolio-intro-seen";
function wasSeen() {
  try {
    return sessionStorage.getItem(sessionKey) === "yes";
  } catch {
    return false;
  }
}
function setState(next) {
  state = next;
  intro.dataset.state = next;
}
function finish() {
  if (state === "finished") return;
  setState("finished");
  clearTimeout(loadTimer);
  loadController?.abort();
  scene?.dispose();
  try {
    sessionStorage.setItem(sessionKey, "yes");
  } catch {
    /* Navigation virker også uden lager. */
  }
  site.inert = false;
  document.documentElement.classList.remove("intro-active");
  intro.classList.add("is-leaving");
  document.querySelector("#forside")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  window.setTimeout(
    () => {
      intro.hidden = true;
      intro.querySelector(".camera-stage").replaceChildren();
      intro.querySelector(".lcd-transition")?.remove();
    },
    reducedMotion.matches ? 0 : 300,
  );
  document.dispatchEvent(new Event("portfolio:intro-finished"));
}
function fallback() {
  if (state === "finished" || state === "animating") return;
  setState("fallback");
  loadController?.abort();
  scene?.dispose();
  status.textContent =
    "Portfolioen er klar. Vælg Åbn portfolio for at fortsætte.";
  recordButton.style.removeProperty("left");
  recordButton.style.removeProperty("top");
}
async function start() {
  if (state === "animating" || state === "finished") return;
  if (state !== "ready" || reducedMotion.matches) {
    finish();
    return;
  }
  setState("animating");
  recordButton.disabled = true;
  status.textContent = "";
  try {
    await scene.play();
  } catch {
    /* Alle animationsfejl fører stadig til den rigtige forside. */
  }
  finish();
}
async function initialize() {
  if (!intro || !site) return;
  // Direkte hjem-links og navigation tilbage til forsiden gentager ikke introen.
  if (location.hash === "#forside" || wasSeen() || reducedMotion.matches)
    return;
  intro.hidden = false;
  setState("loading");
  site.inert = true;
  document.documentElement.classList.add("intro-active");
  document.dispatchEvent(new Event("portfolio:intro-started"));
  recordButton.focus({ preventScroll: true });
  recordButton.addEventListener("click", start);
  skipLink.addEventListener("click", (event) => {
    event.preventDefault();
    finish();
  });
  intro.addEventListener("keydown", (event) => {
    if (event.key === "Escape") finish();
    if (event.key !== "Tab") return;
    const first = recordButton.disabled ? skipLink : recordButton;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      skipLink.focus();
    } else if (!event.shiftKey && document.activeElement === skipLink) {
      event.preventDefault();
      first.focus();
    }
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) finish();
  });
  loadTimer = window.setTimeout(fallback, 12000);
  loadController = new AbortController();
  try {
    const { createCameraScene } = await import("./camera-scene.js");
    if (state !== "loading") return;
    scene = await createCameraScene(
      intro.querySelector(".camera-stage"),
      recordButton,
      () => (state === "animating" ? finish() : fallback()),
      loadController.signal,
    );
    if (state !== "loading") {
      scene.dispose();
      return;
    }
    clearTimeout(loadTimer);
    setState("ready");
    status.textContent = "";
  } catch {
    fallback();
  }
}
// Sidecache kan genskabe en afbrudt intro; adgangen frigives også i det tilfælde.
window.addEventListener("pagehide", () => {
  if (intro && !intro.hidden) finish();
});
initialize();
