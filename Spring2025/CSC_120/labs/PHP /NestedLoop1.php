<?php
echo "Prints a 5x5 square of * <br>";
$num = 5;
for($row=1;$row<$num;$row++){
	for($col=1;$col<=num;$col++){
		echo "*";
	}//End of inner loop
	echo "<br>";
}//End of outer loop
?>