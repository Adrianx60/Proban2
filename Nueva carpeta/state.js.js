const state = {
  playerChoice: null,
  computerChoice: null,
  score: { wins: 0, losses: 0, draws: 0 },

  setPlayerChoice(choice) {
    this.playerChoice = choice;
  },

  setComputerChoice() {
    const options = ["piedra", "papel", "tijera"];
    this.computerChoice = options[Math.floor(Math.random() * options.length)];
  },

  decideWinner() {
    const p = this.playerChoice;
    const c = this.computerChoice;

    if (p === c) {
      this.score.draws++;
      return "Empate";
    }
    if (
      (p === "piedra" && c === "tijera") ||
      (p === "papel" && c === "piedra") ||
      (p === "tijera" && c === "papel")
    ) {
      this.score.wins++;
      return "Ganaste";
    } else {
      this.score.losses++;
      return "Perdiste";
    }
  }
};
