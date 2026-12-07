# 끝남 기준: 이력서 UI 개선

## 범위

출처: design-flow 점검 지적 32건 (시안 페이지 `C:/Users/xxx99/design-flow-improve/2026-12-06-eunsu-resume/page-1.html` ~ `page-5.html`)

- [뺌] 1 글 목록 페이지의 왼쪽 시작선 통일 — 사용자가 그대로를 골랐다
- [넣음] 2 경력 접힌 행에 성과 한 줄, 위 두 활동 펼침
- [뺌] 3 이메일 강조와 연락 버튼 — 사용자가 그대로를 골랐다
- [넣음] 4 프로젝트 모양의 404 화면과 홈 버튼
- [넣음] 5 문제·해결 라벨을 한글 13px로
- [뺌] 6 이름 아래 직무 문구 — 사용자가 그대로를 골랐다
- [넣음] 7 스크롤 중 헤더 배경 85%
- [넣음] 8 포트폴리오 빈 칸에 GitHub 더 보기, 파란 호버 제거
- [넣음] 9 포트폴리오 카드 아이콘 상자
- [넣음] 10 모바일 채팅 버튼 48px, 데스크톱 글자 버튼
- [넣음] 11 스킬 +49 배지 키움과 툴팁
- [넣음] 12 NEW 배지 모양 통일
- [넣음] 13 문제·해결 상자 테두리 제거
- [뺌] 14 스킬 카테고리 라벨 모양 — 사용자가 그대로를 골랐다
- [넣음] 15 스킬 파란 강조 칩 제거(사용자 메모)
- [넣음] 16 글 목록 페이지에 사이트 헤더
- [넣음] 17 글 목록 모바일 태그 한 줄 가로 스크롤
- [넣음] 18 소개 본문 색과 줄 간격
- [넣음] 19 푸터 버전·저작권 글자
- [넣음] 20 전체 정리 글 보기를 글자 링크로
- [넣음] 21 글 카드 높이 맞춤
- [넣음] 22 모바일 섹션 제목·회사명 왼쪽 정렬
- [넣음] 23 모바일 활동 제목 15px와 용어 줄바꿈 방지
- [넣음] 24 글 목록 제목·설명 단어 단위 줄바꿈
- [넣음] 25 글 카드 설명의 개요 제거(사용자 메모)
- [넣음] 26 보안 확인 상자 숨김과 확인 중 문구
- [넣음] 27 한국어 화면의 영어 문구 교체
- [넣음] 28 셰브론·도움말 아이콘·번호 대비
- [넣음] 29 다크 모드 작은 글자 대비
- [넣음] 30 입력 칸 포커스 테두리
- [뺌] 31 닫기 버튼 누름 영역과 스크린 리더 문구 — 사용자가 체크를 풀었다
- [넣음] 32 헤더 전환 효과 범위

## 확인

### 이 세션에서 확인

