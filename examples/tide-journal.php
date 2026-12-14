<?php
/**
 * Template part for a WordPress coastal journal.
 *
 * @var array{heading?: string, limit?: int} $args
 */

declare(strict_types=1);

$heading = $args['heading'] ?? __('Notes from the shore', 'tide-journal');
$journal = new WP_Query([
    'post_type'      => 'post',
    'posts_per_page' => max(1, (int) ($args['limit'] ?? 3)),
    'no_found_rows'  => true,
]);

function tide_journal_label(int $count): string
{
    return sprintf(_n('%d entry', '%d entries', $count, 'tide-journal'), $count);
}
?>

<section class="tide-journal" aria-labelledby="tide-title">
    <header class="tide-journal__header">
        <h2 id="tide-title"><?= esc_html($heading); ?></h2>
        <span><?= esc_html(tide_journal_label($journal->post_count)); ?></span>
    </header>

    <?php if ($journal->have_posts()) : ?>
        <ul class="tide-journal__entries">
            <?php while ($journal->have_posts()) : $journal->the_post(); ?>
                <li>
                    <a href="<?= esc_url(get_permalink()); ?>">
                        <?= esc_html(get_the_title()); ?>
                    </a>
                </li>
            <?php endwhile; ?>
        </ul>
    <?php else : ?>
        <p><?= esc_html__('New entries are on the way.', 'tide-journal'); ?></p>
    <?php endif; ?>
</section>

<?php wp_reset_postdata(); ?>
