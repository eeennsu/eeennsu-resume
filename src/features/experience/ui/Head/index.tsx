import dayjs from 'dayjs';
import type { FC } from 'react';

import type { Locale } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';
import { getCompanyServiceDuration } from '@shared/libs/date';
import { ICompanyExperience } from '@shared/types/subjects';

import NoteTooltip from './NoteTooltip';

type Props = {
  experience: ICompanyExperience;
  locale: Locale;
};

const toYearMonth = (date: string) => {
  const parts = date.replace(/-/g, '.').split('.');
  if (parts.length < 2) return date;
  return `${parts[0]}.${parts[1]}`;
};

const ExperienceHead: FC<Props> = ({ experience, locale }) => {
  const dict = getDictionary(locale);
  const noteDescription = experience.endDate ? experience.note?.description : undefined;

  const duration = experience.endDate
    ? getCompanyServiceDuration(experience.startDate, experience.endDate, locale)
    : null;
  const daysWorking = !experience.endDate
    ? dayjs().diff(dayjs(experience.startDate), 'days')
    : null;

  const summaryLabel = duration
    ? dict.experience.totalDuration.replace('{{duration}}', duration)
    : dict.experience.daysWorking.replace('{{days}}', String(daysWorking));

  return (
    <header className='border-border flex flex-col gap-3 border-b pb-5 md:flex-row md:items-end md:justify-between md:gap-6'>
      <div className='flex items-center gap-2'>
        <h3 className='text-foreground text-[22px] font-semibold tracking-tight md:text-[26px]'>
          {experience.companyName}
        </h3>
        {noteDescription && (
          <NoteTooltip content={noteDescription} ariaLabel={dict.experience.noteAriaLabel} />
        )}
      </div>

      <div className='flex flex-col gap-0.5 md:items-end'>
        <p className='text-body-s font-medium text-gray-700 tabular-nums md:text-sm dark:text-gray-300'>
          {toYearMonth(experience.startDate)} ~{' '}
          {experience.endDate ? toYearMonth(experience.endDate) : dict.experience.present}
        </p>
        <span className='text-body-s text-muted-foreground tabular-nums md:text-sm'>
          {summaryLabel}
        </span>
      </div>
    </header>
  );
};

export default ExperienceHead;
