import { type FC } from 'react';

import SharedTooltip from '@shared/components/Tooltip';
import { type SkillId } from '@shared/consts/skills';
import type { Locale } from '@shared/i18n/config';

interface Props {
  count: number;
  skillId: SkillId;
  locale: Locale;
  ariaLabel: string;
}

const RelatedPostsInline: FC<Props> = ({ count, skillId, locale, ariaLabel }) => {
  if (count === 0) return null;
  const label = ariaLabel.replace('{{count}}', String(count));
  // 일반 <a>: 클라이언트 이동은 /writings의 loading.tsx가 떠 있는 동안 해시 스크롤이 끝나고 :target도 갱신되지 않는다.
  return (
    <SharedTooltip content={label} asChild>
      <a
        href={`/${locale}/writings?view=tag#skill-map-${skillId}`}
        aria-label={label}
        className='text-caption ml-1 inline-flex items-center rounded-md border border-blue-300 bg-transparent px-2 py-1 font-semibold text-blue-600 transition-colors hover:border-blue-400 hover:bg-blue-50 dark:border-blue-500/40 dark:text-blue-300 dark:hover:border-blue-400/60 dark:hover:bg-blue-500/10'
      >
        +{count}
      </a>
    </SharedTooltip>
  );
};

export default RelatedPostsInline;
