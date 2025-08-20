<?php
// WordPress 테마 기본 설정
function series_blog_setup() {
    // 테마 지원 기능
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    // 메뉴 등록
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'series-blog'),
    ));
}
add_action('after_setup_theme', 'series_blog_setup');

// 스타일시트와 스크립트 등록
function series_blog_scripts() {
    wp_enqueue_style('series-blog-style', get_stylesheet_uri());
    wp_enqueue_script('series-blog-script', get_template_directory_uri() . '/app.js', array(), '1.0.0', true);
    
    // 시리즈 데이터를 JavaScript로 전달
    $series_data = get_series_data();
    wp_localize_script('series-blog-script', 'seriesData', $series_data);
}
add_action('wp_enqueue_scripts', 'series_blog_scripts');

// 커스텀 포스트 타입: 시리즈
function create_series_post_type() {
    register_post_type('series',
        array(
            'labels' => array(
                'name' => __('시리즈'),
                'singular_name' => __('시리즈')
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'excerpt'),
            'menu_icon' => 'dashicons-book-alt',
        )
    );
}
add_action('init', 'create_series_post_type');

// 커스텀 포스트 타입: 챕터
function create_chapter_post_type() {
    register_post_type('chapter',
        array(
            'labels' => array(
                'name' => __('챕터'),
                'singular_name' => __('챕터')
            ),
            'public' => true,
            'has_archive' => false,
            'supports' => array('title', 'editor', 'excerpt', 'page-attributes'),
            'menu_icon' => 'dashicons-media-document',
        )
    );
}
add_action('init', 'create_chapter_post_type');

// 커스텀 필드: 시리즈-챕터 연결
function add_series_meta_boxes() {
    add_meta_box(
        'chapter_series',
        '소속 시리즈',
        'chapter_series_callback',
        'chapter'
    );
}
add_action('add_meta_boxes', 'add_series_meta_boxes');

function chapter_series_callback($post) {
    wp_nonce_field('save_chapter_series', 'chapter_series_nonce');
    $series_id = get_post_meta($post->ID, '_series_id', true);
    $series_posts = get_posts(array('post_type' => 'series', 'numberposts' => -1));
    
    echo '<select name="series_id">';
    echo '<option value="">시리즈 선택</option>';
    foreach ($series_posts as $series) {
        $selected = selected($series_id, $series->ID, false);
        echo '<option value="' . $series->ID . '" ' . $selected . '>' . $series->post_title . '</option>';
    }
    echo '</select>';
}

function save_chapter_series($post_id) {
    if (!isset($_POST['chapter_series_nonce']) || !wp_verify_nonce($_POST['chapter_series_nonce'], 'save_chapter_series')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (isset($_POST['series_id'])) {
        update_post_meta($post_id, '_series_id', sanitize_text_field($_POST['series_id']));
    }
}
add_action('save_post', 'save_chapter_series');

// 시리즈 데이터 가져오기 (JavaScript 호환 형태)
function get_series_data() {
    $series_posts = get_posts(array(
        'post_type' => 'series',
        'numberposts' => -1,
        'orderby' => 'menu_order',
        'order' => 'ASC'
    ));
    
    $series_data = array();
    
    foreach ($series_posts as $series) {
        $chapters = get_posts(array(
            'post_type' => 'chapter',
            'meta_key' => '_series_id',
            'meta_value' => $series->ID,
            'numberposts' => -1,
            'orderby' => 'menu_order',
            'order' => 'ASC'
        ));
        
        $chapter_data = array();
        foreach ($chapters as $i => $chapter) {
            $chapter_data[] = array(
                'id' => ($i + 1),
                'title' => $chapter->post_title,
                'date' => get_the_date('Y-m-d', $chapter->ID),
                'content' => $chapter->post_content,
                'post_id' => $chapter->ID
            );
        }
        
        $series_data[] = array(
            'id' => $series->post_name,
            'title' => $series->post_title,
            'chapters' => $chapter_data,
            'post_id' => $series->ID
        );
    }
    
    return $series_data;
}

// 쇼트코드: 시리즈 네비게이터
function series_navigator_shortcode($atts) {
    $atts = shortcode_atts(array(
        'series_id' => '',
    ), $atts);
    
    ob_start();
    ?>
    <div id="series-navigator">
        <div class="sidebar-header">목차</div>
        <nav id="nav" class="nav"></nav>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode('series_navigator', 'series_navigator_shortcode');
?>
