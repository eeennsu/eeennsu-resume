import type { Metadata } from 'next';
import type { FC } from 'react';

import NotFoundView from '@widgets/NotFound';

import { DEFAULT_LOCALE } from '@shared/i18n/config';
import { getDictionary } from '@shared/i18n/dictionaries';

export const metadata: Metadata = {
  title: getDictionary(DEFAULT_LOCALE).notFoundMeta.title,
  robots: { index: false, follow: false },
};

const NotFound: FC = () => <NotFoundView />;

export default NotFound;
