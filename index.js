//function to randomly set image
function setImage(images) {
  var randomNumber;
  randomNumber = Math.floor(Math.random() * 6) + 1;
  var randomImage = "dice" + randomNumber + ".png";
  var randomImageSource = "images/" + randomImage;
  var image = document.querySelectorAll("img")[images];
  image.setAttribute("src", randomImageSource);
  return randomNumber;
}

function whoWon(difference){
    switch(difference){
        case 0:
            return "Draw!, No one won.";
        case -1:
            return "Player 2 have Won!";
        case 1:
            return "Player 1 have Won!";
        default:
            return "Try again!";
    }
}
document.querySelector(".play-button").addEventListener("click", function () {
  //set image 1

  var player1 = setImage(0);

  //set image 2

  var player2 = setImage(1);
  var score;
  if(player1>player2){
    score = 1;
  }
  else if(player1<player2){
    score = -1;

  }
  else{
    score =0;
  }
  
  var game = whoWon(score);
  document.querySelector("h1").innerHTML = game;

});

document.querySelector(".resume-button").addEventListener("click", function(){
    location.reload();
})
