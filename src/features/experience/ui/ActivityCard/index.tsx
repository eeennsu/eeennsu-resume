import { FC, type ReactNode } from 'react';

import Markdown from '@shared/components/Markdown';
import type { Locale } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@shared/shadcn-ui/ui/accordion';
import { IActivity } from '@shared/types/subjects';

type Props = IActivity & {
  index: number;
  locale: Locale;
  children?: ReactNode;
};

const toYearMonth = (date: string) => {
  const parts = date.replace(/-/g, '.').split('.');
  if (parts.length < 2) return date;
  return `${parts[0]}.${parts[1]}`;
};

const formatPeriod = (inProgressLabel: string, start?: string, end?: string) => {
  if (!start) return null;

  return `${toYearMonth(start)} ~ ${end ? toYearMonth(end) : inProgressLabel}`;
};

const ActivityCard: FC<Props> = ({
  id,
  startDate,
  endDate,
  title,
  summary,
  doneList,
  index,
  locale,
  children,
}) => {
  const dict = getDictionary(locale);
  const periodText = formatPeriod(dict.experience.activityInProgress, startDate, endDate);

  return (
    <AccordionItem
      id={`experience-${id}`}
      value={`activity-${index}`}
      className='border-border scroll-mt-24 overflow-hidden rounded-xl border bg-white px-5 transition-colors target:ring-2 target:ring-blue-400/60 target:ring-offset-2 hover:border-gray-300 data-[state=open]:border-gray-300 md:px-7 dark:bg-gray-950/40 dark:target:ring-blue-300/50 dark:target:ring-offset-gray-950 dark:hover:border-gray-700 dark:data-[state=open]:border-gray-700'
    >
      <AccordionTrigger className='cursor-pointer gap-4 py-5 hover:no-underline motion-safe:active:scale-[0.997] md:py-6 [&>svg]:size-5 [&>svg]:text-gray-500 dark:[&>svg]:text-gray-400'>
        <div className='flex flex-1 flex-col gap-1.5 text-left'>
          {periodText && (
            <p className='text-muted-foreground md:text-body-s text-xs tracking-tight tabular-nums'>
              {periodText}
            </p>
          )}
          <div className='flex items-baseline gap-4'>
            <span className='w-6 shrink-0 text-base font-semibold tracking-[0.08em] text-blue-600 tabular-nums md:w-7 md:text-xl dark:text-blue-400'>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className='text-foreground text-body-m leading-snug font-semibold text-balance break-keep md:text-xl'>
              {title}
            </span>
          </div>
          {summary && (
            <div className='text-body-s md:text-body-m text-muted-foreground [&_strong]:text-foreground max-w-3xl pl-10 break-keep md:pl-11 [&_strong]:font-semibold [&_strong]:whitespace-nowrap [&_strong]:tabular-nums'>
              <Markdown>{summary}</Markdown>
            </div>
          )}
        </div>
      </AccordionTrigger>

      <AccordionContent className='pt-0 pb-7 md:pb-9'>
        <div className='border-t border-gray-100 pt-6 md:pt-7 dark:border-gray-800'>
          {children && (
            <div className='mb-6 border-b border-gray-100 pb-6 md:mb-7 md:pb-7 dark:border-gray-800'>
              {children}
            </div>
          )}
          <ol className='flex max-w-3xl flex-col divide-y divide-gray-100 dark:divide-gray-800'>
            {doneList?.map((done, j) => (
              <li
                key={`${done.subject}-${j}`}
                className='flex flex-col gap-4 py-7 first:pt-0 last:pb-0 md:py-9'
              >
                <h4 className='text-body-m text-foreground flex items-baseline gap-2.5 font-semibold text-pretty break-keep md:text-[17px]'>
                  <span className='shrink-0 text-blue-600 tabular-nums dark:text-blue-400'>
                    {j + 1}.
                  </span>
                  <span className='flex-1'>
                    <Markdown>{done.subject}</Markdown>
                  </span>
                </h4>

                {done.details && done.details.length > 0 && (
                  <ul className='flex flex-col gap-4 pl-5'>
                    {done.details.map((detail, k) => {
                      if (typeof detail === 'string') {
                        return (
                          <li
                            key={k}
                            className='text-body-m list-outside list-disc leading-relaxed break-keep text-gray-700 marker:text-gray-300 dark:text-gray-300 dark:marker:text-gray-600'
                          >
                            <Markdown>{detail}</Markdown>
                          </li>
                        );
                      }

                      return (
                        <li key={k} className='-ml-5 list-none'>
                          <ProblemSolution
                            problem={detail.problem}
                            solution={detail.solution}
                            problemLabel={dict.experience.problemLabel}
                            solutionLabel={dict.experience.solutionLabel}
                          />
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

interface ProblemSolutionProps {
  problem: string;
  solution: string;
  problemLabel: string;
  solutionLabel: string;
}

const ProblemSolution: FC<ProblemSolutionProps> = ({
  problem,
  solution,
  problemLabel,
  solutionLabel,
}) => (
  <div className='bg-muted/40 px-4 py-3.5 md:px-5 md:py-4'>
    <div className='flex flex-col gap-1.5 md:flex-row md:gap-5'>
      <span className='text-body-s shrink-0 font-semibold text-rose-700 md:mt-0.75 md:w-16 dark:text-rose-400'>
        {problemLabel}
      </span>
      <div className='text-body-m flex-1 leading-[1.75] break-keep text-gray-700 dark:text-gray-300'>
        <Markdown>{problem}</Markdown>
      </div>
    </div>
    <div className='my-3 h-px bg-gray-200/70 md:my-3.5 dark:bg-gray-700/60' />
    <div className='flex flex-col gap-1.5 md:flex-row md:gap-5'>
      <span className='text-body-s shrink-0 font-semibold text-blue-700 md:mt-0.75 md:w-16 dark:text-blue-400'>
        {solutionLabel}
      </span>
      <div className='text-body-m flex-1 leading-[1.75] break-keep text-gray-700 dark:text-gray-300'>
        <Markdown>{solution}</Markdown>
      </div>
    </div>
  </div>
);

export default ActivityCard;
