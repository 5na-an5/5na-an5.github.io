/**
 * Toulist Log temporary SVG icon collection.
 *
 * Replace any SVG string here to swap the illustration in one place.
 * All icons use viewBox="0 0 24 24" and may inherit currentColor.
 */
const ICONS = Object.freeze({
  pin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 21s7-6.7 7-12A7 7 0 1 0 5 9c0 5.3 7 12 7 12Z" fill="#C5A059" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="9" r="2.7" fill="#F4F1F8" stroke="currentColor" stroke-width="1.5"/>
    <path d="m12 6.9.6 1.3 1.4.2-1 .9.2 1.4-1.2-.7-1.2.7.3-1.4-1-.9 1.4-.2.5-1.3Z" fill="#5B4B8A"/>
  </svg>`,

  moonNew: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#ECE6F5" stroke="currentColor" stroke-width="1.5"/>
    <path d="M7 12h10" stroke="#C5A059" stroke-width=".8" stroke-dasharray="1.5 2"/>
  </svg>`,

  moonCrescent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M16.8 3.8A8.7 8.7 0 1 0 20.2 15 8.2 8.2 0 0 1 16.8 3.8Z" fill="#C5A059" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="14.5" cy="7" r=".7" fill="#F4F1F8"/>
  </svg>`,

  moonHalf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#F4F1F8" stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 4a8 8 0 0 1 0 16V4Z" fill="#C5A059"/>
    <path d="M12 4v16" stroke="#5B4B8A" stroke-width=".8"/>
  </svg>`,

  moonGibbous: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#C5A059" stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 4a8 8 0 0 0 0 16c-4.4 0-8-3.6-8-8S7.6 4 12 4Z" fill="#F4F1F8"/>
    <circle cx="14.5" cy="8.5" r=".8" fill="#E6EDF5"/>
  </svg>`,

  moonFull: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#C5A059" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="9" cy="9" r="1" fill="#E8D39A"/>
    <circle cx="14.5" cy="14" r="1.4" fill="#A9823D"/>
    <path d="M15 6.5v3M13.5 8h3" stroke="#F4F1F8" stroke-width=".8" stroke-linecap="round"/>
  </svg>`,

  weatherSun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="#C5A059" stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="1" fill="#F4F1F8"/>
  </svg>`,

  weatherCloud: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7.2 18h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 11.2 3.5 3.5 0 0 0 7.2 18Z" fill="#E6EDF5" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 20h8" stroke="#C5A059" stroke-width=".8" stroke-linecap="round"/>
  </svg>`,

  weatherRain: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7.2 15.5h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 8.7a3.5 3.5 0 0 0 .9 6.8Z" fill="#E6EDF5" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m8 18-1 2M13 18l-1 2M18 18l-1 2" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,

  weatherSnow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7.2 14.5h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 7.7a3.5 3.5 0 0 0 .9 6.8Z" fill="#E6EDF5" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 17v4M6.3 18l3.4 2M9.7 18l-3.4 2M16 17v4M14.3 18l3.4 2M17.7 18l-3.4 2" stroke="#C5A059" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  stampOshi: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F4F1F8" stroke="#C5A059" stroke-width="1.5"/>
    <path d="m12 6 1.7 3.6 3.9.5-2.9 2.7.8 3.9-3.5-1.9-3.5 1.9.8-3.9-2.9-2.7 3.9-.5L12 6Z" fill="var(--theme-accent, #5B4B8A)" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>
    <path d="M5 6.5h3M6.5 5v3" stroke="#C5A059" stroke-width=".8" stroke-linecap="round"/>
  </svg>`,

  stampSolo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F4F1F8" stroke="#C5A059" stroke-width="1.5"/>
    <rect x="7" y="9" width="10" height="8" rx="1.5" fill="#5B4B8A" stroke="currentColor" stroke-width="1.2"/>
    <path d="M9.5 9V7.5h5V9M9.5 13.5h5M12 9v8" stroke="#F4F1F8" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  stampFriends: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F4F1F8" stroke="#C5A059" stroke-width="1.5"/>
    <rect x="5.5" y="8" width="7" height="6" rx="1" fill="#5B4B8A" stroke="currentColor" stroke-width="1.1"/>
    <circle cx="9" cy="11" r="1.5" fill="#F4F1F8"/>
    <path d="m15 9 1.2 2.5 2.8.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.8-.4L15 9Z" fill="#C5A059" stroke="currentColor" stroke-width=".8" stroke-linejoin="round"/>
  </svg>`,

  stampFamily: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F4F1F8" stroke="#C5A059" stroke-width="1.5"/>
    <path d="m6 11 6-5 6 5v7H6v-7Z" fill="#ECE6F5" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="10" y="13" width="4" height="5" rx=".5" fill="#C5A059" stroke="currentColor" stroke-width="1"/>
    <rect x="14" y="16" width="7" height="4" rx="1.5" fill="#5B4B8A" stroke="currentColor" stroke-width="1"/>
    <circle cx="16" cy="20" r="1" fill="#F4F1F8" stroke="currentColor"/>
    <circle cx="19" cy="20" r="1" fill="#F4F1F8" stroke="currentColor"/>
  </svg>`
});

window.ICONS = ICONS;