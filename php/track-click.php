


<?php
$file = 'click-count.txt';

// Read current count
$count = (file_exists($file)) ? (int)file_get_contents($file) : 0;

// Increment and save
$count++;
file_put_contents($file, $count);

// Optionally redirect or echo something
echo "Thank you!";
?>
