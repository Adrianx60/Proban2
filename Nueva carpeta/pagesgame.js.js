function gamePage(container) {
  const div = document.createElement("div");
  div.innerHTML = `
    <h2>Elige tu jugada</h2>
    <button class="choice" data-choice="piedra">Piedra</button>
    <button class="choice" data-choice="papel">Papel</button>
    <button class="choice" data-choice="tijera">Tijera</button>
  `;
  container.appendChild(div);

  document.querySelectorAll(".choice").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setPlayerChoice(btn.dataset.choice);
      state.setComputerChoice();
      router("/result");
    });
  });
}
