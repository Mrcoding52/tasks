'use client';

import React, { useEffect, useState } from 'react';
import AppInputField from '../global/app-input';
import AppButton from '../global/app-button';

interface InviteUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (email: string) => void;
    isLoading?: boolean;
}

export default function InviteUserModal({ isOpen, onClose, onSubmit, isLoading = false }: InviteUserModalProps) {
    const [email, setEmail] = useState('');

    // Bloquer le défilement de l'arrière-plan du tableau de bord à l'ouverture
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setEmail(''); // Reset le champ à la fermeture
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            onSubmit(email.trim());
        }
    };

    return (
        /* OVERLAY CRISTALLIN CONSTANT (Fermeture au clic à l'extérieur) */
        <div 
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4 transition-all animate-fade-in"
        >
            {/* BOÎTE DU MODAL - PROPORTIONS ET PACKAGING PARFAITS (500px conforme à la charte graphique) */}
            <div 
                onClick={(e) => e.stopPropagation()} /* Protection stricte anti-clôture */
                className="
                    bg-white flex flex-col box-border w-full p-6
                    sm:w-[600px] rounded-[24px] shadow-xl md:p-8 transition-all scale-100
                "
            >
                {/* 1. EN-TÊTE CENTRALISÉ PIXEL-PERFECT */}
                <h2 className="text-[20px] font-bold text-black tracking-tight text-center mb-6 shrink-0">
                    Invite a user
                </h2>

                {/* 2. FORMULAIRE AVEC APPINPUTFIELD */}
                <form id="invite-user-form" onSubmit={handleFormSubmit} className="flex flex-col w-full mb-14 text-left">
                    <AppInputField
                        id="email"
                        label="Email"
                        placeholder="Enter the email of your member"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                    />
                </form>

                {/* 3. BLOC INFÉRIEUR DE BOUTONS JUXTAPOSÉS (Exactement identiques à la maquette de mise à jour) */}
                <div className="flex items-center gap-3 pt-8 w-full bg-white shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="w-full h-11 bg-[#F1F1F1] hover:bg-gray-200 text-gray-700 text-[14px] font-bold rounded-[12px] transition-all active:scale-98 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <AppButton
                        type="submit"
                        form="invite-user-form"
                        isLoading={isLoading}
                        className="w-full h-11 bg-AQUA-500 hover:bg-AQUA-600 font-bold rounded-[12px]"
                    >
                        Send
                    </AppButton>
                </div>

            </div>
        </div>
    );
}