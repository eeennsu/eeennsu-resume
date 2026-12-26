# Design Guide — eunsu-resume

이 문서는 **현재 코드에 실제로 쓰이는 디자인 패턴을 정리한 기록**이다.
새 UI를 만들거나 기존 UI를 고칠 때 여기 정의된 값을 먼저 찾고, 없을 때만 새로 만든다.

> 스캔 기준: `src/widgets`, `src/features`, `src/shared/components`, `src/app/globals.css`
>
> 값은 스캔 시점의 스냅샷이다. 토큰은 `src/app/globals.css` 의 `@theme` 가 기준이고, 이 문서와 코드가 다르면 코드를 따른다.

---

## 1. 스택

| 항목       | 선택                                                             |
| ---------- | ---------------------------------------------------------------- |
| CSS        | Tailwind CSS v4 (`@theme` / `@theme inline` 디렉티브, CSS-first) |
| 컴포넌트   | shadcn/ui — `accordion`, `dialog`, `popover`, `tooltip` 만 설치  |
| 프리미티브 | Radix UI (accordion, dialog, popover, separator, tooltip)        |
| 아이콘     | `lucide-react`                                                   |
| 애니메이션 | `motion` (v12, `motion/react`) + `tw-animate-css`                |
| variant    | `class-variance-authority` (cva) + `tailwind-merge` (`cn`)       |
| 다크모드   | `.dark` 클래스 기반 (`@custom-variant dark (&:is(.dark *))`)     |
| 폰트       | Pretendard(기본) / Open Sans(영문 강조)                          |

포매팅은 `prettier-plugin-tailwindcss`가 클래스 순서를 자동 정렬한다. 클래스 순서는 손으로 맞추지 않는다.

---

## 2. 레이아웃

### 컨테이너

[layout.tsx](../src/app/%5Blocale%5D/layout.tsx)에서 정의된다.

```tsx
<div className='3xl:max-w-7xl mx-auto max-w-(--breakpoint-xl) grow px-3 xl:px-0'>
```

- 최대 폭: `--breakpoint-xl` (1280px). `globals.css` 에 `--breakpoint-3xl` 이 없어서 `3xl:` 클래스는 CSS 를 만들지 않는다
- 좌우 패딩: 모바일 `px-3`, `xl` 이상에서 0 (컨테이너가 이미 여백을 가짐)
- 읽는 본문(소개, 경력 활동의 요약과 성과 목록): `max-w-3xl`. 데스크톱에서 한 줄이 약 75자까지 길어져서 줄 길이를 제한했다

**위젯은 자체 컨테이너를 만들지 않는다.** 예외는 fixed 인 [Header](../src/widgets/Header/index.tsx) — 페이지 컨테이너 밖에 있어서 같은 폭 클래스(`max-w-(--breakpoint-xl) px-3 xl:px-0`)를 그대로 반복한다.

### 섹션 배치

[page.tsx](../src/app/%5Blocale%5D/page.tsx):

```tsx
<main className='flex flex-col gap-10 md:gap-16'>
```

섹션 간 간격은 `main`이 소유한다. 위젯에 `mt-*` / `mb-*`를 붙이지 않는다.

### 위젯 내부 표준 골격

```tsx
<AnimatedSection className='flex w-full max-md:flex-col max-md:gap-4'>
  <SectionTitle>{dict.sections.xxx}</SectionTitle>
  <div className='flex w-full grow flex-col'>{/* 본문 */}</div>
</AnimatedSection>
```

데스크톱은 **좌측 제목 + 우측 본문** 2컬럼, 모바일은 세로 스택. `SectionTitle`이 `md:min-w-[210px]`로 좌측 컬럼 폭을 고정한다.

### 브레이크포인트

- 모바일 우선이 아니라 **`max-md:` 역방향 유틸을 자주 쓴다** (기존 코드 컨벤션). 새 코드도 이를 따른다.
- 실사용: `max-md` / `md` / `xl`. `sm`은 [Header](../src/widgets/Header/index.tsx)와 [JdMatch](../src/widgets/JdMatch/index.tsx) 모달에만 쓰고, `lg`, `2xl`은 쓰지 않는다.

---

## 3. 컬러

### 3-1. 두 계층이 공존한다 (⚠️ 현재 분열 상태)

