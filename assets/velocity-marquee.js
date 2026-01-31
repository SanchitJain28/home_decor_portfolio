class VelocityMarquee {
  constructor(section) {
    this.section = section;
    this.marquee = section.querySelector(".velocity-marquee");
    this.rail = section.querySelector(".marquee-rail");
    this.items = gsap.utils.toArray(".marquee-text", this.rail);

    if (!this.items.length || !window.gsap) return;

    this.baseSpeed = parseFloat(section.dataset.speed) || 1;
    this.tl = null;
    this.observer = null;

    if (
      typeof gsap.registerPlugin === "function" &&
      typeof Observer !== "undefined"
    ) {
      gsap.registerPlugin(Observer);
    }

    this.init();
  }

  init() {
    this.setupTimeline();
    this.setupScrollObserver();
  }

  setupTimeline() {
    this.tl = this.horizontalLoop(this.items, {
      repeat: -1,
      speed: this.baseSpeed,
      paddingRight: 40,
    });
  }

  setupScrollObserver() {
    if (typeof Observer === "undefined") {
      console.warn("GSAP Observer plugin not loaded");
      return;
    }

    this.observer = Observer.create({
      type: "wheel,touch,scroll",
      onChangeY: (self) => {
        const factor = self.deltaY < 0 ? -1.5 : 1.5;

        gsap
          .timeline({
            defaults: { ease: "none" },
          })
          .to(this.tl, {
            timeScale: factor * 1.5,
            duration: 0.2,
            overwrite: true,
          })
          .to(
            this.tl,
            {
              timeScale: factor / 1.5,
              duration: 1,
            },
            "+=0.3",
          );
      },
    });
  }

  horizontalLoop(items, config) {
    config = config || {};

    const tl = gsap.timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: "none" },
      onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100),
    });

    const length = items.length;
    const startX = items[0].offsetLeft;
    const times = [];
    const widths = [];
    const xPercents = [];
    const pixelsPerSecond = (config.speed || 1) * 100;
    const snap = gsap.utils.snap(1);
    const paddingRight = parseFloat(config.paddingRight) || 0;

    gsap.set(items, {
      xPercent: (i, el) => {
        const w = (widths[i] = parseFloat(gsap.getProperty(el, "width", "px")));
        xPercents[i] = snap(
          (parseFloat(gsap.getProperty(el, "x", "px")) / w) * 100 +
            gsap.getProperty(el, "xPercent"),
        );
        return xPercents[i];
      },
    });

    gsap.set(items, { x: 0 });

    const totalWidth =
      items[length - 1].offsetLeft +
      (xPercents[length - 1] / 100) * widths[length - 1] -
      startX +
      items[length - 1].offsetWidth *
        gsap.getProperty(items[length - 1], "scaleX") +
      paddingRight;

    for (let i = 0; i < length; i++) {
      const item = items[i];
      const curX = (xPercents[i] / 100) * widths[i];
      const distanceToStart = item.offsetLeft + curX - startX;
      const distanceToLoop =
        distanceToStart + widths[i] * gsap.getProperty(item, "scaleX");

      tl.to(
        item,
        {
          xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
          duration: distanceToLoop / pixelsPerSecond,
        },
        0,
      )
        .fromTo(
          item,
          {
            xPercent: snap(
              ((curX - distanceToLoop + totalWidth) / widths[i]) * 100,
            ),
          },
          {
            xPercent: xPercents[i],
            duration:
              (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
            immediateRender: false,
          },
          distanceToLoop / pixelsPerSecond,
        )
        .add("label" + i, distanceToStart / pixelsPerSecond);

      times[i] = distanceToStart / pixelsPerSecond;
    }

    tl.progress(1, true).progress(0, true);

    if (config.reversed) {
      tl.vars.onReverseComplete();
      tl.reverse();
    }

    return tl;
  }

  destroy() {
    if (this.observer) this.observer.kill();
    if (this.tl) this.tl.kill();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section-velocity-marquee");

  sections.forEach((section) => {
    const wrapper = section.querySelector(".velocity-marquee-wrapper");
    const marqueeEl = section.querySelector(".velocity-marquee");
    const height = wrapper.dataset.height || "40";
    const bgColor = wrapper.dataset.bg || "#004B1A";
    const textColor = wrapper.dataset.color || "#FAFFF5";
    const fontSize = wrapper.dataset.fontsize || "100";
    const fontSizeMobile = wrapper.dataset.fontsizemobile || "48";

    wrapper.style.setProperty("--marquee-height", `${height}vh`);
    wrapper.style.setProperty("--marquee-bg", bgColor);
    wrapper.style.setProperty("--marquee-color", textColor);
    wrapper.style.setProperty("--marquee-font-size", `${fontSize}px`);
    wrapper.style.setProperty(
      "--marquee-font-size-mobile",
      `${fontSizeMobile}px`,
    );

    new VelocityMarquee(marqueeEl);
  });
});
