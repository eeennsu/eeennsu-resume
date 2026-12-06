# 이력서 UI 개선 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** design-flow 점검에서 고른 27건을 기존 컴포넌트에 반영한다.

**Architecture:** 새 컴포넌트 체계·토큰·의존성 없이 기존 위젯·feature 컴포넌트의 클래스, 사전 문구, yaml 데이터를 고친다. 새 파일은 404 공용 화면(`src/widgets/NotFound`)과 `src/app/global-not-found.tsx` 둘뿐이다. 태스크는 spec의 A~I 영역 단위이고 A(색)가 먼저다.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, lucide-react, Radix(shadcn) accordion·tooltip, bun.

**Spec:** `docs/works/repo/resume-ui-polish/2026-12-06-resume-ui-polish-design.md` (끝남 기준: 같은 폴더 `2026-12-06-resume-ui-polish-done.md`)

## Global Constraints

- 한국어(`/ko`)와 영어(`/en`) 화면에 같은 변경을 적용한다. 문구를 바꾸면 `src/shared/i18n/dictionaries/ko.ts`와 `en.ts`를 함께 고친다. `en.ts`는 `ko.ts`의 `Dictionary` 타입을 따르므로 키를 더하면 두 파일에 모두 넣는다.
- 다크 모드를 함께 본다(`docs/design.md` §9 체크리스트). 원시 팔레트 클래스에는 `dark:` 짝을 붙이고 시맨틱 토큰에는 붙이지 않는다.
- 프로젝트에 없던 색·크기·서체를 새로 만들지 않는다. 값은 Tailwind 기본 팔레트와 `src/app/globals.css` 토큰(`text-caption` 11px, `text-body-s` 13px, `text-body-m` 15px, `tracking-eyebrow`)에서만 고른다. 서체(Pretendard, Open Sans)는 바꾸지 않는다.
- spec의 구조는 권장안이다. 더 나은 구조를 찾으면 바꾸지 말고 보고에 `구조 제안: <제안>` 줄로 돌려준다. 없으면 `구조 제안: 없음`.
- `docs/design.md`를 먼저 읽고 §12 순서를 따른다.
- 타입 검사는 `bunx tsc --noEmit 2>&1 | grep '^src/'`로 `src/` 오류만 본다. 개발 서버가 만드는 `.next/dev/types/routes.d.ts`에서 오류 15건이 나는 것이 기준선이다(2026-12-06 확인). 각 태스크 검증의 "Expected: 오류 0"은 lint 오류 0(경고 2건 기준선: `Turnstile.tsx` exhaustive-deps, `features/portfolio/ui/Header` boundaries)과 위 grep 출력 없음이다.
- 이 레포에는 단위 테스트 러너가 없다. 태스크의 검증은 lint, 위 타입 검사, 그리고 메인이 띄운 개발 서버(`http://localhost:3000`)에 `curl`로 받은 HTML의 확인이다. 개발 서버를 직접 띄우거나 끄지 않는다. 응답이 없으면 그 단계를 건너뛰고 보고에 적는다.
- `bun run db:push`·`bun run db:migrate`를 돌리지 않는다. `/api/chat`·`/api/jd-match`에 요청을 보내지 않는다.
- `.env*` 파일을 읽거나 커밋하지 않는다.
- 커밋 메시지는 한국어, 접두어 `feat:`·`fix:`·`docs:`, 제목 50자 안쪽 명사형. 커밋은 태스크의 마지막 단계에서만 하고, 이 태스크가 고친 파일만 경로로 지정해 `git add`한다.
- 코드는 레포의 eslint·prettier 설정과 주변 코드를 따른다(작은따옴표, 화살표 함수 컴포넌트, `@shared/...` 별칭, FSD 레이어: widget은 다른 widget을 import하지 않는다).

## UI 태스크 공통 브리프 (design-flow 5단계)

컨트롤러는 Task 1~8 구현자에게 이 절을 태스크 본문과 함께 넘긴다.

- 규칙: DS 없음 · `src/app/globals.css`, `docs/design.md`. 기존 시각 체계(established world)다. 새 정본 파일·토큰 사본·로컬 디자인 시스템을 만들지 않는다.
- 취향 파일 `~/my-agent-setup/skills/design-flow/taste.md`를 읽는다. 이 항목에 걸리는 것을 만들지 않는다.
- 기존 스케일에 없는 값을 임의값으로 메우지 않는다. spec이 이미 정한 임의값만 쓴다.
- 기존 체계가 가진 축(컴포넌트 형태, 폰트, 눌림·포커스 피드백, 다크 방식)에 대한 지적은 고치지 않고 보고에 `DS 피드백:` 줄로 돌려준다.
- 이 태스크에서는 ponytail의 최소 변경 지시보다 기준표(`~/.claude/skills/design-flow/rubric.md`)가 앞선다. 화면에 필요한 상태·위계·여백 작업을 범위 밖으로 빼지 않는다.
- 근거 자료: 시안 목업 `C:/Users/xxx99/design-flow-improve/2026-12-06-eunsu-resume/fragment-1.html`~`fragment-5.html`에 안마다 쓴 CSS 값이 있다. 지적 번호로 찾아 값을 확인한다. 현재 화면은 같은 폴더 `shots/`.
- `docs/design.md`에 값을 적을 때는 사용자 결정이 아니라 권장안으로 적는다.
- 보고 끝에 `구조 제안: 없음 | <제안>`과 `DS 피드백: 없음 | <항목>` 두 줄을 붙인다.

## UI 태스크 평가 (컨트롤러가 한다)

Task 1~8은 태스크 리뷰를 통과한 뒤 컨트롤러가 `~/.claude/skills/design-flow/rubric.md`의 `## 평가자 프롬프트`를 채워 opus 평가자를 띄운다. 채울 값: URL `http://localhost:3000/ko`(태스크가 말하면 `/en`·`/ko/writings` 추가), 볼 화면·상태는 태스크의 `평가 대상` 줄, 폭 데스크톱 1440px·모바일 390px, 라이트·다크 둘 다, DS 없는 모드 테마 파일 `src/app/globals.css`·`docs/design.md`, 스크린샷 저장 `docs/works/repo/resume-ui-polish/2026-12-06-resume-ui-polish-eval/task-N/`, 바뀐 파일은 그 태스크 커밋의 파일 목록. 판정 규칙(실패하면 고치고 다시 평가, 2회 넘으면 남김)은 rubric.md대로다.

## Review Focus

