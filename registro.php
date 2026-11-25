<?php
require __DIR__ . '/conexion.php';

$datos   = leerDatos();
$usuario = trim((string)($datos['usuario'] ?? ''));
$clave   = (string)($datos['clave'] ?? '');

if (mb_strlen($usuario) < 3 || mb_strlen($usuario) > 24) {
    responder(['ok' => false, 'error' => 'El usuario debe tener entre 3 y 24 caracteres.'], 400);
}
if (strlen($clave) < 6) {
    responder(['ok' => false, 'error' => 'La contraseña debe tener al menos 6 caracteres.'], 400);
}

$pdo = conectar();

try {
    $hash = password_hash($clave, PASSWORD_DEFAULT);
    $st = $pdo->prepare('INSERT INTO usuarios (username, password_hash) VALUES (?, ?)');
    $st->execute([$usuario, $hash]);
    $id = (int)$pdo->lastInsertId();
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {
        responder(['ok' => false, 'error' => 'Ese usuario ya existe. Prueba con otro o inicia sesión.'], 409);
    }
    responder(['ok' => false, 'error' => 'Error al crear la cuenta.'], 500);
}

registrarAcceso($pdo, $id, $usuario);

session_regenerate_id(true);
$_SESSION['usuario_id'] = $id;
$_SESSION['username']   = $usuario;

responder(['ok' => true, 'nombre' => $usuario]);