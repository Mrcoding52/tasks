'use client';

import React, { useState } from 'react';
import { Calendar, User, ChevronDown } from 'lucide-react';
import TaskModal from '../tasks/task-view-modal';

// ==========================================
// CONFIGURATION ET TYPAGES
// ==========================================
export type TaskStatus = 'in-pending' | 'in-progress' | 'completed' | 'cancelled';

interface Task {
    time: string;
    title: string;
    date: string;
    assignee: string;
    status: TaskStatus;
}

const STATUS_STYLES: Record<TaskStatus, { label: string; bg: string; text: string; dot: string }> = {
    'in-pending': { label: 'In pending', bg: 'bg-[#F1F1F1]', text: 'text-[#7A7A7A]', dot: 'bg-[#7A7A7A]' },
    'in-progress': { label: 'In progress', bg: 'bg-[#F2F9FF]', text: 'text-[#0091FF]', dot: 'bg-[#0091FF]' },
    'completed': { label: 'Completed', bg: 'bg-[#EDFDF0]', text: 'text-[#00D622]', dot: 'bg-[#00D622]' },
    'cancelled': { label: 'Cancelled', bg: 'bg-[#FDF0F1]', text: 'text-[#FF3B30]', dot: 'bg-[#FF3B30]' },
};

const MOCK_TASKS: Task[] = [
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'in-progress' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'completed' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'cancelled' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'in-pending' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'Euris AHNONSI', status: 'in-pending' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'in-pending' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'in-progress' },
    { time: '10:00 AM - 4:00 PM', title: 'Prepare monthly report', date: '20 Mars 2026', assignee: 'John DAVONU', status: 'cancelled' },
];

// ==========================================
// SOUS-COMPOSANT EN INTERNE : TaskCard
// ==========================================
function TaskCard({ task }: { task: Task }) {
    const style = STATUS_STYLES[task.status];

    return (
        <div className="bg-[#F8F8F8] border border-transparent rounded-[16px] p-4 flex flex-col text-left justify-between w-full min-h-[155px] select-none">
            {/* Top section */}
            <div>
                <span className="text-[10px] text-[#9A9A9A] block mb-1">
                    {task.time}
                </span>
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
                    <span>{task.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium min-w-0">
                    <User className="w-3.5 h-3.5 stroke-[2]" />
                    <span className="line-clamp-1">{task.assignee}</span>
                </div>
            </div>

            {/* Bottom Status Select Badge */}
            <div className={`flex items-center justify-between px-3 h-8 rounded-[10px] cursor-pointer ${style.bg} transition-all active:opacity-80 w-full`}>
                <span className={`text-[12px] font-semibold ${style.text}`}>
                    {style.label}
                </span>
                <ChevronDown className={`w-4 h-4 ${style.text} stroke-[2.5]`} />
            </div>
        </div>
    );
}

// ==========================================
// COMPOSANT PRINCIPAL : TaskList
// ==========================================
export default function TaskList() {

    const [selectedTask, setSelectedTask] = useState<any | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (task: any) => {
        setSelectedTask(task);
        setIsModalOpen(true);
    };
    return (
        <div className="w-full">
            {/* - grid-cols-1 : Une seule colonne verticale sur mobile (idéal pour le scroll vertical global).
              - md:grid-cols-2 lg:grid-cols-4 : Passage automatique en grille multi-colonnes sur ordi.
            */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full pb-6">
                {MOCK_TASKS.map((task, idx) => (
                    <div 
                        key={idx} 
                        className="w-full cursor-pointer" 
                        onClick={() => handleOpenModal(task)} /* Ouvre le modal au clic */
                    >
                        <TaskCard task={task} />
                    </div>
                ))}
            </div>

            <TaskModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                task={selectedTask}
            />
        </div>
    );
}