 //add score 
 const score = {
  wins : 0,
  lose : 0,
  Tie : 0
};

//12v
document.querySelector('.reset-score-button').addEventListener('click', showResetConfirmation);
function resetScore() {
      score.wins = 0;
      score.lose = 0;
      score.Tie = 0; 
      
      updateScoreElement();
};
function updateScoreElement() {
  document.querySelector('.js-Score').innerHTML = `wins: ${score.wins}, Losses: ${score.lose}, Ties: ${score.Tie} `
}

updateScoreElement();

let isAutoPlaying = false;
let intervalId;

//12u--12w
document.body.addEventListener('keydown', (event) => {
  if (event.key === 'a') {
    autoplay();
  } else if (event.key === 'r') {
    playGame('rock');
  } else if (event.key === 'p') {
    playGame('paper');
  } else if (event.key === 's') {
    playGame('scissors');

    // Add an if-statement condition to
    // check if 'Backspace' was pressed.
  } else if (event.key === 'b') {  //Backspace doesn't work, so i using B instead.
    showResetConfirmation();
  }

});

//12x
function showResetConfirmation() {
  document.querySelector('.js-reset-confirmation').innerHTML = `Are you sure you want to reset the score?
  <button class="js-reset-confirmation-yes reset-confirm-button">
  Yes
  </button>
  <button class="js-reset-confirmation-no reset-confirm-button">
  No
  </button>`;

  document.querySelector('.js-reset-confirmation-yes').addEventListener('click', () =>{
    resetScore();
    hideResetConfirmation();
  });

  document.querySelector('.js-reset-confirmation-no').addEventListener('click', () => {
    hideResetConfirmation();
  });
}

function hideResetConfirmation() {
  document.querySelector('.js-reset-confirmation').innerHTML = '';
}

//12t
function autoplay() {
  const autoplayBtn = document.querySelector('.auto-play-button');

  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
    const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
    autoplayBtn.innerText = 'Stop Playing';

  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
    autoplayBtn.innerText = 'Auto Play';
  }
} 

//.addEventListener
//rock
document.querySelector('.js-rock-button').addEventListener('click', () => {
  playGame('rock');
});

//paper
document.querySelector('.js-paper-button').addEventListener('click', () => {
  playGame('paper');
});

//scissors
document.querySelector('.js-scissors-button').addEventListener('click', () => {
  playGame('scissors');
});

//creat parameter put a value into a function
function playGame(playerMove) {

  //call the function
  const computerMove = pickComputerMove(); //save return value of the function in a variable
  

  let result = '';

  if (playerMove === 'scissors') {
    if (computerMove === 'rock'){
      result = 'You lose';
    }
    else if (computerMove === 'paper'){
      result = 'You win';
    }
    else if (computerMove === 'scissors'){
      result = 'Tie';
    }

  } else if (playerMove === 'paper') {
    if (computerMove === 'rock'){
      result = 'You win';
    }
    else if (computerMove === 'paper'){
      result = 'Tie';
    }
    else if (computerMove === 'scissors'){
      result = 'You lose';
    }

  } else if (playerMove === 'rock') {
    if (computerMove === 'rock'){
      result = 'Tie';
    }
    else if (computerMove === 'paper'){
      result = 'You lose';
    }
    else if (computerMove === 'scissors'){
      result = 'You win';
    }
  }
  
  //update the score
  if (result === 'You win') {
    score.wins += 1;  //+= is short cut add 1
  } else if (result === 'You lose') {
    score.lose += 1;  //+= is short cut add 1
  } else if (result === 'Tie') {
    score.Tie += 1;   //+= is short cut add 1
  }

  console.log(score)

  updateScoreElement();

  //update result using DOM
  document.querySelector('.js-result').innerHTML = result;

  //update moves using DOM
  document.querySelector('.js-moves').innerHTML = `You ${playerMove} - ${computerMove} compuer`

}  

// i gona make function here

function pickComputerMove() {
  //Return statement: lets us get a value out  of a function

  // 1.computer randomly select a move
  const randomNumber = Math.random ();

  let computerMove = '';//fuction create scope between the {}.so we need to declare it outside the function. another way to declare it is to use return statement.

  if (randomNumber >= 0 && randomNumber <= 1/3){
    computerMove = 'rock';
  }
  else if (randomNumber >= 1/3 && randomNumber <= 2/3){
    computerMove = 'paper';
  }
  else if ( randomNumber >= 2/3 && randomNumber <= 1){
    computerMove = 'scissors';
  }

  return computerMove;//create return statement to get the value out of the function
}