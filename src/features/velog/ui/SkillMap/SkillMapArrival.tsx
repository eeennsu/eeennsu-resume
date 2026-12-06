'use client';

import { useEffect, type FC } from 'react';

const HASH_PREFIX = '#skill-map-';

// 브라우저 해시 스크롤은 /writings의 loading.tsx가 떠 있는 동안 끝나 대상이 아직 없을 수 있다.
// 본문이 붙은 뒤 직접 소제목부터 보이게 이동하고 도착 표시를 단다.
const SkillMapArrival: FC = () => {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash.startsWith(HASH_PREFIX)) return;

    const item = document.querySelector<HTMLElement>(
      `[data-skill-id="${CSS.escape(hash.slice(HASH_PREFIX.length))}"]`,
    );
    if (!item) return;

    item.dataset.arrived = '';
    document
      .getElementById('writings-skillmap-heading')
      ?.scrollIntoView({ block: 'start', behavior: 'instant' });
    // 작은 화면에서 항목이 접힌 뷰 밖이면 마저 끌어올린다.
    item.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, []);

  return null;
};

export default SkillMapArrival;