**A. 시맨틱 토큰** — shadcn 기본 slate 계열 oklch. [globals.css](../src/app/globals.css)의 `:root` / `.dark`

`background` `foreground` `card` `popover` `primary` `secondary` `muted` `accent` `destructive` `border` `input` `ring` `chart-1~5`

사용 예 (최신 코드 — [JdMatch](../src/widgets/JdMatch/index.tsx)):

```tsx
className = 'border-border bg-muted/30';
className = 'bg-foreground text-background'; // primary CTA
```

**B. 원시 팔레트** — Tailwind 기본 색상 직접 사용. 제목 글자와 카드 외곽선은 A로 옮겼고, 본문 글자·카드 배경·내부 구분선에 남아 있다.

| 계열      | 용도                                            |
| --------- | ----------------------------------------------- |
| `gray-*`  | 텍스트 / 보더 / 배경 / divide                   |
| `blue-*`  | 브랜드 액센트                                   |
| `emerald` | 긍정 상태 (매칭됨, 성공)                        |
| `amber`   | 주의 상태 (갭, 경고)                            |
| `rose`    | 부정 상태 (Problem 라벨, 낮은 적합도), NEW 배지 |
| `slate`   | Tooltip 배경, Badge gray variant                |

> **규칙**: 새로 만드는 컴포넌트는 **시맨틱 토큰(A)을 우선** 쓴다. 팔레트(B)는 브랜드 파랑(§3-2), 상태색(§3-3)이나 기존 컴포넌트를 수정할 때만.

### 3-2. 브랜드 액센트

**blue** — 유일한 브랜드 컬러. 글자는 흰 배경 대비를 맞추려고 채움보다 한 단계 진하게 쓴다 (권장안).

- 글자: `text-blue-600 dark:text-blue-400`. 대상은 섹션 제목 글자([SectionTitle](../src/shared/components/SectionTitle/index.tsx)), 활동·항목 번호([ActivityCard](../src/features/experience/ui/ActivityCard/index.tsx)), 링크 글자. 스킬 카테고리 라벨([SkillCard](../src/features/skill/ui/Card/index.tsx))은 `text-blue-600 dark:text-blue-300`
- 막대·채움 전용: `bg-blue-500 dark:bg-blue-400` (섹션 제목 옆 막대 등). `blue-500`을 글자에 쓰지 않는다
- 포커스 링: `outline-blue-500 dark:outline-blue-400`

### 3-3. 상태색

| 의미      | 라이트                                                  | 다크                                             |
| --------- | ------------------------------------------------------- | ------------------------------------------------ |
| 긍정/매칭 | `text-emerald-600` `bg-emerald-50` `border-emerald-200` | `dark:text-emerald-300` `dark:bg-emerald-500/10` |
| 주의/갭   | `text-amber-600` `bg-amber-50` `border-amber-200`       | `dark:text-amber-300` `dark:bg-amber-500/10`     |
| 부정/문제 | `text-rose-600` `bg-rose-50` `border-rose-200/50`       | `dark:text-rose-400` `dark:bg-rose-500/10`       |
| 링크/외부 | `text-blue-600` `bg-blue-50/60` `border-blue-200`       | `dark:text-blue-300` `dark:bg-blue-500/10`       |

다크모드 배경은 **반투명** `-500/10` 을 쓴다. 불투명 다크 배경은 카드 위에 얹었을 때 뜬다.

`rose`는 [ActivityCard](../src/features/experience/ui/ActivityCard/index.tsx)의 Problem 라벨과 [JdMatch](../src/widgets/JdMatch/index.tsx)의 낮은 적합도 밴드에 쓰인다. `destructive` 시맨틱 토큰과 역할이 겹치므로 혼용하지 않는다 — 에러는 `text-destructive`, 콘텐츠상의 "문제/약점"은 `rose`.

### 3-4. 텍스트 위계

| 역할      | 라이트                                       | 다크                               |
| --------- | -------------------------------------------- | ---------------------------------- |
| 제목      | `text-foreground`                            | 자동                               |
| 본문      | `text-gray-700`                              | `dark:text-gray-300`               |
| 보조      | `text-muted-foreground`                      | 자동                               |
| 메타/캡션 | `text-muted-foreground` 또는 `text-gray-500` | 자동 / 원시는 `dark:text-gray-400` |
| 비활성    | `text-gray-400`                              | `dark:text-gray-500`               |

