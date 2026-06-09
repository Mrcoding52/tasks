import React from 'react';

interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export default function AppButton({ children, isLoading, disabled, ...props }: AppButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      {...props}
      className="w-full bg-AQUA-500 text-white border-none rounded-lg py-3 text-[13px] font-semibold cursor-pointer  hover:opacity-90 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
    >
      {isLoading ? (
        <span className="w-4 height-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
}