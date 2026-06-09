'use client';

import AppButton from '@/components/global/app-button';
import { AppOtpInput } from '@/components/global/app-otp-input';
import AuthLayout from '@/components/layout/auth-layout';
import { LucideListChecks } from 'lucide-react';
import React, { useState, useRef } from 'react';



// ==========================================
// PAGE PRINCIPALE : ConfirmCodePage
// ==========================================
export default function ConfirmCodePage() {
    const [otpCode, setOtpCode] = useState<string[]>(['', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const fullCode = otpCode.join('');
        console.log('Code OTP soumis :', fullCode);
        
        // Simulation de la validation avec NestJS
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsLoading(false);
    };

    return (
        <AuthLayout>
            {/* Header de la carte */}
            <div className="flex flex-col items-center mb-3">
                {/* Icône Liste de la maquette CONFIRM_CODE.png */}
                <div className="border-[1.5px] border-black rounded-[10px] p-2 flex items-center justify-center mb-3">
                    <LucideListChecks className="w-[22px] h-[22px] text-black" />
                </div>
                
                <h1 className="text-[22px] font-bold text-black tracking-tight">
                    Confirm the code
                </h1>
                
                <p className="text-[14px] text-black mt-1.5 text-center">
                    Enter the code we send you in your email
                </p>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                {/* Utilisation de notre composant réutilisable */}
                <AppOtpInput 
                    length={4} 
                    value={otpCode} 
                    onChange={setOtpCode} 
                />

                <AppButton type="submit" isLoading={isLoading}>
                    Sign in
                </AppButton>
            </form>
        </AuthLayout>
    );
}