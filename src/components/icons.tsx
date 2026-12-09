// Stroke-only tool/platform icons (24x24 viewBox). Used by Background and Stack.
export const ICONS: Record<string, React.ReactNode> = {
  flutter: <path d="M14.3 0 2.3 12 6 15.7 21.7.01h-7.4Zm.01 11.07L7.86 17.53 14.33 24h7.37l-6.46-6.47 6.46-6.46h-7.37Z" />,
  react: <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.5" /></>,
  firebase: <><path d="M5 17 7 3l3 5 2-4 7 13-7 4Z" /><path d="m5 17 7-5 7 5" /></>,
  git: <><path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" /><circle cx="10" cy="8" r="1.6" /><circle cx="10" cy="16.5" r="1.6" /><circle cx="15.5" cy="12" r="1.6" /><path d="M10 9.6v5.3M11.3 9.2l3 1.7" /></>,
  tailwind: <><path d="M2 9c2-4 5-5 8-3 2 1.5 4 2 6 .5 2-1 4-1 6 1" /><path d="M2 16c2-4 5-5 8-3 2 1.5 4 2 6 .5 2-1 4-1 6 1" /></>,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  android: <><path d="M6 10a6 6 0 0 1 12 0Z" /><path d="M6 10.5h12V18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1ZM8.5 4.5l1.2 2M15.5 4.5l-1.2 2M10 7.8h.01M14 7.8h.01" /></>,
  appstore: <><circle cx="12" cy="12" r="10" /><path d="M12 5.5 17 17M12 5.5 7 17M8.5 13.5h7M7 17.5h10" /></>,
}

// Finds the icon for a skill name, e.g. "Android Studio" -> android, "Firebase" -> firebase.
export const iconFor = (name: string) => {
  const n = name.toLowerCase()
  return Object.keys(ICONS).find((k) => k !== 'code' && n.includes(k === 'appstore' ? 'app store' : k))
}
