import {
  ArrowUpRight,
  BookOpen,
  Clapperboard,
  Github,
  MessageSquare,
  Package,
  ScanSearch,
  Store,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { FC } from 'react';

import type { Locale } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';
import { cn } from '@shared/shadcn-ui/utils';
import type { PortfolioIcon } from '@shared/types/subjects';

interface Props {
  name: string;
  icon: PortfolioIcon;
  isLast?: boolean;
  descriptionList: string[];
  githubLink: string;
  siteLink?: string;
  tools: string[];
  locale: Locale;
}

const ICONS: Record<PortfolioIcon, LucideIcon> = {
  'terminal': Terminal,
  'store': Store,
  'book-open': BookOpen,
  'scan-search': ScanSearch,
  'package': Package,
  'clapperboard': Clapperboard,
  'message-square': MessageSquare,
};

const CTA_BASE =
  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors md:text-body-s';

const CTA_VARIANTS = {
  primary:
    'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-200 dark:hover:bg-blue-500/20',
  secondary:
    'border-border bg-white text-muted-foreground hover:bg-gray-100 dark:bg-gray-900/60 dark:hover:bg-gray-800',
} as const;

const toPortfolioAnchor = (name: string) =>
  `portfolio-${name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;

const PortfolioCard: FC<Props> = ({
  name,
  icon,
  isLast,
  descriptionList,
  githubLink,
  siteLink,
  tools,
  locale,
}) => {
  const dict = getDictionary(locale);
  const Icon = ICONS[icon];
  return (
    <div
      id={toPortfolioAnchor(name)}
      className={cn(
        'target:animate-target-flash flex scroll-mt-24 flex-col gap-5 border-r border-b border-gray-100 p-7 max-md:border-r-0 md:gap-6 md:p-9 md:even:border-r-0 dark:border-gray-800 md:[&:nth-last-child(-n+2)]:border-b-0',
        isLast && 'max-md:border-b-0',
      )}
    >
      <div className='flex flex-col gap-3'>
        <div className='flex items-center gap-3'>
          <span className='border-border bg-muted flex size-11 shrink-0 items-center justify-center rounded-xl border'>
            <Icon className='size-5' aria-hidden='true' />
          </span>
          <h3 className='text-foreground text-lg font-semibold tracking-tight md:text-xl'>
            {name}
          </h3>
        </div>
        <ul className='flex flex-col gap-1.5'>
          {descriptionList.map(description => (
            <li
              key={description}
              className='md:text-body-m text-[14px] leading-relaxed text-gray-700 dark:text-gray-300'
            >
              {description}
            </li>
          ))}
        </ul>
      </div>

      <div className='flex flex-wrap gap-1.5'>
        {tools.map((tool, index) => (
          <span
            key={index}
            className='text-caption rounded-md bg-gray-100 px-2 py-0.5 font-medium text-gray-600 md:text-xs dark:bg-gray-800 dark:text-gray-300'
          >
            {tool}
          </span>
        ))}
      </div>

      <div className='mt-auto flex flex-wrap items-center gap-2 pt-1'>
        <Link
          href={githubLink}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`${name} GitHub (${dict.externalLink.newTab})`}
          className={cn(CTA_BASE, CTA_VARIANTS.secondary)}
        >
          <Github className='size-3.5' aria-hidden='true' />
          GitHub
          <span className='sr-only'> ({dict.externalLink.newTab})</span>
        </Link>
        {siteLink && (
          <Link
            href={siteLink}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${name} Live (${dict.externalLink.newTab})`}
            className={cn(CTA_BASE, CTA_VARIANTS.primary)}
          >
            <ArrowUpRight className='size-3.5' aria-hidden='true' />
            Live
            <span className='sr-only'> ({dict.externalLink.newTab})</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default PortfolioCard;
