// Modal About Us (Profil Kelompok, Nama & NIM)
document.addEventListener("DOMContentLoaded", () => {
  const aboutUsModal = document.getElementById("aboutUsModal");
  const aboutUsBackdrop = document.getElementById("aboutUsBackdrop");
  const closeAboutUsBtn = document.getElementById("closeAboutUsModal");
  const openTriggers = document.querySelectorAll(".open-about-us-trigger");

  function openAboutUs(e) {
    if (e) e.preventDefault();
    if (!aboutUsModal) return;
    aboutUsModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAboutUs() {
    if (!aboutUsModal) return;
    aboutUsModal.hidden = true;
    document.body.style.overflow = "";
  }

  openTriggers.forEach((trigger) => {
    trigger.addEventListener("click", openAboutUs);
  });

  if (closeAboutUsBtn) {
    closeAboutUsBtn.addEventListener("click", closeAboutUs);
  }

  if (aboutUsBackdrop) {
    aboutUsBackdrop.addEventListener("click", closeAboutUs);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aboutUsModal && !aboutUsModal.hidden) {
      closeAboutUs();
    }
  });
});
