import type { Metadata } from 'next';

import NotFoundView from '@widgets/NotFound';

import { THEME_INIT_SCRIPT } from '@shared/consts/theme';
import { pretendard } from '@shared/font/fonts';
import { DEFAULT_LOCALE } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';

import './globals.css';

export const metadata: Metadata = {
  title: getDictionary(DEFAULT_LOCALE).notFoundMeta.title,
  robots: { index: false, follow: false },
};

const GlobalNotFound = () => (
  <html lang='ko' className={pretendard.variable} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
    </head>
    <body className='bg-background text-foreground font-pretendard flex min-h-dvh flex-col justify-center antialiased'>
      <NotFoundView />
    </body>
  </html>
);

export default GlobalNotFound;
