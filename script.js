const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");

const won = document.getElementById("won");
const lost = document.getElementById("lost");
const draw = document.getElementById("draw");

const buttons = document.querySelectorAll(".options button");

const choices = ["✊", "✋", "✌️"]; // Rock, Paper, Scissors

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // Add shake animation
    playerHand.classList.add("shakePlayer");
    computerHand.classList.add("shakeComputer");

    // Reset hands to Rock during shake
    playerHand.textContent = "✊";
    computerHand.textContent = "✊";

    // After animation ends (0.8s)
    setTimeout(() => {
      playerHand.classList.remove("shakePlayer");
      computerHand.classList.remove("shakeComputer");

      // Player choice
      let playerChoice;
      if(button.id === "rock") playerChoice = "✊";
      if(button.id === "paper") playerChoice = "✋";
      if(button.id === "scissors") playerChoice = "✌️";

      // Computer random choice
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      // Show final choices
      playerHand.textContent = playerChoice;
      computerHand.textContent = computerChoice;

      // Decide winner
      checkWinner(playerChoice, computerChoice);
    }, 800);
  });
});

function checkWinner(player, computer) {
  if(player === computer) {
    draw.textContent = parseInt(draw.textContent) + 1;
    return;
  }

  if(
    (player === "✊" && computer === "✌️") ||
    (player === "✋" && computer === "✊") ||
    (player === "✌️" && computer === "✋")
  ) {
    won.textContent = parseInt(won.textContent) + 1;
  } else {
    lost.textContent = parseInt(lost.textContent) + 1;
  }
}
