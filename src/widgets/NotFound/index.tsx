'use client';

import Link from 'next/link';
import { useSyncExternalStore, type FC } from 'react';

import { resolveDictionary } from '@shared/i18n/dictionaries';

const subscribe = () => () => {};
const getSnapshot = () => window.location.pathname.split('/')[1];
const getServerSnapshot = () => undefined;

const NotFoundView: FC = () => {
  // 정적 프리렌더라 usePathname은 서버·클라이언트가 어긋나므로 주소를 직접 읽는다.
  const segment = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { locale, dict } = resolveDictionary(segment);

  return (
    <div className='flex flex-col items-center gap-3 py-24 text-center'>
      <h1 className='text-foreground text-3xl font-semibold tracking-tight'>
        {dict.notFound.heading}
      </h1>
      <p className='text-muted-foreground break-keep'>{dict.notFound.description}</p>
      <Link
        href={`/${locale}`}
        className='bg-foreground text-background mt-3 rounded-full px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90'
      >
        {dict.notFound.home}
      </Link>
    </div>
  );
};

export default NotFoundView;
