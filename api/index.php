<?php

declare(strict_types=1);

$config = require __DIR__ . '/config.php';

header('Access-Control-Allow-Origin: ' . $config['cors_allowed_origin']);
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require __DIR__ . '/core/Response.php';
require __DIR__ . '/core/JWTService.php';
require __DIR__ . '/core/Database.php';
require __DIR__ . '/middleware/AuthMiddleware.php';
require __DIR__ . '/services/UserRepository.php';
require __DIR__ . '/controllers/AuthController.php';
require __DIR__ . '/controllers/UserController.php';

UserRepository::bootstrap($config);

$route = trim((string)($_GET['route'] ?? ''), '/');
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

if ($route === 'auth/login' && $method === 'POST') {
    AuthController::login($config);
}

if ($route === 'auth/register' && $method === 'POST') {
    AuthController::register($config);
}

if ($route === 'auth/forgot-password' && $method === 'POST') {
    AuthController::forgotPassword();
}

if ($route === 'user/profile' && $method === 'GET') {
    $tokenPayload = AuthMiddleware::userOrFail($config);
    UserController::profile($config, $tokenPayload);
}

if ($route === 'user/dashboard' && $method === 'GET') {
    $tokenPayload = AuthMiddleware::userOrFail($config);
    UserController::dashboard($config, $tokenPayload);
}

if ($route === 'user/settings' && $method === 'PUT') {
    AuthMiddleware::userOrFail($config);
    UserController::settingsUpdate();
}

Response::error('Route not found.', 404);
