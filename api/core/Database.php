<?php

declare(strict_types=1);

final class Database
{
    private static ?mysqli $connection = null;

    public static function connection(array $config): mysqli
    {
        if (self::$connection instanceof mysqli) {
            return self::$connection;
        }

        $connection = @new mysqli(
            $config['db_host'],
            $config['db_user'],
            $config['db_password'],
            $config['db_name'],
            (int)$config['db_port']
        );

        if ($connection->connect_errno) {
            Response::error('Database connection failed: ' . $connection->connect_error, 500);
        }

        $connection->set_charset('utf8mb4');
        self::$connection = $connection;

        return self::$connection;
    }

    public static function ensureUsersTable(array $config): void
    {
        $db = self::connection($config);
        $sql = "
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(120) NOT NULL,
                email VARCHAR(190) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        ";

        if (!$db->query($sql)) {
            Response::error('Unable to prepare users table.', 500);
        }
    }
}
