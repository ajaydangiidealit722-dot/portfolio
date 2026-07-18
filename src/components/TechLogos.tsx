"use client";
import React from "react";

interface SVGProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export const NodeLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
      fill="#339933"
    />
    <path
      d="M12 4.4L5.6 8.1v7.4l6.4 3.7 6.4-3.7V8.1L12 4.4zm.8 11.2v-4.3l2.8-1.6V14l-2.8 1.6zm-1.6-4.3v4.3L8.4 14v-4.3l2.8 1.6z"
      fill="#ffffff"
      opacity="0.9"
    />
  </svg>
);

export const ExpressLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="11" fill="#000000" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
    <text
      x="12"
      y="15.5"
      fontFamily="'Outfit', sans-serif"
      fontWeight="800"
      fontSize="11"
      fill="#ffffff"
      textAnchor="middle"
      letterSpacing="-0.5px"
    >
      ex
    </text>
  </svg>
);

export const MongoDBLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12.784.002C12.449 0 8.793 4.542 8.793 10.378c0 4.394 2.119 7.608 3.99 9.176V24c0 .002.393.002.393.002s.392 0 .392-.002v-4.446c1.872-1.568 3.99-4.782 3.99-9.176C17.558 4.542 13.902.002 13.568.002z"
      fill="#47A248"
    />
    <path
      d="M12.784 1.5c-.1.3-1.8 4.2-1.8 8.9 0 3.7 1.4 6.2 1.8 7.3V1.5z"
      fill="#589636"
      opacity="0.75"
    />
  </svg>
);

export const MySQLLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M20.25 15.68c-.96-1.54-2.61-2.9-4.32-3.23.4-.64.88-1.52.88-2.63 0-2.31-1.87-4.18-4.18-4.18-2.31 0-4.18 1.87-4.18 4.18 0 1.25.55 2.37 1.42 3.14-1.28.32-2.45.89-3.37 1.64.99-.48 2.09-.76 3.25-.76 1.41 0 2.7.41 3.78 1.11-.8-.43-1.7-.68-2.66-.68-2.18 0-4.04 1.24-4.94 3.05.5-.32 1.05-.58 1.64-.76.71.69 1.67 1.11 2.73 1.11 2.21 0 4-1.79 4-4 0-.31-.04-.61-.11-.9 1.15.54 2.11 1.44 2.74 2.53.51.87.69 1.88.54 2.87-.14 1-.61 1.93-1.32 2.65-.63.63-1.42 1.1-2.3 1.34 1.08-.2 2.05-.72 2.8-1.5.76-.77 1.25-1.78 1.41-2.88.16-1.1-.06-2.21-.63-3.2zm-7.62-5.86c0-.98.79-1.77 1.77-1.77.98 0 1.77.79 1.77 1.77S15.38 11.6 14.4 11.6c-.98 0-1.77-.8-1.77-1.78z"
      fill="#4479A1"
    />
  </svg>
);

export const RedisLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2L2 6.5 12 11l10-4.5L12 2z"
      fill="#DC382D"
    />
    <path
      d="M12 5L3.8 6.5 12 8l8.2-1.5L12 5z"
      fill="#A81F17"
    />
    <path
      d="M2 9.5L12 14l10-4.5V8L12 12.5 2 8v1.5z"
      fill="#DC382D"
    />
    <path
      d="M12 11L3.8 12.5 12 14l8.2-1.5L12 11z"
      fill="#A81F17"
    />
    <path
      d="M2 15.5l10 4.5 10-4.5v-1.5L12 18.5 2 14v1.5z"
      fill="#DC382D"
    />
    <path
      d="M12 17l-8.2-1.5L12 17l8.2-1.5L12 17z"
      fill="#A81F17"
    />
  </svg>
);

export const AWSLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M15.4 11c-.7-.1-1.2-.2-1.8-.4-.5-.2-.9-.4-1.2-.6l-.7-.6-.3-.7c-.1-.3-.1-.7-.1-1.1 0-.6.1-1.1.4-1.5.3-.4.7-.8 1.2-1 .5-.2 1.1-.3 1.8-.3 1.1 0 1.9.3 2.5.9.6.6.9 1.3.9 2.2h-2.1c0-.4-.1-.8-.3-1-.2-.2-.6-.4-1-.4-.4 0-.7.1-.9.3-.2.2-.3.4-.3.7 0 .3.1.5.3.6.2.1.5.2.9.3l1.8.4c.7.1 1.3.3 1.8.6.5.3.9.7 1.1 1.1.2.4.4.9.4 1.5 0 .7-.2 1.3-.5 1.8-.3.5-.8.9-1.4 1.1-.6.2-1.3.3-2.1.3-1.2 0-2.2-.3-2.8-.9-.7-.6-1-1.4-1-2.5h2.1c0 .6.2 1 .4 1.3.2.3.7.4 1.3.4.4 0 .8-.1 1-.3.2-.2.3-.4.3-.7 0-.3-.1-.5-.3-.7-.2-.2-.5-.3-1-.4zm-6.6.6H6.6L5.3 6.9H3.1L5.3 15h2.3l1.7-6.2 1.7 6.2h2.3l2.2-8.1h-2.2L11 11.6l-2.2-5.7zm13.1 4c-4 3.1-9.6 4.3-14.7 3.5-3.3-.5-6.3-1.9-8.7-4-.4-.3-.1-.8.4-.6 5 .9 10.7.3 15.3-1.8.4-.2.7.2.4.5l-.7.4z"
      fill="#FF9900"
    />
  </svg>
);

