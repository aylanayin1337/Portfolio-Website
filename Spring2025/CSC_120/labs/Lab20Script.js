var num1 = "";
var num2 = "";
var answer = "";
var mathOp = "";

// Number Functions
// One function
function my1Function(){
	num1 += "1";
	document.getElementById('reply').innerHTML += "1";
}

// Two function

function my2Function(){
	num1 += "2";
	document.getElementById('reply').innerHTML += "2";
}

// Three function

function my3Function(){
	num1 += "3";
	document.getElementById('reply').innerHTML += "3";
}

function my4Function(){
	num1 += "4";
	document.getElementById('reply').innerHTML += "4";
}

function my5Function(){
	num1 += "5";
	document.getElementById('reply').innerHTML += "5";
}

function my6Function(){
	num1 += "6";
	document.getElementById('reply').innerHTML += "6";
}

function my7Function(){
	num1 += "7";
	document.getElementById('reply').innerHTML += "7";
}

function my8Function(){
	num1 += "8";
	document.getElementById('reply').innerHTML += "8";
}

function my9Function(){
	num1 += "9";
	document.getElementById('reply').innerHTML += "9";
}

function my0Function(){
	num1 += "0";
	document.getElementById('reply').innerHTML += "0";
}
// Function functions

function myPlusFunction(){
	num2 =  parseInt(num1);
	num1 = "";
	mathOp = "+";
	document.getElementById('reply').innerHTML += " + ";
}

function myMinusFunction(){
	num2 = parseInt(num1);
	num1 = "";
	mathOp = "-";
	document.getElementById('reply').innerHTML += " - ";
}

function myMultiplyFunction(){
	num2 = parseInt(num1);
	num1 = "";
	mathOp = "*";
	document.getElementById('reply').innerHTML += " * ";
}

function myDivideFunction(){
	num2 = parseInt(num1);
	num1 = "";
	mathOp = '/'
	document.getElementById('reply').innerHTML += " / ";
}

// Equal Button
function myEqualsFunction(){
	document.getElementById('reply').innerHTML += " = ";
	switch(mathOp){
		case '+':
			answer = parseInt(num1) + parseInt(num2);
			document.getElementById('reply').innerHTML += answer;
			break;

		case '-':
			answer = parseInt(num2) - parseInt(num1);
			document.getElementById('reply').innerHTML += answer;
			break;

		case '*':
			answer = parseInt(num1) * parseInt(num2);
			document.getElementById('reply').innerHTML += answer;
			break;

		case '/':
			answer = parseInt(num2) / parseInt(num1);
			document.getElementById('reply').innerHTML += answer;
			break;
		}
		//end of switch
}

//Clear function
function myClearFunction(){
	num1 = "";
	num2 = "";
	answer = "";
	document.getElementById('reply').innerHTML = "";
}
