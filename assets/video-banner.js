class VideoBanner {
  constructor(container) {
    this.container = container;
    this.video = container.querySelector("[data-video-element]");

    if (!this.video) return;

    this.init();
  }

  init() {
    this.ensureAutoplay();
    this.handleVisibility();
  }

  ensureAutoplay() {
    const playPromise = this.video.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        this.video.muted = true;
        this.video.play();
      });
    }
  }

  handleVisibility() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.video.play();
          } else {
            this.video.pause();
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(this.video);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-video-container]").forEach((container) => {
    new VideoBanner(container.closest(".video-banner"));
  });
});
