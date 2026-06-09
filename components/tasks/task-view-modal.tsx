'use client';

import React, { useEffect } from 'react';
import { Calendar, User, Clock, ChevronDown } from 'lucide-react';

export type TaskStatus = 'in-pending' | 'in-progress' | 'completed' | 'cancelled';

interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    task: {
        title: string;
        status: TaskStatus;
        date: string;
        assignee: string;
        time: string;
        description?: string;
    } | null;
}

const STATUS_STYLES: Record<TaskStatus, { label: string; bg: string; text: string }> = {
    'in-pending': { label: 'In pending', bg: 'bg-[#F1F1F1]', text: 'text-[#7A7A7A]' },
    'in-progress': { label: 'In progress', bg: 'bg-[#F2F9FF]', text: 'text-[#0091FF]' },
    'completed': { label: 'Completed', bg: 'bg-[#EDFDF0]', text: 'text-[#00D622]' },
    'cancelled': { label: 'Cancelled', bg: 'bg-[#FDF0F1]', text: 'text-[#FF3B30]' },
};

export default function TaskModal({ isOpen, onClose, task }: TaskModalProps) {
    // Bloquer le scroll du background quand le modal est ouvert
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen || !task) return null;

    const style = STATUS_STYLES[task.status];

    return (
        /* OVERLAY : Gère l'arrière-plan flouté sombre et le centrage sur desktop */
        <div 
            onClick={onClose} /* Fermeture au clic sur l'espace vide */
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all"
        >
            {/* CONTENEUR DU MODAL */}
            <div 
                onClick={(e) => e.stopPropagation()} /* Empêche la fermeture quand on clique à l'intérieur du modal */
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
                            <span>{task.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[12px] font-medium">
                            <User className="w-4 h-4 stroke-[2]" />
                            <span>{task.assignee}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[12px] font-medium">
                            <Clock className="w-4 h-4 stroke-[2]" />
                            <span>{task.time}</span>
                        </div>
                    </div>

                    {/* TEXTE DE DESCRIPTION */}
                    <div className="w-full text-left overflow-y-auto max-h-[40vh] pr-1">
                        <p className="text-[13px] md:text-[14px] text-[#666666] leading-relaxed font-normal">
                            {task.description || (
                                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries."
                            )}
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