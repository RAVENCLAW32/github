import type { SVGProps } from 'react';

export const ToothIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M6 20h12c.6 0 1-.4 1-1V9.3c0-.3-.1-.5-.3-.7l-4-4c-.4-.4-1-.4-1.4 0l-4 4c-.2.2-.3.4-.3.7V19c0 .6.4 1 1 1z" />
    <path d="M6.2 20c.9-1.3 2.3-2 3.8-2s2.9.7 3.8 2" />
    <path d="M12 13V9" />
  </svg>
);

export const DentalImplantIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M21.28 21.28a2.83 2.83 0 0 1-4 0L16 20l-1.28 1.28a2.83 2.83 0 0 1-4 0l-1.28-1.28L8 20l-1.28 1.28a2.83 2.83 0 0 1-4-4L4 16l-1.28-1.28a2.83 2.83 0 0 1 0-4L4 9.4l-1.28-1.28a2.83 2.83 0 0 1 4-4L8 4l1.28-1.28a2.83 2.83 0 0 1 4 0L14.6 4l1.28-1.28a2.83 2.83 0 0 1 4 4L18.6 8l1.28 1.28a2.83 2.83 0 0 1 0 4L18.6 14.6l1.28 1.28z"/>
        <path d="M15 9l-6 6"/>
        <path d="M9 9l6 6"/>
    </svg>
);

export const OrthodonticsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M6 20h12c.6 0 1-.4 1-1V9.3c0-.3-.1-.5-.3-.7l-4-4c-.4-.4-1-.4-1.4 0l-4 4c-.2.2-.3.4-.3.7V19c0 .6.4 1 1 1z"/>
        <path d="M6.2 20c.9-1.3 2.3-2 3.8-2s2.9.7 3.8 2"/>
        <line x1="6" y1="13" x2="18" y2="13"/>
        <path d="M9 10v6"/>
        <path d="M15 10v6"/>
    </svg>
);
