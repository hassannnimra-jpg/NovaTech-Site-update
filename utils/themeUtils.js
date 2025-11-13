export function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const label = btn.querySelector(".label");
  const body = document.body;

  const saved = localStorage.getItem("theme") || "light";
  setTheme(saved);

  btn.addEventListener("click", () => {
    const next = body.classList.contains("light-theme") ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
  });

  function setTheme(mode) {
    if (mode === "dark") {
      body.classList.add("dark-theme");
      body.classList.remove("light-theme");
      icon.textContent = "☀️";
      label.textContent = "Light";
    } else {
      body.classList.add("light-theme");
      body.classList.remove("dark-theme");
      icon.textContent = "🌙";
      label.textContent = "Dark";
    }
  }
}
