'use client';

import AppButton from '@/components/global/app-button';
import AppInputField from '@/components/global/app-input';
import AuthLayout from '@/components/layout/auth-layout';
import { ListCheck, ListChecks, LucideListChecks } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Connexion avec ton backend NestJS
        console.log('Connexion Stask :', formData);
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsLoading(false);
    };

    return (
        <AuthLayout>
            {/* Header (Logo & Titre) */}
            <div className="flex flex-col items-center mb-7">
                <div className="flex items-center gap-2.5 mb-8">
                    <div className="border-[1.5px] border-black rounded-lg p-1.5 flex items-center justify-center">
                        <LucideListChecks/>
                    </div>
                    <span className="text-[22px] font-semibold text-black tracking-tight">Stask</span>
                </div>
                <h1 className="text-24px font-semibold text-black">Sign in to account</h1>
            </div>

            {/* Formulaire de connexion */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <AppInputField
                    id="email"
                    label="Email"
                    placeholder="Add user mail"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <div className="flex flex-col gap-1.5">
                    <AppInputField
                        id="password"
                        label="Password"
                        placeholder="Enter password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    
                    {/* Lien Mot de passe oublié placé juste en dessous de l'input password */}
                    <div className="text-left font-semibold mt-0.5">
                        <Link 
                            href="/forgot-password" 
                            className="text-[13px] text-AQUA-500 hover:underline transition-all"
                        >
                            Mot de passe oublié?
                        </Link>
                    </div>
                </div>

                <AppButton type="submit" isLoading={isLoading}>
                    Sign in
                </AppButton>
            </form>
        </AuthLayout>
    );
}