(() => {
  const root = document.documentElement;
  const theme = document.getElementById("theme-toggle");
  function updateTheme() {
    const dark = root.dataset.theme === "dark";
    theme.textContent = dark ? "Light mode" : "Dark mode";
    theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    theme.setAttribute("aria-pressed", String(dark));
  }
  if (theme) {
    updateTheme();
    theme.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", root.dataset.theme);
      } catch (_) {}
      updateTheme();
    });
  }
  const dialog = document.getElementById("certificate-dialog");
  if (!dialog) return;
  const image = document.getElementById("certificate-image");
  const full = document.getElementById("certificate-full");
  const close = document.getElementById("certificate-close");
  let opener;
  document.querySelectorAll(".certificate-trigger").forEach((button) =>
    button.addEventListener("click", () => {
      opener = button;
      image.src = button.dataset.certificate;
      image.alt = button.dataset.alt;
      full.href = button.dataset.certificate;
      dialog.showModal();
      close.focus();
    })
  );
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (opener) opener.focus();
    image.removeAttribute("src");
  });
})();