1. 영어 화면(`/en`): 사전 키를 하나만 고치면 영어 화면이 한국어 문구나 빈 값을 낸다. 새 키·바뀐 값은 Task마다 `/en` HTML에서도 확인한다(Task 3·6·7·8 단계에 포함).
2. 다크 모드: 글자 파랑 `blue-600`의 다크 짝 `dark:text-blue-400`이 빠지면 다크에서 대비가 떨어진다. Task 1의 grep 단계가 `text-blue-600` 줄마다 `dark:` 짝을 확인한다.
3. 모바일 390px 폭: 긴 성과 한 줄(2a), 가로 스크롤 태그(17a), 알약 채팅 버튼(10b)이 넘치거나 겹친다. 평가 대상에 모바일 폭이 들어 있고, Task 3의 summary는 줄바꿈을 막지 않는다(`break-keep`만).
4. 포트폴리오 카드 수가 짝수일 때: 8a의 "GitHub에서 더 보기" 칸은 홀수일 때만 나와야 한다. Task 5가 `portfolios.length % 2 === 1` 조건으로 넣고, 데이터 개수를 바꿔 보지 않아도 조건식 자체를 리뷰가 본다.
5. 404의 로케일·테마: `/en/<없는 경로>`가 한국어로 남거나 hydration 오류를 내고, 다크 테마 사용자가 흰 404를 본다. Task 8이 `useSyncExternalStore`로 로케일을 고르고, 404 HTML에 테마 스크립트가 실렸는지 curl로 본다. 영어 전환은 평가자가 브라우저에서 본다.

---

### Task 1: 색 방향과 대비 (A: 방향 a, 28, 29)

**Files:**

- Modify: `src/shared/components/SectionTitle/index.tsx` (글자색만. 정렬은 Task 8)
- Modify: `src/features/experience/ui/ActivityCard/index.tsx` (활동 번호, 항목 번호, 셰브론)
- Modify: `src/features/experience/ui/Head/index.tsx` (도움말 아이콘)
- Modify: `src/widgets/Eduction/index.tsx` (본문 회색, Step 5b)
- Modify: 다크 메타 글자 `dark:text-gray-500`이 있는 곳: `src/widgets/Profile/index.tsx`, `src/features/velog/ui/VelogPostMiniCard/index.tsx`, `src/features/velog/ui/VelogPostCard/index.tsx`, `src/features/velog/ui/PaginatedList/index.tsx`, `src/shared/components/CrossLinkBadge/RelatedPostsBadge.tsx`, `src/widgets/Footer/index.tsx`

**Interfaces:**

- Consumes: 없음
- Produces: 글자 파랑 규칙 `text-blue-600 dark:text-blue-400`. 막대·채움은 `blue-500`(다크 `blue-400`) 그대로.

- [ ] **Step 1: 섹션 제목 글자색**
      `SectionTitle`의 `h2`에서 `text-blue-500`을 `text-blue-600`으로 바꾼다(`dark:text-blue-400` 유지). 막대 `span`의 `bg-blue-500`은 그대로.

- [ ] **Step 2: 활동·항목 번호와 셰브론**
      `ActivityCard`의 활동 번호 `text-blue-500` → `text-blue-600`(다크 `blue-400` 유지). 항목 번호 `text-blue-500/80 dark:text-blue-400/90` → `text-blue-600 dark:text-blue-400`. 트리거의 `[&>svg]:text-gray-400 dark:[&>svg]:text-gray-500` → `[&>svg]:text-gray-500 dark:[&>svg]:text-gray-400`. 문제·해결 라벨은 Task 3이 고치므로 건드리지 않는다.

- [ ] **Step 3: 도움말 아이콘**
      `ExperienceHead`의 도움말 `span`에서 `text-gray-400` → `text-gray-500`, `dark:text-gray-500` → `dark:text-gray-400`(hover 짝은 유지).

- [ ] **Step 4: 다크 메타 글자**
      Run: `grep -rn "dark:text-gray-500" src --include=*.tsx`
      위 Files 목록 파일에서 11~13px 메타 글자(날짜, 나이, 개수: `text-caption`·`text-body-s`·`text-xs`·`text-[11px]`~`text-[13px]`가 같은 className에 있는 줄)의 `dark:text-gray-500`을 `dark:text-gray-400`으로 바꾼다. 비활성 상태·구분점 같은 다른 용도는 두고 보고에 줄 번호와 이유를 적는다.

- [ ] **Step 5: 링크 글자 파랑 정리**
      Run: `grep -rn "text-blue-500" src --include=*.tsx`
      남은 줄 중 글자에 쓰인 것(링크 글자, 번호)을 `text-blue-600 dark:text-blue-400`으로 바꾼다. 아이콘 색(`Sparkles` 등), 막대, 채움, `outline-blue-500`, `ring-blue-500`은 그대로 둔다. `[locale]/not-found.tsx`는 Task 8이 다시 쓰므로 건드리지 않는다.

- [ ] **Step 5b: 본문 회색**
      spec 방향(a)의 "본문은 `gray-700`(다크 `gray-300`)"을 적용한다. `ActivityCard`의 상세 불릿 `li`와 `ProblemSolution` 해결 본문의 `text-gray-800 dark:text-gray-200` → `text-gray-700 dark:text-gray-300`. `src/widgets/Eduction/index.tsx`의 본문 글자에 같은 `gray-800/200`이 있으면 같게 바꾼다. 제목·숫자는 `text-foreground font-semibold` 그대로.

- [ ] **Step 6: 검증**
      `hover:text-blue-600`처럼 변형 접두어가 붙은 줄은 아래 grep에서 빠진다(그 줄에는 짝을 붙이지 않는다).
      Run: `grep -rnE "(^|[ '\"])text-blue-600" src --include=*.tsx | grep -v "dark:text-blue"`
      Expected: 출력 없음(모든 `text-blue-600`에 다크 짝이 있다). 있으면 짝을 붙인다.
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `curl -s http://localhost:3000/ko | grep -c "text-blue-600"`
      Expected: 1 이상.

- [ ] **Step 7: Commit**
  ```bash
  git add <이 태스크가 고친 파일들>
  git commit -m "feat: 글자 파랑을 blue-600으로 통일하고 다크 메타 대비 보강"
  ```

평가 대상: 홈 프로필·경력(펼침)·글 섹션, 데스크톱·모바일, 라이트·다크.

### Task 2: 헤더 (B: 7b, 32, 16a)

**Files:**

- Modify: `src/widgets/Header/index.tsx`
- Modify: `src/app/[locale]/writings/page.tsx` (헤더 렌더)
- Modify: `src/widgets/VelogArchive/index.tsx` (위 여백)

**Interfaces:**

