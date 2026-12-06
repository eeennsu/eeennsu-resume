import type { FC, ReactNode } from 'react';

import Header from '@widgets/Header';

import { fetchVelogArchive } from '@shared/utils/utilFetchVelogArchive';
import { getLatestReleasedAt } from '@shared/utils/utilGetLatestReleasedAt';
import { isRecentPost } from '@shared/utils/utilIsRecentPost';

interface Props {
  children: ReactNode;
}

const WritingsLayout: FC<Props> = ({ children }) => {
  const latestReleasedAt = getLatestReleasedAt(fetchVelogArchive().posts);

  return (
    <>
      <Header isHeaderVisible isNewVelogPost={isRecentPost(latestReleasedAt, Date.now())} />
      <div className='pt-24'>{children}</div>
    </>
  );
};

export default WritingsLayout;
