
import React from 'react';

const BiliIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="currentColor"
  >
    <path
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 12a5 5 0 005 5v0a5 5 0 005-5v0a5 5 0 00-5-5v0a5 5 0 00-5 5z"
      strokeWidth="1.5"
    />
    <path
      d="M12 7a2 2 0 100 4 2 2 0 000-4z"
      fill="currentColor"
    />
  </svg>
);

export default BiliIcon;