- Consumes: `Header` props `{ isHeaderVisible: boolean; isNewVelogPost: boolean }`(바꾸지 않는다), `isRecentPost(releasedAt: string, nowMs: number): boolean`(`@shared/utils/utilIsRecentPost`), `fetchVelogArchive()`(`@shared/utils/utilFetchVelogArchive`)
- Produces: 없음

- [ ] **Step 1: 스크롤 중 배경과 전환 범위**
      `header` className: `transition-all` → `transition-[background-color,box-shadow]`. 보이는 상태의 `bg-white/30` → `bg-white/85`, `dark:bg-gray-950/40` → `dark:bg-gray-950/80`. `shadow-md`, `dark:shadow-black/40`, `backdrop-blur-lg`는 그대로.

- [ ] **Step 2: 내비 묶음 blur 조건**
      내비 묶음 `div`(`pointer-events-auto flex items-center gap-1 p-1 backdrop-blur-md`)를 `cn()`으로 바꿔 `backdrop-blur-md`를 `isHeaderVisible`일 때만 건다.

- [ ] **Step 3: 글 목록 페이지에 헤더**
      `WritingsPage`가 `<VelogArchiveWidget …/>`와 함께 `<Header isHeaderVisible isNewVelogPost={…} />`를 렌더한다(fragment로 감싼다). `isNewVelogPost`는 `src/widgets/Profile/index.tsx`가 계산하는 방식(가장 최근 글의 `releasedAt`에 `isRecentPost(…, Date.now())`)을 그대로 따른다. app 레이어라 widget을 import할 수 있다.

- [ ] **Step 4: 본문 위 여백**
      `VelogArchiveWidget`의 `main` 위 여백 `pt-10 md:pt-16`을 헤더 높이(약 68px: `py-4` + `size-9`)만큼 늘려 `pt-28 md:pt-34`로 한다. "이력서로 돌아가기" 링크는 그대로.

- [ ] **Step 5: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `curl -s http://localhost:3000/ko/writings | grep -c "bg-white/85"`
      Expected: 1 이상(헤더가 보이는 상태로 렌더됨).
      Run: `curl -s http://localhost:3000/ko | grep -o "transition-\[background-color,box-shadow\]" | head -1`
      Expected: 한 줄 출력.

- [ ] **Step 6: Commit**
  ```bash
  git add src/widgets/Header/index.tsx "src/app/[locale]/writings/page.tsx" src/widgets/VelogArchive/index.tsx
  git commit -m "feat: 헤더 배경 대비와 글 목록 페이지 헤더 추가"
  ```

평가 대상: 홈 스크롤 중 헤더(본문 위), `/ko/writings` 첫 화면, 데스크톱·모바일, 라이트·다크.

### Task 3: 경력 (C: 2a, 5a, 13a, 23a)

**Files:**

- Modify: `src/shared/types/subjects.ts` (`IActivity`에 `summary?: string`)
- Modify: `src/subjects/ko/experience.yaml`, `src/subjects/en/experience.yaml` (활동마다 `summary`, 제목 NBSP)
- Modify: `src/features/experience/ui/ActivityCard/index.tsx`
- Modify: `src/widgets/Experience/index.tsx` (`summary` 전달, `defaultValue`)
- Modify: `src/shared/i18n/dictionaries/ko.ts` (`experience.problemLabel`·`solutionLabel`)

**Interfaces:**

- Consumes: Task 1의 글자 파랑 규칙
- Produces: `IActivity.summary?: string` — `**…**`로 감싼 강조 구간을 담는 마크다운 한 줄

- [ ] **Step 1: 타입과 데이터**
      `IActivity`에 `summary?: string`을 더한다. 두 yaml의 활동마다 `summary:`를 넣는다. 한국어 값은 spec `## 성과 한 줄 초안 (2a)` 표를 활동 id별로 그대로 옮긴다(`**`는 강조 구간). 영어 값은 같은 수치로 옮긴 번역이다. 본문(`doneList`)에 없는 수치를 넣지 않는다. 문자열은 따옴표로 감싸 yaml 파싱이 `*`·`:`·`~`에 깨지지 않게 한다.

- [ ] **Step 2: 제목 NBSP**
      두 yaml의 활동 `title`에 든 "Claude Code", "React Native", "React Native (CLI)"의 공백을 NBSP(U+00A0)로 바꾼다. yaml에는 큰따옴표 문자열 안의 `\u00A0` 이스케이프로 적는다(눈에 보이게). 다른 문구는 바꾸지 않는다.

- [ ] **Step 3: 성과 한 줄과 펼침**
      `ActivityCard`가 `summary`를 받아, 제목 줄(`flex items-baseline gap-4` 묶음) 아래에 번호 칸 폭만큼 들여 `div`로 그린다(`p`가 아니다: `Markdown`이 문단을 `<p>`로 감싸 `p>p` hydration 오류가 난다): `text-body-s md:text-body-m text-muted-foreground break-keep`. 들여쓰기는 번호 `span`에 고정 폭이 없으니 목업 fragment 값을 보고 번호 `span`에 폭을 주거나 같은 값의 왼쪽 여백을 준다. 내용은 기존 `Markdown` 컴포넌트로 그리고, 강조(`strong`)는 `font-semibold tabular-nums text-foreground`다(`[&_strong]:` 변형이나 Markdown의 `components`로 준다. 둘 중 주변 코드와 맞는 쪽). `summary`가 없으면 그리지 않는다. `ExperienceWidget`은 `summary={activity.summary}`를 넘기고 `defaultValue`를 `['activity-0', 'activity-1']`로 바꾼다(spec 코드 그대로. 아코디언이 회사마다 따로라 회사마다 위 두 활동이 펼쳐진다).

- [ ] **Step 4: 모바일 활동 제목**
      제목 `span`의 `text-lg` → `text-body-m`(`md:text-xl` 유지).

- [ ] **Step 5: 문제·해결 라벨과 상자**
      `ko.ts`의 `experience.problemLabel` → `'문제'`, `solutionLabel` → `'해결'`. `en.ts`는 `'Problem'`·`'Solution'` 그대로. `ProblemSolution`의 두 라벨 `span`: `tracking-eyebrow text-[10.5px] uppercase md:w-[68px]`를 빼고 `text-body-s font-semibold md:w-16`으로. 색은 문제 `text-rose-600 dark:text-rose-400`, 해결 `text-blue-700 dark:text-blue-400`. `md:mt-[5px]`는 새 크기에 맞춰 본문 첫 줄과 기준선이 맞게 조정하거나 뺀다(목업 fragment 값 확인). 상자 `div`에서 `border-border rounded-lg border bg-gray-50 … dark:bg-gray-900/60`을 `bg-muted/40`으로 바꾼다(패딩 유지). 사이 구분선 `div`는 남긴다.