export const DockerLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.983 11.078h2.119V8.96h-2.119v2.118zm-2.648 0h2.118V8.96h-2.118v2.118zm-2.65 0h2.119V8.96H8.685v2.118zm-2.648 0h2.119V8.96H6.037v2.118zm2.648-2.646h2.119V6.314H8.685v2.118zm-2.648 0h2.119V6.314H6.037v2.118zm5.298 0h2.118V6.314h-2.118v2.118zm-2.65-2.646h2.119V3.668H8.685v2.118zm11.238 6.04c-.382-.676-.988-1.2-1.748-1.5-.7-.282-1.5-.236-2.15.13l-.5.29V13.8c0 .2.16.36.36.36h2.72c1.78 0 3.22-1.44 3.22-3.22 0-.38-.08-.75-.25-1.09l-.66.39zm-3.266-3.394h2.118V8.96h-2.118v2.118zM23.76 12.3c-.66-1.1-1.73-1.85-3.02-2.17V7.12H5.02v5.3c0 3.82 3.1 6.92 6.92 6.92h8.04c2.06 0 3.78-1.72 3.78-3.78 0-1.2-.6-2.3-1.6-3.26z"
      fill="#2496ED"
    />
  </svg>
);

export const GitHubLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"
      fill="currentColor"
    />
  </svg>
);

export const TypeScriptLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="22" height="22" x="1" y="1" rx="2" fill="#3178C6" />
    <path
      d="M13.2 18.25c-.24.13-.5.2-.76.2-.56 0-.85-.35-.85-1.06v-6.02H9.86v-.93h3.36v.93H11.6v5.8c0 .28.11.42.34.42.14 0 .28-.04.4-.12l.86.78zm5.28-.7c-.24.3-.58.53-.98.67-.4.14-.88.21-1.42.21-.52 0-1-.07-1.44-.22a2.82 2.82 0 0 1-1.12-.66l.72-.88c.32.28.62.48.9.6.28.12.57.18.86.18.3 0 .54-.06.72-.18.18-.12.27-.3.27-.54 0-.18-.06-.33-.18-.45-.12-.12-.34-.24-.65-.36l-.97-.37c-.52-.2-.9-.45-1.14-.76-.24-.3-.36-.7-.36-1.2 0-.48.13-.9.4-1.23.27-.33.63-.58 1.08-.73.45-.15.95-.23 1.5-.23.46 0 .9.06 1.3.18.4.12.75.3 1.04.54l-.65.92c-.24-.18-.48-.32-.73-.41-.25-.1-.53-.14-.83-.14-.28 0-.5.06-.66.17-.16.11-.24.26-.24.45 0 .16.06.3.18.41.12.11.32.21.6.32l.96.37c.56.22.96.48 1.2.78.24.3.36.7.36 1.2 0 .5-.13.92-.38 1.25z"
      fill="#ffffff"
    />
  </svg>
);

export const JestLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M19.467 12.333c0 .806-.653 1.46-1.46 1.46H6c-.807 0-1.46-.654-1.46-1.46V7.467c0-.807.653-1.46 1.46-1.46h12.007c.807 0 1.46.653 1.46 1.46v4.866zm-5.733-7.533V3.133a.6.6 0 0 0-.6-.6H10.867a.6.6 0 0 0-.6.6v1.667c0 .33.27.6.6.6H13.133c.33 0 .6-.27.6-.6z"
      fill="#15C213"
      stroke="#C21325"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="3" fill="#C21325" />
  </svg>
);

export const PostmanLogo = ({ size = 24, ...props }: SVGProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="11" fill="#FF6C37" />
    <path
      d="M12 4.5c-3.1 0-5.7 1.8-6.9 4.4l1.8 1c.8-1.9 2.7-3.2 4.9-3.2s4.1 1.3 4.9 3.2l1.8-1c-1.2-2.6-3.8-4.4-6.9-4.4zm0 2.5c-.8 0-1.5.3-2.1.8l1.4 1.4c.2-.1.4-.2.7-.2s.5.1.7.2l1.4-1.4c-.6-.5-1.3-.8-2.1-.8zm0 10.5c-1.9 0-3.6-1-4.5-2.5l-1.8 1c1.2 2.2 3.5 3.7 6.3 3.7s5.1-1.5 6.3-3.7l-1.8-1c-.9 1.5-2.6 2.5-4.5 2.5z"
      fill="#ffffff"
    />
  </svg>
);

// Unified map for easy access
export const TechLogoMap: Record<string, (props: SVGProps) => React.ReactNode> = {
  "Node.js": NodeLogo,
  "Express.js": ExpressLogo,
  "MongoDB": MongoDBLogo,
  "MySQL": MySQLLogo,
  "Redis": RedisLogo,
  "AWS": AWSLogo,
  "AWS Lambda": AWSLogo,
  "S3": AWSLogo,
  "API Gateway": AWSLogo,
  "Docker": DockerLogo,
  "Git & GitHub": GitHubLogo,
  "TypeScript": TypeScriptLogo,
  "Jest": JestLogo,
  "Postman": PostmanLogo,
};

// Return matching logo component or null
export const getTechLogo = (name: string, size = 24) => {
  const Component = TechLogoMap[name];
  return Component ? <Component size={size} /> : null;
};
