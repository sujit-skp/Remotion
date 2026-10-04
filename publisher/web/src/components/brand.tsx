// Logos as inline SVG (icon libraries no longer ship brand marks).

export const Logo = ({ className = 'size-8' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden>
    <defs>
      <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E9A2A5" />
        <stop offset="1" stopColor="#DB8084" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#logo-g)" />
    <path d="M12.5 10.2v11.6l9.4-5.8z" fill="#23314A" />
  </svg>
);

export const YouTubeIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z" />
    <path fill="#fff" d="m9.6 15.6 6.3-3.6-6.3-3.6z" />
  </svg>
);

export const InstagramIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const TikTokIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-4-1.1v5.9c0 3.9-2.9 6.3-6.4 6.3-3.6 0-6.1-2.8-5.9-6.1.2-3.3 3-5.6 6.6-5.3v3.2c-.4-.1-.8-.1-1.2 0-1.4.3-2.3 1.4-2.2 2.7.1 1.3 1.2 2.3 2.6 2.3 1.6 0 2.6-1.1 2.6-3V3h4Z" />
  </svg>
);

export const FacebookIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" />
  </svg>
);

export const PinterestIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M12 0a12 12 0 0 0-4.4 23.2c-.1-.9-.2-2.4 0-3.4l1.4-6s-.3-.7-.3-1.8c0-1.7 1-2.9 2.2-2.9 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.3 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.4c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.3-.6-2.7-1.4l-.7 2.8c-.3 1-1 2.3-1.5 3.1A12 12 0 1 0 12 0Z" />
  </svg>
);

export const RedditIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M24 12a12 12 0 1 1-24 0 12 12 0 0 1 24 0Zm-4-1.5a1.8 1.8 0 0 0-3-1.2 8.7 8.7 0 0 0-4.7-1.5l.8-3.8 2.6.6a1.3 1.3 0 1 0 .1-.8l-2.9-.6a.4.4 0 0 0-.5.3l-.9 4.3a8.8 8.8 0 0 0-4.8 1.5 1.8 1.8 0 1 0-2 2.9v.6c0 2.9 3.3 5.2 7.4 5.2s7.4-2.3 7.4-5.2v-.5a1.8 1.8 0 0 0 1-1.6ZM7.5 12.4a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0Zm7.3 3.5c-.9.9-2.6 1-2.8 1-.2 0-1.9-.1-2.8-1a.3.3 0 0 1 .4-.4c.6.6 1.8.8 2.4.8.6 0 1.8-.2 2.4-.8a.3.3 0 0 1 .4.4Zm-.2-2.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z" />
  </svg>
);