- [ ] **Step 6: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `curl -s http://localhost:3000/ko | grep -c "백필로 분류 규칙 검증"` (구현 전 0)
      Expected: 1 이상. `/en`은 영어 summary에서 고른 고유 구절로 같은 확인을 하고 보고에 그 구절을 적는다.
      Run: `curl -s http://localhost:3000/ko | grep -o ">문제<" | head -1` 와 `curl -s http://localhost:3000/en | grep -o ">Problem<" | head -1`
      Expected: 각각 한 줄.

- [ ] **Step 7: Commit**
  ```bash
  git add src/shared/types/subjects.ts src/subjects/ko/experience.yaml src/subjects/en/experience.yaml src/features/experience/ui/ActivityCard/index.tsx src/widgets/Experience/index.tsx src/shared/i18n/dictionaries/ko.ts
  git commit -m "feat: 경력 활동 성과 한 줄과 문제·해결 라벨 정리"
  ```

평가 대상: 홈 경력 섹션(접힘·펼침, 위 두 활동 펼친 첫 상태), `/ko`·`/en`, 데스크톱·모바일, 라이트·다크.

### Task 4: 스킬 (D: 11a, 15, +49 링크)

**Files:**

- Modify: `src/shared/components/CrossLinkBadge/RelatedPostsInline.tsx`
- Modify: `src/features/skill/ui/Card/index.tsx`, `src/features/skill/ui/SkillBadge/index.tsx`
- Modify: `src/shared/consts/skills.ts` (`CORE_SKILL_IDS` 삭제)

**Interfaces:**

- Consumes: `SharedTooltip`(`@shared/components/Tooltip`, props `content`, children)
- Produces: `SkillBadge` props `{ label: string; slot?: ReactNode }` (`isCore` 제거)

- [ ] **Step 1: 링크 대상 확인과 수정**
      `src/app/[locale]/writings/page.tsx`의 `resolveView`는 `'timeline'`이 아니면 `'tag'`를 돌려주고 `skill` 파라미터는 읽지 않는다(계획 작성 때 확인함). `SkillMap`의 항목 id는 `skill-map-${skillId}`다. `RelatedPostsInline`의 `href`를 `` `/${locale}/writings?view=tag#skill-map-${skillId}` ``로 바꾼다.

- [ ] **Step 2: 배지 크기와 툴팁**
      `RelatedPostsInline`의 `px-1.5 py-0.5 text-[10.5px]` → `text-caption px-2 py-1`. 링크를 `SharedTooltip`으로 감싸고 `content`는 이미 계산하는 `ariaLabel.replace('{{count}}', String(count))` 값이다. `aria-label`은 유지한다. `SharedTooltip`의 `TooltipTrigger`는 지금 `<button>`을 렌더해 링크를 감싸면 `button>a`가 된다. `SharedTooltip`에 `asChild?: boolean` prop을 더해 `<TooltipTrigger asChild={asChild}>`로 넘기고, 여기서는 `asChild`로 부른다. 기존 사용처는 prop을 넘기지 않으니 그대로다. 서버 컴포넌트에서 `SharedTooltip`을 쓰는 것은 이미 `ExperienceHead`가 하고 있다.

- [ ] **Step 2b: 헤더에 가리지 않게**
      `SkillMap`의 `li#skill-map-…`에 `scroll-mt-24`를 더한다(Task 2가 `/writings`에 고정 헤더를 넣었다).

- [ ] **Step 3: 강조 칩 제거**
      `SkillBadge`에서 `isCore` prop과 분기를 지우고 지금의 일반 칩 클래스(`border-border text-muted-foreground bg-white font-medium dark:bg-gray-900/60`)만 남긴다. `SkillCard`의 `isCore` 계산과 `CORE_SKILL_IDS` import를 지운다. Run: `grep -rn "CORE_SKILL_IDS\|isCore" src` — 다른 사용처가 없으면 `skills.ts`의 `CORE_SKILL_IDS`와 그 주석을 지운다.

- [ ] **Step 4: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `grep -rn "CORE_SKILL_IDS\|isCore\|view=skill" src`
      Expected: 출력 없음.
      Run: `curl -s http://localhost:3000/ko | grep -o 'writings?view=tag#skill-map-[a-z-]*' | head -3`
      Expected: 링크 출력. 그 id 하나를 골라 `curl -s "http://localhost:3000/ko/writings?view=tag" | grep -c 'id="skill-map-<그 id>"'` → 1.
      Run: `curl -s http://localhost:3000/ko | grep -oE '<button[^>]*>[^<]*<a[^>]*skill-map' | head -1`
      Expected: 출력 없음(`button>a` 중첩 없음).

- [ ] **Step 5: Commit**
  ```bash
  git add src/shared/components/Tooltip/index.tsx src/features/velog/ui/SkillMap/index.tsx src/shared/components/CrossLinkBadge/RelatedPostsInline.tsx src/features/skill/ui/Card/index.tsx src/features/skill/ui/SkillBadge/index.tsx src/shared/consts/skills.ts
  git commit -m "feat: 스킬 정리 글 배지 키움과 강조 칩 제거"
  ```

평가 대상: 홈 스킬 섹션(배지 hover 툴팁), 배지 클릭 뒤 `/ko/writings` 스킬 맵 위치, 데스크톱·모바일, 라이트·다크.

### Task 5: 포트폴리오 (E: 8a, 9b)

**Files:**

- Modify: `src/shared/types/subjects.ts` (`IPortfolio.icon`)
- Modify: `src/subjects/ko/portfolio.yaml`, `src/subjects/en/portfolio.yaml`
- Modify: `src/features/portfolio/ui/Card/index.tsx`
- Modify: `src/widgets/Portfolio/index.tsx`
- Modify: `src/shared/consts/commons.ts` (`MY_PROFILE.GITHUB_URL`)
- Modify: `src/widgets/Header/index.tsx` (하드코딩 GitHub 주소를 새 상수로)
- Modify: `src/shared/i18n/dictionaries/ko.ts`, `en.ts` (`portfolio.moreOnGithub`)

**Interfaces:**

- Consumes: 없음
- Produces: `type PortfolioIcon = 'terminal' | 'store' | 'book-open' | 'scan-search' | 'package' | 'clapperboard' | 'message-square'`, `IPortfolio.icon: PortfolioIcon`, `MY_PROFILE.GITHUB_URL = 'https://github.com/eeennsu'`, 사전 `portfolio.moreOnGithub`(ko `'GitHub에서 더 보기'`, en `'More on GitHub'`). 사전에 `portfolio` 묶음이 없으면 만든다.

