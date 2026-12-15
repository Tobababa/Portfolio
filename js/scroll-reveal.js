// HTML er synligt som udgangspunkt. En fungerende observer klargør indhold under folden.
(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window)) return;

  const candidates = [
    ...document.querySelectorAll(
      "main h1, main h2, main h3, main p, .project-card, .case-gallery figure, .film-layout > .video-embed, .case-mockups, .portrait",
    ),
  ].filter((element) => {
    if (element.closest(".hero")) return false;
    // Ét lag pr. kort/billede, så tekst og mockup ikke animeres dobbelt.
    const group = element.closest(
      ".project-card, .case-gallery figure, .case-mockups, .portrait",
    );
    return !group || group === element;
  });
  const seen = new WeakSet();
  let observer;
  function stop() {
    observer?.disconnect();
    candidates.forEach((element) =>
      element.classList.remove("scroll-reveal", "is-revealing"),
    );
  }
  try {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || seen.has(target)) return;
          if (document.documentElement.classList.contains("intro-active"))
            return;
          seen.add(target);
          observer.unobserve(target);
          if (motion.matches || target.contains(document.activeElement))
            target.classList.remove("scroll-reveal");
          else target.classList.add("is-revealing");
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    candidates.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      // Første skærmbillede og direkte ankerlinks må ikke blinke eller skjule indhold.
      if (top < innerHeight && element.getBoundingClientRect().bottom > 0) {
        seen.add(element);
        return;
      }
      element.classList.add("scroll-reveal");
      if (element.matches("figure, .case-mockups, .portrait"))
        element.classList.add("reveal-image");
      if (element.matches(".project-card")) {
        const cards = [
          ...element.closest(".project-grid").querySelectorAll(".project-card"),
        ];
        element.classList.add(
          `reveal-step-${Math.min(cards.indexOf(element), 2)}`,
        );
      } else {
        const groupItem = element.closest(
          ".gallery-grid > figure, .case-copy > section",
        );
        if (groupItem) {
          const siblings = [...groupItem.parentElement.children];
          const columns = getComputedStyle(
            groupItem.parentElement,
          ).gridTemplateColumns.split(" ").length;
          const step = Math.min(siblings.indexOf(groupItem) % columns, 2);
          element.classList.add(`reveal-step-${step}`);
        }
      }
      observer.observe(element);
    });
    document.addEventListener("focusin", (event) => {
      const target = event.target.closest(".scroll-reveal");
      if (!target) return;
      seen.add(target);
      observer.unobserve(target);
      target.classList.remove("scroll-reveal", "is-revealing");
    });
    document.addEventListener("portfolio:intro-finished", () => {
      candidates
        .filter((element) => !seen.has(element))
        .forEach((element) => {
          observer.unobserve(element);
          observer.observe(element);
        });
    });
    motion.addEventListener("change", () => {
      if (motion.matches) stop();
    });
    window.addEventListener("pagehide", stop, { once: true });
  } catch {
    // Manglende/defekt observer efterlader alt indhold synligt.
    stop();
  }
})();
