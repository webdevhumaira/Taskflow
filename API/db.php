<?php

$conn = new mysqli ('localhost', 'root', '', 'taskflow');

if ($conn->connect_error) {
    die ("Database Connection Failed");
}

?>