<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/storage.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Location: /index.php', true, 302);
    exit;
}

$action = (string) ($_POST['action'] ?? 'create');

if ($action === 'delete') {
    $id = (int) ($_POST['id'] ?? 0);
    if ($id > 0) {
        delete_note($id);
    }
    header('Location: /index.php?status=deleted', true, 302);
    exit;
}

$title = trim((string) ($_POST['title'] ?? ''));
$priority = strtolower(trim((string) ($_POST['priority'] ?? 'normal')));
if (!in_array($priority, ['low', 'normal', 'high'], true)) {
    $priority = 'normal';
}

if ($title === '') {
    header('Location: /index.php?status=invalid', true, 302);
    exit;
}

create_note($title, $priority);
header('Location: /index.php?status=created', true, 302);
exit;
