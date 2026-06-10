'use client';

import React, { useState } from 'react';
import { Calendar, User, ChevronDown, Loader2, Pen, Trash2, Eye } from 'lucide-react';
import TaskModal from '../tasks/task-view-modal';
import { useDeleteTodo, useTodos, useUpdateTodo } from '@/lib/features/todos/queries';
import { useUser } from '@/lib/features/user/queries';
import { useAuth } from '@/lib/features/auth/queries';
import TaskFormModal, { TaskFormPayload } from '../tasks/add-edit-task-modal';
import { toast } from 'sonner';

// ==========================================
// CONFIGURATION ET TYPAGES (Alignés Backend)
// ==========================================
export type TodoStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';

// 🎯 Interface mise à jour selon les champs réels de ton DTO
interface Todo {
    id: string;
    ownerId: string;
    title: string;
    description?: string;
    startDate: string; // Utilisation des vrais champs DTO
    startTime: string;
    endDate: string;
    endTime: string;
    status: TodoStatus;
    workerId: string; // L'ID brut nécessaire pour useUser
    createdAt: string;
    updatedAt: string;
}

const STATUS_STYLES: Record<TodoStatus, { label: string; bg: string; text: string; dot: string }> = {
    'pending': { label: 'Pending', bg: 'bg-[#F1F1F1]', text: 'text-[#7A7A7A]', dot: 'bg-[#7A7A7A]' },
    'in_progress': { label: 'In progress', bg: 'bg-[#F2F9FF]', text: 'text-[#0091FF]', dot: 'bg-[#0091FF]' },
    'completed': { label: 'Completed', bg: 'bg-[#EDFDF0]', text: 'text-[#00D622]', dot: 'bg-[#00D622]' },
    'cancelled': { label: 'Cancelled', bg: 'bg-[#FDF0F1]', text: 'text-[#FF3B30]', dot: 'bg-[#FF3B30]' },
    'overdue': { label: 'Overdue', bg: 'bg-[#FFF0F0]', text: 'text-[#FF3B30]', dot: 'bg-[#FF3B30]' },
};

