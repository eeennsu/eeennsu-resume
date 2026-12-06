import type { FC, PropsWithChildren, ReactNode } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@shared/shadcn-ui/ui/tooltip';

interface IProps {
  content: ReactNode;
  asChild?: boolean;
}

// asChild의 자식은 'use client' 파일에서 만든다. 서버 컴포넌트가 넘긴 요소는 수화 때 Radix Slot이 그리지 못해 불일치가 난다.
const SharedTooltip: FC<PropsWithChildren<IProps>> = ({ content, asChild, children }) => {
  return (
    <Tooltip delayDuration={200}>
      <TooltipTrigger asChild={asChild}>{children}</TooltipTrigger>
      <TooltipContent className='bg-slate-700 px-3 py-2 text-white shadow-md dark:bg-slate-200 dark:text-slate-900'>
        {content}
      </TooltipContent>
    </Tooltip>
  );
};

export default SharedTooltip;
