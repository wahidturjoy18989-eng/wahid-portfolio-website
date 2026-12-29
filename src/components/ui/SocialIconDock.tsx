import {CONTACT_CHANNELS, type ContactChannelId} from '../../data/portfolio';
import {MagneticWrap} from './motion';
import {Reveal} from './Reveal';

export function WhatsAppBrandIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2Zm5.8 14.12c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.13.08.73-.17 1.41Z" />
    </svg>
  );
}

export function EmailBrandIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="5" width="18" height="14" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function FacebookBrandIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.65 21.5v-8.66h2.91l.44-3.38h-3.35V7.3c0-.98.27-1.65 1.68-1.65h1.79V2.63c-.31-.04-1.37-.13-2.61-.13-2.58 0-4.35 1.58-4.35 4.47v2.49H7.25v3.38h2.91v8.66h3.49Z" />
    </svg>
  );
}

export function InstagramBrandIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" />
      <circle cx="12" cy="12" r="4" />
      <rect x="16.5" y="5.7" width="2" height="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInBrandIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

const CHANNEL_ICON_MAP: Record<
  ContactChannelId,
  ({className}: {className?: string}) => React.JSX.Element
> = {
  whatsapp: WhatsAppBrandIcon,
  email: EmailBrandIcon,
  facebook: FacebookBrandIcon,
  instagram: InstagramBrandIcon,
  linkedin: LinkedInBrandIcon,
};

interface SocialIconDockProps {
  label?: string;
}

export function SocialIconDock({label = 'Social and direct contact links'}: SocialIconDockProps) {
  return (
    <ul
      aria-label={label}
      className="flex flex-wrap items-center gap-3 list-none m-0 p-0"
    >
      {CONTACT_CHANNELS.map((channel, index) => {
        const Icon = CHANNEL_ICON_MAP[channel.id];

        return (
          <li key={channel.id}>
            <Reveal staggerIndex={index} direction="scale">
              <MagneticWrap strength={6}>
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={channel.ariaLabel}
                  title={channel.label}
                  className="arcade-btn arcade-btn--icon"
                >
                  <Icon className="w-5 h-5" />
                </a>
              </MagneticWrap>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
