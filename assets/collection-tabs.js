class CollectionTabs {
  constructor() {
    this.scrollContainer = document.querySelector(".collection-tabs-scroll");
    this.tabsWrapper = document.querySelector(".collection-tabs");
    this.leftArrow = document.querySelector(".tab-arrow-left");
    this.rightArrow = document.querySelector(".tab-arrow-right");
    this.tabs = document.querySelectorAll(".collection-tab");

    if (!this.scrollContainer || !this.leftArrow || !this.rightArrow) return;

    this.scrollAmount = 250;
    this.init();
  }

  init() {
    this.setupArrowListeners();
    this.setupScrollListener();
    this.animateTabsOnLoad();
    this.updateArrowStates();

    window.addEventListener("resize", () => this.updateArrowStates());
  }

  setupArrowListeners() {
    this.leftArrow.addEventListener("click", () => this.scroll("left"));
    this.rightArrow.addEventListener("click", () => this.scroll("right"));
  }

  scroll(direction) {
    const scrollValue =
      direction === "left" ? -this.scrollAmount : this.scrollAmount;

    gsap.to(this.scrollContainer, {
      scrollLeft: this.scrollContainer.scrollLeft + scrollValue,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => this.updateArrowStates(),
    });
  }

  setupScrollListener() {
    let scrollTimeout;

    this.scrollContainer.addEventListener("scroll", () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => this.updateArrowStates(), 50);
    });
  }

  updateArrowStates() {
    const scrollLeft = this.scrollContainer.scrollLeft;
    const maxScroll =
      this.scrollContainer.scrollWidth - this.scrollContainer.clientWidth;

    if (scrollLeft > 5) {
      this.leftArrow.classList.add("active");
    } else {
      this.leftArrow.classList.remove("active");
    }

    if (scrollLeft < maxScroll - 5) {
      this.rightArrow.classList.add("active");
    } else {
      this.rightArrow.classList.remove("active");
    }
  }

  animateTabsOnLoad() {
    gsap.from(this.tabs, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "all",
    });

    gsap.from([this.leftArrow, this.rightArrow], {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      delay: 0.3,
      ease: "back.out(1.7)",
      clearProps: "all",
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CollectionTabs();
});
