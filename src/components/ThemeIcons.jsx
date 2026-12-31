import React from 'react';

const SunIcon = () => (
  <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.6 8.6 0 1 0 10.8 10.8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

// 两个图标都输出，由 html[data-theme] 决定显示哪个，避免首屏闪烁。
export const ThemeIcons = () => (
  <React.Fragment>
    <SunIcon />
    <MoonIcon />
  </React.Fragment>
);