### 3-5. 보더 / 구분선

| 역할          | 클래스                                             |
| ------------- | -------------------------------------------------- |
| 카드 외곽선   | `border-border`                                    |
| 내부 구분선   | `border-gray-100 dark:border-gray-800`             |
| 리스트 divide | `divide-gray-100 dark:divide-gray-800`             |
| hover 강조    | `hover:border-gray-300 dark:hover:border-gray-700` |

`border-border`는 다크에서 자동 전환된다. 원시 구분선은 라이트가 100이든 200이든 **다크는 800**으로 맞춘다. 다크에서는 100↔200 차이가 보이지 않기 때문.

### 3-6. 카드 배경

```
라이트: bg-white
다크:   dark:bg-gray-900/60  (칩·소형)
        dark:bg-gray-950/40  (큰 카드)
```

---

## 4. 타이포그래피

### 폰트

```tsx
body        → font-pretendard  (한글 본문 전체)
.open-sans  → SectionTitle 등 영문 강조
```

`.open-sans`는 [globals.css](../src/app/globals.css)의 커스텀 클래스. Tailwind 유틸이 아니다.

### 스케일

한글 가독성을 위해 기본 스텝 사이를 메우는 크기는 `@theme` 의 시맨틱 사이즈 토큰으로 쓴다 — `text-caption`(11px) / `text-body-s`(13px) / `text-body-m`(15px). 줄높이가 토큰에 들어 있다. 임의값 `text-[Npx]` 는 토큰에 없는 크기(`14px`, `17px`, `22px` 등)에만 쓴다. 자간 토큰 `tracking-eyebrow`(0.14em) 도 있다.

| 용도                      | 모바일         | 데스크톱         |
| ------------------------- | -------------- | ---------------- |
| 이름 (h1)                 | `text-3xl`     | `md:text-4xl`    |
| 섹션 제목 (h2)            | `text-2xl`     | `md:text-3xl`    |
| 활동 제목 (h3)            | `text-body-m`  | `md:text-xl`     |
| 항목 제목 (h4)            | `text-body-m`  | `md:text-[17px]` |
| 본문                      | `text-[14px]`  | `md:text-body-m` |
| 보조 본문                 | `text-sm`      | `md:text-body-m` |
| 메타 / 캡션               | `text-xs`      | `md:text-body-s` |
| 칩 / 태그                 | `text-caption` | `md:text-xs`     |
| 카테고리 라벨 (uppercase) | `text-caption` | `md:text-xs`     |
| 문제·해결 라벨            | `text-body-s`  | —                |

권장안:

- 섹션 제목 `text-2xl`, 활동 제목 `text-body-m`.
- 문제·해결 라벨은 `font-semibold`에 대문자·`tracking-eyebrow` 없이 쓴다. 문제 `text-rose-700 dark:text-rose-400`, 해결 `text-blue-700 dark:text-blue-400` ([ActivityCard](../src/features/experience/ui/ActivityCard/index.tsx)). 문제 라벨은 `bg-muted/40` 위에서 rose-600이 4.3:1로 AA에 못 미쳐 rose-700으로 올렸다.
- 경력 성과 줄의 굵은 수치는 줄 안에서 끊기지 않는다 (`[&_strong]:whitespace-nowrap`).
- 모바일 헤더 이름 `text-sm font-bold text-gray-900`(`sm:text-2xl sm:font-semibold sm:text-gray-800`), 모바일 nav 링크 `max-sm:px-2` ([Header](../src/widgets/Header/index.tsx)). nav 링크(`font-medium text-gray-700`)와는 굵기·색으로 가른다. 크기는 올리지 않는다: 스크롤바가 있는 375px 폭에서 영문 이름 옆 여유가 0px이다. 헤더가 숨은 상태의 nav 묶음에는 `rounded-md bg-white/70 backdrop-blur-md dark:bg-gray-950/60`을 건다: 프로필 사진의 흰 배경 위에서도 글자가 읽힌다.

### 자간 / 행간 / 한글 처리

```tsx
tracking-tight        // 제목 (h1~h4)
tracking-[0.18em] uppercase  // 카테고리 라벨 전용
leading-relaxed       // 본문 리스트
leading-snug          // 제목 줄바꿈
break-keep            // ⚠️ 한글 제목·문장에 필수 — 단어 중간 줄바꿈 방지
tabular-nums          // 날짜·숫자 정렬
```

