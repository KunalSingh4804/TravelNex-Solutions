<?php

declare(strict_types=1);

final class AuthMiddleware
{
    public static function userOrFail(array $config): array
    {
        $authorization = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

        if (!preg_match('/Bearer\s+(.*)$/i', $authorization, $matches)) {
            Response::error('Unauthorized. Missing bearer token.', 401);
        }

        $token = trim($matches[1]);
        $payload = JWTService::decode($token, $config['jwt_secret'], $config['jwt_issuer']);

        if (!$payload) {
            Response::error('Unauthorized. Invalid or expired token.', 401);
        }

        return $payload;
    }
}