// ==========================================
// SOUS-COMPOSANT : TaskCard
// ==========================================
function TaskCard({ task, onEdit }: { task: Todo; onEdit: () => void }) {

    const { isManager, isWorker } = useAuth();
    // 🎯 FIX : Passage de task.workerId (qui est bien une string) au lieu de task.worker
    const { data: workerUser, isLoading: isWorkerLoading } = useUser(task.workerId);

    const deleteTodoMutation = useDeleteTodo();

    const style = STATUS_STYLES[task.status] || STATUS_STYLES['pending'];

    let displayAssignee = 'Non assigné';
    if (isWorkerLoading) {
        displayAssignee = 'Chargement...';
    } else if (workerUser) {
        // S'aligne sur les propriétés de ton entité (firstname / fullname)
        const firstName = workerUser.firstname || '';
        const name = workerUser.lastname || '';
        displayAssignee = `${firstName} ${name}`.trim() || 'Utilisateur sans nom';
    }

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation(); // Évite d'ouvrir le modal de consultation au clic
        if (confirm('Voulez-vous vraiment supprimer cette tâche ?')) {
            deleteTodoMutation.mutate(task.id);
        }
        toast.success("Task deleted successfully!");
    };
    const [selectedTask, setSelectedTask] = useState<Todo | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (task: Todo) => {
        setSelectedTask(task);
        setIsModalOpen(true);
    };



    // 🎯 FIX : Utilisation des propriétés issues du DTO (startDate, startTime, endTime)
    const displayDate = task.startDate ? new Date(task.startDate).toLocaleDateString('fr-FR') : 'Pas de date';
    const displayTime = task.startTime && task.endTime
        ? `${task.startTime} - ${task.endTime}`
        : task.startTime || '10:00 AM - 4:00 PM';

    return (
        <div className="bg-[#F8F8F8] border border-transparent rounded-[16px] p-4 flex flex-col text-left justify-between w-full min-h-[155px] select-none hover:border-gray-200 transition-all">
            {/* Top section */}
            <div>
                <div className='flex items-center justify-between'>
                    <span className="text-[10px] text-[#9A9A9A] block mb-1">
                        {displayTime}
                    </span>
                    <span
                        className=" cursor-pointer"
                        onClick={() => handleOpenModal(task)}>
                        <Eye size={20} className='text-blue-500' />
                    </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${style.dot}`} />
                    <h3 className="text-[14px] font-bold text-black tracking-tight leading-tight line-clamp-1">
                        {task.title}
                    </h3>
                </div>
            </div>

            {/* Middle Metadata section */}
            <div className="flex flex-row items-center gap-4 mb-4 text-[#9A9A9A] w-full justify-start">
                <div className="flex items-center gap-1.5 text-[11px] font-medium shrink-0">
                    <Calendar className="w-3.5 h-3.5 stroke-[2]" />
                    <span>{displayDate}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium min-w-0">
                    <User className="w-3.5 h-3.5 stroke-[2]" />
                    <span className="line-clamp-1">{displayAssignee}</span>
                </div>
            </div>

            {/* Rendu sélecteur si c'est un Worker */}
            {isWorker && (
                <div className={`flex items-center justify-between px-3 h-8 rounded-[10px] cursor-pointer ${style.bg} w-full`}>
                    <span className={`text-[12px] font-semibold ${style.text}`}>{style.label}</span>
                    <ChevronDown className={`w-4 h-4 ${style.text}`} />
                </div>
            )}

            {/* Rendu boutons actions si c'est un Manager */}
            {isManager && (
                <div className='flex items-center justify-between p-2 mt-4 w-full border-t border-gray-100 pt-3'>
                    <button
                        onClick={(e) => { e.stopPropagation(); onEdit(); }}
                        className='text-gray-500 hover:text-blue-500 transition-colors'
                    >
                        <Pen size={18} />
                    </button>
                    <button onClick={handleDelete} className='text-red-600 hover:text-red-800'>
                        <Trash2 size={18} />
                    </button>
                </div>
            )}

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                task={selectedTask}
            />

        </div>
    );
}

// ==========================================
// COMPOSANT PRINCIPAL : TaskList
// ==========================================
export default function TaskList() {



    const { data: tasks, isLoading, isError, error } = useTodos();

    const updateTodoMutation = useUpdateTodo();

    // Modals d'états distincts
    const [viewTask, setViewTask] = useState<Todo | null>(null);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [editTask, setEditTask] = useState<Todo | null>(null);




    const handleUpdateSubmit = (formData: TaskFormPayload) => {
        if (!editTask) return;

        // Transformation du format de formulaire vers le Payload attendu par l'API
        updateTodoMutation.mutate(
            {
                id: editTask.id,
                payload: {
                    title: formData.title,
                    description: formData.description,
                    startDate: formData.startDate,
                    startTime: formData.startTime,
                    endDate: formData.endDate,
                    endTime: formData.endTime,
                    // Note : Si ton endpoint de base updateTodo permet de modifier le destinataire, rajoute-le ici
                },
            },
            {
                onSuccess: () => {
                    setIsFormOpen(false);
                    setEditTask(null);
                },
            }
        );
    };

    if (isLoading) {
        return (
            <div className="w-full h-48 flex items-center justify-center gap-2 text-gray-500">
                <Loader2 className="w-5 h-5 animate-spin text-[#0091FF]" />
                <span>Récupération des tâches...</span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="w-full p-4 bg-red-50 text-red-600 rounded-[12px] text-sm text-center">
                Impossible de charger les tâches : {(error as any)?.response?.data?.message || error.message}
            </div>
        );
    }

    if (!tasks || tasks.length === 0) {
        return (
            <div className="w-full py-12 text-center text-gray-400 text-sm border border-dashed border-gray-200 rounded-[16px]">
                Aucune tâche disponible pour le moment.
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full pb-6">
                {tasks.map((task: Todo) => (
                    <TaskCard key={task.id} onEdit={() => { setEditTask(task); setIsFormOpen(true); }} task={task} />

                ))}
            </div>

            <TaskFormModal 
            initialData={
                editTask
                    ? {
                        title: editTask.title,
                        description: editTask.description ?? '',
                        startDate: editTask.startDate,
                        startTime: editTask.startTime,
                        endDate: editTask.endDate,
                        endTime: editTask.endTime,
                    }
                    : null
            } isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} onSubmit={handleUpdateSubmit} />

        </div>
    );
}