- [ ] **Step 1: 아이콘 필드**
      `subjects.ts`에 `PortfolioIcon`을 정의하고 `IPortfolio`에 `icon: PortfolioIcon`을 더한다. 두 yaml의 항목에 `icon:`을 넣는다: thinkit `terminal`, Bread And Source `store`, Eunsutory `book-open`, Scrama `scan-search`, Wasd Rental System(장비 대여) `package`, Eunimation(애니메이션 추천) `clapperboard`, Eunsuread(Thread 클론) `message-square`.

- [ ] **Step 2: 아이콘 상자**
      `PortfolioCard`가 `icon`을 받아 `lucide-react`의 `Terminal`·`Store`·`BookOpen`·`ScanSearch`·`Package`·`Clapperboard`·`MessageSquare`를 `Record<PortfolioIcon, LucideIcon>`으로 고른다. 제목 `h3` 앞에 `docs/design.md` §7 아이콘 박스 레시피에서 면만 바꾼 `span`(`border-border bg-muted flex size-11 shrink-0 items-center justify-center rounded-xl border`)을 두고 안에 `size-5` 아이콘(`aria-hidden='true'`)을 넣는다. 제목과의 배치(가로 한 줄, `gap-3`)는 목업 fragment 값을 따른다.

- [ ] **Step 3: 파란 호버 제거**
      카드 className에서 `hover:border-blue-100 hover:bg-blue-50 dark:hover:border-blue-500/20 dark:hover:bg-blue-500/10`과 쓸모없어지는 `transition-colors`를 지운다.

- [ ] **Step 4: 빈 칸 채우기**
      `MY_PROFILE`에 `GITHUB_URL`을 더하고 `Header`의 `'https://github.com/eeennsu'` 하드코딩을 그 상수로 바꾼다(`layout.tsx`의 JSON-LD 주소는 그대로 둔다). `PortfolioWidget`의 그리드에서 `portfolios.length % 2 === 1`일 때만 마지막에 `md:flex` 칸 하나를 더한다(모바일은 숨김: `hidden md:flex`). 칸: `bg-muted/30 items-center justify-center p-7 md:p-9`, 안에 외부 링크 3종 세트(`target='_blank'`, `rel='noopener noreferrer'`, `aria-label={`${dict.portfolio.moreOnGithub} (${dict.externalLink.newTab})`}`, `sr-only` 새 탭 안내)를 지킨 `Link`, 글자 `text-body-s text-muted-foreground`와 `Github` 아이콘(`size-3.5`, `aria-hidden`). 새 칸이 그리드의 마지막 자식이 되므로 카드의 `last:border-b-0`가 모바일에서 마지막 카드에 걸리지 않는다. 위젯이 마지막 카드에 `isLast` prop을 넘기고 카드가 그때 `max-md:border-b-0`을 붙이는 식으로, 모바일 마지막 카드 아래 선이 생기지 않게 한다. 데스크톱 테두리 규칙(`md:[&:nth-last-child…]`)도 새 칸 기준으로 다시 맞춘다(새 칸과 같은 줄의 카드는 아래 선이 없다).

- [ ] **Step 5: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `curl -s http://localhost:3000/ko | grep -c "GitHub에서 더 보기"` 와 `curl -s http://localhost:3000/en | grep -c "More on GitHub"`
      Expected: 둘 다 1 이상(지금 yaml 항목은 7개, 홀수).
      Run: `grep -n "hover:bg-blue-50\|hover:border-blue-100" src/features/portfolio/ui/Card/index.tsx`
      Expected: 출력 없음.

- [ ] **Step 6: Commit**
  ```bash
  git add src/shared/types/subjects.ts src/subjects/ko/portfolio.yaml src/subjects/en/portfolio.yaml src/features/portfolio/ui/Card/index.tsx src/widgets/Portfolio/index.tsx src/shared/consts/commons.ts src/widgets/Header/index.tsx src/shared/i18n/dictionaries/ko.ts src/shared/i18n/dictionaries/en.ts
  git commit -m "feat: 포트폴리오 카드 아이콘과 GitHub 더 보기 칸"
  ```

평가 대상: 홈 포트폴리오 섹션, `/ko`·`/en`, 데스크톱·모바일, 라이트·다크.

### Task 6: 글 (F: 12b, 20b, 21a, 25, 17a, 24a)

**Files:**

- Modify: `src/features/velog/ui/VelogPostMiniCard/index.tsx`, `src/features/velog/ui/VelogPostCard/index.tsx`
- Modify: `src/widgets/RecentWritings/index.tsx` ("전체 정리 글 보기")
- Modify: `src/features/velog/ui/PaginatedList/index.tsx`
- Modify: `src/features/velog/ui/TagCloud/TagCloudFilter.tsx`
- Modify: `src/features/velog/ui/Timeline/index.tsx` (카드 `li`가 있으면 같은 높이 맞춤)

**Interfaces:**

- Consumes: 없음
- Produces: 없음

- [ ] **Step 1: NEW 배지 통일**
      두 카드의 NEW 배지를 같은 클래스로: `rounded-full bg-rose-600 px-1.5 py-0.5 text-caption font-semibold text-white`. 점, 테두리, `uppercase`, 자간 클래스를 뺀다. 다크 짝은 같은 채움을 쓴다(흰 글자 대비 유지).

- [ ] **Step 2: 전체 글 링크**
      `RecentWritings`의 "전체 정리 글 보기" 링크에서 외곽선·배경·화살표 아이콘을 빼고 `text-sm font-semibold text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline`로 둔다. 오른쪽 정렬은 유지.

- [ ] **Step 3: 카드 높이**
      `PaginatedList`의 `li`에 `flex`를 주고 `VelogPostCard`의 `article`에 `h-full w-full`을 더한다. `Timeline`이 같은 카드를 그리드로 그리면 같게 맞춘다.

- [ ] **Step 4: 설명의 "개요" 떼기**
      `VelogPostCard`(와 설명을 그리는 다른 카드)에서 `post.description`을 그리기 전에 맨 앞의 "개요"와 뒤따르는 공백·줄바꿈, 그리고 `개요 - 왜 Fastlane인가`처럼 붙은 구분 기호(`-`·`–`·`—`·`:`)까지 뗀다: `description.replace(/^\s*개요\s*(?:[-–—:]\s*)?/, '')`. 데이터(`src/data/velog-posts.json`)는 바꾸지 않는다(27개 글이 "개요\n…"로 시작함을 계획 작성 때 확인). 활동 칩은 그대로.

