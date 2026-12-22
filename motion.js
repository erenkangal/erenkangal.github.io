/*
 * The movement the page has. app.js calls startMotion() once Vue has mounted.
 *
 *  - openStack():     the layered object in the opening opens a little as the page scrolls.
 *  - raisePortrait(): the photo starts as the top layer of a stack and stands up as About Me arrives.
 *  - lightStory():    the About Me text darkens word by word as it is read.
 *  - reveal():        .reveal elements fade in the first time they are seen.
 *
 * With "reduce motion" on, nothing moves: the photo stands and the whole text is dark.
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

  /*
   * One slab, turned by `lay`: 0 stands and faces the reader, 1 lies flat like the slabs in the opening.
   * Returns the photo's transform and the outlines of the top and the edge, in the units of the SVG.
   */
  const CORNER = 34;
  function slab(lay, drop, thickness) {
    const turn = lay * Math.PI / 4;
    const flat = Math.cos(lay * Math.PI / 3);
    const size = 1 - lay * 0.116;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const halfWidth = 200;
    const halfHeight = 250 - 50 * lay;                      /* 4:5 when standing, square when flat */
    const place = (x, y, down) =>
      `${(size * (cos * x - sin * y)).toFixed(1)} ${(size * flat * (sin * x + cos * y) + drop + down).toFixed(1)}`;

    const top = [];
    const edge = [];
    for (let step = 0; step < 52; step++) {
      const angle = (Math.floor(step / 13) + (step % 13) / 12) * Math.PI / 2;
      const nx = Math.cos(angle);
      const ny = Math.sin(angle);
      const right = step < 13 || step >= 39 ? 1 : -1;
      const below = step < 26 ? 1 : -1;
      const x = right * (halfWidth - CORNER) + CORNER * nx;
      const y = below * (halfHeight - CORNER) + CORNER * ny;
      top.push(place(x, y, 0));
      edge.push(place(x, y, sin * nx + cos * ny > 0 ? thickness : 0));
    }
    return {
      matrix: [size * cos, size * flat * sin, -size * sin, size * flat * cos],
      fold: size * (cos * halfWidth - sin * halfHeight),     /* where the two visible edges meet */
      top: `M${top.join("L")}Z`,
      edge: `M${edge.join("L")}Z`
    };
  }

  function raisePortrait() {
    const box = document.querySelector(".about-photo");
    const photo = box.querySelector("img");
    const side = box.querySelector("#photo-side");
    const layers = [...box.querySelectorAll("g")].reverse();
    let shown = -1;
    onScroll(() => {
      /* It lies flat while its middle is below the screen, and stands once that reaches the middle of the screen */
      const height = window.innerHeight;
      const { top, height: boxHeight } = box.getBoundingClientRect();
      const come = clamp((height * 1.02 - top - boxHeight / 2) / (height * 0.44));
      const lay = reduced.matches ? 0 : 1 - come * come * (3 - 2 * come);
      if (lay === shown) return;
      shown = lay;
      layers.forEach((layer, depth) => {
        const shape = slab(lay, depth * lay * 58, 18 + 8 * lay);
        layer.children[0].setAttribute("d", shape.edge);
        layer.children[1].setAttribute("d", shape.top);
        if (depth) return;
        side.setAttribute("x1", shape.fold - 250);
        side.setAttribute("x2", shape.fold + 250);
        photo.style.transform = `matrix(${shape.matrix.map(n => n.toFixed(4)).join(",")},0,0)`;
        photo.style.clipPath = `inset(${(lay * 10).toFixed(2)}% 0 round 8.5% / 6.8%)`;
      });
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
    raisePortrait();
    lightStory();
    reveal();
  };
})();
