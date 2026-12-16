<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/functions.php';

$visitor = trim((string) ($_GET['name'] ?? 'Developer'));
$visitor = $visitor !== '' ? $visitor : 'Developer';
$mode = EnvironmentMode::tryFrom((string) ($_GET['mode'] ?? 'runtime')) ?? EnvironmentMode::Runtime;
$diagnostics = collect_php_diagnostics();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PHP 8.3 WebAssembly Starter</title>
  <link rel="stylesheet" href="/public/styles.css" />
</head>
<body>
  <main class="shell">
    <header class="hero">
      <span class="pill">PHP <?= e(PHP_VERSION) ?> WASM</span>
      <h1>Hello, <?= e($visitor) ?></h1>
      <p><?= e($mode->summary()) ?></p>
    </header>

    <section class="panel">
      <h2>Live Query Parameter Demo</h2>
      <form method="GET" action="/index.php" class="controls">
        <label>
          <span>Name</span>
          <input type="text" name="name" value="<?= e($visitor) ?>" placeholder="Enter your name" />
        </label>
        <label>
          <span>View Mode</span>
          <input type="text" name="mode" value="<?= e($mode->value) ?>" placeholder="runtime or extensions" />
        </label>
        <button type="submit">Render via PHP</button>
      </form>
    </section>

    <section class="panel">
      <h2>Runtime Environment</h2>
      <dl class="facts">
        <?php foreach ($diagnostics as $label => $value): ?>
          <div>
            <dt><?= e($label) ?></dt>
            <dd><?= e($value) ?></dd>
          </div>
        <?php endforeach; ?>
      </dl>
    </section>
  </main>
</body>
</html>
