var answer = "";

function doMath(){
	var num1 = document.getElementById('num1').value;
	var num2 = document.getElementById('num2').value;
	var mathOp = document.getElementById('mathOp').value;
	if(isNaN(num1) || isNaN(num2)){
		document.getElementById('reply').innerHTML = "You have entered a non number";
	}else if(mathOp == 'a' || mathOp == 'A'){
		addIT(num1, num2, mathOp);
	}else if(mathOp == 's' || mathOp == 'S'){
		subtractIT(num1, num2, mathOp);
	}else if(mathOp == 'm' || mathOp == 'M'){
		multiplyIT(num1, num2, mathOp);
	}else if(mathOp == 'd' || mathOp == 'D'){
		divideIT(num1, num2, mathOp);
	}
}//end of doMath

function addIT(num1, num2, mathOp){
	answer = parseInt(num1) + parseInt(num2);
	document.getElementById('reply').innerHTML = num1 + " + " + num2 + " = " + answer;
}

function subtractIT(num1, num2, mathOp){
	answer = parseInt(num1) - parseInt(num2);
	document.getElementById('reply').innerHTML = num1 + " - " + num2 + " = " + answer;

}

function multiplyIT(num1, num2, mathOp){
	answer = parseInt(num1) * parseInt(num2);
	document.getElementById('reply').innerHTML = num1 + " * " + num2 + " = " + answer;
}

function divideIT(num1, num2, mathOp){
	answer = parseInt(num1) / parseInt(num2);
	document.getElementById('reply').innerHTML = num1 + " &divide; " + num2 + " = " + answer;
}
