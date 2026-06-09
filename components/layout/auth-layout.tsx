import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-5 antialiased">
      <div className="bg-white w-full max-w-[440px] rounded-2xl p-10 shadow-sm">
        {children}
      </div>
    </div>
  );
}