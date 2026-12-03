/**
 * Toulist Log temporary SVG icon collection.
 *
 * Replace any SVG string here to swap the illustration in one place.
 * All icons use viewBox="0 0 24 24" and may inherit currentColor.
 */
const iconDefs = (id) => `<defs>
  <linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FFF8D9"/><stop offset=".42" stop-color="#E8C879"/><stop offset="1" stop-color="#A9823D"/>
  </linearGradient>
  <linearGradient id="${id}-pearl" x1=".15" y1="0" x2=".85" y2="1">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F4F1F8"/><stop offset="1" stop-color="#D9D0E8"/>
  </linearGradient>
  <linearGradient id="${id}-enamel" x1="0" y1="0" x2=".8" y2="1">
    <stop offset="0" stop-color="#A99AD2"/><stop offset=".48" stop-color="var(--theme-accent, #5B4B8A)"/><stop offset="1" stop-color="#342754"/>
  </linearGradient>
  <filter id="${id}-shadow" x="-30%" y="-30%" width="160%" height="170%">
    <feDropShadow dx="0" dy="1.1" stdDeviation=".8" flood-color="#2A2338" flood-opacity=".28"/>
  </filter>
</defs>`;

const ICONS = Object.freeze({
  pin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('pin')}
    <path d="M12 21s7-6.7 7-12A7 7 0 1 0 5 9c0 5.3 7 12 7 12Z" fill="url(#pin-gold)" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#pin-shadow)"/>
    <circle cx="12" cy="9" r="2.7" fill="url(#pin-pearl)" stroke="currentColor" stroke-width="1.5"/>
    <path d="m12 6.9.6 1.3 1.4.2-1 .9.2 1.4-1.2-.7-1.2.7.3-1.4-1-.9 1.4-.2.5-1.3Z" fill="#5B4B8A"/>
    <ellipse cx="9.2" cy="5.6" rx="1.4" ry=".55" transform="rotate(-35 9.2 5.6)" fill="#FFF" opacity=".8"/>
  </svg>`,

  moonNew: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('moon-new')}
    <circle cx="12" cy="12" r="8" fill="url(#moon-new-pearl)" stroke="currentColor" stroke-width="1.5" filter="url(#moon-new-shadow)"/>
    <path d="M7 12h10" stroke="#C5A059" stroke-width=".8" stroke-dasharray="1.5 2"/>
    <ellipse cx="9" cy="7" rx="2" ry=".65" transform="rotate(-35 9 7)" fill="#FFF" opacity=".75"/>
  </svg>`,

  moonCrescent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('moon-crescent')}
    <path d="M16.8 3.8A8.7 8.7 0 1 0 20.2 15 8.2 8.2 0 0 1 16.8 3.8Z" fill="url(#moon-crescent-gold)" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" filter="url(#moon-crescent-shadow)"/>
    <circle cx="14.5" cy="7" r=".7" fill="#F4F1F8"/>
    <ellipse cx="8.5" cy="7" rx="2" ry=".7" transform="rotate(-35 8.5 7)" fill="#FFF" opacity=".72"/>
  </svg>`,

  moonHalf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('moon-half')}
    <circle cx="12" cy="12" r="8" fill="url(#moon-half-pearl)" stroke="currentColor" stroke-width="1.5" filter="url(#moon-half-shadow)"/>
    <path d="M12 4a8 8 0 0 1 0 16V4Z" fill="url(#moon-half-gold)"/>
    <path d="M12 4v16" stroke="#5B4B8A" stroke-width=".8"/>
    <ellipse cx="8.4" cy="7" rx="1.8" ry=".6" transform="rotate(-35 8.4 7)" fill="#FFF" opacity=".8"/>
  </svg>`,

  moonGibbous: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('moon-gibbous')}
    <circle cx="12" cy="12" r="8" fill="url(#moon-gibbous-gold)" stroke="currentColor" stroke-width="1.5" filter="url(#moon-gibbous-shadow)"/>
    <path d="M12 4a8 8 0 0 0 0 16c-4.4 0-8-3.6-8-8S7.6 4 12 4Z" fill="url(#moon-gibbous-pearl)"/>
    <circle cx="14.5" cy="8.5" r=".8" fill="#E6EDF5"/>
    <ellipse cx="8.8" cy="6.8" rx="1.8" ry=".6" transform="rotate(-35 8.8 6.8)" fill="#FFF" opacity=".8"/>
  </svg>`,

  moonFull: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('moon-full')}
    <circle cx="12" cy="12" r="8" fill="url(#moon-full-gold)" stroke="currentColor" stroke-width="1.5" filter="url(#moon-full-shadow)"/>
    <circle cx="9" cy="9" r="1" fill="#E8D39A"/>
    <circle cx="14.5" cy="14" r="1.4" fill="#A9823D"/>
    <path d="M15 6.5v3M13.5 8h3" stroke="#F4F1F8" stroke-width=".8" stroke-linecap="round"/>
    <ellipse cx="9" cy="6.3" rx="2.1" ry=".7" transform="rotate(-35 9 6.3)" fill="#FFF" opacity=".8"/>
  </svg>`,

  weatherSun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('weather-sun')}
    <circle cx="12" cy="12" r="4" fill="url(#weather-sun-gold)" stroke="currentColor" stroke-width="1.5" filter="url(#weather-sun-shadow)"/>
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="1" fill="#F4F1F8"/>
    <ellipse cx="10.8" cy="10.2" rx="1.5" ry=".55" transform="rotate(-35 10.8 10.2)" fill="#FFF" opacity=".8"/>
  </svg>`,

  weatherCloud: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('weather-cloud')}
    <path d="M7.2 18h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 11.2 3.5 3.5 0 0 0 7.2 18Z" fill="url(#weather-cloud-pearl)" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#weather-cloud-shadow)"/>
    <path d="M8 20h8" stroke="#C5A059" stroke-width=".8" stroke-linecap="round"/>
    <ellipse cx="9.2" cy="10" rx="2" ry=".65" transform="rotate(-25 9.2 10)" fill="#FFF" opacity=".9"/>
  </svg>`,

  weatherRain: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('weather-rain')}
    <path d="M7.2 15.5h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 8.7a3.5 3.5 0 0 0 .9 6.8Z" fill="url(#weather-rain-pearl)" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#weather-rain-shadow)"/>
    <path d="m8 18-1 2M13 18l-1 2M18 18l-1 2" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round"/>
    <ellipse cx="9.2" cy="8.8" rx="2" ry=".65" transform="rotate(-25 9.2 8.8)" fill="#FFF" opacity=".9"/>
  </svg>`,

  weatherSnow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('weather-snow')}
    <path d="M7.2 14.5h10.1a4.2 4.2 0 0 0 .3-8.4A6 6 0 0 0 6.3 7.7a3.5 3.5 0 0 0 .9 6.8Z" fill="url(#weather-snow-pearl)" stroke="#5B4B8A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#weather-snow-shadow)"/>
    <path d="M8 17v4M6.3 18l3.4 2M9.7 18l-3.4 2M16 17v4M14.3 18l3.4 2M17.7 18l-3.4 2" stroke="#C5A059" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="9.2" cy="7.9" rx="2" ry=".65" transform="rotate(-25 9.2 7.9)" fill="#FFF" opacity=".9"/>
  </svg>`,

  stampOshi: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('stamp-oshi')}
    <circle cx="12" cy="12" r="9.5" fill="url(#stamp-oshi-pearl)" stroke="#C5A059" stroke-width="1.5" filter="url(#stamp-oshi-shadow)"/>
    <path d="m12 6 1.7 3.6 3.9.5-2.9 2.7.8 3.9-3.5-1.9-3.5 1.9.8-3.9-2.9-2.7 3.9-.5L12 6Z" fill="url(#stamp-oshi-enamel)" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>
    <path d="M5 6.5h3M6.5 5v3" stroke="#C5A059" stroke-width=".8" stroke-linecap="round"/>
    <ellipse cx="8.2" cy="6.1" rx="2" ry=".6" transform="rotate(-35 8.2 6.1)" fill="#FFF" opacity=".85"/>
  </svg>`,

  stampSolo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('stamp-solo')}
    <circle cx="12" cy="12" r="9.5" fill="url(#stamp-solo-pearl)" stroke="#C5A059" stroke-width="1.5" filter="url(#stamp-solo-shadow)"/>
    <rect x="7" y="9" width="10" height="8" rx="1.5" fill="url(#stamp-solo-enamel)" stroke="currentColor" stroke-width="1.2"/>
    <path d="M9.5 9V7.5h5V9M9.5 13.5h5M12 9v8" stroke="#F4F1F8" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="9" cy="7" rx="2" ry=".6" transform="rotate(-30 9 7)" fill="#FFF" opacity=".82"/>
  </svg>`,

  stampFriends: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('stamp-friends')}
    <circle cx="12" cy="12" r="9.5" fill="url(#stamp-friends-pearl)" stroke="#C5A059" stroke-width="1.5" filter="url(#stamp-friends-shadow)"/>
    <rect x="5.5" y="8" width="7" height="6" rx="1" fill="url(#stamp-friends-enamel)" stroke="currentColor" stroke-width="1.1"/>
    <circle cx="9" cy="11" r="1.5" fill="#F4F1F8"/>
    <path d="m15 9 1.2 2.5 2.8.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.8-.4L15 9Z" fill="url(#stamp-friends-gold)" stroke="currentColor" stroke-width=".8" stroke-linejoin="round"/>
    <ellipse cx="8" cy="6.4" rx="1.8" ry=".6" transform="rotate(-30 8 6.4)" fill="#FFF" opacity=".82"/>
  </svg>`,

  stampFamily: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    ${iconDefs('stamp-family')}
    <circle cx="12" cy="12" r="9.5" fill="url(#stamp-family-pearl)" stroke="#C5A059" stroke-width="1.5" filter="url(#stamp-family-shadow)"/>
    <path d="m6 11 6-5 6 5v7H6v-7Z" fill="url(#stamp-family-pearl)" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="10" y="13" width="4" height="5" rx=".5" fill="url(#stamp-family-gold)" stroke="currentColor" stroke-width="1"/>
    <rect x="14" y="16" width="7" height="4" rx="1.5" fill="url(#stamp-family-enamel)" stroke="currentColor" stroke-width="1"/>
    <circle cx="16" cy="20" r="1" fill="#F4F1F8" stroke="currentColor"/>
    <circle cx="19" cy="20" r="1" fill="#F4F1F8" stroke="currentColor"/>
    <ellipse cx="8.5" cy="8.1" rx="1.9" ry=".6" transform="rotate(-30 8.5 8.1)" fill="#FFF" opacity=".85"/>
  </svg>`
});

window.ICONS = ICONS;