(function () {
  try {
    const BOOKING_LINK = "https://calendly.com/judy-strategist/free-booking-audit";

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
        const target = document.querySelector(this.getAttribute("href"));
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
    const observer = new IntersectionObserver(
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
    const overlay = document.getElementById("exit-modal-overlay");
    const closeBtn = document.getElementById("modal-close-btn");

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

  //Email js functionality
  const form = document.getElementById("exit-modal-form-view");
  const status = document.getElementById("exit-modal-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const templateParams = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      link: document.getElementById("link").value,
    };

    emailjs.send("service_mixo6yc", "template_0lcs83x", templateParams).then(
      () => {
        status.style.display = "block";
        form.reset();
        const overlay = document.getElementById("exit-modal-overlay");

        setTimeout(() => {
          overlay.classList.remove("active");
        }, 5000);
      },
      (err) => {
        console.error("Failed to send:", err);
        status.textContent = "Oops! Something went wrong. Try again.";
      },
    );
  });
})();
