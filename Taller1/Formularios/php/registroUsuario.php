<?php

require_once 'conexion.php ';
$NOMBRE = $_REQUEST[Nombres]
$APELLIDOS = $_REQUEST[Apellidos]
$DOCUMENTO = $_REQUEST[Documento]
$NDOCUMENTO = $_REQUEST[Ndocumento]
$EMAIL = $_REQUEST[Email]
$CIUDAD = $_REQUEST[Ciudad]
$DIRECCION = $_REQUEST[Direccion]
$CELULAR = $_REQUEST[Celular]
$USUARIO = $_REQUEST[Usuario]
$PASSWORD1 = $_REQUEST[Password1]
$PASSWORD2 = $_REQUEST[Password2]


$insertar1 = "INSERT INTO `CLIENTE`(`id_cliente`, `nombre`, `direccion`, `telefono`, `ciudad`) 
VALUES ([value-1],[value-2],[value-3],[value-4],[value-5])";

$resultado = mysqli_query($conectar, $insertar1);
if(!$resultado){

    echo '<script>
    alert("REGISTRO NO COMPLETADO"):
    window.history.go(-1);</script>';
}else{

    echo '<script>
    alert("CLIENTE REGISTRADO CORRECTAMENTE"):
    window.history.go(-1);</script>';
}

mysqli_close($conectar);
 
?>