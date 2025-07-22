let computerChoice = ""
// Rock paper scissors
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