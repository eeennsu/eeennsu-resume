'use client';

import { CircleHelp } from 'lucide-react';
import type { FC } from 'react';

import SharedTooltip from '@shared/components/Tooltip';

type Props = {
  content: string;
  ariaLabel: string;
};

// 트리거 button을 클라이언트에서 만든다: 서버 컴포넌트가 넘긴 요소는 수화 시점에 lazy일 수 있어 Radix Slot(asChild)이 그리지 못한다.
const NoteTooltip: FC<Props> = ({ content, ariaLabel }) => (
  <SharedTooltip content={content} asChild openOnClick>
    <button
      type='button'
      aria-label={ariaLabel}
      className='-m-2 inline-flex cursor-help items-center justify-center p-2 text-gray-500 transition-colors hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-300'
    >
      <CircleHelp className='size-4' aria-hidden />
    </button>
  </SharedTooltip>
);

export default NoteTooltip;
