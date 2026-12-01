
var randomNumber1;
randomNumber1 = Math.floor(Math.random()*6)+1;

var randomImage = "dice"+randomNumber1+".png";

var randomImageSource= "images/"+randomImage;

//set the image to random image 
var image1 = document.querySelectorAll("img")[0]; // used All to get both the images so I use it later.

image1.setAttribute("src", randomImageSource);

//set the second image to random

var randomNumber2;
randomNumber2 = Math.floor(Math.random()*6)+1;

var randomImage = "dice"+randomNumber2+".png";

var randomImageSource= "images/"+randomImage;

//set the image to random image 
var image1 = document.querySelectorAll("img")[1]; // used All to get both the images so I use it later.

image1.setAttribute("src", randomImageSource);

document.querySelector(".play-button").addEventListener("click", function(){
    location.reload();
})