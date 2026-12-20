// Small line icons used across the site.
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
);
export const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
);
export const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
);
export const BehanceIcon = () => <span aria-hidden="true" style={{ fontWeight: 700, fontSize: 13 }}>Bē</span>;
export const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUp = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...base} strokeWidth="2.4" {...p}><path d="M12 19V5M5 12l7-7 7 7" /></svg>
);
export const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
export const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
);
export const CheckIcon = ({ size = 11, width = 3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={width}><path d="M20 6 9 17l-5-5" /></svg>
);
export const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2.4"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Asterisk = ({ color, size = 46, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
);
