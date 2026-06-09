'use client';

import TaskList from '@/components/global/task-card';
import DashboardLayout from '@/components/layout/dashboard-layout';
import FilterSheet, { FilterData } from '@/components/tasks/filter-tasks-sheet';
import {
    Circle,
    Loader2,
    CheckCircle2,
    XCircle,
    AlertCircle,
    SlidersHorizontal,
    ClipboardCopy,
    ListFilter
} from 'lucide-react';
import { useState } from 'react';

// Structure des données des cartes pour un code propre et scannable
const STATS_CONFIG = [
    {
        key: 'pending',
        label: 'Pending',
        count: 0,
        bgColor: 'bg-[#F1F1F1]',
        textColor: 'text-[#7A7A7A]',
        countColor: 'text-[#555555]',
        icon: Circle,
    },
    {
        key: 'progress',
        label: 'In progress',
        count: 0,
        bgColor: 'bg-[#F2F9FF]',
        textColor: 'text-[#0091FF]',
        countColor: 'text-[#0091FF]',
        icon: Loader2,
    },
    {
        key: 'completed',
        label: 'Completed',
        count: 0,
        bgColor: 'bg-[#EDFDF0]',
        textColor: 'text-[#00D622]',
        countColor: 'text-[#00D622]',
        icon: CheckCircle2,
    },
    {
        key: 'cancelled',
        label: 'Cancelled',
        count: 0,
        bgColor: 'bg-[#FDF0F1]',
        textColor: 'text-[#FF3B30]',
        countColor: 'text-[#FF3B30]',
        icon: XCircle,
    },
    {
        key: 'overdue',
        label: 'Overdue',
        count: 0,
        bgColor: 'bg-[#FDF5ED]',
        textColor: 'text-[#FF8A00]',
        countColor: 'text-[#FF8A00]',
        icon: AlertCircle,
    },
];

export default function DashboardPage() {

    // 1. Déclaration de l'état pour contrôler l'ouverture du volet
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // 2. Fonction appelée lors de la soumission du filtre
    const handleApplyFilters = (filters: FilterData) => {
        console.log("Filtres récupérés :", filters);
        // Ta logique de filtrage ou appel API va ici
    };



    // Simulation pour l'exemple (à remplacer plus tard par tes données dynamiques)
    const hasTasks = true;
    return (
        <DashboardLayout>
            <div className="flex flex-col w-full p-4 md:p-6 text-left">
            
            {/* EN-TÊTE (HEADER) - FIXÉ ET SÉCURISÉ POUR MOBILE & DESKTOP */}
            <header className="flex flex-row items-center justify-between w-full mb-5 md:mb-6 shrink-0">
                <h1 className="text-[18px] font-bold text-black tracking-tight">
                    All tasks
                </h1>
                <button
                    onClick={() => setIsFilterOpen(true)} // <-- L'ouverture se déclenche ici
                    className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-all active:scale-95 shrink-0"
                    title="Filter tasks"
                >
                    <ListFilter className="w-5 h-5 text-[#333333] stroke-[2]" />
                </button>
            </header>

            {/* GRILLE DES CARTES DE STATISTIQUES RESPONSIVE (PIXEL PERFECT)
               - Sur Mobile : grid-cols-2 ou grid-cols-3 (3 par ligne si l'écran le permet), pas de coupure ni de scroll.
               - Sur Desktop : Aligné sur une seule ligne à 5 colonnes (lg:grid-cols-5).
            */}
            <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6 md:mb-10 w-full">
                {STATS_CONFIG.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.key}
                            className={`flex items-start gap-3 p-3.5 rounded-[16px] ${stat.bgColor} w-full`}
                        >
                            {/* Icône d'état */}
                            <div className="mt-0.5 shrink-0">
                                <Icon className={`w-[20px] h-[20px] ${stat.textColor} stroke-[2.2]`} />
                            </div>

                            {/* Textes */}
                            <div className="flex flex-col gap-0.5 min-w-0">
                                <span className={`text-[12px] md:text-[13px] font-semibold tracking-tight whitespace-nowrap overflow-hidden text-ellipsis ${stat.textColor}`}>
                                    {stat.label}
                                </span>
                                <span className={`text-[24px] md:text-[28px] font-bold leading-none ${stat.countColor}`}>
                                    {stat.count}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </section>

                {hasTasks ? (
                    <div className="w-full flex-1">
                        <TaskList />
                    </div>
                ) : (
                    <section className="flex-1 flex flex-col items-center justify-center min-h-[300px] pb-12 w-full">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative mb-4 text-[#929292]">
                                <ClipboardCopy className="w-14 h-14 stroke-[1.5]" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-[2px] bg-white border border-transparent rotate-[45deg]" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-[1.5px] bg-[#929292] rotate-[45deg]" />
                            </div>
                            <p className="text-[15px] text-[#929292] font-medium tracking-wide">
                                Nothing to do right now
                            </p>
                        </div>
                    </section>
                )}

            </div>
            <FilterSheet 
                isOpen={isFilterOpen} 
                onClose={() => setIsFilterOpen(false)} 
                onApplyFilters={handleApplyFilters}
            />
        </DashboardLayout>
    );
}