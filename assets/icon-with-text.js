/**
 * Icon With Text Carousel - Maison Luxe
 * GSAP-powered smooth carousel with responsive breakpoints
 */

class IconCarousel {
  constructor(container) {
    this.container = container;
    this.track = container.querySelector("[data-track]");
    this.items = Array.from(container.querySelectorAll("[data-item]"));
    this.progressWrapper = container.querySelector("[data-progress-wrapper]");
    this.progressBar = container.querySelector("[data-progress-bar]");

    this.currentIndex = 0;
    this.itemsPerView = this.getItemsPerView();
    this.totalSlides = Math.ceil(this.items.length / this.itemsPerView);
    this.isAnimating = false;
    this.isDragging = false;

    this.init();
  }

  init() {
    this.attachEvents();
    this.updateProgressBar();
    this.handleResize();
  }

  getItemsPerView() {
    const width = window.innerWidth;
    if (width <= 749) return 2;
    if (width <= 989) return 3;
    return 4;
  }

  attachEvents() {
    this.progressWrapper.addEventListener("click", (e) => {
      const rect = this.progressWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      const targetIndex = Math.floor(percentage * this.totalSlides);
      this.goToSlide(Math.min(targetIndex, this.totalSlides - 1));
    });

    let startX = 0;
    let isDragging = false;

    this.progressWrapper.addEventListener("mousedown", (e) => {
      isDragging = true;
      startX = e.clientX;
      this.progressWrapper.style.cursor = "grabbing";
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const rect = this.progressWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      const targetIndex = Math.floor(percentage * this.totalSlides);
      this.updateProgressBarPosition(percentage);
    });

    document.addEventListener("mouseup", (e) => {
      if (!isDragging) return;
      isDragging = false;
      this.progressWrapper.style.cursor = "pointer";

      const rect = this.progressWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      const targetIndex = Math.floor(percentage * this.totalSlides);
      this.goToSlide(Math.min(targetIndex, this.totalSlides - 1));
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.handleResize(), 250);
    });

    let touchStartX = 0;
    let touchEndX = 0;

    this.track.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );

    this.track.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe(touchStartX, touchEndX);
      },
      { passive: true },
    );
  }

  handleSwipe(startX, endX) {
    const threshold = 50;
    const diff = startX - endX;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  handleResize() {
    const newItemsPerView = this.getItemsPerView();

    if (newItemsPerView !== this.itemsPerView) {
      this.itemsPerView = newItemsPerView;
      this.totalSlides = Math.ceil(this.items.length / this.itemsPerView);

      if (this.currentIndex >= this.totalSlides) {
        this.currentIndex = this.totalSlides - 1;
      }

      this.updateSlidePosition(false);
      this.updateProgressBar();
    }
  }

  prev() {
    if (this.isAnimating || this.currentIndex === 0) return;
    this.goToSlide(this.currentIndex - 1);
  }

  next() {
    if (this.isAnimating || this.currentIndex >= this.totalSlides - 1) return;
    this.goToSlide(this.currentIndex + 1);
  }

  goToSlide(index) {
    if (this.isAnimating || index === this.currentIndex) return;
    if (index < 0 || index >= this.totalSlides) return;

    this.currentIndex = index;
    this.updateSlidePosition(true);
    this.updateProgressBar();
  }

  updateProgressBar() {
    const percentage = (this.currentIndex / (this.totalSlides - 1)) * 100;
    this.updateProgressBarPosition(percentage / 100);
  }

  updateProgressBarPosition(percentage) {
    this.progressBar.style.width = `${percentage * 100}%`;
  }

  updateSlidePosition(animate = true) {
    const gap = window.innerWidth <= 749 ? 32 : 48;
    const itemWidth = this.items[0].offsetWidth;
    const offset = -(
      this.currentIndex *
      (itemWidth * this.itemsPerView + gap * (this.itemsPerView - 1))
    );

    if (animate) {
      this.isAnimating = true;

      gsap.to(this.track, {
        x: offset,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
          this.isAnimating = false;
        },
      });
    } else {
      gsap.set(this.track, { x: offset });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) {
    console.error("GSAP library is required for Icon Carousel");
    return;
  }

  document.querySelectorAll("[data-carousel]").forEach((container) => {
    new IconCarousel(container);
  });
});
