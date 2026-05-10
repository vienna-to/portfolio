import { type AnchorHTMLAttributes, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'secondary';
type Icon = 'down' | 'up-right' | 'none';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: Icon;
  children: ReactNode;
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4';

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-red text-paper hover:bg-red-deep hover:translate-y-[-2px] hover:shadow-[0_8px_0_-2px_rgba(22,17,13,0.9)]',
  secondary:
    'bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper',
};

export default function Button({
  variant = 'primary',
  icon = 'none',
  children,
  className = '',
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon === 'down' && <ArrowDown size={18} strokeWidth={2.5} />}
      {icon === 'up-right' && <ArrowUpRight size={18} strokeWidth={2.5} />}
    </a>
  );
}
