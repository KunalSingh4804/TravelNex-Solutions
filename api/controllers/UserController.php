<?php

declare(strict_types=1);

final class UserController
{
    public static function profile(array $config, array $tokenPayload): void
    {
        Response::success([
            'profile' => UserRepository::profileFromToken($config, $tokenPayload),
        ]);
    }

    public static function dashboard(array $config, array $tokenPayload): void
    {
        $profile = UserRepository::profileFromToken($config, $tokenPayload);

        Response::success([
            'profile' => $profile,
            'savedTrips' => ['Goa Weekend Escape', 'Kerala Backwater Circuit'],
            'wishlist' => ['Leh Ladakh Explorer', 'Sikkim Mountain Trail'],
            'travelHistory' => ['Delhi Cultural Sprint - Completed', 'Jaipur Royal Route - Completed'],
            'upcomingTrips' => ['Manali Snow Escape - 18 Aug 2026', 'Darjeeling Scenic Loop - 12 Oct 2026'],
            'notifications' => ['Price drop alert for Goa package', 'Booking confirmation sent for Manali'],
            'travelCalendar' => ['2026-08-18: Manali', '2026-10-12: Darjeeling'],
            'bookingHistory' => ['BK-10291 | Delhi | Paid', 'BK-11477 | Jaipur | Paid'],
            'settings' => [
                'darkMode' => true,
                'emailAlerts' => true,
                'preferredCurrency' => 'INR',
            ],
        ]);
    }

    public static function settingsUpdate(): void
    {
        $raw = file_get_contents('php://input') ?: '{}';
        $payload = json_decode($raw, true);

        if (!is_array($payload)) {
            Response::error('Invalid settings payload.', 422);
        }

        Response::success([
            'settings' => $payload,
        ], 'Settings updated (mock response).');
    }
}
