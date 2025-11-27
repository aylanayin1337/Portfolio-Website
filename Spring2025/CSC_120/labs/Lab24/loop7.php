<?php
	echo "Print a 90 degree triangle of @<br>";
	for($row = 1;$row <= 5;$row++){
		for($col = 1;$col<=$row;$col++){
			echo "@";
		}
		echo "<br>";
	}
?>