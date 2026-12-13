function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}
function addFavorite(city) {
  const fav = getFavorites();
  if (!fav.includes(city)) {
    fav.push(city);
    localStorage.setItem("favorites", JSON.stringify(fav));
  }
}
function removeFavorite(city) {
  const fav = getFavorites().filter((c) => c !== city);
  localStorage.setItem("favorites", JSON.stringify(fav));
}
