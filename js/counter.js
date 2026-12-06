const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const counter = entry.target;
    const target = Number(counter.dataset.target);
    const duration = 1500;
    const startTime = performance.now();

    function animateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = Math.floor(target * progress);
      counter.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(animateCounter);
    observer.unobserve(counter);
  });
}, {
  threshold: 0.5
});

counters.forEach((counter) => {
  counterObserver.observe(counter);
});