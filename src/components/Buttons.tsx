import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonProps = {
  children: ReactNode;
  /** Route to navigate to. If omitted, renders a <button> using onClick. */
  to?: string;
  onClick?: () => void;
};

function ButtonBase({
  children,
  to,
  onClick,
  variant,
}: ButtonProps & { variant: 'primary' | 'outline' | 'dark' }) {
  const className = `btn btn-${variant}`;
  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

/** 56px tall, 16px radius, accent fill. */
export function PrimaryButton(props: ButtonProps) {
  return <ButtonBase {...props} variant="primary" />;
}

export function OutlineButton(props: ButtonProps) {
  return <ButtonBase {...props} variant="outline" />;
}

/** Full-width ink button used on confirmation screens. */
export function DarkButton(props: ButtonProps) {
  return <ButtonBase {...props} variant="dark" />;
}

export function TextLink({ children, to, onClick }: ButtonProps) {
  if (to) {
    return (
      <Link to={to} className="text-link" onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className="text-link" onClick={onClick}>
      {children}
    </button>
  );
}

export function BackLink({ to, label = 'Back' }: { to: string; label?: string }) {
  return (
    <Link to={to} className="back-link" aria-label={label}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M15 5l-7 7 7 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </Link>
  );
}
