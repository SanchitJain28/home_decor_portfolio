class CollectionGridCarousel {
  constructor(container) {
    this.container = container;
    this.cards = container.querySelectorAll("[data-collection-card]");
    this.isMobile = window.innerWidth < 750;

    this.init();
  }

  init() {
    this.animateCardsOnLoad();
  }

  animateCardsOnLoad() {
    if (this.isMobile) return;

    gsap.from(this.cards, {
      duration: 0.8,
      y: 60,
      opacity: 0,
      stagger: 0.15,
      ease: "power3.out",
      clearProps: "all",
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const collectionSections = document.querySelectorAll(
    ".collection-grid-section",
  );
  collectionSections.forEach((section) => {
    new CollectionGridCarousel(section);
  });
});
