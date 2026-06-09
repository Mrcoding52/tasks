'use client';

import AppButton from '@/components/global/app-button';
import AppInputField from '@/components/global/app-input';
import AuthLayout from '@/components/layout/auth-layout';
import { useLoginMutation } from '@/lib/features/auth/queries';
import { LucideListChecks } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    // 1. Initialisation du hook TanStack Query
    const loginMutation = useLoginMutation();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Correction : On utilise id à la place de name pour correspondre à tes AppInputField
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // 2. Déclenchement de la mutation TanStack avec les identifiants
        loginMutation.mutate({
            email: formData.email,
            password: formData.password
        });
    };

    return (
        <AuthLayout>
            {/* Header (Logo & Titre) */}
            <div className="flex flex-col items-center mb-7">
                <div className="flex items-center gap-2.5 mb-8">
                    <div className="border-[1.5px] border-black rounded-lg p-1.5 flex items-center justify-center">
                        <LucideListChecks />
                    </div>
                    <span className="text-[22px] font-semibold text-black tracking-tight">Stask</span>
                </div>
                <h1 className="text-[24px] font-semibold text-black">Sign in to account</h1>
            </div>

            {/* Affichage d'une erreur si la mutation échoue */}
            {loginMutation.isError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg font-medium text-left">
                    {(loginMutation.error as any)?.response?.data?.error || "Identifiants invalides ou erreur serveur."}
                </div>
            )}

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
                    disabled={loginMutation.isPending} // Bloque le champ pendant le chargement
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
                        disabled={loginMutation.isPending} // Bloque le champ pendant le chargement
                    />
                    
                    {/* Lien Mot de passe oublié */}
                    <div className="text-left font-semibold mt-0.5">
                        <Link 
                            href="/forgot-password" 
                            className="text-[13px] text-AQUA-500 hover:underline transition-all"
                        >
                            Mot de passe oublié?
                        </Link>
                    </div>
                </div>

                {/* 3. Utilisation de l'état isLoading natif de TanStack Query */}
                <AppButton type="submit" isLoading={loginMutation.isPending}>
                    Sign in
                </AppButton>
            </form>
        </AuthLayout>
    );
}