// 워드프레스에서 전달된 데이터 사용 (없으면 기본 데이터)
function getSeriesData(){
    if (typeof window.seriesData !== 'undefined') {
        return window.seriesData;
    }
    
    // 정적 버전용 기본 데이터
    return [
        {
            id: 'sword-chronicles',
            title: '검의 연대기',
            chapters: [
                { id: '1', title: '프롤로그', date: '2025-08-01', content: `어둠이 가시기도 전, 검은 노래를 시작했다.

새벽의 찬 공기가 성벽을 타고 흘러내렸다. 경비병들은 여전히 꿈속에 머물러 있었고, 오직 한 사람만이 깨어 있었다.

레이븐은 성의 가장 높은 탑에서 동쪽 하늘을 바라보고 있었다. 그의 손에는 검은 검이 들려 있었고, 그 검날에는 이상한 문양이 새겨져 있었다.

"드디어 시작이구나." 그가 중얼거렸다.` },
                { id: '2', title: '첫 번째 검', date: '2025-08-02', content: `주인공은 마침내 첫 칼날을 잡았다.

무기고는 생각보다 훨씬 컸다. 수백 개의 검이 벽면을 따라 정렬되어 있었고, 각각은 서로 다른 이야기를 담고 있는 듯했다.

레이븐은 천천히 걸어가며 하나씩 살펴보았다. 그러다 한 검에 시선이 멈췄다. 검은 검집에 담긴 그 검은 다른 것들과 달리 묘한 기운을 풍기고 있었다.

"이것이다." 그는 확신했다.

검을 뽑는 순간, 차가운 금속의 감촉이 그의 영혼까지 스며들었다.` },
                { id: '3', title: '시험의 탑', date: '2025-08-03', content: `탑의 문이 열리자, 바람은 방향을 잃었다.

시험의 탑은 왕국에서 가장 오래된 건물 중 하나였다. 누구도 그 꼭대기에 무엇이 있는지 알지 못했다. 많은 이들이 도전했지만, 돌아온 자는 없었다.

레이븐은 무거운 문을 밀고 들어갔다. 내부는 완전한 어둠이었고, 오직 그의 검만이 희미한 빛을 발하고 있었다.

첫 번째 방에서 그는 자신과 똑같이 생긴 그림자와 마주쳤다.

"너는 누구인가?" 그림자가 물었다.
"나는 레이븐이다." 그가 답했다.
"그렇다면 나는 누구인가?" 그림자가 다시 물었다.

이것이 첫 번째 시험이었다.` },
            ],
        },
        {
            id: 'city-of-mists',
            title: '안개의 도시',
            chapters: [
                { id: '1', title: '안개의 시작', date: '2025-08-05', content: `항구를 감싸던 안개가 첫 비밀을 드러냈다.

포트 미스트는 언제나 안개에 덮여 있었다. 이곳 사람들은 그것을 당연하게 여겼고, 관광객들은 신비로워했다.

하지만 엘라는 달랐다. 그녀는 안개 속에서 움직이는 형상들을 볼 수 있었다.

오늘 아침도 마찬가지였다. 창문을 열자 짙은 안개가 방 안으로 밀려들었고, 그 속에서 누군가가 손을 흔들고 있었다.

"도와줘." 희미한 목소리가 들렸다.

엘라는 망설이지 않고 안개 속으로 걸어 들어갔다.` },
                { id: '2', title: '사라진 등대', date: '2025-08-06', content: `등대의 불빛이 꺼진 밤, 도시가 달라졌다.

100년 동안 한 번도 꺼진 적이 없던 등대의 불빛이 어젯밤 처음으로 사라졌다.

사람들은 당황했고, 항구의 배들은 방향을 잃었다. 하지만 가장 이상한 것은 등대지기가 실종된 것이었다.

엘라는 등대로 향했다. 안개는 평소보다 더 짙었고, 그 속에서 웅얼거리는 소리들이 들려왔다.

등대 문은 활짝 열려 있었다. 내부는 완전히 비어 있었지만, 나선형 계단 위에는 발자국이 남아 있었다.

그녀는 계단을 오르기 시작했다. 각 층마다 서로 다른 시대의 흔적들이 남아 있었다.

그리고 꼭대기에서... 그녀는 진실을 마주하게 되었다.` },
            { id: '3', title: '테스트페이지', date: '2025-08-20', content: `이것은 새로 추가된 테스트 페이지입니다.

안개의 도시 시리즈 세 번째 에피소드를 위한 테스트 콘텐츠입니다.

엘라가 등대 꼭대기에서 발견한 것은 예상을 뛰어넘는 놀라운 진실이었습니다. 안개는 단순한 자연 현상이 아니었습니다.

등대지기의 일기장이 마지막 층에 남겨져 있었고, 그 안에는 이 도시의 숨겨진 비밀이 적혀 있었습니다.

"안개는 우리의 보호막이다. 그것이 사라지는 순간, 바깥의 존재들이 이곳을 찾아올 것이다."

엘라는 손을 떨며 일기장의 다음 페이지를 넘겼습니다.

--- 

이 페이지는 시스템 테스트를 위해 임시로 생성된 콘텐츠입니다. 
블로그의 네비게이션, 챕터 이동, "다음 회" 링크 등의 기능이 정상 작동하는지 확인할 수 있습니다.

Apple Human Interface Guidelines에 따른 디자인이 적용되어 있으며, 다크모드와 반응형 레이아웃을 지원합니다.` },
            ],
        },
    ];
}