- [ ] **Step 5: 모바일 태그 한 줄 스크롤**
      `TagCloudFilter`의 `ul`에 `max-md:flex-nowrap max-md:overflow-x-auto`를 더하고 칩 `li`(또는 버튼)에 `shrink-0`, 칩 세로 패딩을 `py-1.5`(높이 약 28px)로 맞춘다. 데스크톱은 그대로. 가로 스크롤 끝이 잘려 보이지 않게 좌우 패딩을 확인한다.

- [ ] **Step 6: 단어 단위 줄바꿈**
      글 목록 카드의 제목과 설명 `p`에 `break-keep text-pretty`를 준다(이미 있으면 그대로).

- [ ] **Step 7: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `curl -s "http://localhost:3000/ko/writings?view=tag" | grep -cE ">(개요|- 왜 Fastlane)"`
      Expected: 0.
      Run: `curl -s "http://localhost:3000/ko/writings?view=tag" | grep -c "max-md:overflow-x-auto"`
      Expected: 1 이상.

- [ ] **Step 8: Commit**
  ```bash
  git add <이 태스크가 고친 파일들>
  git commit -m "feat: 글 카드 NEW 배지·높이·설명과 모바일 태그 스크롤 정리"
  ```

평가 대상: 홈 최근 글 섹션, `/ko/writings`(태그 보기·타임라인 보기), 데스크톱·모바일, 라이트·다크.

### Task 7: 채팅과 입력 칸 (G: 10b, 30, 26a)

**Files:**

- Modify: `src/widgets/AiChat/index.tsx`
- Modify: `src/features/ai-chat/ui/Turnstile.tsx`
- Modify: `src/widgets/JdMatch/index.tsx` (입력 칸 포커스)
- Modify: `src/app/[locale]/layout.tsx` (모바일 아래 여백)
- Modify: `src/shared/i18n/dictionaries/ko.ts`, `en.ts` (`aiChat.launcherShort`, `aiChat.verifying`)

**Interfaces:**

- Consumes: 없음
- Produces: 사전 `aiChat.launcherShort`(ko `'AI에게 묻기'`, en `'Ask AI'`), `aiChat.verifying`·`jdMatch.verifying`(ko `'확인 중'`, en `'Verifying'`). `Turnstile` props는 그대로.

- [ ] **Step 1: 채팅 버튼**
      플로팅 버튼: 모바일 `right-3 bottom-3 size-12`(아이콘만, `aria-label` 유지), md 이상 `md:right-4 md:bottom-4 md:h-12 md:w-auto md:gap-2 md:px-5 md:text-sm md:font-medium` 알약. md 이상에서는 아이콘 옆에 글자를 보인다: 닫힘 상태 `labels.launcherShort`, 열림 상태 `labels.close`. 글자 `span`은 `max-md:sr-only`로 두어 모바일에선 보이지 않고 스크린 리더 이름으로만 쓰인다. 버튼의 `aria-label`은 지운다(이름이 두 번 읽히지 않게). 아이콘은 `aria-hidden='true'`. 아이콘 크기는 `size-5`. 패널의 `right-4 bottom-24`는 모바일에서 `max-md:right-3 max-md:bottom-18`로 버튼 위 12px에 오게 맞춘다.

- [ ] **Step 2: 페이지 아래 여백**
      `layout.tsx`의 바깥 `div`(`flex min-h-screen flex-col`)에 `max-md:pb-16`을 더해 푸터 끝이 버튼에 가리지 않게 한다.

- [ ] **Step 3: 입력 칸 포커스**
      `AiChat`의 `input`과 `JdMatch`의 `textarea`에서 `outline-none focus:ring-1 focus:ring-ring`을 지우고 `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:focus-visible:outline-blue-400`을 더한다.

- [ ] **Step 4: 보안 확인 숨김**
      `Turnstile`의 render 옵션 타입에 `'appearance'?: 'always' | 'execute' | 'interaction-only'`를 더하고 `'appearance': 'interaction-only'`를 넘긴다. 근거: Cloudflare 문서 https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/ ("The widget becomes visible only when visitor interaction is required.", 2026-12-06 확인). `Turnstile`은 `AiChat`과 `JdMatch`가 함께 쓴다. 두 곳 모두 토큰이 없을 때(`SITE_KEY`가 있고 토큰이 없음 — 각 위젯의 기존 잠금 조건) 입력 칸 위에 `<p role='status' className='text-caption text-muted-foreground mb-2'>{labels.verifying}</p>`를 둔다. 위젯을 감싼 `div`의 `mt-2`는 `has-[iframe]:mt-2`로 바꿔 위젯이 실제로 그려질 때만 간격이 생기게 한다(`Turnstile`의 컨테이너 `div`가 늘 있어 `empty:`는 걸리지 않는다). 사이트 키가 로컬에서 위젯을 그리지 못하면 그 확인은 건너뛰고 보고에 적는다.

- [ ] **Step 5: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      Run: `grep -rn "focus:ring-1" src --include=*.tsx`
      Expected: 출력 없음.
      Run: `curl -s http://localhost:3000/ko | grep -c ">AI에게 묻기<"` 와 `curl -s http://localhost:3000/en | grep -c ">Ask AI<"`
      Expected: 둘 다 1 이상(사전 값만이 아니라 버튼 요소로 렌더됨).

- [ ] **Step 6: Commit**
  ```bash
  git add src/widgets/AiChat/index.tsx src/features/ai-chat/ui/Turnstile.tsx src/widgets/JdMatch/index.tsx "src/app/[locale]/layout.tsx" src/shared/i18n/dictionaries/ko.ts src/shared/i18n/dictionaries/en.ts
  git commit -m "feat: 채팅 버튼 크기·문구와 입력 칸 포커스 정리"
  ```

평가 대상: 홈 채팅 버튼(닫힘·열림, 메시지 보내지 않음), 채팅 입력 칸 키보드 포커스, JD 맞춤 분석 모달 입력 칸 포커스, 페이지 맨 아래 푸터, 데스크톱·모바일, 라이트·다크.

### Task 8: 404·소개·푸터·정렬·문구 (H: 4b, 18a, 19b, 22a, 27a)

**Files:**

