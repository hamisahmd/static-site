document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("status");
  if (el) {
    el.textContent = "Static files served by Nginx!";
  }
});
