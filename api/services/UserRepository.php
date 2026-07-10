<?php

declare(strict_types=1);

final class UserRepository
{
    public static function bootstrap(array $config): void
    {
        Database::ensureUsersTable($config);
    }

    public static function findByEmail(array $config, string $email): ?array
    {
        $db = Database::connection($config);

        $statement = $db->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1');
        if (!$statement) {
            Response::error('Unable to query user by email.', 500);
        }

        $statement->bind_param('s', $email);
        $statement->execute();
        $result = $statement->get_result();
        $user = $result ? $result->fetch_assoc() : null;
        $statement->close();

        return $user ?: null;
    }

    public static function create(array $config, string $name, string $email, string $passwordHash): array
    {
        $db = Database::connection($config);

        $statement = $db->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
        if (!$statement) {
            Response::error('Unable to create user.', 500);
        }

        $statement->bind_param('sss', $name, $email, $passwordHash);
        if (!$statement->execute()) {
            $statement->close();
            Response::error('Unable to create user.', 500);
        }

        $id = (int)$db->insert_id;
        $statement->close();

        return [
            'id' => $id,
            'name' => $name,
            'email' => $email,
            'password_hash' => $passwordHash,
        ];
    }

    public static function profileFromToken(array $config, array $tokenPayload): array
    {
        $id = (int)($tokenPayload['sub'] ?? 0);
        if ($id > 0) {
            $db = Database::connection($config);
            $statement = $db->prepare('SELECT id, name, email FROM users WHERE id = ? LIMIT 1');
            if ($statement) {
                $statement->bind_param('i', $id);
                $statement->execute();
                $result = $statement->get_result();
                $user = $result ? $result->fetch_assoc() : null;
                $statement->close();

                if (is_array($user)) {
                    return [
                        'id' => (int)$user['id'],
                        'name' => $user['name'],
                        'email' => $user['email'],
                    ];
                }
            }
        }

        return [
            'id' => $tokenPayload['sub'] ?? 1,
            'name' => $tokenPayload['name'] ?? 'Demo User',
            'email' => $tokenPayload['email'] ?? 'demo@travelnex.ai',
        ];
    }
}
