<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Ternary Operator</title>
</head>
<body>
	<h1>Ternary Operator</h1>
	<p>
	<?php
	for($row=1;$row<=11;$row++){
		for($col=1;$col<=($row>5?12-$row:$row);$col++){
			echo "*";
		}
		echo "<br>";
	}
	?>
	</p>
	<p>
	$col<=($row>5?12-$row:$row)<br><hr>
		<pre>
			if($row>5){
				12=$row
			}else{
				$row
			}
		</pre>
	</p>

</body>
</html>