<?php
	echo "Print a 90 degree triangle of $ where the base has 15$ <br>";
	for($row = 1;$row <= 15;$row++){
		for($col = 1;$col<=$row;$col++){
			echo "$";
		}
		echo "<br>";
	}
?>