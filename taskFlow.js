
const sections = document.querySelectorAll(
  ".home-page, .features-page, .testimonials-page, .pricing-page"
);

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        // Add animation when section enters the screen
        entry.target.classList.add("show-section");

      } else {
        // Remove animation when section leaves the screen
        entry.target.classList.remove("show-section");
      }

    });

  },
  {
    threshold: 0.15
  }
);

// Observe all sections
sections.forEach((section) => {
  observer.observe(section);
});
