<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET,POST,OPTIONS,DELETE,PUT");


ini_set('display_errors', 1);  

$pdo = new PDO('mysql:host=localhost;dbname=restapi', 'root', '74917003');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->query('SET NAMES utf8');


        $query  = 'SELECT name FROM file_table' ;
        $stmt   = $pdo->prepare($query);
        $stmt->execute();
        $results = $stmt->fetchAll();
 

  

header('Content-Type: application/json; charset=utf-8');
echo json_encode($results);
