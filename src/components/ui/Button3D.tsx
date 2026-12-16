import type {AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode} from 'react';

export type Button3DVariant = 'primary' | 'dark' | 'secondary' | 'ghost';
export type Button3DSize = 'md' | 'sm';

interface BaseProps {
  variant?: Button3DVariant;
  size?: Button3DSize;
  children: ReactNode;
  className?: string;
}

export type Button3DProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type Link3DProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

function buildClassName(
  variant: Button3DVariant,
  size: Button3DSize,
  className?: string,
) {
  return [
    'arcade-btn',
    `arcade-btn--${variant}`,
    size === 'sm' ? 'arcade-btn--sm' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button3D(props: Button3DProps | Link3DProps) {
  const {variant = 'primary', size = 'md', children, className} = props;
  const classes = buildClassName(variant, size, className);

  if (typeof props.href === 'string') {
    const {
      variant: _v,
      size: _s,
      children: _c,
      className: _cn,
      href,
      ...anchorProps
    } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    children: _c,
    className: _cn,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
