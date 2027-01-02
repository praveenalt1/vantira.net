import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'amber' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-ink-900 text-white font-semibold hover:bg-limevolt-400 hover:text-ink-900 shadow-sm focus-visible:ring-ink-900',
  secondary:
    'bg-limevolt-400 text-ink-900 font-semibold hover:bg-limevolt-500 shadow-glow focus-visible:ring-limevolt-500',
  outline:
    'bg-white text-ink-900 border border-stone-300 hover:border-ink-900 focus-visible:ring-ink-900',
  amber:
    'bg-limevolt-400 text-ink-900 font-semibold hover:bg-limevolt-500 shadow-glow focus-visible:ring-limevolt-500',
  ghost:
    'bg-transparent text-ink-600 hover:text-ink-900 hover:bg-stone-200/60 focus-visible:ring-ink-900',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs rounded-full',
  md: 'px-5 py-2.5 text-sm rounded-full',
  lg: 'px-6 py-3.5 text-sm rounded-full',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-alabaster-100 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