**한글 텍스트에는 `break-keep`을 반드시 붙인다.**

---

## 5. 스페이싱

### 권장 스케일 (⚠️ 현재 미준수 — §11 참조)

| 토큰  | px  | 용도                       |
| ----- | --- | -------------------------- |
| `1.5` | 6   | 아이콘 ↔ 라벨, 인라인 요소 |
| `2`   | 8   | 칩/태그 사이               |
| `3`   | 12  | 리스트 항목, 소형 그룹     |
| `4`   | 16  | 카드 내부 블록 간          |
| `5`   | 20  | 카드 내부 큰 블록 간       |
| `6`   | 24  | 카드 패딩(모바일), 그룹 간 |
| `8`   | 32  | 카드 패딩(데스크톱)        |
| `10`  | 40  | 섹션 내 대블록             |
| `16`  | 64  | 섹션 간 (데스크톱)         |

`gap-2.5` / `gap-7` / `gap-9` / `gap-3.5` 같은 중간값은 새로 도입하지 않는다.

### 반응형 패딩 패턴

```tsx
p-6  md:p-8       // 카드 (권장. 현재 카드는 p-5 md:p-6, p-7 md:p-9 로 갈린다)
px-5 md:px-7      // 아코디언 아이템
py-5 md:py-6      // 행
py-7 md:py-9      // 큰 행
```

---

## 6. Radius / 그림자

### Radius

기준값은 `--radius: 0.625rem` (10px). [globals.css](../src/app/globals.css)의 `:root`

| 클래스         | 값   | 용도                                         |
| -------------- | ---- | -------------------------------------------- |
| `rounded-sm`   | 6px  | Badge                                        |
| `rounded-md`   | 8px  | 칩, 태그, 소형 링크 버튼                     |
| `rounded-xl`   | 14px | 카드, 아코디언 아이템, textarea, 아이콘 박스 |
| `rounded-2xl`  | 16px | 프로필 이미지                                |
| `rounded-full` | ∞    | pill 버튼, 진행 바, 스코어 칩                |

`rounded-lg`는 기존 사용처(언어·테마 토글, BehindTheScenes, JdMatch 결과)가 있지만 새로 쓰지 않는다.

### 그림자

거의 쓰지 않는다.

**깊이는 그림자가 아니라 보더 + 배경 대비로 표현한다.** 예외: 프로필 이미지(`shadow-sm ring-1`), 플로팅 요소.

---

## 7. 컴포넌트 레시피

실제 코드에서 추출한 패턴. 새 UI는 여기서 복사해 시작한다.

### 칩 / 태그 (읽기 전용)

```tsx
<span className='text-caption rounded-md bg-gray-100 px-2 py-0.5 font-medium text-gray-600 md:text-xs dark:bg-gray-800 dark:text-gray-300'>
```

### 아웃라인 칩 (스킬 항목)

```tsx
<span className='text-body-s border-border text-muted-foreground rounded-md border bg-white px-2.5 py-1 font-medium md:text-sm dark:bg-gray-900/60'>
```

### 외부 링크 버튼

```tsx
<Link
  target='_blank'
  rel='noopener noreferrer'
  aria-label={`${name} GitHub (${dict.externalLink.newTab})`}
  className='border-border text-muted-foreground md:text-body-s inline-flex items-center gap-1.5 rounded-md border bg-white px-2.5 py-1 text-xs font-medium transition-colors hover:bg-gray-100 dark:bg-gray-900/60 dark:hover:bg-gray-800'
>
  <Github className='size-3.5' aria-hidden='true' />
  GitHub
  <span className='sr-only'> ({dict.externalLink.newTab})</span>
</Link>
```

외부 링크 3종 세트는 항상 함께: `target='_blank'` + `rel='noopener noreferrer'` + `aria-label` + `sr-only` 새 탭 안내.

### Primary CTA (pill)

```tsx
<button className='bg-foreground text-background flex shrink-0 items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50'>
```

hover는 색 교체가 아니라 `opacity-90`. 다크모드 대응이 자동으로 된다. 바뀌는 것이 불투명도라 전환도 `transition-opacity`다(권장안. `transition-colors`는 opacity를 건너뛰어 hover가 끊겨 보인다).

