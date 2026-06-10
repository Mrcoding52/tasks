'use client';

import React, { useState } from 'react';
import { Plus, Users, FileText } from 'lucide-react';
import AppCombobox, { ComboboxOption } from '@/components/global/app-combobox';
import { useUsers } from '@/lib/features/user/queries';
import DashboardLayout from '@/components/layout/dashboard-layout';
import InviteUserModal from '@/components/user/invite-user modal';

export default function MyTeamPage() {
    // 1. Consommation du hook nécessaire pour charger les utilisateurs
    const { data: users = [], isLoading, isError } = useUsers();

    const [selectedFilterUserId, setSelectedFilterUserId] = useState('');

    // 2. Filtrage strict : On ne garde QUE les utilisateurs qui ont le rôle 'worker'
    const workers = users.filter((user) => user.role === 'worker');

    // 3. Transformation des workers filtrés pour les options du Combobox de recherche
    const workerOptions: ComboboxOption[] = workers.map((worker) => ({
        value: worker.id,
        label: worker.fullname,
    }));

    // Gestion du filtre de recherche du Combobox
    const displayedWorkers = selectedFilterUserId
        ? workers.filter((w) => w.id === selectedFilterUserId)
        : workers;


    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    return (
        <DashboardLayout>
            <div className="w-full min-h-0 bg-white p-6 md:p-10 font-sans antialiased text-left flex flex-col flex-1">

                {/* ==========================================
                EN-TÊTE DE LA PAGE (My Team)
               ========================================== */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 w-full shrink-0">
                    <div>
                        <h1 className="text-[24px] md:text-[28px] font-semibold text-gray-700 tracking-tight">
                            My Team
                        </h1>
                    </div>

                    {/* BARRE D'ACTIONS (Combobox + Bouton Plus) */}
                    <div className="flex items-center gap-3 self-end sm:self-auto w-full sm:w-auto">
                        <div className="w-64">
                            <AppCombobox
                                options={workerOptions}
                                value={selectedFilterUserId}
                                onChange={(value) => setSelectedFilterUserId(value)}
                                placeholder="Find a teammate..."
                                searchPlaceholder="Type a name..."
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsInviteModalOpen(true)}
                            className="flex items-center justify-center w-11 h-11 bg-[#F4F4F4] hover:bg-gray-200 text-black rounded-[10px] transition-all active:scale-95 shrink-0"
                            title="Add team member"
                        >
                            <Plus className="w-5 h-5 stroke-[2.5]" />
                        </button>
                    </div>
                </div>

                {/* ==========================================
                ZONE DE GRILLE DES WORKERS
               ========================================== */}

                {/* 1. ÉTAT DE CHARGEMENT (Skeletons épurés) */}
                {isLoading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 w-full">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-[#F4F4F4] h-[82px] rounded-[14px] p-4 animate-pulse flex flex-col justify-between">
                                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                                <div className="h-3 bg-gray-300 rounded w-1/4"></div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 2. ÉTAT D'ERREUR */}
                {isError && (
                    <div className="flex flex-col items-center justify-center p-12 bg-red-50/50 rounded-[16px] border border-red-100 max-w-xl mx-auto">
                        <span className="text-red-600 font-semibold text-[15px]">Failed to load team members</span>
                        <p className="text-gray-500 text-[13px] text-center mt-1">Please verify your server connection or try refreshing the page.</p>
                    </div>
                )}

                {/* 3. ÉTAT VIDE (Si aucun worker n'existe) */}
                {!isLoading && !isError && displayedWorkers.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-100 rounded-[20px] my-auto">
                        <Users className="w-10 h-10 text-gray-300 mb-3" />
                        <p className="text-gray-400 text-[14px] font-medium">No workers found in your team.</p>
                    </div>
                )}

                {/* 4. GRILLE DES CARTES DE WORKERS (Conforme à EMPTY_TASKS (1).png) */}
                {!isLoading && !isError && displayedWorkers.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 w-full">
                        {displayedWorkers.map((worker) => (
                            <div
                                key={worker.id}
                                className="
                                bg-[#F4F4F4] hover:bg-gray-100/80 rounded-[14px] p-4 flex flex-col justify-between h-[82px] 
                                cursor-pointer transition-all duration-200 group hover:shadow-sm
                            "
                            >
                                {/* Titre : Nom complet du worker */}
                                <h3 className="text-[14px] font-bold text-black truncate tracking-tight">
                                    {worker.fullname}
                                </h3>

                                {/* Compteur de tâches avec l'icône de document grise */}
                                <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-gray-500 transition-colors">
                                    <FileText className="w-3.5 h-3.5 stroke-[2]" />
                                    <span className="text-[12px] font-semibold">
                                        {/* Compteur fictif pour le design visuel de la maquette */}
                                        {Math.floor(Math.random() * 20) + 1}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
            <InviteUserModal
                isOpen={isInviteModalOpen}
                onClose={() => setIsInviteModalOpen(false)}
                onSubmit={(email) => {
                    console.log("Email invité :", email);
                    // Ici tu pourras brancher ton hook useMutation de création/invitation
                    setIsInviteModalOpen(false);
                }}
            />
        </DashboardLayout>
    );
}