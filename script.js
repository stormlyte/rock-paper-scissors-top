// Rock paper scissors
let computerChoice = ""
let userChoice = ""

// computer logic
function getComputerChoice(randomNumber) {
  randomNumber =  Math.floor(Math.random() * 3);
  // console.log(randomNumber)
  if(randomNumber === 0) {
    computerChoice = "rock";
  } else if(randomNumber === 1) {
     computerChoice = "paper";
  } else {
    computerChoice = "scissors"
  }
  return computerChoice;
};

computerChoice = getComputerChoice()
// Test if computerChoice returns a random value
console.log(computerChoice, "hello world");

// user logic
function getUserChoice(choice) {
  choice = prompt("Choose rock, paper, or scissors");

  if (choice !== "rock" || "paper" || "scissors") {
    console.log("Wrong input, make your choice again!")
    choice = prompt("Choose rock, paper, or scissors");
  }
  return choice;
}

userChoice = getUserChoice();
// test if userChoice returns user input
console.log(userChoice);