<?php
/**
 * Main template for GB Starter Theme running in WordPress Playground.
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
  <main class="wp-shell">
    <header class="wp-header">
      <h1><?php bloginfo('name'); ?></h1>
      <p><?php bloginfo('description'); ?></p>
      <nav class="wp-nav">
        <a href="/">Home</a>
        <a href="/wp-login.php">WP Login (admin / password)</a>
        <a href="/wp-admin/">WP Admin</a>
        <a href="/?rest_route=/gb/v1/info">Plugin REST Endpoint</a>
      </nav>
    </header>

    <?php echo do_shortcode('[gb_status]'); ?>

    <?php if (have_posts()) : ?>
      <?php while (have_posts()) : the_post(); ?>
        <article class="wp-card">
          <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
          <div><?php the_content(); ?></div>
        </article>
      <?php endwhile; ?>
    <?php else : ?>
      <section class="wp-card">
        <p>No published posts found yet.</p>
      </section>
    <?php endif; ?>
  </main>
  <?php wp_footer(); ?>
</body>
</html>
