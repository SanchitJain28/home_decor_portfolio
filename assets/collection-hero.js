class CollectionHero {
  constructor(element) {
    this.element = element;
    this.init();
  }

  init() {
    this.element.setAttribute("data-animate", "");

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.animate());
    } else {
      this.animate();
    }
  }

  animate() {
    requestAnimationFrame(() => {
      this.element.classList.add("is-loaded");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const heroElements = document.querySelectorAll("[data-collection-hero]");

  heroElements.forEach((element) => {
    new CollectionHero(element);
  });
});

if (Shopify?.designMode) {
  document.addEventListener("shopify:section:load", (e) => {
    const heroElement = e.target.querySelector("[data-collection-hero]");
    if (heroElement) {
      new CollectionHero(heroElement);
    }
  });
}
