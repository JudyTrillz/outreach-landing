(function () {
  try {
    let BOOKING_LINK = "https://calendly.com/judy-strategist/free-booking-audit";

    function trackEvent(name) {
      if (window.console) console.log("Event:", name);
    }

    // Set CTA links
    document.querySelectorAll(".cta-btn").forEach((btn) => (btn.href = BOOKING_LINK));
    const floating = document.getElementById("floating-cta");
    if (floating) floating.href = BOOKING_LINK;

    // Click tracking
    document.querySelectorAll(".cta-btn, #floating-cta").forEach((btn) => {
      btn.addEventListener("click", () => trackEvent("CTA_Click"));
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        let target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Floating CTA
    window.addEventListener(
      "scroll",
      () => {
        if (!floating) return;
        if (window.scrollY > 600) floating.classList.add("visible");
        else floating.classList.remove("visible");
      },
      { passive: true },
    );

    // Reveal animations
    let observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Exit modal (safe guards added)
    let overlay = document.getElementById("exit-modal-overlay");
    let closeBtn = document.getElementById("modal-close-btn");

    if (overlay && closeBtn) {
      document.addEventListener("mouseleave", (e) => {
        if (e.clientY < 20 && !sessionStorage.getItem("exitModalShown")) {
          overlay.classList.add("active");
          sessionStorage.setItem("exitModalShown", "1");
        }
      });

      closeBtn.addEventListener("click", () => {
        overlay.classList.remove("active");
      });
    }

    // Footer year
    const footerDate = document.querySelector(".footer-note_date");
    if (footerDate) footerDate.textContent = new Date().getFullYear();
  } catch (err) {
    console.warn("Script error safely handled:", err);
  }
})();