### 인터랙티브 카드 (클릭 가능)

```tsx
<Link className='border-border flex h-full flex-col gap-2 rounded-xl border bg-white p-4 transition-colors hover:border-blue-500/40 hover:bg-gray-50/70 md:p-5 dark:bg-gray-950/40 dark:hover:border-blue-400/40 dark:hover:bg-gray-900/60'>
```

[VelogPostMiniCard](../src/features/velog/ui/VelogPostMiniCard/index.tsx)에서 뽑았다. 원본에는 모서리에 맞춘 `focus-visible:ring-2` 포커스 링도 있다.

### NEW 배지 (권장안)

```tsx
<span className='text-caption shrink-0 rounded-full bg-rose-600 px-1.5 py-0.5 font-semibold text-white'>
```

최근 글 제목 옆에 붙인다 ([VelogPostCard](../src/features/velog/ui/VelogPostCard/index.tsx)).

### 스킬 `+N` 링크 (권장안)

[RelatedPostsInline](../src/shared/components/CrossLinkBadge/RelatedPostsInline.tsx). 이웃 배지와 같은 `rounded-md`(알약 `rounded-full` 아님), `border-blue-300 text-blue-600 font-semibold`.

### 스킬 맵 도착 표시 (권장안)

[SkillMap](../src/features/velog/ui/SkillMap/index.tsx) 항목은 `data-arrived:ring-2 data-arrived:ring-blue-400/60 data-arrived:ring-offset-2`(다크 `ring-blue-300/50`, `ring-offset-gray-950`)를 받는다. ActivityCard의 `target:` 링과 같은 모양이다.

### 404 화면 (권장안)

[NotFound](../src/widgets/NotFound/index.tsx). `flex-col items-center gap-3 py-24 text-center` 안에 제목(`text-foreground text-3xl font-semibold tracking-tight`), 안내(`text-muted-foreground break-keep`), Primary CTA(위 pill 레시피에 `mt-3`)를 쌓는다. 헤더·푸터가 없는 [global-not-found](../src/app/global-not-found.tsx)에서는 `body`를 `flex min-h-dvh flex-col justify-center`로 두어 화면 가운데에 놓는다(권장안).

### 입력 필드 (권장안)

```tsx
<textarea className='border-border bg-background w-full resize-none rounded-xl border px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:opacity-60 max-md:text-base dark:focus-visible:outline-blue-400' />
```

`focus:ring-1`은 1px이라 WCAG 2.2 SC 2.4.13(2px·3:1)에 못 미친다. 입력 필드에 쓰지 않는다.

모바일(`max-md`)에서는 `text-base`(16px)로 올린다. iOS Safari는 16px보다 작은 입력 칸에 초점이 가면 화면을 확대한다(권장안).

스크롤되는 오버레이 본문(채팅 패널, JD 모달)에는 `overscroll-contain`을 붙여 끝에서 뒤 페이지가 따라 스크롤되지 않게 한다(권장안).

### Turnstile 래퍼 (권장안)

[AiChat](../src/widgets/AiChat/index.tsx)는 위젯을 고정 `mt-2` 래퍼로 감싼다. 위젯 iframe이 닫힌 shadow DOM 안이라 `has-[iframe]:`로 감지할 수 없다.

### 아이콘 박스

```tsx
<span className='border-border bg-muted flex size-11 shrink-0 items-center justify-center rounded-xl border'>
```

### 아이콘 크기

`size-3.5`(칩 내부) / `size-5`(아코디언 셰브론) / `size-11`(아이콘 박스). 항상 `size-*` 사용, `w-* h-*` 조합 금지.

장식용 아이콘은 `aria-hidden='true'`.

### Badge (⚠️ 현재 미사용 — §11-7)

[Badge](../src/shared/components/Badge/index.tsx) — cva 기반. variant 7종(`gray` `cyan` `orange` `emerald` `black` `dark` `blue`), size 3종(`sm` `md` `lg`). `md`/`lg`는 compound variant로 모바일에서 자동 축소된다.

**어디에서도 import되지 않는다.** 지금 칩/태그는 전부 인라인 클래스로 직접 작성되고 있다. 새 칩을 만든다면 인라인 대신 이 컴포넌트를 쓰거나, 아예 삭제하고 레시피만 남기는 쪽으로 정리해야 한다.

