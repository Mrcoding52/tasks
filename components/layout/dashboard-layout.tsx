'use client';

import React from 'react';
import { LucideListChecks, LogOut, ClipboardPlus, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLogoutMutation } from '@/lib/features/auth/queries';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const logoutMutation = useLogoutMutation();
    const pathname = usePathname();

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    // Helper pour vérifier si l'onglet est actif
    const isActive = (path: string) => pathname === path;

    return (
        <div className="flex flex-col md:flex-row h-screen w-full bg-[#ECECEC] p-2 gap-2 font-sans antialiased overflow-hidden">

            {/* ==========================================
                BARRE LATÉRALE (SIDEBAR) - VISIBLE SUR MD & +
               ========================================== */}
            <aside className="hidden md:flex flex-col items-center bg-white p-2.5 rounded-[24px] justify-between w-[72px] h-full pb-4 shadow-sm border border-gray-100">
                <div className="flex flex-col items-center gap-4 w-full">
                    {/* Onglet Tout les tâches */}
                    <Link
                        href="/dashboard"
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-all hover:opacity-90 ${isActive('/dashboard')
                                ? 'bg-AQUA-500 text-white'
                                : 'bg-[#F4F4F4] text-[#9A9A9A] hover:text-black'
                            }`}
                    >
                        <LucideListChecks className="w-6 h-6" />
                    </Link>

                    {/* Onglet Création */}
                    <Link
                        href="/dashboard/create-task"
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:opacity-90 ${isActive('/dashboard/create-task')
                                ? 'bg-AQUA-500 text-white shadow-sm'
                                : 'text-[#9A9A9A] hover:text-black'
                            }`}
                    >
                        <ClipboardPlus className="w-[22px] h-[22px] stroke-2" />
                    </Link>

                    {/* Onglet Mon Équipe (Changement d'icône pour correspondre à Team) */}
                    <Link
                        href="/dashboard/team"
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:opacity-90 ${isActive('/dashboard/team')
                                ? 'bg-AQUA-500 text-white shadow-sm'
                                : 'text-[#9A9A9A] hover:text-black'
                            }`}
                    >
                        <Users className="w-[22px] h-[22px] stroke-2" />
                    </Link>
                </div>

                {/* Bouton déconnexion desktop réparé avec handleLogout */}
                <button
                    onClick={handleLogout}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-[#FF3B30] hover:bg-red-50 transition-all group"
                    title="Sign out"
                >
                    <LogOut className="w-[22px] h-[22px] stroke-[2.5] transform rotate-180 group-hover:scale-105 transition-transform" />
                </button>
            </aside>

            {/* ==========================================
                CONTENU PRINCIPAL (PANNEAU BLANC ARRONDI)
               ========================================== */}
            <main className="flex-1 min-h-0 w-full bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                <ScrollArea className="h-full w-full [&>div>div]:!block">
                    <div className="w-full h-full flex flex-col">
                        {children}
                    </div>
                </ScrollArea>
            </main>

            {/* ==========================================
                BARRE DE NAVIGATION BASSE - MOBILE UNIQUEMENT
               ========================================== */}
            <nav className="flex md:hidden items-center justify-between bg-white h-[68px] w-full px-5 rounded-[24px] shadow-sm border border-gray-100 shrink-0">
                <Link
                    href="/dashboard"
                    className={`w-11 h-11 rounded-[14px] flex items-center justify-center transition-all ${isActive('/dashboard')
                            ? 'bg-AQUA-500 text-white shadow-sm'
                            : 'text-[#9A9A9A]'
                        }`}
                >
                    <LucideListChecks className="w-[22px] h-[22px]" />
                </Link>

                <Link
                    href="/dashboard/create-task"
                    className={`w-11 h-11 rounded-[14px] flex items-center justify-center transition-all ${isActive('/dashboard/create-task')
                            ? 'bg-AQUA-500 text-white shadow-sm'
                            : 'text-[#9A9A9A]'
                        }`}
                >
                    <ClipboardPlus className="w-[22px] h-[22px] stroke-2" />
                </Link>

                <Link
                    href="/dashboard/team"
                    className={`w-11 h-11 rounded-[14px] flex items-center justify-center transition-all ${isActive('/dashboard/team')
                            ? 'bg-AQUA-500 text-white shadow-sm'
                            : 'text-[#9A9A9A]'
                        }`}
                >
                    <Users className="w-[22px] h-[22px] stroke-2" />
                </Link>

                <button
                    onClick={handleLogout}
                    className="w-11 h-11 flex items-center justify-center text-[#FF3B30] active:scale-95 transition-transform"
                >
                    <LogOut className="w-[22px] h-[22px] stroke-2 transform rotate-180" />
                </button>
            </nav>

        </div>
    );
}