'use client';

import AppButton from '@/components/global/app-button';
import AppInputField from '@/components/global/app-input';
import AuthLayout from '@/components/layout/auth-layout';
import React, { useState } from 'react';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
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

        // Simulation de l'appel API vers ton backend NestJS
        console.log('Données Stask :', formData);
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsLoading(false);
    };

    return (
        <AuthLayout>
            {/* Header (Logo & Titre) */}
            <div className="flex flex-col items-center mb-7">
                <div className="flex items-center gap-2.5 mb-8">
                    <div className="border-[1.5px] border-black rounded-lg p-1.5 flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="8" y1="6" x2="21" y2="6"></line>
                            <line x1="8" y1="12" x2="21" y2="12"></line>
                            <line x1="8" y1="18" x2="21" y2="18"></line>
                            <line x1="3" y1="6" x2="3.01" y2="6"></line>
                            <line x1="3" y1="12" x2="3.01" y2="12"></line>
                            <line x1="3" y1="18" x2="3.01" y2="18"></line>
                        </svg>
                    </div>
                    <span className="text-[22px] font-semibold text-black tracking-tight">Stask</span>
                </div>
                <h1 className="text-24px font-semibold text-black">Create account</h1>
            </div>

            {/* Formulaire utilisant les composants modulaires */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <AppInputField
                    id="firstname"
                    label="Fistname"
                    placeholder="Add firstname"
                    type="text"
                    value={formData.firstname}
                    onChange={handleChange}
                    required
                />

                <AppInputField
                    id="lastname"
                    label="Lastname"
                    placeholder="Add lastname"
                    type="text"
                    value={formData.lastname}
                    onChange={handleChange}
                    required
                />

                <AppInputField
                    id="email"
                    label="Email"
                    placeholder="Add user mail"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <AppInputField
                    id="password"
                    label="Password"
                    placeholder="Enter password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <AppButton type="submit" isLoading={isLoading}>
                    Create account
                </AppButton>
            </form>
        </AuthLayout>
    );
}