const comparisonRange = document.getElementById("comparisonRange");
const comparisonStage = document.getElementById("comparisonStage");
const comparisonOverlay = document.getElementById("comparisonOverlay");
const comparisonDivider = document.getElementById("comparisonDivider");
const sittingSide = comparisonOverlay?.querySelector(".sitting-side");
const conventionalSide = comparisonStage?.querySelector(".conventional-side");

if (comparisonRange && comparisonStage && comparisonOverlay && comparisonDivider && sittingSide) {
  function updateComparison() {
    const value = Number(comparisonRange.value);
    const stageWidth = comparisonStage.clientWidth;
    sittingSide.style.width = `${stageWidth}px`;

    // Adjust stage height dynamically to fit full comparison table text without clipping
    const convHeight = conventionalSide ? conventionalSide.scrollHeight : 620;
    const sitHeight = sittingSide.scrollHeight || 620;
    const maxHeight = Math.max(convHeight, sitHeight, 540);
    comparisonStage.style.minHeight = `${maxHeight}px`;

    comparisonOverlay.style.width = `${value}%`;
    comparisonDivider.style.left = `${value}%`;
    comparisonDivider.setAttribute("aria-hidden", "true");
  }

  comparisonRange.addEventListener("input", updateComparison);
  window.addEventListener("resize", updateComparison);
  window.addEventListener("load", updateComparison);
  updateComparison();
}
