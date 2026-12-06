import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { type FC } from 'react';

import { SKILL_KEYS, type SkillId } from '@shared/consts/skills';
import { VELOG_BASE_URL } from '@shared/consts/velog';
import { cn } from '@shared/shadcn-ui/utils';
import type { IVelogArchive, IVelogPost } from '@shared/types/velog';
import { getPaletteForSkill } from '@shared/utils/tagColor';
import { mapTagToSkillId } from '@shared/utils/utilMapTagToSkill';

import SkillMapArrival from './SkillMapArrival';

interface Props {
  archive: IVelogArchive;
  emptyLabel: string;
  countLabel: string;
  title: string;
}

const SKILL_LABELS: Record<SkillId, string> = {
  [SKILL_KEYS.react]: 'React',
  [SKILL_KEYS.reactNative]: 'React Native',
  [SKILL_KEYS.nextjs]: 'Next.js',
  [SKILL_KEYS.typescript]: 'TypeScript',
  [SKILL_KEYS.javascript]: 'JavaScript',
  [SKILL_KEYS.css]: 'CSS · Tailwind',
  [SKILL_KEYS.stateManagement]: 'State Management',
  [SKILL_KEYS.test]: 'Test',
  [SKILL_KEYS.cs]: 'CS · 자료구조',
  [SKILL_KEYS.retrospect]: '회고',
};

const groupPostsBySkill = (posts: IVelogPost[]): Map<SkillId, IVelogPost[]> => {
  const map = new Map<SkillId, IVelogPost[]>();
  for (const post of posts) {
    const seen = new Set<SkillId>();
    for (const tag of post.tags) {
      const skillId = mapTagToSkillId(tag);
      if (!skillId || seen.has(skillId)) continue;
      seen.add(skillId);
      const list = map.get(skillId) ?? [];
      list.push(post);
      map.set(skillId, list);
    }
  }
  return map;
};

const SkillMap: FC<Props> = ({ archive, emptyLabel, countLabel, title }) => {
  const grouped = groupPostsBySkill(archive.posts);
  const entries = (Object.values(SKILL_KEYS) as SkillId[])
    .map(skillId => ({ skillId, posts: grouped.get(skillId) ?? [] }))
    .filter(entry => entry.posts.length > 0);

  if (entries.length === 0) {
    return (
      <section
        aria-labelledby='writings-skillmap-heading'
        className='text-muted-foreground mx-6 rounded-2xl border border-dashed border-gray-300 bg-white/50 px-6 py-10 text-center text-sm md:mx-auto md:max-w-6xl dark:border-gray-700 dark:bg-gray-950/40'
      >
        <h2 id='writings-skillmap-heading' className='sr-only'>
          {title}
        </h2>
        {emptyLabel}
      </section>
    );
  }

  return (
    <section
      aria-labelledby='writings-skillmap-heading'
      className='flex flex-col gap-4 px-6 md:mx-auto md:max-w-6xl md:px-12'
    >
      <SkillMapArrival />
      <h2
        id='writings-skillmap-heading'
        className='scroll-mt-24 text-sm font-semibold tracking-tight text-gray-800 dark:text-gray-200'
      >
        {title}
      </h2>
      <ul className='grid w-full grid-cols-1 gap-3 md:grid-cols-2'>
        {entries.map(({ skillId, posts }) => {
          const palette = getPaletteForSkill(skillId);
          return (
            <li
              key={skillId}
              data-skill-id={skillId}
              className='w-full min-w-0 scroll-mt-24 rounded-xl data-arrived:ring-2 data-arrived:ring-blue-400/60 data-arrived:ring-offset-2 dark:data-arrived:ring-blue-300/50 dark:data-arrived:ring-offset-gray-950'
            >
              <details className='group border-border block w-full min-w-full overflow-hidden rounded-xl border bg-white transition-colors open:border-gray-300 dark:bg-gray-950/40 open:dark:border-gray-700'>
                <summary
                  className={cn(
                    'flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 select-none [&::-webkit-details-marker]:hidden [&::marker]:hidden',
                    palette.chip,
                  )}
                >
                  <span className='flex items-baseline gap-2 text-[14px] font-semibold tracking-tight'>
                    {SKILL_LABELS[skillId]}
                    <span className='text-caption tabular-nums opacity-80'>
                      {countLabel.replace('{{count}}', String(posts.length))}
                    </span>
                  </span>
                  <ChevronDown
                    className='size-4 transition-transform group-open:rotate-180'
                    aria-hidden
                  />
                </summary>
                <ol className='flex flex-col divide-y divide-gray-100 border-t border-gray-100 dark:divide-gray-800 dark:border-gray-800'>
                  {posts.slice(0, 5).map(post => (
                    <li key={post.id}>
                      <Link
                        href={`${VELOG_BASE_URL}/${post.urlSlug}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-body-s block px-4 py-3 text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-900/40'
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SkillMap;
