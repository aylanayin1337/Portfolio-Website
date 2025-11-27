<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Loop 8</title>
</head>
<body>
	<h1>Loop 8</h1>
	<h3>An upside down triangle of hearts &hearts;</h3>
	<p>
	<?php
	for($row=1;$row<=20;$row++){
		for($col=1;$col<=21-$row;$col++){
			echo "&hearts;";
		}
		echo "<br>";
	}
	
	?>
	</p>

</body>
</html>