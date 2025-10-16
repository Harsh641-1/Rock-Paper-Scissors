function getComputerChoice(){
    computerChoice = Math.floor(Math.random() * 3);

    if (computerChoice === 0){
        return 'rock';
    } else if(computerChoice === 1){
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice(){
    choice = prompt('Choose rock, paper or scissors:');
    return choice;
}


function playGame(){

let humanScore = 0;
let computerScore = 0;


    function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === 'rock' && computerChoice === 'paper'){
        console.log(`You loose! ${computerChoice} beat ${humanChoice}`);
        computerScore++;
    } else if (humanChoice === 'rock' && computerChoice == 'scissors'){
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else if (humanChoice === 'rock' && computerChoice == 'rock'){
        console.log('Its tie!')
    } else if (humanChoice === 'paper' && computerChoice === 'scissors'){
        console.log(`You loose! ${computerChoice} beat ${humanChoice}`);
        computerScore++;
    } else if (humanChoice === 'paper' && computerChoice == 'rock'){
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else if (humanChoice === 'paper' && computerChoice == 'paper'){
        console.log('Its tie!')
    } else if (humanChoice === 'scissors' && computerChoice === 'rock'){
        console.log(`You loose! ${computerChoice} beat ${humanChoice}`);
        computerScore++;
    } else if (humanChoice === 'scissors' && computerChoice == 'paper'){
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else if (humanChoice === 'scissors' && computerChoice == 'scissors'){
        console.log('Its tie!');
    }
}

function winner(){
    if (humanScore > computerScore){
        console.log(`Your Score: ${humanScore} \nComputer Score: ${computerScore}\n You Won the game!`);
    } else if (humanScore < computerScore){
        console.log(`Your Score: ${humanScore} \nComputer Score: ${computerScore}\n You loose the game!`);
    } else {
        console.log(`Your Score: ${humanScore} \nComputer Score: ${computerScore}\n It's Tie`);
    }
}

playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());

winner()
     
}

playGame()
