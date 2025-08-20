<?php get_header(); ?>

<div id="app" class="app">
    <aside id="sidebar" class="sidebar">
        <div class="sidebar-header">목차</div>
        <nav id="nav" class="nav"></nav>
    </aside>
    <main id="content" class="content" tabindex="-1">
        <article id="post">
            <?php while (have_posts()) : the_post(); ?>
                <?php
                $series_id = get_post_meta(get_the_ID(), '_series_id', true);
                $series = get_post($series_id);
                $series_title = $series ? $series->post_title : '';
                
                // 다음 챕터 찾기
                $next_chapter = get_posts(array(
                    'post_type' => 'chapter',
                    'meta_key' => '_series_id',
                    'meta_value' => $series_id,
                    'orderby' => 'menu_order',
                    'order' => 'ASC',
                    'meta_query' => array(
                        array(
                            'key' => 'menu_order',
                            'value' => get_post_field('menu_order'),
                            'compare' => '>'
                        )
                    ),
                    'numberposts' => 1
                ));
                ?>
                
                <h1><?php echo $series_title; ?> - <?php the_title(); ?></h1>
                <div class="meta">게시일: <?php echo get_the_date(); ?></div>
                <div class="body"><?php the_content(); ?></div>
                
                <?php if (!empty($next_chapter)) : ?>
                    <div class="next-link">
                        <a href="<?php echo get_permalink($next_chapter[0]->ID); ?>" title="다음 회로 이동">다음 회 →</a>
                    </div>
                <?php endif; ?>
            <?php endwhile; ?>
        </article>
    </main>
</div>

<button id="floatingTocBtn" class="floating-btn" title="목차 보이기" aria-label="목차 보이기">목차</button>

<?php get_footer(); ?>
