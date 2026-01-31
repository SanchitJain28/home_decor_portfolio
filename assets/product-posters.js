// product-posters.js (optional - for scroll animations)

document.addEventListener("DOMContentLoaded", function () {
  const posters = document.querySelectorAll(".product-poster");

  if (!posters.length) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, observerOptions);

  posters.forEach((poster) => {
    observer.observe(poster);
  });
});
