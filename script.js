// Rock paper scissors
let computerChoice = "";
let userScore = 0;
let computerScore = 0;

// computer logic
function getComputerChoice(randomNumber) {
	randomNumber = Math.floor(Math.random() * 3);
	if (randomNumber === 0) {
		computerChoice = "rock";
	} else if (randomNumber === 1) {
		computerChoice = "paper";
	} else {
		computerChoice = "scissors";
	}
	return computerChoice;
}

// user logic
function getUserChoice(choice) {
	choice = prompt("Choose rock, paper, or scissors");
	return choice;
}

function playRound(userChoice, computerChoice) {
	humanChoice = userChoice.toLowerCase();
	if (humanChoice === "rock" && computerChoice === "scissorcs") {
		console.log("You win, rock beats scissors!!");
		return userScore++;
	} else if (humanChoice === "paper" && computerChoice === "rock") {
		console.log("You win, paper beats rock!!");
		return userScore++;
	} else if (humanChoice === "scissors" && computerChoice === "paper") {
		console.log("You win, scissors beats paper!!");
		return userScore++;
	} else if (humanChoice === computerChoice) {
		console.log("It is a draw both has", computerChoice, ", try again!");
		return console.log("It is a draw both has", computerChoice, ", try again!");
	} else {
		console.log(
			"You lose",
			humanChoice,
			"loses to",
			computerChoice,
			", try again!",
		);
		return computerScore++
	}
}

playRound(getUserChoice(), getComputerChoice());
console.log("User Score: ", userScore,"Computer Score: ",computerScore)
playRound(getUserChoice(), getComputerChoice());
console.log("User Score: ", userScore,"Computer Score: ",computerScore)
playRound(getUserChoice(), getComputerChoice());
console.log("User Score: ", userScore,"Computer Score: ",computerScore)
playRound(getUserChoice(), getComputerChoice());
console.log("User Score: ", userScore,"Computer Score: ",computerScore)
playRound(getUserChoice(), getComputerChoice());
console.log("User Score: ", userScore,"Computer Score: ",computerScore)