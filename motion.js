/*
 * The little movement the page has. app.js calls startMotion() once Vue has mounted.
 *
 *  - openStack(): the layered object in the opening opens a little as the page scrolls.
 *  - reveal():    .reveal elements fade in the first time they are seen.
 *
 * With "reduce motion" on, nothing moves.
 */
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function openStack() {
    const hero = document.querySelector(".hero");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const open = reduced.matches ? 0 : Math.min(1, window.scrollY / (hero.offsetHeight * 0.7));
      hero.style.setProperty("--open", open.toFixed(3));
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(paint); };
    window.addEventListener("scroll", wake, { passive: true });
    reduced.addEventListener("change", wake);
    paint();
  }

  function reveal() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    document.documentElement.classList.add("has-motion");
  }

  window.startMotion = function () {
    openStack();
    reveal();
  };
})();