### 스켈레톤

```tsx
<div className='bg-muted h-2 w-full rounded-full' />
<div className='bg-muted h-6 w-28 rounded-full' />
```

실제 콘텐츠의 형태를 모사한다 (텍스트 줄 = `h-2`, 칩 = `h-6` + 가변 폭).

---

## 8. 모션

### 섹션 진입

홈 본문의 섹션 위젯은 모두 [AnimatedSection](../src/shared/components/AnimatedSection/index.tsx)으로 감싼다.

```tsx
initial={{ opacity: 0, y: 16 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: '-80px' }}
transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
```

`useReducedMotion()`이 true면 애니메이션 없이 렌더한다. 새 모션 컴포넌트도 이 가드를 반드시 넣는다.

### easing

| 커브                          | 용도                       |
| ----------------------------- | -------------------------- |
| `[0.16, 1, 0.3, 1]`           | 진입 애니메이션 (expo-out) |
| `cubic-bezier(0.32,0.72,0,1)` | 아코디언 열림/닫힘         |

### duration

| 값    | 용도          |
| ----- | ------------- |
| 200ms | 즉각 피드백   |
| 280ms | 아코디언 닫힘 |
| 300ms | 일반 트랜지션 |
| 360ms | 아코디언 열림 |
| 500ms | 섹션 진입     |

닫힘은 열림보다 짧게 (280 vs 360).

### 트랜지션 유틸

`transition-colors`가 표준. `transition-all`은 예외적으로만.

### 전역 reduced-motion

[globals.css](../src/app/globals.css)의 `prefers-reduced-motion` 블록에서 모든 애니메이션/트랜지션/스크롤을 무력화한다. 이미 처리되어 있으므로 CSS 애니메이션마다 개별 가드를 넣을 필요 없다.

---

## 9. 다크모드

- `.dark` 클래스 기반. `ThemeProvider` + `localStorage`(`THEME_STORAGE_KEY`) + `layout.tsx`의 인라인 `THEME_INIT_SCRIPT`로 FOUC 방지.
- `light` / `dark` / `system` 3상태.
- `<html>`에 `suppressHydrationWarning` 필수.
- `viewport.themeColor`도 라이트/다크 각각 지정됨 (`#ffffff` / `#0a0e1a`).

### 체크리스트

- [ ] 원시 팔레트(`gray-*`, 상태색)의 `text-` / `bg-` / `border-` 에 `dark:` 짝이 있는가 (시맨틱 토큰은 다크에서 자동 전환되므로 짝을 붙이지 않는다)
- [ ] 다크 배경은 반투명(`/30`, `/40`, `/60`)을 썼는가
- [ ] 원시 팔레트의 다크 보더는 `gray-800`으로 통일했는가
- [ ] 상태색 다크는 `-300`(전경) / `-500/10`(배경) 조합인가

---

## 10. 접근성

이미 지켜지고 있는 것들 — 새 코드도 유지한다.

| 항목           | 구현                                                            |
| -------------- | --------------------------------------------------------------- |
| 포커스 링      | [globals.css](../src/app/globals.css) 전역 `focus-visible`      |
| reduced-motion | 전역 CSS + `useReducedMotion()` 훅                              |
| 외부 링크      | `aria-label` + `sr-only` 새 탭 안내                             |
| 장식 아이콘    | `aria-hidden='true'`                                            |
| 시맨틱 태그    | `main` / `section` / `figure` / `h1~h4` / `ul` / `ol` 계층 준수 |
| 이미지         | `alt`은 i18n dict 경유, 히어로는 `priority` + `sizes`           |
| 스크롤         | `scroll-smooth` (reduced-motion 시 `auto`)                      |

포커스 링은 전역에서 처리되므로 **컴포넌트마다 `focus:outline-none`을 붙이지 않는다.**

---

## 11. 알려진 불일치 (개선 후보)

현재 코드 상태를 있는 그대로 기록한다.

### 11-2. 시맨틱 토큰 vs 원시 팔레트 분열

- 옮긴 것: 제목 글자 `text-foreground`, 보조 글자 `text-muted-foreground`, 카드 외곽선 `border-border` — 시맨틱
- 남은 것(Profile, Skill, Portfolio, Experience): 카드 배경 `bg-white dark:bg-gray-950/40`, 본문 글자 `text-gray-700`, 내부 구분선 `divide-gray-100` — 원시 팔레트

