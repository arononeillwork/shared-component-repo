import type { ReactNode } from 'react'

export type IconName =
  // Generic reusable icons
  | 'home'
  | 'menu'
  | 'users'
  | 'calendar'
  | 'image'
  | 'video'
  | 'search'
  | 'help'
  | 'notifications'
  | 'settings'
  | 'logout'
  | 'add'
  | 'dropdown'
  | 'expand'
  | 'google'
  | 'info'
  // Business-specific icons
  | 'guidelines'
  | 'messenger'
  | 'google-business'
  | 'credentials'
  | 'crm'
  | 'blog'
  | 'website'
  | 'ad'
  | 'ai'
  | 'reporting'
  | 'file-manager'

type CustomIconProps = {
  name: IconName
  className?: string
  width?: number
  height?: number
}

export default function CustomIcon({
  name,
  className = '',
  width = 20,
  height = 20,
}: CustomIconProps) {
  const icon = iconPaths[name]

  if (!icon) {
    console.warn(`Icon "${name}" not found`)
    return null
  }

  const dimensions = getIconDimensions(name, width, height)

  return (
    <svg
      width={dimensions.width}
      height={dimensions.height}
      viewBox={dimensions.viewBox}
      fill="none"
      className={className}
    >
      {icon}
    </svg>
  )
}

const getIconDimensions = (
  name: IconName,
  defaultWidth: number,
  defaultHeight: number,
): { viewBox: string; width: number; height: number } => {
  const customDimensions: Partial<
    Record<IconName, { viewBox: string; width: number; height: number }>
  > = {
    menu: { viewBox: '0 0 24 24', width: 24, height: 24 },
    add: { viewBox: '0 0 16 16', width: 16, height: 16 },
    dropdown: { viewBox: '0 0 12 12', width: 12, height: 12 },
    expand: { viewBox: '0 0 12 12', width: 12, height: 12 },
    help: { viewBox: '0 0 20 20', width: 24, height: 24 },
    info: { viewBox: '0 0 20 20', width: 16, height: 16 },
    notifications: { viewBox: '0 0 20 20', width: 24, height: 24 },
    google: { viewBox: '0 0 24 24', width: 20, height: 20 },
    reporting: { viewBox: '0 0 16 16', width: 18, height: 18 },
    settings: { viewBox: '0 0 24 24', width: 20, height: 20 },
  }

  return (
    customDimensions[name] || {
      viewBox: '0 0 20 20',
      width: defaultWidth,
      height: defaultHeight,
    }
  )
}

