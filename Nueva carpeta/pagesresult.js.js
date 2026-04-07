function resultPage(container) {
  const result = state.decideWinner();
  const div = document.createElement("div");
  div.innerHTML = `
    <h2>Resultado: ${result}</h2>
    <p>Tu elección: ${state.playerChoice}</p>
    <p>Computadora: ${state.computerChoice}</p>
    <p>Marcador - Ganados: ${state.score.wins}, Perdidos: ${state.score.losses}, Empates: ${state.score.draws}</p>
    <button id="playAgain">Jugar de nuevo</button>
  `;
  container.appendChild(div);

  document.getElementById("playAgain").addEventListener("click", () => {
    router("/game");
  });
}
