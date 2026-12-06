import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// globals.css의 --text-* 토큰. 등록하지 않으면 tailwind-merge가 글자색으로 보고 같은 cn() 안의 text-<색>을 지운다.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: ['caption', 'body-s', 'body-m'] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
