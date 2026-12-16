<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/layout.php';
require_once __DIR__ . '/includes/storage.php';

$query = trim((string) ($_GET['q'] ?? ''));
$status = (string) ($_GET['status'] ?? '');
$notes = list_notes($query);

render_layout_start('Issue Tracker - PHP Multi-File');
?>
<?php if ($status === 'created'): ?>
  <div class="notice ok">Note saved to worker SQLite database.</div>
<?php elseif ($status === 'deleted'): ?>
  <div class="notice">Note deleted from SQLite database.</div>
<?php elseif ($status === 'invalid'): ?>
  <div class="notice err">Please provide a valid title before submitting.</div>
<?php endif; ?>

<section class="panel">
  <h2>Create Note (POST /submit.php)</h2>
  <form method="POST" action="/submit.php" class="stack">
    <input type="hidden" name="action" value="create" />
    <div class="row">
      <label class="grow">
        <span>Title</span>
        <input type="text" name="title" placeholder="Implement auth rate limiter" required />
      </label>
      <label>
        <span>Priority</span>
        <input type="text" name="priority" value="normal" placeholder="low, normal, high" />
      </label>
    </div>
    <button type="submit">Save via PHP POST</button>
  </form>
</section>

<section class="panel">
  <div class="bar">
    <h2>Saved Notes (<?= count($notes) ?>)</h2>
    <form method="GET" action="/index.php" class="row">
      <input type="text" name="q" value="<?= esc($query) ?>" placeholder="Filter notes..." />
      <button type="submit" class="secondary">Filter</button>
    </form>
  </div>

  <?php if (count($notes) === 0): ?>
    <p class="muted">No matching notes in SQLite storage.</p>
  <?php else: ?>
    <ul class="list">
      <?php foreach ($notes as $note): ?>
        <li class="item">
          <div>
            <strong><?= esc((string) $note['title']) ?></strong>
            <span class="tag"><?= esc((string) $note['priority']) ?></span>
            <small><?= esc((string) $note['created_at']) ?></small>
          </div>
          <form method="POST" action="/submit.php">
            <input type="hidden" name="action" value="delete" />
            <input type="hidden" name="id" value="<?= (int) $note['id'] ?>" />
            <button type="submit" class="secondary">Remove</button>
          </form>
        </li>
      <?php endforeach; ?>
    </ul>
  <?php endif; ?>
</section>
<?php
render_layout_end();