const iconPaths: Record<IconName, ReactNode> = {
  // Generic reusable icons
  home: (
    <path
      d="M3 10L10 3L17 10V17H12V13H8V17H3V10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  menu: (
    <path
      d="M3 12H21M3 6H21M3 18H21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
  users: (
    <>
      <path
        d="M10 11C11.6569 11 13 9.65685 13 8C13 6.34315 11.6569 5 10 5C8.34315 5 7 6.34315 7 8C7 9.65685 8.34315 11 10 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5 16C5 13.2386 7.23858 11 10 11C12.7614 11 15 13.2386 15 16V17H5V16Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
  calendar: (
    <>
      <rect
        x="3"
        y="5"
        width="14"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 3V5M13 3V5M3 8H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  image: (
    <>
      <rect
        x="3"
        y="3"
        width="14"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M17 13L13 9L7 15M17 17L15 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  video: (
    <>
      <rect
        x="3"
        y="5"
        width="14"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M8 10L11 8V12L8 10Z" fill="currentColor" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13.5 13.5L17 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  help: (
    <>
      <circle
        cx="10"
        cy="10"
        r="8"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="10"
        cy="14"
        r="0.5"
        fill="currentColor"
      />
      <path
        d="M7.5 7.5C7.5 6.11929 8.61929 5 10 5C11.3807 5 12.5 6.11929 12.5 7.5C12.5 8.5 11.5 9 10.5 9.5C10 9.75 10 10 10 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  notifications: (
    <>
      <path
        d="M15 6.5C15 4.01472 12.9853 2 10.5 2C8.01472 2 6 4.01472 6 6.5V10.5L4.5 13H16.5L15 10.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M8 13C8 14.6569 9.34315 16 11 16C12.6569 16 14 14.6569 14 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  settings: (
    <>
      <path
        d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </>
  ),
  logout: (
    <>
      <path
        d="M7 3H4C3.44772 3 3 3.44772 3 4V16C3 16.5523 3.44772 17 4 17H7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 14L17 10L13 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 10H7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  add: (
    <path
      d="M8 3V13M3 8H13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  ),
  dropdown: (
    <path
      d="M3 4.5L6 7.5L9 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  expand: (
    <path
      d="M4 4.5L6 6.5L8 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  google: (
    <>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </>
  ),
  info: (
    <>
      <circle
        cx="8"
        cy="8"
        r="7"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M8 7.5V11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="8"
        cy="5"
        r="0.5"
        fill="currentColor"
      />
    </>
  ),

  // Business-specific icons
  guidelines: (
    <>
      <rect
        x="4"
        y="3"
        width="12"
        height="14"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 7H13M7 10H13M7 13H10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  messenger: (
    <path
      d="M17 8.5C17 5.5 13.866 3 10 3C6.134 3 3 5.5 3 8.5C3 10.3 4 11.9 5.5 13V16L8 14.5C8.6 14.7 9.3 14.8 10 14.8C13.866 14.8 17 12.3 17 9.3V8.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  'google-business': (
    <>
      <rect
        x="3"
        y="9"
        width="14"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3 9H17M3 9C3 7.5 4 6 5.5 6H14.5C16 6 17 7.5 17 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="8"
        y="12"
        width="4"
        height="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
  credentials: (
    <>
      <rect
        x="4"
        y="6"
        width="12"
        height="10"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 6V5C7 3.89543 7.89543 3 9 3H11C12.1046 3 13 3.89543 13 5V6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="11" r="1.5" fill="currentColor" />
      <path d="M10 12.5V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  crm: (
    <>
      <circle cx="10" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 9L6.5 12M12 9L13.5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  blog: (
    <>
      <path
        d="M6 4H14C15.1046 4 16 4.89543 16 6V14C16 15.1046 15.1046 16 14 16H6C4.89543 16 4 15.1046 4 14V6C4 4.89543 4.89543 4 6 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 8H13M7 11H13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  website: (
    <>
      <rect
        x="2"
        y="4"
        width="16"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M2 8H18" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5" cy="6" r="0.5" fill="currentColor" />
      <circle cx="7" cy="6" r="0.5" fill="currentColor" />
      <circle cx="9" cy="6" r="0.5" fill="currentColor" />
    </>
  ),
  ad: (
    <>
      <path
        d="M3 7C3 5.89543 3.89543 5 5 5H15C16.1046 5 17 5.89543 17 7V13C17 14.1046 16.1046 15 15 15H5C3.89543 15 3 14.1046 3 13V7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 8V12M8 10H12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  ai: (
    <>
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7 9L10 6L13 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 13H10H13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  ),
  reporting: (
    <>
      <path d="M14 2.25a.875.875 0 0 0-1.75 0v9.25a.875.875 0 0 0 1.75 0V2.25Z" fill="currentColor" />
      <path d="M2 2V13.6C2 14.37 2.63 15 3.4 15H14.6" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M9.125 4c.483 0 .875.392.875.875v6.625a.875.875 0 0 1-1.75 0V4.875c0-.483.392-.875.875-.875ZM6 7a.875.875 0 1 0-1.75 0v4.5a.875.875 0 0 0 1.75 0V7Z" fill="currentColor" />
    </>
  ),
  'file-manager': (
    <>
      <path
        d="M3 6C3 4.89543 3.89543 4 5 4H7.5L9 6H15C16.1046 6 17 6.89543 17 8V14C17 15.1046 16.1046 16 15 16H5C3.89543 16 3 15.1046 3 14V6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 8H17" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
}
