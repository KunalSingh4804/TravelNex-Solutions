<?php

declare(strict_types=1);

function envValue(string $key, string $default): string
{
    $value = getenv($key);
    if ($value === false || trim($value) === '') {
        return $default;
    }

    return $value;
}

return [
    'jwt_secret' => envValue('TRAVELNEX_JWT_SECRET', 'change-me-in-env-travelnex-secret'),
    'jwt_issuer' => envValue('TRAVELNEX_JWT_ISSUER', 'travelnex-ai'),
    'jwt_ttl' => (int)envValue('TRAVELNEX_JWT_TTL', (string)(60 * 60 * 6)),
    'cors_allowed_origin' => envValue('TRAVELNEX_CORS_ORIGIN', '*'),
    'db_host' => envValue('TRAVELNEX_DB_HOST', '127.0.0.1'),
    'db_port' => (int)envValue('TRAVELNEX_DB_PORT', '3306'),
    'db_name' => envValue('TRAVELNEX_DB_NAME', 'tour'),
    'db_user' => envValue('TRAVELNEX_DB_USER', 'root'),
    'db_password' => envValue('TRAVELNEX_DB_PASSWORD', ''),
];
