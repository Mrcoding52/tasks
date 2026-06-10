'use client';

import React, { useState } from 'react';
import AppInputField from '@/components/global/app-input';
import AppButton from '@/components/global/app-button';
import AppCombobox, { ComboboxOption } from '@/components/global/app-combobox';
import { useCreateTodo } from '@/lib/features/todos/queries';
import { useRouter } from 'next/navigation';
import { useUsers } from '@/lib/features/user/queries';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { toast } from 'sonner';

export default function CreateTaskPage() {
    const router = useRouter();
    const createTodoMutation = useCreateTodo();


    // Récupération des users pour populer le champ "Assign to user"
    const { data: users = [] } = useUsers();
    const workers = users.filter((u) => u.role === 'worker');

    // Transformation pour le composant Combobox
    const workerOptions: ComboboxOption[] = workers.map((worker) => ({
        value: worker.id,
        label: worker.fullname,
    }));

    // État local du formulaire
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startDate: '',
        startTime: '',
        endDate: '',
        endTime: '',
    });
    const [assignedUserId, setAssignedUserId] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Déclenchement de la mutation conforme aux types attendus par useCreateTodo
        createTodoMutation.mutate({
            title: formData.title,
            description: formData.description,
            startDate: formData.startDate,
            startTime: formData.startTime,
            endDate: formData.endDate,
            endTime: formData.endTime,
            assignToUserId: assignedUserId, // Assignation du worker sélectionné
        }, {
            onSuccess: () => {

                toast.success("Task created successfully!");
                // Redirection vers la liste des tâches au succès
                router.push('/dashboard/team');
            }
        });
    };

    return (
        <DashboardLayout>
            <div className="w-full min-h-0 bg-white p-6 md:p-10 font-sans antialiased flex flex-col items-center justify-center my-auto">

                <div className="w-full max-w-[500px] flex flex-col">
                    {/* TITRE CENTRAL DE LA MAQUETTE */}
                    <h1 className="text-[24px] font-bold text-black text-center mb-8 tracking-tight">
                        Create task
                    </h1>

                    {/* GESTION DES ERREURS SERVEUR */}
                    {createTodoMutation.isError && (
                        <div className="mb-5 p-3 bg-red-50 text-red-600 text-[13px] rounded-[10px] font-medium text-left">
                            {(createTodoMutation.error as any)?.response?.data?.message || "An error occurred while creating the task."}
                        </div>
                    )}

                    {/* FORMULAIRE DE CRÉATION */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">

                        {/* TITLE */}
                        <AppInputField
                            id="title"
                            label="Title"
                            placeholder="Add your title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            disabled={createTodoMutation.isPending}
                        />

                        {/* DESCRIPTION */}
                        <div className="flex flex-col gap-1.5 text-left w-full">
                            <label htmlFor="description" className="text-[13px] font-bold text-black">
                                Description
                            </label>
                            <textarea
                                id="description"
                                placeholder="Describe your task"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                disabled={createTodoMutation.isPending}
                                className="w-full bg-[#F4F4F4] text-black text-[14px] font-medium rounded-[10px] px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-0 resize-none border-none"
                            />
                        </div>

                        {/* BLOC START DATE & START TIME */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <AppInputField
                                id="startDate"
                                label="Start date"
                                placeholder="Pick a date"
                                type="date"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                                disabled={createTodoMutation.isPending}
                            />
                            <AppInputField
                                id="startTime"
                                label="Start time"
                                placeholder="Pick a time"
                                type="time"
                                value={formData.startTime}
                                onChange={handleChange}
                                required
                                disabled={createTodoMutation.isPending}
                            />
                        </div>

                        {/* BLOC END DATE & END TIME */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <AppInputField
                                id="endDate"
                                label="End date"
                                placeholder="Pick a date"
                                type="date"
                                value={formData.endDate}
                                onChange={handleChange}
                                disabled={createTodoMutation.isPending}
                            />
                            <AppInputField
                                id="endTime"
                                label="End time"
                                placeholder="Pick a time"
                                type="time"
                                value={formData.endTime}
                                onChange={handleChange}
                                disabled={createTodoMutation.isPending}
                            />
                        </div>

                        {/* ASSIGN TO USER (COMBOBOX DU SYSTEME) */}
                        <div className="flex flex-col gap-1.5 text-left w-full">
                            <label className="text-[13px] font-bold text-black">
                                Assign to user <span className="text-red-500">*</span>
                            </label>
                            <AppCombobox
                                options={workerOptions}
                                value={assignedUserId}
                                onChange={(value) => setAssignedUserId(value)}
                                placeholder="Select a user"
                                searchPlaceholder="Search teammate..."
                            />
                        </div>

                        {/* BOUTON SOUCOUMISSION - Variante Large AQUA */}
                        <div className="mt-4 w-full">
                            <AppButton
                                type="submit"
                                isLoading={createTodoMutation.isPending}
                                className="w-full bg-AQUA-500 hover:bg-AQUA-600 text-white font-bold h-11 rounded-[12px] transition-all"
                            >
                                Create task
                            </AppButton>
                        </div>

                    </form>
                </div>

            </div>
        </DashboardLayout>
    );
}