- [x] `bun run lint`와 `bunx tsc --noEmit`가 오류 없이 끝난다 — 본 것: `bunx tsc --noEmit | grep '^src/'` 0줄(컨트롤러, 9c5f57a), `bun run lint` 오류 0·경고 2(기준선, 036fe02 구현자), `SKIP_ENV_VALIDATION=true bunx next build` exit 0(컨트롤러, 036fe02)
- [x] 글자 파랑(`text-blue-600`) 줄마다 `dark:text-blue-400` 짝이 있다 — 본 것: 마지막 전체 리뷰 grep, 짝 없는 줄 0건(036fe02)
- [x] 스크롤 중 헤더 배경이 85%(다크 80%)이고 `/ko/writings`에도 헤더가 보인다 — 본 것: Task 2 재평가 r2 실측 알파 0.85·0.8, `/ko/writings`·`/en/writings` 첫 화면 헤더(eval/task-2/r2-\*.png)
- [x] 경력 위 두 활동이 펼쳐진 채 열리고, 접힌 행마다 성과 한 줄이 `/ko`·`/en` 모두에 보인다 — 본 것: Task 3 재평가 r1, 01·02 펼침과 03~06 요약 줄(eval/task-3/r1-\*.png)
- [x] 문제·해결 라벨이 `/ko`는 "문제"·"해결", `/en`은 "Problem"·"Solution"이고 상자에 테두리가 없다 — 본 것: Task 3 재평가 r1, 둥근 모서리·테두리 없는 muted 면과 rose·blue 라벨(eval/task-3/r1-d-ko-light-01-first.png, r1-d-en-light-03-collapsed.png)
- [ ] 모바일 390px에서 활동 제목이 15px이고 "React Native"·"Claude Code"가 줄 중간에서 끊기지 않는다 — 남김: away 모드, 최종 판정에서 15px은 봤지만 두 용어의 줄바꿈은 따로 재지 않았다
- [ ] 스킬 "+N" 배지에 툴팁이 뜨고, 누르면 `/ko/writings?view=tag#skill-map-<id>`의 해당 스킬로 간다 — 실패: Task 4 재평가 r2에서 40회 중 2회 도착하지 않음(해시는 붙고 스크롤·도착 표시 없음) — 남김: away 모드, 원인 미확인(SkillMapArrival 효과가 해시 반영 전에 도는 것으로 추정)
- [x] 스킬 칩에 파란 강조 칩이 없다 — 본 것: Task 4 재평가 r2, 기술 배지 모두 같은 회색이고 파랑은 `+N`만(eval/task-4/r2-d-light-tooltip.png)
- [ ] 포트폴리오 카드에 아이콘 상자가 있고, 카드 수가 홀수면 마지막 칸이 "GitHub에서 더 보기"이며 파란 호버가 없다 — 남김: away 모드, 아이콘 상자·홀수 칸은 Task 5 평가에서 봤지만 호버 상태는 화면으로 보지 않고 코드로만 확인
- [ ] NEW 배지가 홈과 글 목록에서 같은 모양이다 — 남김: away 모드, 최신 글이 오래돼 배지가 그려지지 않아 화면으로 못 봄(클래스는 리뷰로 일치 확인)
- [x] "전체 정리 글 보기"가 외곽선 없는 글자 링크다 — 본 것: Task 6 평가, 파란 글자 링크(eval/task-6/d-light-home-recent.png)
- [x] 글 목록 같은 줄 카드의 높이가 같고, 설명 앞에 "개요"가 없다 — 본 것: Task 6 평가 1440 첫 4장 모두 173px(eval/task-6/d-light-writings-tag-cards.png), "개요" 시작 설명 27개에 정규식 적용 뒤 구분 기호 0(수정 1 구현자 node)
- [x] 모바일 글 목록의 태그가 한 줄 가로 스크롤이다 — 본 것: Task 6 평가 390 문서 375/375, 태그 `ul` scrollWidth 932/clientWidth 303(eval/task-6/m-light-writings-tag-start.png)
- [x] 모바일 채팅 버튼이 48px·가장자리 12px이고, 데스크톱은 "AI에게 묻기"(en "Ask AI") 알약 버튼이다 — 본 것: Task 7 재평가 r1·r2, 모바일 48px 원형, 데스크톱 "AI에게 묻기"/"Ask AI" 알약(eval/task-7/r1-ko-mobile-light-closed.png, r2-ko-desktop-light-open-10s.png)
- [x] 채팅·JD 입력 칸에 키보드 포커스를 주면 2px 파란 외곽선이 보인다 — 본 것: Task 7 재평가 r2, Tab `:focus-visible` solid 2px·offset 2px 라이트·다크(eval/task-7/r2-ko-desktop-light-chat-focus.png)
- [ ] 보안 확인 전 입력 칸 위에 "확인 중" 한 줄이 보이고 Turnstile 상자는 보이지 않는다 — 실패: 자동화 브라우저에서는 위젯이 바로 체크를 요구해 상자가 보이고, "확인 중"은 평가 지적으로 입력 칸 아래 위젯 곁으로 옮겼다 — 남김: away 모드, 실제 사이트 키와 일반 브라우저에서 봐야 한다(배포 뒤 줄과 같이)
- [ ] `/ko/nope`·`/en/nope`·`/nope.txt`가 로케일에 맞는 문구의 프로젝트 모양 404를 낸다 — 실패: `/en/nope` 본문은 hydration 뒤 영어지만 서버 HTML·`lang`·탭 제목은 한국어(최종 판정 r1) — 남김: away 모드, 정적 404라 서버 스냅숏을 기본 로케일로 둔 plan 결정
- [x] 소개 본문 색·줄 간격, 푸터 버전·저작권 글자가 바뀌었다 — 본 것: Task 8 평가, 소개 gray-700/300 행간 1.75, 푸터 `© 2026 Bang Eunsu` 한 줄(eval/task-8/home-ko-mobile-light-introduce.png, home-ko-desktop-light-footer.png)
- [x] 모바일에서 섹션 제목·회사명·학교명이 왼쪽 정렬이다 — 본 것: Task 8 평가(eval/task-8/home-ko-mobile-light-experience.png, home-ko-mobile-light-education.png)
- [x] 한국어 화면에 "JD 맞춤 분석", "(N일 전)", "스킬 맵"이 보이고 영어 화면 문구는 그대로다 — 본 것: Task 8 평가 `/ko` "JD 맞춤 분석"·"(14일 전)"·"스킬 맵", `/en` "JD Match"·"Skill Map"(eval/task-8/home-en-desktop-light-top.png, writings-ko-desktop-light.png)
- [x] 셰브론·도움말 아이콘이 gray-500(다크 gray-400)이다 — 본 것: Task 1 UI 평가 8/8(앞 세션, eval/task-1/d-light-08-help-tooltip.png)
- [x] 다크에서 메타 글자(날짜·나이·개수)가 gray-400이다 — 본 것: Task 1 UI 평가 8/8(앞 세션, eval/task-1/d-dark-01-profile.png)
- [x] 헤더 전환이 배경색·그림자에만 걸린다 — 본 것: Task 2 재평가 r2 마무리 검사, 바뀐 줄 `transition-[background-color,box-shadow]`
- [x] 페이지 HTML의 테마 초기화 스크립트가 정상 문자열이다(`Attempted to call THEME_STORAGE_KEY` 없음) — 본 것: Task 8 curl `Attempted to call THEME_STORAGE_KEY` 0건, `/ko`·`/nope.txt`에 `localStorage.getItem('theme')` 1건씩, Task 8 평가 콘솔 "Encountered a script tag" 없음
- [x] `/ko`·`/ko/writings` 브라우저 콘솔에 hydration 오류(`p>p`, `button>a`)가 없다 — 본 것: 최종 판정 r1에서 `/ko`·`/en` 새 로드 22회 개발 서버 로그 `Hydration failed` 0줄, 수정 2 뒤 `/ko` 5회 0줄, Task 6 평가 `/ko/writings` hydration 0
- [x] `docs/design.md`에 바뀐 값이 권장안으로 적혔다 — 본 것: Task 9 리뷰가 문서 값 약 15개를 HEAD 코드와 `git grep`으로 대조해 일치, 새 값마다 "권장안"

### 다른 환경·조건 필요

- [ ] (실기기) iPhone Safari에서 채팅 버튼과 가로 스크롤 태그가 손가락으로 잘 눌리고 밀린다
- [ ] (배포 뒤) `/en/nope`가 영어 문구로 바뀌고 콘솔에 hydration 오류가 없다(404는 프로덕션에서 정적 프리렌더된다)
- [ ] (배포 뒤) Turnstile이 실제 사이트 키로 상자 없이 토큰을 받고, 의심 방문에서만 상자가 뜬다

### 사람만 판단

- [ ] 성과 한 줄 문구(ko·en)가 본인 경력 표현으로 맞는지
- [ ] 포트폴리오 아이콘 일곱 개가 프로젝트 성격과 맞는지
