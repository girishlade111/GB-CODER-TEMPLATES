<?php
declare(strict_types=1);

function esc(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function render_layout_start(string $title): void
{
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= esc($title) ?></title>
  <link rel="stylesheet" href="/assets/app.css" />
</head>
<body>
  <main class="shell">
    <header class="top">
      <div>
        <span class="badge">PHP <?= esc(PHP_VERSION) ?> + SQLite</span>
        <h1>Workspace Notes</h1>
      </div>
      <nav class="nav">
        <a href="/index.php">Tracker</a>
        <a href="/about.php">Runtime Info</a>
      </nav>
    </header>
<?php
}

function render_layout_end(): void
{
?>
  </main>
</body>
</html>
<?php
}
