import type { FC, ReactNode } from 'react';

import { cn } from '@shared/shadcn-ui/utils';

interface Props {
  label: string;
  slot?: ReactNode;
}

const SkillBadge: FC<Props> = ({ label, slot }) => (
  <li className='inline-flex items-center gap-1.5'>
    <span
      className={cn(
        'text-body-s rounded-md border px-2.5 py-1 md:text-sm',
        'border-border text-muted-foreground bg-white font-medium dark:bg-gray-900/60',
      )}
    >
      {label}
    </span>
    {slot}
  </li>
);

export default SkillBadge;