- Create: `src/widgets/NotFound/index.tsx`
- Create: `src/app/global-not-found.tsx`
- Modify: `src/app/[locale]/not-found.tsx`
- Modify: `next.config.ts` (`experimental.globalNotFound`)
- Create: `src/shared/consts/theme.ts` (`THEME_STORAGE_KEY`, `THEME_INIT_SCRIPT`)
- Modify: `src/shared/components/ThemeProvider/index.tsx`, `src/app/[locale]/layout.tsx` (테마 초기화 스크립트를 공유 상수로, `dynamicParams = false`)
- Modify: `src/widgets/Introduce/index.tsx`, `src/widgets/Footer/index.tsx`
- Modify: `src/shared/components/SectionTitle/index.tsx`, `src/features/experience/ui/Head/index.tsx`, `src/widgets/Eduction/index.tsx`
- Modify: `src/features/velog/ui/SkillMap/index.tsx`, `src/widgets/VelogArchive/index.tsx` (스킬 맵 제목)
- Modify: `src/shared/i18n/dictionaries/ko.ts`, `en.ts`

**Interfaces:**

- Consumes: `resolveDictionary(value: string | string[] | undefined): { locale: Locale; dict: Dictionary }`
- Produces: `NotFoundView` 기본 export(클라이언트 컴포넌트, props 없음), `THEME_STORAGE_KEY`·`THEME_INIT_SCRIPT: string`(`@shared/consts/theme`, `'use client'` 없는 모듈), 사전 `writings.skillMap.title`(ko `'스킬 맵'`, en `'Skill Map'`). `SkillMap` props에 `title: string` 추가.

- [ ] **Step 1: 404 공용 화면**
      `src/widgets/NotFound/index.tsx`: `'use client'`. 로케일은 `useSyncExternalStore`로 고른다: `getSnapshot`은 `window.location.pathname`의 첫 세그먼트, `getServerSnapshot`은 `undefined`(→ 기본 로케일), `subscribe`는 아무것도 구독하지 않는 함수. 그 값을 `resolveDictionary`에 넘긴다. `usePathname`을 쓰지 않는 이유: 404는 `/_not-found`로 정적 프리렌더되어 프로덕션 서버 HTML의 pathname이 `_not-found`라 서버·클라이언트 렌더가 어긋난다(plan 검토가 Next 16.2.4 재현 앱에서 확인). `useSyncExternalStore`는 서버 스냅숏으로 hydrate한 뒤 다시 그려 불일치 오류가 나지 않는다. 마크업: 가운데 정렬 세로 묶음, 제목 `h1` `text-3xl font-semibold text-foreground`(`dict.notFound.heading`), 안내 `p` `text-muted-foreground`(`dict.notFound.description`), 홈 `Link`(`href={`/${locale}`}`) Primary CTA 레시피 `bg-foreground text-background rounded-full px-5 py-2 text-sm font-medium transition-colors hover:opacity-90`(`dict.notFound.home`). 세로 여백은 화면 가운데쯤 오게 `min-h-[60vh]` 대신 기존 스케일(`py-24` 등)로 정한다.

- [ ] **Step 2: 로케일 안 404**
      `[locale]/not-found.tsx`는 `metadata` export를 유지하고 본문을 `<NotFoundView />`로 바꾼다. 이 파일은 아래 global-not-found를 켠 뒤에는 페이지가 `notFound()`를 부를 때만 쓰인다(spec이 같은 모양을 요구하니 맞춰 둔다).

- [ ] **Step 3: 로케일 밖 404**
      기존 버그부터 고친다: `layout.tsx`가 `'use client'` 모듈(`ThemeProvider`)의 `THEME_STORAGE_KEY`를 서버에서 문자열에 보간해, 지금 HTML의 스크립트가 `var k='function() { throw new Error("Attempted to call THEME_STORAGE_KEY() from the server ...`로 깨져 있다. `src/shared/consts/theme.ts`를 만들어 `THEME_STORAGE_KEY = 'theme'`과 `THEME_INIT_SCRIPT`(지금 `themeInitScript` 본문)를 두고, `ThemeProvider`는 키를 거기서 import한다(다른 곳이 `ThemeProvider`에서 키를 import하면 그 import도 옮긴다). `layout.tsx`는 `THEME_INIT_SCRIPT`를 쓴다. `[locale]/layout.tsx`에 `export const dynamicParams = false`를 더한다: 지금 `/nope.txt`처럼 proxy matcher가 건너뛰는 경로는 `[locale]='nope.txt'`로 매칭돼 Next 기본 404가 나오고, 이 줄이 있어야 global-not-found로 간다(plan 검토가 재현 앱 dev·prod에서 확인). `src/app/global-not-found.tsx`: `import './globals.css'`, `pretendard` 폰트 변수, `<html lang='ko' className={pretendard.variable} suppressHydrationWarning>`, `<head>`에 `THEME_INIT_SCRIPT`, `<body className='bg-background text-foreground font-pretendard antialiased'>` 안에 `<NotFoundView />`. `metadata`는 `[locale]/not-found.tsx`와 같은 값(`notFoundMeta.title`, `robots: { index: false, follow: false }`). `next.config.ts`에 `experimental: { globalNotFound: true }`를 더한다. 근거: https://nextjs.org/docs/app/api-reference/file-conventions/not-found ("To enable it, add the `globalNotFound` flag in `next.config.ts`", "this file must return a full HTML document", 2026-12-06 확인). `bunx tsc --noEmit`이 이 키가 없다고 하면(정식 기능이 된 경우) 플래그를 빼고 보고에 적는다. 설정을 바꿨으니 개발 서버 재시작이 필요하면 보고에 적고, 아래 404 curl 확인은 컨트롤러가 재시작 뒤 한다.

- [ ] **Step 4: 소개·푸터**
      `Introduce` 본문: 색을 `text-gray-700 dark:text-gray-300`으로, 줄 간격 1.85를 1.75로(`leading-[1.85]` → `leading-[1.75]`, 같은 임의값이 이미 `ActivityCard`에 있다). 굵은 첫 줄은 그대로. `Footer` 버전 글자: `text-caption text-gray-500 dark:text-gray-400`, `uppercase`·넓은 자간 클래스 제거. 저작권 줄은 가운뎃점을 빼 `© 2026 Bang Eunsu` 모양(연도는 지금 코드가 쓰는 값·계산 그대로).

- [ ] **Step 5: 모바일 왼쪽 정렬**
      `SectionTitle`에서 `max-md:justify-center`를 빼고 모바일 크기를 `text-2xl md:text-3xl`로. `ExperienceHead`의 `max-md:items-center`와 날짜 묶음의 `items-center md:items-end`를 `md:items-end`만 남게. `Eduction`의 `max-md:justify-center`·`max-md:items-center`를 뺀다. Run: `grep -rn "max-md:justify-center\|max-md:items-center\|max-md:text-center" src/widgets src/features src/shared/components` 로 남은 섹션 제목·회사명·학교명 줄이 없는지 본다.

