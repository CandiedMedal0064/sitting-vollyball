const courtButtons = document.querySelectorAll(".court-hotspot");
const courtInfo = document.getElementById("courtInfo");

const courtDetails = {
  area: {
    title: "Area Permainan",
    description: "Lapangan sitting volleyball berukuran 10 × 6 meter. Setiap tim menempati salah satu bagian lapangan."
  },
  center: {
    title: "Garis Tengah",
    description: "Garis tengah membagi lapangan menjadi dua bagian yang sama untuk masing-masing tim."
  },
  net: {
    title: "Net",
    description: "Tinggi net sitting volleyball adalah 1,15 meter untuk putra dan 1,05 meter untuk putri."
  },
  size: {
    title: "Ukuran Lapangan",
    description: "Ukuran lapangan adalah panjang 10 meter dan lebar 6 meter. Ukuran ini lebih kecil daripada lapangan voli konvensional."
  }
};

courtButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedInfo = courtDetails[button.dataset.info];
    if (!selectedInfo || !courtInfo) return;

    const title = document.createElement("h3");
    const description = document.createElement("p");
    title.textContent = selectedInfo.title;
    description.textContent = selectedInfo.description;
    courtInfo.replaceChildren(title, description);

    courtButtons.forEach((item) => {
      item.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");
  });
});
