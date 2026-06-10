'use client';

import React, { useEffect } from 'react';
import { Calendar, User, Clock, ChevronDown } from 'lucide-react';
import { useUser } from '@/lib/features/user/queries';

// ==========================================
// CONFIGURATION ET TYPAGES (Alignés Backend)
// ==========================================
export type TodoStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';

// 🎯 Interface synchronisée à 100% avec l'objet Todo réel de la liste
interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    task: {
        id: string;
        ownerId: string;
        title: string;
        description?: string;
        startDate: string;
        startTime: string;
        endDate: string;
        endTime: string;
        status: TodoStatus;
        workerId: string; // Mis à jour ici pour éviter l'erreur de propriété
        createdAt: string;
        updatedAt: string;
    } | null;
}

const STATUS_STYLES: Record<TodoStatus, { label: string; bg: string; text: string }> = {
    'pending': { label: 'Pending', bg: 'bg-[#F1F1F1]', text: 'text-[#7A7A7A]' },
    'in_progress': { label: 'In progress', bg: 'bg-[#F2F9FF]', text: 'text-[#0091FF]' },
    'completed': { label: 'Completed', bg: 'bg-[#EDFDF0]', text: 'text-[#00D622]' },
    'cancelled': { label: 'Cancelled', bg: 'bg-[#FDF0F1]', text: 'text-[#FF3B30]' },
    'overdue': { label: 'Overdue', bg: 'bg-[#FFF0F0]', text: 'text-[#FF3B30]' },
};

export default function TaskModal({ isOpen, onClose, task }: TaskModalProps) {

    // 🎯 FIX CRUCIAL 1 : On appelle TOUJOURS useUser tout en haut du composant.
    // Si task est null, on passe une chaîne vide "" pour désactiver proprement ou gérer l'appel sans crasher.
    const { data: workerUser, isLoading: isWorkerLoading } = useUser(task?.workerId || "");

    // Bloquer le scroll du background quand le modal est ouvert
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    // 🎯 Les hooks ont tous été appelés, on peut maintenant faire le return précoce de sécurité
    if (!isOpen || !task) return null;

    const style = STATUS_STYLES[task.status] || STATUS_STYLES['pending'];

    // Extraction et formatage du nom complet du collaborateur
    let displayAssignee = 'Non assigné';
    if (isWorkerLoading) {
        displayAssignee = 'Chargement...';
    } else if (workerUser) {
        const firstName = workerUser.firstname || '';
        const name = workerUser.lastname|| '';
        displayAssignee = `${firstName} ${name}`.trim() || 'Utilisateur sans nom';
    }

    // 🎯 FIX 2 : Exploitation des vrais champs DTO pour la cohérence visuelle avec la Card
    const displayDate = task.startDate ? new Date(task.startDate).toLocaleDateString('fr-FR') : 'Pas de date';
    const displayTime = task.startTime && task.endTime
        ? `${task.startTime} - ${task.endTime}`
        : task.startTime || '10:00 AM - 4:00 PM';

    return (
        /* OVERLAY : Gère l'arrière-plan flouté sombre et le centrage sur desktop */
        <div
            onClick={onClose} /* Fermeture au clic sur l'espace vide */
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all"
        >
            {/* CONTENEUR DU MODAL */}
            <div
                onClick={(e) => e.stopPropagation()} /* Empêche la fermeture quand on clique à l'intérieur */
                className="
                    bg-white flex flex-col justify-between font-sans antialiased box-border
                    w-full h-full p-6 /* Mobile : Plein écran */
                    md:w-[620px] md:h-auto md:max-h-[85vh] md:rounded-[24px] md:shadow-xl md:p-8 /* Desktop : Centré et arrondi */
                "
            >
                {/* BLOC SUPÉRIEUR (CONTENU) */}
                <div className="flex flex-col w-full flex-1">

                    {/* TITRE & BADGE STATUS */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-6 w-full">
                        <h2 className="text-[20px] font-semibold text-gray-800 tracking-tight leading-snug text-left max-w-[70%]">
                            {task.title}
                        </h2>

                        {/* Status Select Badge */}
                        <div className={`flex items-center justify-between px-3 h-8 rounded-[10px] cursor-pointer ${style.bg} transition-all active:opacity-80 shrink-0 gap-2 w-fit`}>
                            <span className={`text-[12px] font-semibold ${style.text}`}>
                                {style.label}
                            </span>
                            <ChevronDown className={`w-4 h-4 ${style.text} stroke-[2.5]`} />
                        </div>
                    </div>

                    {/* MÉTADONNÉES (DATE, ASSIGNEE, TIME) */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-6 text-[#9A9A9A] w-full text-left">
                        <div className="flex items-center gap-1.5 text-[12px] font-medium">
                            <Calendar className="w-4 h-4 stroke-[2]" />
                            <span>{displayDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[12px] font-medium">
                            <User className="w-4 h-4 stroke-[2]" />
                            <span>{displayAssignee}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[12px] font-medium">
                            <Clock className="w-4 h-4 stroke-[2]" />
                            <span>{displayTime}</span>
                        </div>
                    </div>

                    {/* TEXTE DE DESCRIPTION */}
                    <div className="w-full text-left overflow-y-auto max-h-[40vh] pr-1">
                        <p className="text-[13px] md:text-[14px] text-[#666666] leading-relaxed font-normal">
                            {task.description || "Aucune description fournie pour cette tâche."}
                        </p>
                    </div>
                </div>

                {/* BOUTON FERMER (Bas mobile uniquement) */}
                <div className="pt-6 w-full md:hidden shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full h-12 bg-[#F1F1F1] hover:bg-gray-200 text-gray-700 text-[14px] font-semibold rounded-[14px] transition-all active:scale-98"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
}