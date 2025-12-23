(() => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Counters
  const counterEls = document.querySelectorAll("[data-count]");
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.getAttribute("data-count") || "0");
      const duration = 900;
      const start = performance.now();
      const from = 0;
      const isPercent = (el.textContent || "").includes("%") || el.nextElementSibling?.textContent?.includes("%");

      const step = (t) => {
        const p = Math.min(1, (t - start) / duration);
        const val = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
        el.textContent = String(val);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  counterEls.forEach(el => counterIO.observe(el));

  // Back to top
  const toTop = document.getElementById("toTop");
  const onScroll = () => {
    if (!toTop) return;
    const show = window.scrollY > 600;
    toTop.classList.toggle("show", show);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Bootstrap validation
  const wireValidation = (form) => {
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      form.classList.add("was-validated");

      // Demo submit: store in localStorage
      const data = Object.fromEntries(new FormData(form).entries());
      const key = "celc_leads";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift({ ...data, ts: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev.slice(0, 25)));

      const success = document.getElementById("successAlert");
      if (success) {
        success.classList.remove("d-none");
        setTimeout(() => success.classList.add("d-none"), 5200);
      }
      form.reset();
      form.classList.remove("was-validated");
    }, false);
  };

  wireValidation(document.getElementById("contactForm"));
  wireValidation(document.getElementById("heroForm"));

  // Shuffle testimonials (demo)
  const shuffleBtn = document.getElementById("shuffleTestimonials");
  const grid = document.getElementById("testimonialGrid");
  if (shuffleBtn && grid) {
    shuffleBtn.addEventListener("click", () => {
      const cols = Array.from(grid.children);
      for (let i = cols.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        grid.insertBefore(cols[j], cols[i]);
        [cols[i], cols[j]] = [cols[j], cols[i]];
      }
    });
  }

  // Close offcanvas after click (if any link missed)
  document.querySelectorAll('#menu a[href^="#"]').forEach(a => {
    a.addEventListener("click", () => {
      const el = document.getElementById("menu");
      if (!el) return;
      const oc = bootstrap.Offcanvas.getInstance(el);
      oc?.hide();
    });
  });

})();
