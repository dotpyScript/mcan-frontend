import clsx from "clsx";

/**
 * Button Component
 *
 * A reusable button component with multiple variants and sizes
 * Uses MCAN color palette: green, black, white and gray
 *
 * @param {string} variant - Button style: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
 * @param {string} size - Button size: 'sm' | 'md' | 'lg'
 * @param {boolean} disabled - Disabled state
 * @param {boolean} fullWidth - Make button full width
 * @param {ReactNode} children - Button content
 * @param {function} onClick - Click handler
 * @param {string} type - Button type: 'button' | 'submit' | 'reset'
 */

export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  children,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {

  const baseClasses = clsx(
    'font-medium',
    'rounded-lg',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-primary-500',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'disabled:pointer-events-none',
    fullWidth && 'w-full'
  )

  const variants = {
    // Primary button - Green
    primary: clsx(
      'bg-primary-500',
      'hover:bg-primary-600',
      'active:bg-primary-700',
      'text-white',
      'shadow-sm',
      'hover:shadow-md'
    ),

    // Secondary button - Black
    secondary: clsx(
      'bg-neutral-900',
      'hover:bg-neutral-800',
      'active:bg-neutral-700',
      'text-white',
      'shadow-sm',
      'hover:shadow-md'
    ),

    // Outline button - Green border
    outline: clsx(
      'border-2',
      'border-primary-500',
      'text-primary-500',
      'hover:bg-primary-50',
      'active:bg-primary-100',
      'bg-transparent'
    ),

    // Ghost button - Subtle
    ghost: clsx(
      'text-neutral-700',
      'hover:bg-neutral-100',
      'active:bg-neutral-200',
      'bg-transparent'
    ),

    // Danger button - For destructive actions
    danger: clsx(
      'bg-red-600',
      'hover:bg-red-700',
      'active:bg-red-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md'
    )
  }

  // Define the size of the buttons
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
