const searchInput = document.getElementById("searchInput");
const games = document.querySelectorAll(".game-item");

searchInput.addEventListener("input", function () {
  const value = searchInput.value.toLowerCase();

  games.forEach(function (game) {
    const gameName = game.textContent.toLowerCase();

    if (gameName.includes(value)) {
      game.style.display = "block";
    } else {
      game.style.display = "none";
    }
  });
});
