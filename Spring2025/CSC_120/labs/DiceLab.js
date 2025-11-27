function rollDice(){
	var d1 = Math.round(Math.random() * 5) + 1
	var d2 = Math.round(Math.random() * 5) + 1
	var d3 = Math.round(Math.random() * 5) + 1
	var d4 = Math.round(Math.random() * 5) + 1
	var d5 = Math.round(Math.random() * 5) + 1
	var d6 = Math.round(Math.random() * 5) + 1
	// Dice one
	if(d1 == 1){
		document.getElementById('die1').src = '1.gif';
	}else if(d1 == 2){
		document.getElementById('die1').src = '2.gif';
	}else if(d1 == 3){
		document.getElementById('die1').src = '3.gif';
	}else if(d1 == 4){
		document.getElementById('die1').src = '4.gif';
	}else if(d1 == 5){
		document.getElementById('die1').src = '5.gif';
	}else if(d1 == 6){
		document.getElementById('die1').src = '6.gif';
	}// End of Die1
	
	 if (d2 == 1) {
        document.getElementById('die2').src = '1.gif';
    } else if (d2 == 2) {
        document.getElementById('die2').src = '2.gif';
    } else if (d2 == 3) {
        document.getElementById('die2').src = '3.gif';
    } else if (d2 == 4) {
        document.getElementById('die2').src = '4.gif';
    } else if (d2 == 5) {
        document.getElementById('die2').src = '5.gif';
    } else if (d2 == 6) {
        document.getElementById('die2').src = '6.gif';
    }

    if (d3 == 1) {
        document.getElementById('die3').src = '1.gif';
    } else if (d3 == 2) {
        document.getElementById('die3').src = '2.gif';
    } else if (d3 == 3) {
        document.getElementById('die3').src = '3.gif';
    } else if (d3 == 4) {
        document.getElementById('die3').src = '4.gif';
    } else if (d3 == 5) {
        document.getElementById('die3').src = '5.gif';
    } else if (d3 == 6) {
        document.getElementById('die3').src = '6.gif';
    }

    if (d4 == 1) {
        document.getElementById('die4').src = '1.gif';
    } else if (d4 == 2) {
        document.getElementById('die4').src = '2.gif';
    } else if (d4 == 3) {
        document.getElementById('die4').src = '3.gif';
    } else if (d4 == 4) {
        document.getElementById('die4').src = '4.gif';
    } else if (d4 == 5) {
        document.getElementById('die4').src = '5.gif';
    } else if (d4 == 6) {
        document.getElementById('die4').src = '6.gif';
    }


    if (d5 == 1) {
        document.getElementById('die5').src = '1.gif';
    } else if (d5 == 2) {
        document.getElementById('die5').src = '2.gif';
    } else if (d5 == 3) {
        document.getElementById('die5').src = '3.gif';
    } else if (d5 == 4) {
        document.getElementById('die5').src = '4.gif';
    } else if (d5 == 5) {
        document.getElementById('die5').src = '5.gif';
    } else if (d5 == 6) {
        document.getElementById('die5').src = '6.gif';
    }

    if (d6 == 1) {
        document.getElementById('die6').src = '1.gif';
    } else if (d6 == 2) {
        document.getElementById('die6').src = '2.gif';
    } else if (d6 == 3) {
        document.getElementById('die6').src = '3.gif';
    } else if (d6 == 4) {
        document.getElementById('die6').src = '4.gif';
    } else if (d6 == 5) {
        document.getElementById('die6').src = '5.gif';
    } else if (d6 == 6) {
        document.getElementById('die6').src = '6.gif';
    }

	setTimeout(resetDice, 5000)
}// end of Roll Dice

function resetDice(){
	document.getElementById('die1').src = 'dice.gif'
	document.getElementById('die2').src = 'dice.gif'
	document.getElementById('die3').src = 'dice.gif'
	document.getElementById('die4').src = 'dice.gif'
	document.getElementById('die5').src = 'dice.gif'
	document.getElementById('die6').src = 'dice.gif'
}