// 라우팅: URL 해시를 이용해 /#/:seriesId/:chapterId 형태로 이동
function parseHash() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [seriesId, chapterId] = hash.split('/');
    const data = getSeriesData();
    const fallbackSeries = data[0]?.id || '';
    return { seriesId: seriesId || fallbackSeries, chapterId: chapterId || '1' };
}

function buildNavigator() {
    const nav = document.getElementById('nav');
    nav.innerHTML = '';

    const { seriesId, chapterId } = parseHash();
    const seriesData = getSeriesData();
    seriesData.forEach(series => {
        const seriesEl = document.createElement('div');
        seriesEl.className = 'series';

        const titleEl = document.createElement('div');
        titleEl.className = 'series-title';
        titleEl.textContent = series.title;

        const chaptersEl = document.createElement('div');
        chaptersEl.className = 'chapters';

        series.chapters.forEach(ch => {
            const a = document.createElement('a');
            a.href = `#/${series.id}/${ch.id}`;
            a.className = 'chapter-link' + (series.id === seriesId && ch.id === chapterId ? ' active' : '');
            a.textContent = `${ch.id}. ${ch.title}`;
            chaptersEl.appendChild(a);
        });

        seriesEl.appendChild(titleEl);
        seriesEl.appendChild(chaptersEl);
        nav.appendChild(seriesEl);
    });
}

function renderPost() {
    const { seriesId, chapterId } = parseHash();
    const postEl = document.getElementById('post');
    const contentEl = document.getElementById('content');

    const seriesData = getSeriesData();
    const series = seriesData.find(s => s.id === seriesId) || seriesData[0];
    const chapterIndex = Math.max(0, series.chapters.findIndex(c => c.id === chapterId));
    const chapter = series.chapters[chapterIndex] || series.chapters[0];

    const hasNext = chapterIndex < series.chapters.length - 1;
    const nextChapter = hasNext ? series.chapters[chapterIndex + 1] : null;

    postEl.innerHTML = `
        <h1>${series.title} - ${chapter.id}. ${chapter.title}</h1>
        <div class="meta">게시일: ${chapter.date}</div>
        <div class="body">${chapter.content}</div>
        <div class="next-link">${hasNext ? `<a href="#/${series.id}/${nextChapter.id}" title="다음 회로 이동">다음 회 →</a>` : ''}</div>
    `;

    // 본문으로 포커스 이동 (접근성)
    contentEl.focus({ preventScroll: true });
}

function onHashChange() {
    buildNavigator();
    renderPost();
}

function setupUI() {
    const sidebar = document.getElementById('sidebar');
    const app = document.getElementById('app');
    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const floatingTocBtn = document.getElementById('floatingTocBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');

    // 사이드바 토글 (데스크탑/모바일 공통)
    function toggleSidebar(forceState) {
        const isHidden = forceState !== undefined ? !forceState : sidebar.classList.contains('hidden');
        sidebar.classList.toggle('hidden', isHidden);
        app.classList.toggle('sidebar-hidden', isHidden);
        toggleSidebarBtn.textContent = isHidden ? '목차 표시' : '목차 숨김';
    }

    toggleSidebarBtn.addEventListener('click', () => toggleSidebar());
    floatingTocBtn.addEventListener('click', () => toggleSidebar(true));

    // 전체화면 토글
    fullscreenBtn.addEventListener('click', async () => {
        try{
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
                fullscreenBtn.textContent = '전체화면 종료';
            } else {
                await document.exitFullscreen();
                fullscreenBtn.textContent = '전체화면';
            }
        }catch(e){
            console.error(e);
        }
    });

    // 전체화면에서는 자동으로 사이드바 숨김
    document.addEventListener('fullscreenchange', () => {
        const isFull = !!document.fullscreenElement;
        sidebar.classList.toggle('hidden', isFull);
        app.classList.toggle('sidebar-hidden', isFull);
        toggleSidebarBtn.textContent = isFull ? '목차 표시' : '목차 숨김';
    });
}

window.addEventListener('hashchange', onHashChange);
window.addEventListener('DOMContentLoaded', () => {
    setupUI();
    buildNavigator();
    renderPost();
});


