const modeToggle = document.querySelector(".mode-toggle");

if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    const scrollModeEnabled = document.body.classList.toggle("scroll-mode");
    modeToggle.textContent = scrollModeEnabled ? "夜宴模式" : "卷轴模式";
  });
}
