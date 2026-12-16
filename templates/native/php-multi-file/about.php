<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/layout.php';
require_once __DIR__ . '/includes/storage.php';

$notesCount = count(list_notes());
render_layout_start('Runtime Info - PHP Multi-File');
?>
<section class="panel">
  <h2>PHP WebAssembly Architecture</h2>
  <p class="muted">
    This multi-file application routes requests through PHP 8.3 inside an isolated Web Worker using an in-memory virtual filesystem and PDO SQLite.
  </p>
  <dl class="facts">
    <div><dt>PHP Version</dt><dd><?= esc(PHP_VERSION) ?></dd></div>
    <div><dt>SQLite Extension</dt><dd><?= extension_loaded('pdo_sqlite') ? 'Active' : 'Missing' ?></dd></div>
    <div><dt>Stored Notes</dt><dd><?= $notesCount ?></dd></div>
    <div><dt>Document Root</dt><dd><?= esc((string) ($_SERVER['DOCUMENT_ROOT'] ?? '/www')) ?></dd></div>
  </dl>
  <p><a href="/index.php">Return to Issue Tracker</a></p>
</section>
<?php
render_layout_end();
