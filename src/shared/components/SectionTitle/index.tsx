import type { FC, PropsWithChildren } from 'react';

const SectionTitle: FC<PropsWithChildren> = ({ children }) => {
  return (
    <h2 className='open-sans flex items-center gap-3 text-2xl font-semibold text-blue-600 max-md:w-full md:sticky md:top-24 md:min-w-[210px] md:self-start md:text-3xl dark:text-blue-400'>
      <span
        aria-hidden='true'
        className='h-7 w-0.75 shrink-0 rounded-full bg-blue-500 dark:bg-blue-400'
      />
      {children}
    </h2>
  );
};

export default SectionTitle;
