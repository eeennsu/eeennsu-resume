import { Github } from 'lucide-react';
import Link from 'next/link';
import type { FC } from 'react';

import PortfolioCard from '@features/portfolio/ui/Card';

import AnimatedSection from '@shared/components/AnimatedSection';
import SectionTitle from '@shared/components/SectionTitle';
import { MY_PROFILE } from '@shared/consts/commons';
import type { Locale } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';
import { IPortfolio } from '@shared/types/subjects';
import { loadSubjects } from '@shared/utils/utilFetchSubjects';

interface Props {
  locale: Locale;
}

const PortfolioWidget: FC<Props> = ({ locale }) => {
  const portfolios = loadSubjects<IPortfolio[]>('portfolio.yaml', locale) || [];
  const dict = getDictionary(locale);

  if (portfolios.length === 0) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[PortfolioWidget] portfolio.yaml is empty for locale "${locale}"`);
    }
    return null;
  }

  return (
    <AnimatedSection className='flex w-full max-md:flex-col max-md:gap-4'>
      <SectionTitle>{dict.sections.portfolio}</SectionTitle>

      <div className='border-border grow overflow-hidden rounded-xl border bg-white dark:bg-gray-950/40'>
        <div className='grid w-full md:grid-cols-2'>
          {portfolios.map((portfolio, index) => (
            <PortfolioCard
              key={portfolio.name}
              name={portfolio.name}
              icon={portfolio.icon}
              isLast={index === portfolios.length - 1}
              descriptionList={portfolio.descriptionList}
              githubLink={portfolio.githubLink}
              siteLink={portfolio?.siteLink}
              tools={portfolio.tools}
              locale={locale}
            />
          ))}
          {portfolios.length % 2 === 1 && (
            <div className='bg-muted/30 dark:bg-muted/50 hidden items-center justify-center p-7 md:flex md:p-9'>
              <Link
                href={MY_PROFILE.GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`${dict.portfolio.moreOnGithub} (${dict.externalLink.newTab})`}
                className='text-body-s text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5'
              >
                <Github className='size-3.5' aria-hidden='true' />
                {dict.portfolio.moreOnGithub}
                <span className='sr-only'> ({dict.externalLink.newTab})</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default PortfolioWidget;
