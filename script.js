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




 function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === 'rock' && computerChoice === 'paper'){
        computerScore++;
        return `You loose! ${computerChoice} beat ${humanChoice}`;
        
    } else if (humanChoice === 'rock' && computerChoice == 'scissors'){
        humanScore++;
        return `You won! ${humanChoice} beats ${computerChoice}`;
        
    } else if (humanChoice === 'rock' && computerChoice == 'rock'){
        return 'Its tie!'
    } else if (humanChoice === 'paper' && computerChoice === 'scissors'){
        computerScore++;
        return `You loose! ${computerChoice} beat ${humanChoice}`;
        
    } else if (humanChoice === 'paper' && computerChoice == 'rock'){
        humanScore++;
        return `You won! ${humanChoice} beats ${computerChoice}`;
        
    } else if (humanChoice === 'paper' && computerChoice == 'paper'){
        return 'Its tie!'
    } else if (humanChoice === 'scissors' && computerChoice === 'rock'){
        computerScore++;
        return `You loose! ${computerChoice} beat ${humanChoice}`;
        
    } else if (humanChoice === 'scissors' && computerChoice == 'paper'){
        humanScore++;
        return `You won! ${humanChoice} beats ${computerChoice}`;
        
    } else if (humanChoice === 'scissors' && computerChoice == 'scissors'){
        return 'Its tie!';
    }
}
let humanScore = 0;
let computerScore = 0;
let scoreboard = ''
const buttons = document.querySelectorAll('button');
const result = document.querySelector('.result');
const div = document.createElement('div');
const para = document.createElement('p');
result.appendChild(para);
result.appendChild(div);



buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const humanChoice = button.textContent
        const result = playRound(humanChoice,getComputerChoice())
        scoreboard = `Your score: ${humanScore}   Computer Score: ${computerScore}`;
        para.textContent = result
        div.textContent = scoreboard;

        if (humanScore === 5 || computerScore === 5){
            winner = humanScore > computerScore ? 'You won!': 'Computer Won';
            para.textContent = winner;
            div.textContent = 'Game Over'
            humanScore = 0;
            computerScore = 0;
        }
        
        
    })
})



