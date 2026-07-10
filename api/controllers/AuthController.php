<?php

declare(strict_types=1);

final class AuthController
{
    public static function login(array $config): void
    {
        $body = self::readBody();
        $email = trim((string)($body['email'] ?? ''));
        $password = trim((string)($body['password'] ?? ''));

        if ($email === '' || $password === '') {
            Response::error('Email and password are required.', 422);
        }

        $user = UserRepository::findByEmail($config, $email);
        if (!$user || !password_verify($password, (string)$user['password_hash'])) {
            Response::error('Invalid credentials.', 401);
        }

        $token = JWTService::encode(
            [
                'sub' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'role' => 'user',
            ],
            $config['jwt_secret'],
            $config['jwt_ttl'],
            $config['jwt_issuer']
        );

        Response::success([
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
            ],
        ], 'Login successful');
    }

    public static function register(array $config): void
    {
        $body = self::readBody();
        $name = trim((string)($body['name'] ?? ''));
        $email = trim((string)($body['email'] ?? ''));
        $password = trim((string)($body['password'] ?? ''));

        if ($name === '' || $email === '' || $password === '') {
            Response::error('Name, email, and password are required.', 422);
        }

        if (UserRepository::findByEmail($config, $email)) {
            Response::error('Account with this email already exists.', 409);
        }

        if (strlen($password) < 8) {
            Response::error('Password must be at least 8 characters long.', 422);
        }

        $passwordHash = password_hash($password, PASSWORD_DEFAULT);
        if (!$passwordHash) {
            Response::error('Unable to secure password.', 500);
        }

        $user = UserRepository::create($config, $name, $email, $passwordHash);

        $token = JWTService::encode(
            [
                'sub' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'role' => 'user',
            ],
            $config['jwt_secret'],
            $config['jwt_ttl'],
            $config['jwt_issuer']
        );

        Response::success([
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
            ],
        ], 'Registration successful', 201);
    }

    public static function forgotPassword(): void
    {
        $body = self::readBody();
        $email = trim((string)($body['email'] ?? ''));

        if ($email === '') {
            Response::error('Email is required.', 422);
        }

        Response::success([
            'resetToken' => 'mock-reset-token-' . md5($email),
        ], 'Password reset link generated (mock response).');
    }

    private static function readBody(): array
    {
        $raw = file_get_contents('php://input') ?: '{}';
        $parsed = json_decode($raw, true);
        return is_array($parsed) ? $parsed : [];
    }
}
