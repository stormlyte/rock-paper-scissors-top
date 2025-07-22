# First TOP JS project

To be solved using Problem Solving approach:
  - Plan or pseudocode your solution.
  - Write the code.
  - Test your code to make sure it works.



## Pseudo plan:
### Basics
```
function getComputerChoice {
  computerChoice = randomNumberGenerator(range 0->2) 
    return computerChoice
}

function getUserChoice {
  userChoice = userPrompt("Rock: 0; Paper: 1; Scissors: 2")
  return userChoice
}
  
function rockPaperScissorsGame {
  if userChoice === computerChoice {
    console.log("Draw"
  }
  if userChoice === 0 & computerChoice === 1 {
    console.log("Paper beats rock, you lose!")
  }
  if userChoice === 1 computerChoice 0 {
    console.log("Paper beats rock, you win!")
  }
  if userChoice === 1 computerChoice 2 {
    console.log("Paper beats , you win!")
  }
  if userChoice === 2 computerChoice 1 {
    console.log("Paper beats rock, you win!")
  }
}
```

### Notes
- Declaring scenarios && outcomes separately from user input vs random input would be cleaner.

```pseudo
scenario 1: rock beats scissors
scenario 2: paper beats rock
scenario 3: scissors beats paper
scenario 4: same value ends in draw

user chooses rock || scissors || paper
computer gets randomly assigned rock || scissors || paper

scenario 1 || 2 || 3 || 4 is applied depending on user and computer value
```

