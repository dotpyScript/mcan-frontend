/**
 * Input Component
 *
 * A reusable input field component with label, validation, and error display
 * Uses MCAN color palette: green, black, white and gray
 *
 * @param {string} label - Input label text
 * @param {string} name - Input name and id
 * @param {string} type - Input type (text, email, password, number, etc.)
 * @param {string} value - Input value (controlled component)
 * @param {function} onChange - Change handler
 * @param {string} placeholder - Placeholder text
 * @param {boolean} required - Whether field is required
 * @param {string} error - Error message to display
 * @param {boolean} disabled - Disabled state
 */

export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <div className="mb-4">
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-neutral-700 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input Field */}
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`
          w-full
          px-4
          py-2
          border
          rounded-lg
          focus:outline-none
          focus:ring-2
          transition-colors
          disabled:bg-neutral-100
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${error
            ? 'border-red-500 focus:ring-red-500 text-red-900'
            : 'border-neutral-300 focus:ring-primary-500 focus:border-primary-500'
          }
          ${className}
        `.trim().replace(/\s+/g, ' ')}
        {...props}
      />

      {/* Error Message */}
      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}
