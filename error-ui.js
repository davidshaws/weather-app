function showError(message) {
  const el = document.getElementById("error");
  el.textContent = message;
  el.style.display = "block";
  setTimeout(() => (el.style.display = "none"), 4000);
}