같은 화면 안에서 두 방식이 섞여 있다. 통일하려면 원시 팔레트 → 시맨틱 방향이 맞다 (다크모드 클래스가 절반으로 줄어듦).

### 11-3. 스페이싱 스케일 미정

§5 권장 스케일에 없는 중간값이 남아 있다: `gap-2.5`, `gap-7`, `gap-9`. 축별 유틸에도 `gap-y-3.5` 같은 값이 섞여 있다.

### 11-4. 토큰 밖 폰트 사이즈 임의값

`text-caption` / `text-body-s` / `text-body-m` 에 없는 `text-[Npx]` 가 남아 있다. `10px` `12.5px` `13.5px` `14px` `14.5px` `17px` `22px` `26px`.

`13.5px`↔`14px`↔`14.5px`는 시각적으로 구분되지 않는다. 자주 쓰는 크기는 `@theme`에 스텝으로 등록하면 임의값 없이 쓸 수 있다.

### 11-5. Radius 사용처 기준 부재

§6 표는 현재 관찰된 용법을 사후 정리한 것이지 강제된 규칙이 아니다. `rounded-lg` 사용처는 다른 값으로 흡수 가능.

### 11-6. 브랜드 아이덴티티 약함

시맨틱 토큰이 shadcn 기본 slate 그대로다. 액센트는 Tailwind 기본 `blue` 하나. 이력서 포트폴리오인데 색으로 기억되는 지점이 없다.

### 11-7. Badge 컴포넌트 전체가 죽어 있음

[Badge](../src/shared/components/Badge/index.tsx)를 import하는 파일이 **0개**다. variant 7종 × size 3종 + compound variant까지 다 구현돼 있지만 렌더되는 곳이 없다.

대신 칩/태그가 [SkillBadge](../src/features/skill/ui/SkillBadge/index.tsx), [PortfolioCard](../src/features/portfolio/ui/Card/index.tsx), [JdMatch](../src/widgets/JdMatch/index.tsx), [TagChip](../src/shared/components/TagChip/index.tsx) 네 곳에서 각각 **다른 클래스**로 작성돼 있다 (`rounded-md` vs `rounded-full`, `text-caption` vs `text-xs` vs `text-body-s`).

선택지: (a) 인라인 칩들을 Badge로 흡수, (b) Badge 삭제하고 §7 레시피만 유지.

### 11-8. Tooltip 기본 스타일이 매번 덮여 있음

[SharedTooltip](../src/shared/components/Tooltip/index.tsx)이 shadcn [tooltip](../src/shared/shadcn-ui/ui/tooltip.tsx) 기본값(`bg-primary text-primary-foreground py-1.5`)을 `bg-slate-700 py-2 dark:bg-slate-200 dark:text-slate-900`로 덮는다. `bg-primary`가 이미 다크모드 반전을 처리하므로 수동 `dark:` 클래스는 같은 일을 두 번 하는 셈이다.

### 11-9. 다크모드 틴트 계산식이 갈림

은은한 색 틴트는 대부분 `dark:bg-*-500/10`인데, [JdMatch](../src/widgets/JdMatch/index.tsx) 점수 패널만 `-500/[0.04]`다. `-500/10`이 라이트의 `-50`과 밝기 대응이 가장 잘 맞으니 이쪽으로 모은다.

### 11-10. 접근성 미해결

- [Certification](../src/widgets/Certification/index.tsx) 항목만 `span`이다(다른 섹션 항목은 `h3`). 단순 나열이라 그대로 둘지는 판단이 필요하다

---

## 12. 새 UI 만들 때 순서

1. **§7 레시피**에 비슷한 패턴이 있는지 먼저 본다
2. 색은 **시맨틱 토큰(§3-1 A)** 우선, 브랜드 파랑과 상태색만 팔레트
3. 간격은 **§5 권장 스케일**에서 고른다
4. 한글 텍스트에 `break-keep`
5. 모션은 `AnimatedSection`으로 감싸거나 `useReducedMotion()` 가드
6. 다크모드 **§9 체크리스트** 통과
7. 외부 링크면 `rel` + `aria-label` + `sr-only` 3종 세트
8. `bun run lint`
