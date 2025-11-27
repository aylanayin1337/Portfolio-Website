function checkAge(){
	var Fname = document.getElementById('Fname').value;

	var Age = document.getElementById('Age').value;

	var years = 18 - Age;
	if(Age >= 18){
		document.getElementById('reply').innerHTML = Fname + " Please Vote";
	}else if (Age < 18){
		document.getElementById('reply').innerHTML = Fname + " please come back in " + years + " years and vote";
	}
}//End of checkAge
