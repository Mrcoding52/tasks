'use client';

import * as React from 'react';
import { X } from 'lucide-react';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/components/ui/sheet";
import AppInputField from '../global/app-input';
import AppButton from '../global/app-button';

interface FilterSheetProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyFilters: (filters: FilterData) => void;
}

export interface FilterData {
    status: string;
    startDate: string;
    endDate: string;
}

export default function FilterSheet({ isOpen, onClose, onApplyFilters }: FilterSheetProps) {
    const [formData, setFormData] = React.useState<FilterData>({
        status: 'Pending', // Valeur par défaut d'après la maquette TASKS (1).jpg
        startDate: '12 Mars 2026',
        endDate: '14 Mars 2026',
    });

    const [isLoading, setIsLoading] = React.useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulation d'un léger chargement avant application
        setTimeout(() => {
            onApplyFilters(formData);
            setIsLoading(false);
            onClose();
        }, 400);
    };

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <SheetContent
    side="right"
    className="!w-full sm:!max-w-none md:!max-w-[550px] bg-white h-full !border-none md:!border-l border-gray-100 p-5 md:p-6 flex flex-col justify-between"
>
                {/* Contenu supérieur du formulaire */}
                <div className="flex flex-col w-full flex-1">
                    {/* En-tête personnalisé */}
                    <SheetTitle className="text-[18px] mb-10 font-bold text-black tracking-tight">
                        Filter
                    </SheetTitle>

                    {/* Formulaire de filtres */}
                    <form id="filter-form" onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
                        {/* Champ Status (Select stylisé basé sur la structure de AppInputField) */}
                        <div className="flex flex-col gap-1.5 w-full text-left">
                            <label htmlFor="status" className="text-[13px] font-semibold text-gray-700">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <div className="relative w-full">
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full h-11 px-3.5 bg-[#F4F4F4] text-AQUA-500 placeholder:text-AQUA-500 rounded-[10px] text-[14px] font-semibold  border border-transparent focus:border-AQUA-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In progress">In progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Champ Start Date */}
                        <AppInputField
                            id="startDate"
                            label="Start date"
                            placeholder="Select start date"
                            type="text"
                            value={formData.startDate}
                            onChange={handleChange}
                        />

                        {/* Champ End Date */}
                        <AppInputField
                            id="endDate"
                            label="End date"
                            placeholder="Select end date"
                            type="text"
                            value={formData.endDate}
                            onChange={handleChange}
                        />
                    </form>
                </div>

                {/* Actions de bas de page (Boutons juxtaposés comme sur la maquette) */}
                <div className="flex items-center gap-3 pt-6 w-full bg-white border-t border-transparent">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full h-11 bg-[#F1F1F1] hover:bg-gray-200 text-gray-700 text-[14px] font-semibold rounded-[12px] transition-all active:scale-98"
                    >
                        Cancel
                    </button>

                    <AppButton
                        type="submit"
                        form="filter-form"
                        isLoading={isLoading}
                        className="w-full h-11 rounded-[12px]" // S'assure de l'harmonie des arrondis
                    >
                        Search
                    </AppButton>
                </div>
            </SheetContent>
        </Sheet>
    );
}