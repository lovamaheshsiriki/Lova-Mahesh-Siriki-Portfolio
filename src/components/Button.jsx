import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const variantStyles = {
  primary:
    'bg-[#3985F6] text-white hover:bg-[#2b74e4] shadow-[0_10px_30px_-10px_rgba(57,133,246,0.65)] border border-[#3985F6]',
  secondary:
    'bg-white/5 text-[#F5F6F8] hover:bg-white/10 border border-white/15 backdrop-blur-sm',
  dark:
    'bg-[#0B1020] text-[#F5F6F8] hover:bg-[#162033] border border-[#0B1020]',
  'outline-light':
    'bg-transparent text-[#0B1020] hover:bg-[#0B1020]/5 border border-[#0B1020]/20',
  ghost:
    'bg-transparent text-[#8AB8FF] hover:text-white border border-transparent',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-[15px]',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon = ArrowUpRight,
  showIcon = true,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out cursor-pointer select-none active:scale-[0.98] ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showIcon && Icon && (
        <Icon
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses} {...props}>
      {content}
    </button>
  );
}
