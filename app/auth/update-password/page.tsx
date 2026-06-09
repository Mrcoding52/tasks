'use client';

import AppButton from '@/components/global/app-button';
import AppInputField from '@/components/global/app-input';
import { AppOtpInput } from '@/components/global/app-otp-input'; // Gardé si nécessaire ailleurs
import AuthLayout from '@/components/layout/auth-layout';
import { LucideListChecks } from 'lucide-react';
import React, { useState } from 'react';

// ==========================================
// PAGE PRINCIPALE : UpdatePasswordPage
// ==========================================
export default function UpdatePasswordPage() {
    // État pour stocker l'email saisi
    const [formData, setFormData] = useState({
        email: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    // Gestion des changements dans l'input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Soumission du formulaire
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            console.log('Email soumis :', formData.email);
            // Simulation de l'appel API (ex: NestJS)
            await new Promise((resolve) => setTimeout(resolve, 1500));
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout>
            {/* Header de la carte */}
            <div className="flex flex-col items-center mb-5">
                {/* Icône Liste */}
                <div className="border-[1.5px] border-black rounded-[10px] p-2 flex items-center justify-center mb-3">
                    <LucideListChecks className="w-[22px] h-[22px] text-black" />
                </div>

                <h1 className="text-[22px] font-bold text-black tracking-tight">
                    Account email
                </h1>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <AppInputField
                    id="email"
                    name="email" // Ajout de l'attribut name requis pour handleChange
                    label="Email"
                    placeholder="Add user mail"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <AppButton type="submit" isLoading={isLoading}>
                    Sign in
                </AppButton>
            </form>
        </AuthLayout>
    );
}