- [ ] **Step 6: 한국어 문구**
      `ko.ts`: `header.jdMatchLink` → `'JD 맞춤 분석'`. `lastUpdate.dDayPositive`를 "21일 전" 모양(`'{{days}}일 전'`)으로, `lastUpdate.dDayZero`(`'D - Day'`)를 `'오늘'`로 바꾸고, 괄호가 `LastUpdate` 쪽에서 붙는지 확인해 화면이 `(21일 전)`이 되게 한다. `writings.skillMap.title`을 더한다. `en.ts`는 `skillMap.title: 'Skill Map'`만 더하고 나머지 영어 값은 그대로. `SkillMap`이 `title` prop을 받아 두 곳의 하드코딩 "Skill Map"을 바꾸고, `VelogArchiveWidget`이 `title={t.skillMap.title}`을 넘긴다.

- [ ] **Step 7: 검증**
      Run: `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'`
      Expected: 오류 0.
      아래 404 확인은 `next.config.ts`를 바꿨으니 컨트롤러가 개발 서버를 재시작한 뒤 한다. 구현자는 서버가 응답하면 돌리고, 응답이 옛 설정이면 보고에 적는다.
      Run: `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ko/nope`
      Expected: 404.
      Run: `curl -s http://localhost:3000/nope.txt | grep -c "rounded-full"` (구현 전 0)
      Expected: 1 이상(Next 기본 404가 아니라 프로젝트 모양).
      Run: `curl -s http://localhost:3000/ko | grep -c "Attempted to call THEME_STORAGE_KEY"` 와 `curl -s http://localhost:3000/nope.txt | grep -c "localStorage.getItem('theme')"`
      Expected: 0, 그리고 1 이상(테마 스크립트가 정상 문자열이고 404에도 실림).
      영어 404 문구(`Return Home`)는 클라이언트에서 바뀌므로 curl로 보지 않는다. 평가자가 브라우저에서 `/en/nope`를 보고 콘솔에 hydration 오류가 없는지 본다.
      Run: `curl -s http://localhost:3000/ko | grep -c ">JD Match<"` (구현 전 1)
      Expected: 0. `curl -s http://localhost:3000/en | grep -c ">JD Match<"` → 1 이상(영어는 그대로).
      Run: `curl -s "http://localhost:3000/ko/writings?view=tag" | grep -c "스킬 맵"`
      Expected: 1 이상.

- [ ] **Step 8: Commit**
  ```bash
  git add <이 태스크가 고친·만든 파일들>
  git commit -m "feat: 404 화면과 소개·푸터·모바일 정렬·한국어 문구 정리"
  ```

평가 대상: `/ko/nope`·`/en/nope`·`/nope.txt` 404, 홈 소개·학력·푸터·마지막 업데이트, 모바일 섹션 제목 정렬, `/ko/writings` 스킬 맵 제목, 데스크톱·모바일, 라이트·다크.

### Task 9: design.md 갱신 (I)

**Files:**

- Modify: `docs/design.md`

**Interfaces:**

- Consumes: Task 1~8에서 바뀐 값
- Produces: 없음

- [ ] **Step 1: 값 고치기**
      §3-2 브랜드 액센트: 글자 파랑은 `blue-600`(다크 `blue-400`), `blue-500`은 막대·채움 전용으로 고치고 대상(섹션 제목 글자, 활동·항목 번호, 링크 글자)을 적는다. §4 스케일 표: 섹션 제목 모바일 `text-2xl`, 활동 제목 모바일 `text-body-m`. 카테고리 라벨 줄 아래에 문제·해결 라벨(`text-body-s font-semibold`, 대문자·`tracking-eyebrow` 없음, rose-600/blue-700)을 적는다. §7에 NEW 배지 레시피(`rounded-full bg-rose-600 px-1.5 py-0.5 text-caption font-semibold text-white`)를 더한다. §7 "입력 필드" 레시피의 `focus:ring-ring focus:ring-1 outline-none`을 Task 7의 `focus-visible:outline-2 …` 네 클래스로 바꾼다. §11-10에서 입력 칸 포커스 항목을 해결됨으로 지운다. 새로 적는 값마다 "권장안" 표시를 단다(사용자 결정이 아니라 이번 개선에서 정한 값).

- [ ] **Step 2: 검증**
      Run: `grep -n "blue-600\|NEW\|권장안" docs/design.md`
      Expected: 위 절마다 줄이 나온다.

- [ ] **Step 3: Commit**
  ```bash
  git add docs/design.md
  git commit -m "docs: design.md에 이력서 UI 개선 값 반영"
  ```

### Task 10: 디자인 마무리

메인 세션(컨트롤러)이 design-flow 크기 `마무리`로 돌린다. 서브에이전트에 맡기지 않는다. 규칙 줄: `DS 없음 · src/app/globals.css, docs/design.md`.

- [ ] **Step 1:** 구성·위계 다듬기 — `impeccable:impeccable` layout·polish, 이어서 `interfaces:better-typography`, `interfaces:better-ui`(고치는 모드, 범위는 이 브랜치가 바꾼 파일). 브리프는 위 공통 브리프와 `stages.md` 추가분.
- [ ] **Step 2:** 모션 — `animate`. 대상은 헤더 배경 전환, 채팅 버튼, 툴팁. 새 모션을 더하지 않으면 건너뜀으로 적는다.
- [ ] **Step 3:** 비평·감사 — `impeccable:impeccable` audit, 접근성 `accessibility`.
- [ ] **Step 4:** 실제 화면 확인 — `agent-browser`로 `/ko`·`/en`·`/ko/writings`·`/ko/nope`를 데스크톱 1440·모바일 390, 라이트·다크로 찍고 `document.fonts`에 Pretendard가 `loaded`인지 본다.
- [ ] **Step 5:** 마무리 검사 — design-flow 7단계 Grep을 이 브랜치가 바꾼 줄에 돌린다(`git diff main...HEAD`).
- [ ] **Step 6:** 최종 판정 — rubric.md `## 모델`대로 사용률을 읽고 fable(60 이상이면 opus) 평가자를 띄운다.
- [ ] **Step 7:** 고친 것이 있으면 `bun run lint; bunx tsc --noEmit 2>&1 | grep '^src/'` 뒤 커밋 `feat: 디자인 마무리 다듬기`. design-flow 8단계 기록을 결정 로그에 붙인다. 사용자 최종 확인은 away 모드라 끝 보고의 질문으로 올린다.
