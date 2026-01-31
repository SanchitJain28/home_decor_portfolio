class SocialProofCarousel {
  constructor(section) {
    this.section = section;
    this.wrapper = section.querySelector(".social-proof-carousel-wrapper");
    this.carousel = section.querySelector(".social-proof-carousel");
    this.track = section.querySelector(".carousel-track");
    this.slides = Array.from(section.querySelectorAll(".carousel-slide"));
    this.prevBtn = section.querySelector(".carousel-prev");
    this.nextBtn = section.querySelector(".carousel-next");
    this.dotsContainer = section.querySelector(".carousel-dots");

    if (!this.slides.length || !window.gsap) return;

    this.currentIndex = 0;
    this.autoplayTimer = null;
    this.autoplay = this.wrapper.dataset.autoplay === "true";
    this.autoplaySpeed =
      parseInt(this.wrapper.dataset.autoplaySpeed) * 1000 || 4000;
    this.isDragging = false;
    this.startX = 0;
    this.currentX = 0;

    this.init();
  }

  init() {
    this.setSlidesPerView();
    this.createDots();
    this.bindEvents();
    this.goToSlide(0, false);

    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  setSlidesPerView() {
    const desktop = this.section.dataset.slidesDesktop || 4;
    const tablet = Math.min(2, desktop);
    const mobile = this.section.dataset.slidesMobile || 1;

    this.carousel.style.setProperty("--slides-per-view", desktop);
    this.carousel.style.setProperty("--slides-per-view-tablet", tablet);
    this.carousel.style.setProperty("--slides-per-view-mobile", mobile);

    this.updateSlidesPerView();
  }

  updateSlidesPerView() {
    const width = window.innerWidth;

    if (width <= 749) {
      this.slidesPerView = parseInt(this.section.dataset.slidesMobile) || 1;
    } else if (width <= 989) {
      const desktop = parseInt(this.section.dataset.slidesDesktop) || 4;
      this.slidesPerView = Math.min(2, desktop);
    } else {
      this.slidesPerView = parseInt(this.section.dataset.slidesDesktop) || 4;
    }

    this.maxIndex = Math.max(0, this.slides.length - this.slidesPerView);
  }

  createDots() {
    if (!this.dotsContainer) return;

    this.dotsContainer.innerHTML = "";
    const dotsNeeded = this.maxIndex + 1;

    for (let i = 0; i < dotsNeeded; i++) {
      const dot = document.createElement("button");
      dot.classList.add("carousel-dot");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  bindEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener("click", () => this.prev());
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener("click", () => this.next());
    }

    this.track.addEventListener("mousedown", (e) => this.handleDragStart(e));
    this.track.addEventListener("touchstart", (e) => this.handleDragStart(e));

    window.addEventListener("mousemove", (e) => this.handleDragMove(e));
    window.addEventListener("touchmove", (e) => this.handleDragMove(e));

    window.addEventListener("mouseup", () => this.handleDragEnd());
    window.addEventListener("touchend", () => this.handleDragEnd());

    window.addEventListener("resize", () => {
      this.updateSlidesPerView();
      this.createDots();
      this.goToSlide(Math.min(this.currentIndex, this.maxIndex), false);
    });

    this.carousel.addEventListener("mouseenter", () => this.stopAutoplay());
    this.carousel.addEventListener("mouseleave", () => {
      if (this.autoplay) this.startAutoplay();
    });
  }

  handleDragStart(e) {
    this.isDragging = true;
    this.startX = e.type === "mousedown" ? e.clientX : e.touches[0].clientX;
    this.track.style.cursor = "grabbing";
    this.stopAutoplay();
  }

  handleDragMove(e) {
    if (!this.isDragging) return;

    e.preventDefault();
    this.currentX = e.type === "mousemove" ? e.clientX : e.touches[0].clientX;
  }

  handleDragEnd() {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.track.style.cursor = "grab";

    const diff = this.startX - this.currentX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }

    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  prev() {
    this.goToSlide(Math.max(0, this.currentIndex - 1));
  }

  next() {
    this.goToSlide(Math.min(this.maxIndex, this.currentIndex + 1));
  }

  goToSlide(index, animate = true) {
    this.currentIndex = Math.max(0, Math.min(index, this.maxIndex));

    const slideWidth = this.slides[0].offsetWidth;
    const gap = 20;
    const offset = -(this.currentIndex * (slideWidth + gap));

    if (animate) {
      gsap.to(this.track, {
        x: offset,
        duration: 0.8,
        ease: "power3.out",
      });
    } else {
      gsap.set(this.track, { x: offset });
    }

    this.updateControls();
  }

  updateControls() {
    if (this.prevBtn) {
      this.prevBtn.disabled = this.currentIndex === 0;
    }

    if (this.nextBtn) {
      this.nextBtn.disabled = this.currentIndex === this.maxIndex;
    }

    const dots = this.dotsContainer?.querySelectorAll(".carousel-dot");
    dots?.forEach((dot, i) => {
      dot.classList.toggle("active", i === this.currentIndex);
    });
  }

  startAutoplay() {
    this.stopAutoplay();

    this.autoplayTimer = setInterval(() => {
      if (this.currentIndex >= this.maxIndex) {
        this.goToSlide(0);
      } else {
        this.next();
      }
    }, this.autoplaySpeed);
  }

  stopAutoplay() {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  destroy() {
    this.stopAutoplay();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section-social-proof-carousel");

  sections.forEach((section) => {
    const wrapper = section.querySelector(".social-proof-carousel-wrapper");
    const bgColor = section.dataset.bg || "#FAFFF5";
    const textColor = section.dataset.color || "#004B1A";
    const slidesDesktop = section.dataset.slidesDesktop || 4;
    const slidesMobile = section.dataset.slidesMobile || 1;

    section.style.setProperty("--social-proof-bg", bgColor);
    section.style.setProperty("--social-proof-color", textColor);
    section.dataset.slidesDesktop = slidesDesktop;
    section.dataset.slidesMobile = slidesMobile;

    new SocialProofCarousel(section);
  });
});
