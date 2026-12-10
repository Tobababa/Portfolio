// Bevægelse er en forbedring. Billedet og alle links virker også uden JavaScript.
const heroVideo = document.querySelector("[data-hero-video]");
const motionButton = document.querySelector("[data-motion-toggle]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (heroVideo && motionButton) {
  function pauseHero() {
    heroVideo.pause();
    heroVideo.hidden = true;
    motionButton.textContent = "Afspil baggrund";
    motionButton.setAttribute("aria-pressed", "false");
  }
  async function playHero() {
    if (!heroVideo.src) heroVideo.src = heroVideo.dataset.src;
    try {
      await heroVideo.play();
      heroVideo.hidden = false;
      motionButton.textContent = "Pause baggrund";
      motionButton.setAttribute("aria-pressed", "true");
    } catch {
      pauseHero();
    }
  }
  motionButton.hidden = false;
  document.addEventListener("portfolio:intro-started", pauseHero);
  document.addEventListener("portfolio:intro-finished", () => {
    if (!reducedMotion.matches) playHero();
  });
  motionButton.addEventListener("click", () =>
    heroVideo.paused ? playHero() : pauseHero(),
  );
  reducedMotion.addEventListener("change", () =>
    reducedMotion.matches ? pauseHero() : playHero(),
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseHero();
  });
  if (!reducedMotion.matches) playHero();
}
