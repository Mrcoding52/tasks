'use client';

import AppButton from '@/components/global/app-button';
import AppInputField from '@/components/global/app-input';
import AuthLayout from '@/components/layout/auth-layout';
import { LucideListChecks } from 'lucide-react';
import React, { useState } from 'react';

// ==========================================
// PAGE PRINCIPALE : UpdatePasswordConfirmPage
// ==========================================
export default function UpdatePasswordConfirmPage() {
    // État mis à jour avec les bons champs de mot de passe
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    // Gestion des changements dans les inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Soumission du formulaire
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Petite validation de sécurité avant l'envoi au backend
        if (formData.password !== formData.confirmPassword) {
            alert("Les mots de passe ne correspondent pas !");
            return;
        }

        setIsLoading(true);

        try {
            console.log('Mise à jour du mot de passe :', formData.password);
            // Ton appel vers NestJS ici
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
            <div className="flex flex-col items-center mb-3">
                {/* Icône Liste */}
                <div className="border-[1.5px] border-black rounded-[10px] p-2 flex items-center justify-center mb-3">
                    <LucideListChecks className="w-[22px] h-[22px] text-black" />
                </div>

                <h1 className="text-[22px] font-bold text-black tracking-tight">
                    Update Password
                </h1>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <AppInputField
                    id="password"
                    name="password" // Ajouté pour le handleChange
                    label="Password"
                    placeholder="Enter password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                
                <AppInputField
                    id="confirmPassword"
                    name="confirmPassword" // Corrigé pour éviter le conflit avec 'password'
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />

                <AppButton type="submit" isLoading={isLoading}>
                    Update password
                </AppButton>
            </form>
        </AuthLayout>
    );
}