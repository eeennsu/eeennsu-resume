'use client';

import { useRef, useState } from 'react';
import type { FC, PropsWithChildren, ReactNode } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@shared/shadcn-ui/ui/tooltip';

interface IProps {
  content: ReactNode;
  asChild?: boolean;
  /** 터치에서도 탭으로 열고 닫는다. Radix Tooltip은 터치로 열리지 않는다. 설명을 보여 주는 버튼에만 쓴다. */
  openOnClick?: boolean;
}

// asChild의 자식은 'use client' 파일에서 만든다. 서버 컴포넌트가 넘긴 요소는 수화 때 Radix Slot이 그리지 못해 불일치가 난다.
const SharedTooltip: FC<PropsWithChildren<IProps>> = ({
  content,
  asChild,
  openOnClick,
  children,
}) => {
  const [open, setOpen] = useState(false);
  // Radix가 pointerdown에서 열린 툴팁을 먼저 닫아서, click 때는 누르기 전 상태를 따로 기억해야 토글된다.
  const openBeforePress = useRef<boolean | null>(null);

  return (
    <Tooltip delayDuration={200} {...(openOnClick && { open, onOpenChange: setOpen })}>
      <TooltipTrigger
        asChild={asChild}
        {...(openOnClick && {
          onPointerDown: () => {
            openBeforePress.current = open;
          },
          onClick: event => {
            event.preventDefault(); // Radix의 click 닫기를 건너뛴다
            setOpen(!(openBeforePress.current ?? open));
            openBeforePress.current = null;
          },
        })}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent className='bg-slate-700 px-3 py-2 text-white shadow-md dark:bg-slate-200 dark:text-slate-900'>
        {content}
      </TooltipContent>
    </Tooltip>
  );
};

export default SharedTooltip;
