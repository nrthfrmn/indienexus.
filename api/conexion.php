<?php
const DB_HOST = 'localhost';
const DB_NAME = 'indienexus';
const DB_USER = 'root';
const DB_PASS = '';

header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function responder(array $datos, int $codigo = 200): void {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

function leerDatos(): array {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        responder(['ok' => false, 'error' => 'Método no permitido.'], 405);
    }
    $datos = json_decode(file_get_contents('php://input'), true);
    if (!is_array($datos)) {
        responder(['ok' => false, 'error' => 'Datos inválidos.'], 400);
    }
    return $datos;
}

function conectar(): PDO {
    try {
        return new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
            DB_USER, DB_PASS,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
        );
    } catch (PDOException $e) {
        responder(['ok' => false, 'error' => 'No se pudo conectar a la base de datos. ¿Está MySQL encendido y ya ejecutaste el SQL en phpMyAdmin?'], 500);
    }
}

function registrarAcceso(PDO $pdo, int $usuarioId, string $username): void {
    $st = $pdo->prepare('INSERT INTO accesos (usuario_id, username) VALUES (?, ?)');
    $st->execute([$usuarioId, $username]);
}