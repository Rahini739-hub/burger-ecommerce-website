import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface LiquidMetalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'silver' | 'rust' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: ReactNode;
}

export function LiquidMetalButton({
  variant = 'silver',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...props
}: LiquidMetalButtonProps) {
  const variantClass =
    variant === 'rust'
      ? 'liquid-metal-rust'
      : variant === 'dark'
        ? 'liquid-metal-chrome-dark'
        : 'liquid-metal-silver';

  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-xs rounded-xl min-h-[38px]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base rounded-2xl min-h-[50px]'
        : 'px-5 py-2.5 text-sm rounded-xl min-h-[42px]';

  return (
    <button
      type={type}
      className={`liquid-sheen inline-flex items-center justify-center gap-2 font-marker tracking-wide whitespace-nowrap shrink-0 cursor-pointer select-none ${variantClass} ${sizeClass} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
