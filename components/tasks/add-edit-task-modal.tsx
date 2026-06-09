'use client';

import React, { useEffect, useState } from 'react';
import AppInputField from '../global/app-input';
import AppButton from '../global/app-button';

export interface TaskFormPayload {
    title: string;
    description: string;
    status: string;
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
    assignedTo: string;
}

interface TaskFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    // Si initialData est fourni -> Mode Modification. Si null -> Mode Ajout.
    initialData: (TaskFormPayload & { id?: string }) | null;
    onSubmit: (data: TaskFormPayload) => void;
    isLoading?: boolean;
}

// Liste fictive d'utilisateurs pour le select "Assign to user" (À l'étape suivante, on pourra la lier à ton API)
const MOCK_USERS = [
    { id: '1', name: 'Jospin DONOU' },
    { id: '2', name: 'Euris AHNONSI' },
    { id: '3', name: 'Worker Team' }
];

export default function TaskFormModal({ isOpen, onClose, initialData, onSubmit, isLoading = false }: TaskFormModalProps) {
    const isEditMode = !!initialData;

    const [formData, setFormData] = useState<TaskFormPayload>({
        title: '',
        description: '',
        status: 'Pending',
        startDate: '12 Mars 2026',
        startTime: '12:12',
        endDate: '14 Mars 2026',
        endTime: '14:12',
        assignedTo: 'Jospin DONOU'
    });

    // Synchronisation de l'état local avec les données transmises (création ou modification)
    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData({
                    title: initialData.title || '',
                    description: initialData.description || '',
                    status: initialData.status || 'Pending',
                    startDate: initialData.startDate || '',
                    startTime: initialData.startTime || '',
                    endDate: initialData.endDate || '',
                    endTime: initialData.endTime || '',
                    assignedTo: initialData.assignedTo || ''
                });
            } else {
                // Reset par défaut pour le mode Ajout
                setFormData({
                    title: '',
                    description: '',
                    status: 'Pending',
                    startDate: '',
                    startTime: '',
                    endDate: '',
                    endTime: '',
                    assignedTo: ''
                });
            }
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen, initialData]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        /* OVERLAY GLOBAL (Fermeture au clic sur le vide) */
        <div 
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 md:p-4 transition-all"
        >
            {/* BOÎTE DU MODAL */}
            <div 
                onClick={(e) => e.stopPropagation()} /* Protection anti-clôture */
                className="
                    bg-white flex flex-col justify-between font-sans antialiased box-border w-full h-full p-5
                    md:w-[580px] md:h-auto md:max-h-[90vh] md:rounded-[24px] md:shadow-xl md:p-8
                "
            >
                {/* BLOC SUPÉRIEUR : EN-TÊTE & CONTENU DU FORMULAIRE */}
                <div className="flex flex-col w-full flex-1 overflow-y-auto pr-1">
                    
                    {/* TITRE DYNAMIQUE */}
                    <h2 className="text-[18px] md:text-[20px] font-bold text-black tracking-tight text-left mb-6 shrink-0">
                        {isEditMode ? 'Update a task' : 'Create a task'}
                    </h2>

                    {/* FORMULAIRE */}
                    <form id="task-modal-form" onSubmit={handleFormSubmit} className="flex flex-col gap-4 w-full text-left">
                        
                        {/* Title */}
                        <AppInputField
                            id="title"
                            label="Title"
                            placeholder="Add task title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            disabled={isLoading}
                        />

                        {/* Description (Textarea stylisé à la main harmonisé avec tes inputs) */}
                        <div className="flex flex-col gap-1.5 w-full">
                            <label htmlFor="description" className="text-[13px] font-semibold text-gray-700">
                                Description
                            </label>
                            <textarea
                                id="description"
                                placeholder="Add task description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                                className="w-full px-3.5 py-2.5 bg-[#F4F4F4] rounded-[10px] text-[14px] text-black font-medium border border-transparent focus:border-AQUA-500 focus:bg-white outline-none transition-all resize-none"
                                disabled={isLoading}
                            />
                        </div>

                        {/* Status Select */}
                        <div className="flex flex-col gap-1.5 w-full">
                            <label htmlFor="status" className="text-[13px] font-semibold text-gray-700">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <div className="relative w-full">
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full h-11 px-3.5 bg-[#F4F4F4] rounded-[10px] text-[14px] text-black font-medium border border-transparent focus:border-AQUA-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                                    required
                                    disabled={isLoading}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In progress">In progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Start Date & Start Time */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                            <AppInputField
                                id="startDate"
                                label="Start date"
                                placeholder="Select start date"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                                disabled={isLoading}
                            />
                            <AppInputField
                                id="startTime"
                                label="Start time"
                                placeholder="12:12"
                                value={formData.startTime}
                                onChange={handleChange}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {/* End Date & End Time */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                            <AppInputField
                                id="endDate"
                                label="End date"
                                placeholder="Select end date"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                                disabled={isLoading}
                            />
                            <AppInputField
                                id="endTime"
                                label="End time"
                                placeholder="14:12"
                                value={formData.endTime}
                                onChange={handleChange}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {/* Assign to user Select */}
                        <div className="flex flex-col gap-1.5 w-full mb-2">
                            <label htmlFor="assignedTo" className="text-[13px] font-semibold text-gray-700">
                                Assign to user
                            </label>
                            <div className="relative w-full">
                                <select
                                    id="assignedTo"
                                    value={formData.assignedTo}
                                    onChange={handleChange}
                                    className="w-full h-11 px-3.5 bg-[#F4F4F4] rounded-[10px] text-[14px] text-black font-medium border border-transparent focus:border-AQUA-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                                    disabled={isLoading}
                                >
                                    <option value="">Select a user</option>
                                    {MOCK_USERS.map((user) => (
                                        <option key={user.id} value={user.name}>{user.name}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-500">
                                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                {/* BLOC INFÉRIEUR : BOUTONS D'ACTION ACTIONS (Juxtaposés comme sur l'image) */}
                <div className="flex items-center gap-3 pt-6 w-full bg-white border-t border-transparent shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="w-full h-11 bg-[#F1F1F1] hover:bg-gray-200 text-gray-700 text-[14px] font-semibold rounded-[12px] transition-all active:scale-98 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <AppButton
                        type="submit"
                        form="task-modal-form"
                        isLoading={isLoading}
                        className="w-full h-11 rounded-[12px]"
                    >
                        {isEditMode ? 'Update a task' : 'Create a task'}
                    </AppButton>
                </div>

            </div>
        </div>
    );
}