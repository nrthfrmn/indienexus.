<?php
require __DIR__ . '/conexion.php';

$datos   = leerDatos();
$usuario = trim((string)($datos['usuario'] ?? ''));
$clave   = (string)($datos['clave'] ?? '');

if ($usuario === '' || $clave === '') {
    responder(['ok' => false, 'error' => 'Escribe tu usuario y tu contraseña.'], 400);
}

$pdo = conectar();
$st = $pdo->prepare('SELECT id, username, password_hash FROM usuarios WHERE username = ? LIMIT 1');
$st->execute([$usuario]);
$fila = $st->fetch();

if (!$fila || !password_verify($clave, $fila['password_hash'])) {
    responder(['ok' => false, 'error' => 'Usuario o contraseña incorrectos.'], 401);
}

registrarAcceso($pdo, (int)$fila['id'], $fila['username']);

session_regenerate_id(true);
$_SESSION['usuario_id'] = (int)$fila['id'];
$_SESSION['username']   = $fila['username'];

responder(['ok' => true, 'nombre' => $fila['username']]);