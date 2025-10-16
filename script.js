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

let humanScore = 0;
let computerScore = 0;

