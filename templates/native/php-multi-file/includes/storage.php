<?php
declare(strict_types=1);

function open_storage(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dir = '/tmp/php-multi-file';
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }

    $pdo = new PDO('sqlite:' . $dir . '/notes.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            priority TEXT NOT NULL DEFAULT "normal",
            created_at TEXT NOT NULL
        )'
    );

    $existing = (int) $pdo->query('SELECT COUNT(*) FROM notes')->fetchColumn();
    if ($existing === 0) {
        $stmt = $pdo->prepare('INSERT INTO notes (title, priority, created_at) VALUES (?, ?, ?)');
        $stmt->execute(['Verify POST form handling in PHP WASM', 'high', gmdate('Y-m-d H:i:s')]);
        $stmt->execute(['Inspect SQLite PDO table rows', 'normal', gmdate('Y-m-d H:i:s')]);
    }

    return $pdo;
}

/** @return array<int, array<string, mixed>> */
function list_notes(string $query = ''): array
{
    $pdo = open_storage();
    if ($query !== '') {
        $stmt = $pdo->prepare('SELECT id, title, priority, created_at FROM notes WHERE title LIKE ? ORDER BY id DESC');
        $stmt->execute(['%' . $query . '%']);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    return $pdo->query('SELECT id, title, priority, created_at FROM notes ORDER BY id DESC')->fetchAll(PDO::FETCH_ASSOC);
}

function create_note(string $title, string $priority): void
{
    $pdo = open_storage();
    $stmt = $pdo->prepare('INSERT INTO notes (title, priority, created_at) VALUES (?, ?, ?)');
    $stmt->execute([$title, $priority, gmdate('Y-m-d H:i:s')]);
}

function delete_note(int $id): void
{
    $pdo = open_storage();
    $stmt = $pdo->prepare('DELETE FROM notes WHERE id = ?');
    $stmt->execute([$id]);
}
