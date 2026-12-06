export const THEME_STORAGE_KEY = 'theme';

// 'use client' 모듈에서 키를 import하면 서버에서 함수 참조로 보간되므로 이 모듈에 둔다.
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var t=(s==='light'||s==='dark'||s==='system')?s:'system';var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var r=t==='system'?(d?'dark':'light'):t;var e=document.documentElement;if(r==='dark')e.classList.add('dark');e.style.colorScheme=r;}catch(_){}})();`;
