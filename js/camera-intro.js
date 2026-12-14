// Introens tilstand og adgang til indhold holdes adskilt fra selve 3D-scenen.
const intro = document.querySelector(".camera-intro");
const site = document.querySelector("#site-content");
const skipLink = intro?.querySelector(".intro-skip");
const replayButton = document.querySelector("[data-replay-intro]");
const status = intro?.querySelector(".intro-status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let state = "loading";
let scene;
let loadTimer;
let loadController;
let finishTimer;
let run = 0;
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
  document.querySelector("#forside")?.focus({
    preventScroll: true,
  });
  window.scrollTo(0, 0);
  finishTimer = window.setTimeout(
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
  // En fejl skal give direkte adgang, uden at kræve endnu en handling.
  finish();
}
async function start() {
  if (state === "animating" || state === "finished") return;
  if (state !== "ready" || reducedMotion.matches) {
    finish();
    return;
  }
  setState("animating");
  status.textContent = "";
  try {
    await scene.play();
  } catch {
    /* Alle animationsfejl fører stadig til den rigtige forside. */
  }
  finish();
}
async function initialize(replay = false) {
  if (!intro || !site) return;
  if (replay && (!intro.hidden || reducedMotion.matches)) return;
  // Direkte hjem-links og navigation tilbage til forsiden gentager ikke introen.
  if (
    reducedMotion.matches ||
    (!replay && (location.hash === "#forside" || wasSeen()))
  )
    return;
  const currentRun = ++run;
  clearTimeout(finishTimer);
  intro.classList.remove("is-leaving");
  intro.querySelector(".camera-stage").replaceChildren();
  intro.querySelector(".lcd-transition")?.remove();
  scene = undefined;
  status.textContent = "Kameraet klargøres …";
  intro.hidden = false;
  setState("loading");
  site.inert = true;
  document.documentElement.classList.add("intro-active");
  document.dispatchEvent(new Event("portfolio:intro-started"));
  skipLink.focus({ preventScroll: true });
  loadTimer = window.setTimeout(fallback, 12000);
  loadController = new AbortController();
  try {
    const { createCameraScene } = await import("./camera-scene.js");
    if (currentRun !== run || state !== "loading") return;
    const loadedScene = await createCameraScene(
      intro.querySelector(".camera-stage"),
      () => {
        if (currentRun === run) state === "animating" ? finish() : fallback();
      },
      loadController.signal,
    );
    if (currentRun !== run || state !== "loading") {
      loadedScene.dispose();
      return;
    }
    scene = loadedScene;
    // LCD og den rigtige forside skal være klar før overgangen starter.
    await Promise.all([
      document.fonts.ready,
      document
        .querySelector(".hero-media img")
        ?.decode()
        .catch(() => {}),
    ]);
    if (currentRun !== run || state !== "loading") return;
    clearTimeout(loadTimer);
    setState("ready");
    status.textContent = "";
    // Lad browseren tegne frontvisningen; ingen vilkårlig startforsinkelse.
    requestAnimationFrame(() => {
      if (currentRun === run && state === "ready") start();
    });
  } catch {
    if (currentRun === run) fallback();
  }
}
skipLink?.addEventListener("click", (event) => {
  event.preventDefault();
  finish();
});
intro?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") finish();
  if (event.key !== "Tab") return;
  event.preventDefault();
  skipLink.focus();
});
replayButton?.addEventListener("click", () => initialize(true));
function updateMotionPreference() {
  if (replayButton) replayButton.hidden = reducedMotion.matches;
  if (reducedMotion.matches && intro && !intro.hidden) finish();
}
reducedMotion.addEventListener("change", updateMotionPreference);
updateMotionPreference();
// Sidecache kan genskabe en afbrudt intro; adgangen frigives også i det tilfælde.
window.addEventListener("pagehide", () => {
  if (intro && !intro.hidden) finish();
});
initialize();
