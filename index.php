<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<header class="topbar">
    <div class="brand">
        <a href="<?php echo home_url(); ?>"><?php bloginfo('name'); ?></a>
    </div>
    <div class="actions">
        <button id="fullscreenBtn" class="btn secondary" title="전체화면">전체화면</button>
        <button id="toggleSidebarBtn" class="btn secondary" title="목차 숨김/표시">목차</button>
    </div>
</header>

<div id="app" class="app">
    <aside id="sidebar" class="sidebar">
        <div class="sidebar-header">목차</div>
        <nav id="nav" class="nav"></nav>
    </aside>
    <main id="content" class="content" tabindex="-1">
        <article id="post">
            <?php if (have_posts()) : ?>
                <?php while (have_posts()) : the_post(); ?>
                    <h1><?php the_title(); ?></h1>
                    <div class="meta">게시일: <?php echo get_the_date(); ?></div>
                    <div class="body"><?php the_content(); ?></div>
                <?php endwhile; ?>
            <?php else : ?>
                <h1>시리즈 소설 블로그에 오신 것을 환영합니다</h1>
                <div class="meta">좌측 목차에서 읽고 싶은 시리즈와 챕터를 선택하세요.</div>
                <div class="body">
                    이곳은 여러 편의 시리즈 소설을 연재하는 블로그입니다.<br><br>
                    각 시리즈는 여러 챕터로 구성되어 있으며, 좌측 네비게이터를 통해 원하는 챕터로 바로 이동할 수 있습니다.<br><br>
                    모바일에서는 하단의 플로팅 버튼을 눌러 목차를 확인하실 수 있습니다.
                </div>
            <?php endif; ?>
        </article>
    </main>
</div>

<button id="floatingTocBtn" class="floating-btn" title="목차 보이기" aria-label="목차 보이기">목차</button>

<?php wp_footer(); ?>
</body>
</html>
