window.onload = function(){
	document.theForm.fName.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your First Name";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.fName.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
	document.theForm.lName.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your Last Name";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.lName.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
	document.theForm.eMail.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your Email address";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.eMail.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
	document.theForm.address.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your address";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.address.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
	document.theForm.myState.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your state";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.myState.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
	document.theForm.myPassword.onfocus=function(){
		document.getElementById('hints').innerHTML = "Please enter your password";
		document.getElementById('hints').style.backgroundColor = "darkred";
	}
	document.theForm.myPassword.onblur=function(){
		document.getElementById('hints').innerHTML = "&nbsp;";
		document.getElementById('hints').style.backgroundColor = "#E7E8D1";
	}
}