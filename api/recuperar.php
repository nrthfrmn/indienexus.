<?php
require __DIR__ . '/conexion.php';

$datos   = leerDatos();
$usuario = trim((string)($datos['usuario'] ?? ''));
$nueva   = (string)($datos['nueva_clave'] ?? '');

if ($usuario === '' || strlen($nueva) < 6) {
    responder(['ok' => false, 'error' => 'Ingresa tu usuario y una nueva contraseña de al menos 6 caracteres.'], 400);
}

$pdo = conectar();

// Verificar si el usuario existe
$st = $pdo->prepare('SELECT id FROM usuarios WHERE username = ? LIMIT 1');
$st->execute([$usuario]);
$fila = $st->fetch();

if (!$fila) {
    responder(['ok' => false, 'error' => 'El usuario no existe en el sistema.'], 404);
}

// Actualizar la contraseña con un nuevo hash seguro
$hash = password_hash($nueva, PASSWORD_DEFAULT);
$update = $pdo->prepare('UPDATE usuarios SET password_hash = ? WHERE id = ?');
$update->execute([$hash, (int)$fila['id']]);

responder(['ok' => true, 'mensaje' => 'Contraseña actualizada exitosamente. Ya puedes iniciar sesión.']);