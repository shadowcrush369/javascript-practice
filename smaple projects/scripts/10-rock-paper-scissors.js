 //add score 
 const score = {
  wins : 0,
  lose : 0,
  Tie : 0
}

updateScoreElement();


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

  //update scote element using DOM
  function updateScoreElement() {
  document.querySelector('.js-Score').innerHTML = `you
<img src="images/${playerMove}-emoji.png" class="move-icon">
<img src="images/${computerMove}-emoji.png" class="move-icon">
computer`;
}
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