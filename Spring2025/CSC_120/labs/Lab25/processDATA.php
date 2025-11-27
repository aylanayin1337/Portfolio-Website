<?php
	if($_GET){
		echo 'Get Input from Lab 25 form www.index.com<br>';
		echo $_GET['fName']."<br>";
		echo $_GET['lName']."<br>";
		echo $_GET['myEmail']."<br>";
		echo $_GET['myCity']."<br>";
	}elseif ($_POST){
		echo 'This is a POST Input for Lab 25<br>';
		echo $_POST['fName']."<br>";
		echo $_POST['lName']."<br>";
		echo $_POST['myEmail']."<br>";
		echo $_POST['myCity']."<br>";
	}
?>