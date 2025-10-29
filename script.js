let playerScore = 0;
let computerScore = 0;

function play(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  let computerChoice = choices[Math.floor(Math.random() * choices.length)];

  // 60% chance for the player to win
  const randomBoost = Math.random(); // 0.0 to 1.0

  if (randomBoost < 0.6) {
    // Player wins: choose computer’s losing move
    if (playerChoice === "rock") computerChoice = "scissors";
    else if (playerChoice === "paper") computerChoice = "rock";
    else computerChoice = "paper";
  } else {
    // Normal random (could win, lose, or draw)
    computerChoice = choices[Math.floor(Math.random() * choices.length)];
  }

  let result = "";

  if (playerChoice === computerChoice) {
    result = `Ohh...It's a draw! `;
  } 
  else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = `Yayy!! You win! ${capitalize(playerChoice)} beats ${computerChoice}.`;
    playerScore++;
  } 
  else {
    result = `Oh no!You lose! ${capitalize(computerChoice)} beats ${playerChoice}.`;
    computerScore++;
  }

  document.getElementById("result").innerHTML = `
    <p>${result}</p>
    <p>You chose: <b>${capitalize(playerChoice)}</b> | Computer chose: <b>${capitalize(computerChoice)}</b></p>
  `;

  document.getElementById("score").textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
