/*
 * All movement on the page lives here. app.js calls startMotion() once Vue has mounted.
 *
 *  - scene():  the opening object. Scroll position is the playhead: it takes the
 *              layers apart and runs one test through them.
 *  - scrub():  [data-scrub] elements get --p from 0 to 1 while they cross the screen.
 *  - reveal(): .reveal elements settle into place the first time they are seen.
 *  - picker(): hovering or focusing a control shows the Playwright locator for it.
 *
 * With "reduce motion" on, or on very short screens, style.css lays the scene out as
 * a normal section and nothing here is tied to scrolling.
 */
(function () {
  const still = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const progress = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));
  const ease = t => t * t * (3 - 2 * t);

  function scene() {
    const root = document.querySelector(".scene");
    const pin = root.querySelector(".pin");
    const marked = [...pin.querySelectorAll("[data-step]")];
    // Where each layer's step starts and ends, as a share of the scene's scroll length
    const steps = [[0.42, 0.53], [0.55, 0.65], [0.67, 0.77], [0.79, 0.89]];
    let current = -1;
    let frame = 0;
    let last = 0;

    const paint = p => {
      const set = (name, value) => pin.style.setProperty(name, value.toFixed(4));
      set("--head", ease(progress(p, 0.02, 0.16)));
      set("--open", ease(progress(p, 0.08, 0.44)));
      set("--copy", ease(progress(p, 0.24, 0.4)));
      set("--play", progress(p, steps[0][0], steps[3][1]));
      steps.forEach(([from, to], i) => set("--l" + i, ease(progress(p, from, to))));
      mark(steps.filter(([from]) => p >= from).length, p >= steps[3][1]);
    };

    // running = how many steps have started; the last started one is still "on" until the next begins
    const mark = (running, finished) => {
      marked.forEach(el => {
        const step = Number(el.dataset.step);
        el.classList.toggle("is-on", step === running - 1 && !finished);
        el.classList.toggle("is-done", step < running - 1 || finished);
      });
      pin.classList.toggle("is-finished", finished);
      pin.classList.toggle("is-hero", running === 0);
    };

    const target = () => progress(window.scrollY, root.offsetTop, root.offsetTop + root.offsetHeight - window.innerHeight);

    // Catches up with the scroll position at the same speed on slow and fast screens
    const tick = now => {
      const goal = target();
      const gap = goal - current;
      const share = 1 - Math.pow(0.86, Math.max(0, (now - last) / 16.7));
      last = now;
      current = current < 0 || Math.abs(gap) < 0.0002 ? goal : current + gap * share;
      paint(current);
      frame = current === goal ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (still.matches || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const setup = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      current = -1;
      if (still.matches) {
        pin.removeAttribute("style");
        mark(steps.length, true);
      } else {
        wake();
      }
    };

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    still.addEventListener("change", setup);
    setup();
  }

  function scrub() {
    const items = [...document.querySelectorAll("[data-scrub]")];
    let frame = 0;
    const paint = () => {
      frame = 0;
      items.forEach(el => {
        const box = el.getBoundingClientRect();
        const middle = (box.top + box.height / 2) / window.innerHeight;
        el.style.setProperty("--p", reduced.matches ? 1 : progress(middle, 0.95, 0.5).toFixed(4));
      });
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(paint); };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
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

  function picker() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const controls = "a[href], button, input, select, textarea";
    const clean = text => text.replace(/\s+/g, " ").trim();

    const roleOf = el => {
      if (el.matches("a")) return "link";
      if (el.matches("button")) return "button";
      if (el.matches("select")) return "combobox";
      return el.type === "search" ? "searchbox" : "textbox";
    };
    const nameOf = el => {
      const label = el.closest("label");
      return clean(el.getAttribute("aria-label") || (label ? label.querySelector("span") : el).textContent);
    };

    // The same rules Playwright uses: names match as case-insensitive substrings unless exact
    const locatorFor = el => {
      const role = roleOf(el);
      const name = nameOf(el);
      const peers = [...document.querySelectorAll(controls)]
          .filter(other => other !== el && roleOf(other) === role && other.checkVisibility({ visibilityProperty: true }))
          .map(nameOf);
      const exact = peers.some(other => other.toLowerCase().includes(name.toLowerCase()));
      const quoted = "'" + name.replace(/'/g, "\\'") + "'";
      return "getByRole('" + role + "', { name: " + quoted + (exact ? ", exact: true" : "") + " })";
    };

    const box = document.createElement("div");
    box.className = "pick";
    box.setAttribute("aria-hidden", "true");
    box.appendChild(document.createElement("code"));
    document.body.appendChild(box);
    const tip = box.firstChild;

    const show = el => {
      const pad = 5;
      const area = el.getBoundingClientRect();
      const width = area.width + pad * 2;
      const height = area.height + pad * 2;
      box.style.transform = "translate(" + (area.left - pad) + "px, " + (area.top - pad) + "px)";
      box.style.width = width + "px";
      box.style.height = height + "px";
      tip.textContent = locatorFor(el);

      // Keep the neighbours readable: clear the whole list a link belongs to, and in the
      // contact form sit on the right of the field's own label line
      const inForm = Boolean(el.closest("form label"));
      const group = (el.closest("ul") || el).getBoundingClientRect();
      const above = inForm || group.bottom + tip.offsetHeight + 24 > window.innerHeight;
      const left = inForm ? width - tip.offsetWidth - 4 : 0;
      const room = document.documentElement.clientWidth - 10 - tip.offsetWidth - (area.left - pad);
      tip.style.left = Math.min(left, room) + "px";
      tip.style.top = (above
          ? (inForm ? 0 : group.top - area.top) - tip.offsetHeight - 6
          : height + group.bottom - area.bottom + 4) + "px";
      box.classList.add("is-shown");
    };
    const hide = () => box.classList.remove("is-shown");

    document.addEventListener("pointerover", event => {
      const el = event.target.closest(controls);
      if (el && !el.disabled) show(el); else hide();
    });
    document.addEventListener("focusin", event => {
      if (event.target.matches(controls) && event.target.matches(":focus-visible")) show(event.target);
    });
    document.addEventListener("focusout", hide);
    document.addEventListener("click", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
  }

  window.startMotion = function () {
    scene();
    scrub();
    reveal();
    picker();
  };
})();
