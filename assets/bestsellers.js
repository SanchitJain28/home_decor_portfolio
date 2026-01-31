class BestSellersCarousel {
  constructor(container) {
    this.container = container;
    this.track = container.querySelector("[data-carousel-track]");
    this.scrollbar = container.querySelector("[data-scrollbar]");
    this.scrollbarThumb = container.querySelector("[data-scrollbar-thumb]");

    if (!this.track || !this.scrollbar) return;

    this.isDragging = false;
    this.isScrollbarDragging = false;
    this.startX = 0;
    this.currentX = 0;

    this.init();
  }

  init() {
    this.setupDimensions();
    this.setupScrollbar();
    this.attachEvents();
    this.handleResize();
  }

  setupDimensions() {
    const trackWidth = this.track.scrollWidth;
    const containerWidth = this.track.parentElement.offsetWidth;
    this.maxScroll = Math.max(0, trackWidth - containerWidth);
  }

  setupScrollbar() {
    if (this.maxScroll === 0) {
      this.scrollbar.style.display = "none";
      return;
    }

    this.scrollbar.style.display = "block";
    const thumbWidth =
      (this.track.parentElement.offsetWidth / this.track.scrollWidth) * 100;
    gsap.set(this.scrollbarThumb, { width: `${Math.max(thumbWidth, 10)}%` });
    this.updateScrollbarPosition();
  }

  attachEvents() {
    this.track.addEventListener("mousedown", (e) => this.onDragStart(e));
    this.track.addEventListener("mousemove", (e) => this.onDragMove(e));
    this.track.addEventListener("mouseup", () => this.onDragEnd());
    this.track.addEventListener("mouseleave", () => this.onDragEnd());

    this.track.addEventListener("touchstart", (e) => this.onTouchStart(e), {
      passive: true,
    });
    this.track.addEventListener("touchmove", (e) => this.onTouchMove(e), {
      passive: false,
    });
    this.track.addEventListener("touchend", () => this.onDragEnd());

    this.scrollbarThumb.addEventListener("mousedown", (e) =>
      this.onScrollbarDragStart(e),
    );
    document.addEventListener("mousemove", (e) => this.onScrollbarDragMove(e));
    document.addEventListener("mouseup", () => this.onScrollbarDragEnd());
  }

  onDragStart(e) {
    this.isDragging = true;
    this.track.style.cursor = "grabbing";
    this.startX = e.clientX;
    this.currentX = gsap.getProperty(this.track, "x") || 0;
    e.preventDefault();
  }

  onTouchStart(e) {
    this.isDragging = true;
    this.startX = e.touches[0].clientX;
    this.currentX = gsap.getProperty(this.track, "x") || 0;
  }

  onDragMove(e) {
    if (!this.isDragging) return;
    e.preventDefault();

    const x = e.clientX;
    const walk = x - this.startX;
    const newX = Math.max(-this.maxScroll, Math.min(0, this.currentX + walk));

    gsap.set(this.track, { x: newX });
    this.updateScrollbarPosition();
  }

  onTouchMove(e) {
    if (!this.isDragging) return;
    e.preventDefault();

    const x = e.touches[0].clientX;
    const walk = x - this.startX;
    const newX = Math.max(-this.maxScroll, Math.min(0, this.currentX + walk));

    gsap.set(this.track, { x: newX });
    this.updateScrollbarPosition();
  }

  onDragEnd() {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.track.style.cursor = "grab";

    const currentX = gsap.getProperty(this.track, "x");
    const clampedX = Math.max(-this.maxScroll, Math.min(0, currentX));

    gsap.to(this.track, {
      x: clampedX,
      duration: 0.3,
      ease: "power2.out",
      onUpdate: () => this.updateScrollbarPosition(),
    });
  }

  onScrollbarDragStart(e) {
    this.isScrollbarDragging = true;
    this.scrollbarStartX = e.clientX;
    this.scrollbarCurrentX = gsap.getProperty(this.scrollbarThumb, "x") || 0;
    e.preventDefault();
  }

  onScrollbarDragMove(e) {
    if (!this.isScrollbarDragging) return;

    const maxThumbX =
      this.scrollbar.offsetWidth - this.scrollbarThumb.offsetWidth;
    const walk = e.clientX - this.scrollbarStartX;
    const newThumbX = Math.max(
      0,
      Math.min(maxThumbX, this.scrollbarCurrentX + walk),
    );

    gsap.set(this.scrollbarThumb, { x: newThumbX });

    const progress = maxThumbX > 0 ? newThumbX / maxThumbX : 0;
    const newTrackX = -this.maxScroll * progress;
    gsap.set(this.track, { x: newTrackX });
  }

  onScrollbarDragEnd() {
    this.isScrollbarDragging = false;
  }

  updateScrollbarPosition() {
    const currentX = gsap.getProperty(this.track, "x") || 0;
    const progress =
      this.maxScroll > 0 ? Math.abs(currentX) / this.maxScroll : 0;
    const maxThumbX =
      this.scrollbar.offsetWidth - this.scrollbarThumb.offsetWidth;
    gsap.set(this.scrollbarThumb, { x: maxThumbX * progress });
  }

  handleResize() {
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.setupDimensions();
        this.setupScrollbar();

        const currentX = gsap.getProperty(this.track, "x") || 0;
        const clampedX = Math.max(-this.maxScroll, Math.min(0, currentX));
        gsap.set(this.track, { x: clampedX });
        this.updateScrollbarPosition();
      }, 250);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) {
    console.error("GSAP library is required for Best Sellers Carousel");
    return;
  }

  document
    .querySelectorAll("[data-bestsellers-carousel]")
    .forEach((carousel) => {
      new BestSellersCarousel(carousel.closest(".bestsellers"));
    });
});
