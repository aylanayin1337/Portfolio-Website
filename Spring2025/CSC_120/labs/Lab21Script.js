var secretNumber = Math.round(Math.random() * 500) + 1;
var numOfGuesses = 0;

function NoFunction(){
	document.getElementById('ugh').style.display="block";
	document.getElementById('bYes').style.display="none";
	document.getElementById('bNo').style.display="none";
	document.getElementById('YesOrNo').innerHTML = "You Stink!"
}
function YesFunction(){
	document.getElementById('gameBoard').style.display="block"
	document.getElementById('QuestionBoard').style.display="none"
}
function gCount(){
	var x = "";
	if(numOfGuesses >= 1){
		x = " , ";
	}else{
		x = "";
	}
	return x;
}
var addComma = gCount();
function inputGuess(){
	var uGuess = document.getElementById('uGuess').value;
	var ha = commenter()
	var addComma = gCount();
	numOfGuesses +=1;
	document.getElementById('NGuesses').style.display = "block";
	document.getElementById('listOfGuesses').style.display = "block";
	document.getElementById('listOfGuesses').innerHTML += addComma;
	document.getElementById('listOfGuesses').innerHTML += uGuess;
	document.getElementById('NGuesses').innerHTML = "You have guessed " + numOfGuesses + " times";
	if(uGuess==secretNumber){
		document.getElementById('reply').innerHTML = "You guessed the right answer of " + secretNumber + " in " + numOfGuesses + " guesses";
		document.getElementById('winner').style.display = "block";
		document.getElementById('uGuess').value = "";
		document.getElementById('uGuess').focus();
	}
	else if(uGuess<secretNumber){
		//You guessed too low
		var ha = commenter();
		document.getElementById('reply').innerHTML = ha + " You guessed too low";
		document.getElementById('uGuess').value = "";
		document.getElementById('uGuess').focus();
	}
	else if(uGuess>secretNumber){
		//You guessed too high
		var ha = commenter();
		document.getElementById('reply').innerHTML = ha + " You guessed too high";
		document.getElementById('uGuess').value = "";
		document.getElementById('uGuess').focus();
	}
}
function commenter(){
	var comment = "";
	var x = Math.round(Math.random() * 4) + 1;
	switch(x){
		case 1:
			comment = "Try another one!";
			break;
		case 2:
			comment = "Almost!";
			break;
		case 3:
			comment = "Nice try!";
			break;
		case 4:
			comment = "It's almost there!";
			break;
		default:
			comment = 'UGH! ';
	}
	return comment;
}