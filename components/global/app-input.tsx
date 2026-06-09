import React from 'react';

interface AppInputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

export default function AppInputField({ id, label, required, ...props }: AppInputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label htmlFor={id} className="text-[13px] font-medium text-neutral-600">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        {...props}
        className="w-full bg-secondary text-neutral-800 border-none rounded-lg px-4 py-2.5 text-[13px] placeholder-neutral-400 outline-none focus:ring-2 focus:ring-ring/40 transition-all"
      />
    </div>
  );
}