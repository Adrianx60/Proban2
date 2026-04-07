function homePage(container) {
  const div = document.createElement("div");
  div.innerHTML = `
    <h1>Piedra, Papel o Tijera</h1>
    <p>Bienvenido al juego. Haz clic en comenzar.</p>
    <button id="startBtn">Comenzar</button>
  `;
  container.appendChild(div);

  document.getElementById("startBtn").addEventListener("click", () => {
    router("/game");
  });
}
