import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="w-full">
                <label className="block text-sm font-medium text-[var(--color-gray-700)] mb-1">
                    {label}
                </label>
                <input
                    ref={ref}
                    className={`admin-input block w-full rounded-xl border border-[var(--color-gray-300)] px-4 py-2.5 text-[var(--color-gray-900)] shadow-sm sm:text-sm
            disabled:opacity-50 disabled:bg-[var(--color-gray-100)]
            ${error ? 'border-[var(--color-error)] focus:border-[var(--color-error)]' : ''}
            ${className}`}
                    {...props}
                />
                {error && <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>}
            </div>
        );
    }
);
Input.displayName = 'Input';

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    label: string;
    options: { value: string; label: string }[];
    error?: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, options, error, className = '', ...props }, ref) => {
        return (
            <div className="w-full">
                <label className="block text-sm font-medium text-[var(--color-gray-700)] mb-1">
                    {label}
                </label>
                <select
                    ref={ref}
                    className={`admin-select block w-full rounded-xl border border-[var(--color-gray-300)] px-4 py-2.5 text-[var(--color-gray-900)] shadow-sm sm:text-sm bg-white
            ${error ? 'border-[var(--color-error)]' : ''}
            ${className}`}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                {error && <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>}
            </div>
        );
    }
);
Select.displayName = 'Select';

export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }>(
    ({ className = '', variant = 'primary', ...props }, ref) => {

        const baseStyles = "inline-flex justify-center rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 transition-colors";

        const variants = {
            primary: "border border-transparent bg-[var(--color-primary-600)] text-white hover:bg-[var(--color-primary-700)] focus:ring-[var(--color-primary-600)] shadow-sm",
            secondary: "border border-[var(--color-gray-300)] bg-white text-[var(--color-gray-700)] hover:bg-[var(--color-primary-50)] hover:border-[var(--color-primary-200)] hover:text-[var(--color-primary-800)] focus:ring-[var(--color-primary-600)]",
            danger: "border border-transparent bg-[var(--color-error)] text-white hover:opacity-90 focus:ring-[var(--color-error)]",
        };

        return (
            <button ref={ref} className={`${baseStyles} ${variants[variant]} ${className}`} {...props} />
        );
    }
);
Button.displayName = 'Button';
