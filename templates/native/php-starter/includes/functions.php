<?php
declare(strict_types=1);

enum EnvironmentMode: string
{
    case Runtime = 'runtime';
    case Extensions = 'extensions';

    public function summary(): string
    {
        return match ($this) {
            self::Runtime => 'Executed server-side by PHP 8.3.37 compiled to WebAssembly inside a sandboxed browser worker.',
            self::Extensions => 'PDO SQLite, JSON, Mbstring, and OpenSSL/Zlib streams are active inside the worker virtual filesystem.',
        };
    }
}

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** @return array<string, string> */
function collect_php_diagnostics(): array
{
    return [
        'PHP Version' => PHP_VERSION,
        'SAPI' => PHP_SAPI,
        'OS / Arch' => PHP_OS_FAMILY,
        'SQLite PDO' => extension_loaded('pdo_sqlite') ? 'Enabled' : 'Unavailable',
        'Server Time (UTC)' => gmdate('Y-m-d H:i:s'),
    ];
}
