<?php
$HOSTNAME = "sql305.infinityfree.com";
$USERNAME = "if0_39814963";
$PASSWORD = "kBHQPQlQTo";
$BDNAME = "if0_39814963_serviciosMecatronicos";

$conectar = mysql_connect($HOSTNAME,$USERNAME,$PASSWORD,$BDNAME);
if(!$conectar){
    echo "ERRIR AL CONECTAR LA BASE DE DATOS";
}else{
    echo "CONEXIÓN EXITOSA A LA BASE DE DATOS"
}


?>