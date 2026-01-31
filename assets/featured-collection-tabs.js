class FeaturedCollectionTabs {
  constructor() {
    this.tabs = document.querySelectorAll(".collection-tab");
    this.contents = document.querySelectorAll(".collection-tab-content");

    if (this.tabs.length === 0 || this.contents.length === 0) return;

    this.init();
  }

  init() {
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => this.handleTabClick(e));
    });

    this.tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", index === 0 ? "true" : "false");
      tab.setAttribute("tabindex", index === 0 ? "0" : "-1");
      tab.setAttribute("id", `tab-${index}`);
    });

    this.contents.forEach((content, index) => {
      content.setAttribute("role", "tabpanel");
      content.setAttribute("aria-labelledby", `tab-${index}`);
    });

    this.handleKeyboardNavigation();
  }

  handleTabClick(e) {
    const clickedTab = e.currentTarget;
    const targetCollectionId = clickedTab.dataset.collectionId;

    this.tabs.forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("tabindex", "-1");
    });

    clickedTab.classList.add("active");
    clickedTab.setAttribute("aria-selected", "true");
    clickedTab.setAttribute("tabindex", "0");

    this.contents.forEach((content) => {
      if (content.dataset.collectionId === targetCollectionId) {
        content.classList.remove("hidden");
        this.resetSlider(content);
      } else {
        content.classList.add("hidden");
      }
    });
  }

  resetSlider(content) {
    const slider = content.querySelector(".slider");
    const firstSlide = content.querySelector(".slider__slide");

    if (slider && firstSlide) {
      slider.scrollTo({ left: 0, behavior: "instant" });

      const counter = content.querySelector(".slider-counter--current");
      if (counter) counter.textContent = "1";
    }
  }

  handleKeyboardNavigation() {
    const tabsContainer = document.querySelector(".collection-tabs");
    if (!tabsContainer) return;

    tabsContainer.addEventListener("keydown", (e) => {
      const currentTab = document.activeElement;
      const tabsArray = Array.from(this.tabs);
      const currentIndex = tabsArray.indexOf(currentTab);

      let newIndex = currentIndex;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        newIndex = (currentIndex + 1) % tabsArray.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        newIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
      } else if (e.key === "Home") {
        e.preventDefault();
        newIndex = 0;
      } else if (e.key === "End") {
        e.preventDefault();
        newIndex = tabsArray.length - 1;
      }

      if (newIndex !== currentIndex) {
        tabsArray[newIndex].focus();
        tabsArray[newIndex].click();
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    new FeaturedCollectionTabs();
  });
} else {
  new FeaturedCollectionTabs();
}
