<?php
declare(strict_types=1);

namespace Akademi;

use InvalidArgumentException;

final class Status
{
    public static function lookup(string $service): array
    {
        return match ($service) {
            'booking', 'catalog' => ['service' => $service, 'ready' => true],
            default => throw new InvalidArgumentException('layanan tidak terdaftar'),
        };
    }
}
