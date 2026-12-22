/*
 * The movement the page has. app.js calls startMotion() once Vue has mounted.
 *
 *  - openStack():     the layered object in the opening opens a little as the page scrolls.
 *  - openPhoto():     the frame opens around the photo, and layers slide out from behind it.
 *  - lightStory():    the About Me text darkens word by word as it is read.
 *  - reveal():        .reveal elements fade in the first time they are seen.
 *
 * With "reduce motion" on, nothing moves: the photo is open and the whole text is dark.
 */
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = value => Math.min(1, Math.max(0, value));

  /* Calls paint() now, and at most once per frame while the page scrolls or changes size. */
  function onScroll(paint) {
    let frame = 0;
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(); });
    };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    reduced.addEventListener("change", wake);
    paint();
  }

  function openStack() {
    const hero = document.querySelector(".hero");
    onScroll(() => {
      const open = reduced.matches ? 0 : clamp(window.scrollY / (hero.offsetHeight * 0.7));
      hero.style.setProperty("--open", open.toFixed(3));
    });
  }

  function openPhoto() {
    const box = document.querySelector(".about-photo");
    onScroll(() => {
      /* Closed while its middle is below the screen, open once that reaches the middle of the screen */
      const height = window.innerHeight;
      const { top, height: boxHeight } = box.getBoundingClientRect();
      const come = clamp((height * 1.02 - top - boxHeight / 2) / (height * 0.44));
      const open = reduced.matches ? 1 : come * come * (3 - 2 * come);
      box.style.setProperty("--open", open.toFixed(3));
    });
  }

  function lightStory() {
    const story = [...document.querySelectorAll(".about-story")]
      .map(text => ({ text, words: [...text.querySelectorAll("span")] }));
    onScroll(() => {
      const height = window.innerHeight;
      const boxes = story.map(({ text }) => text.getBoundingClientRect());
      story.forEach(({ words }, i) => {
        const read = (height * 0.85 - boxes[i].top) / (boxes[i].height + height * 0.23);
        const lit = reduced.matches ? words.length : Math.round(clamp(read) * words.length);
        words.forEach((word, n) => word.classList.toggle("is-lit", n < lit));
      });
    });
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
    openPhoto();
    lightStory();
    reveal();
  };
})();
