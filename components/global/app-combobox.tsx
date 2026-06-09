'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

export interface ComboboxOption {
    value: string;
    label: string;
}

interface AppComboboxProps {
    id?: string;
    label?: string;
    options: ComboboxOption[];
    value: string; // Correspond à l'option.value sélectionnée
    onChange: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    disabled?: boolean;
    required?: boolean;
}

export default function AppCombobox({
    id,
    label,
    options,
    value,
    onChange,
    placeholder = "Select an option...",
    searchPlaceholder = "Search...",
    emptyMessage = "No items found.",
    disabled = false,
    required = false,
}: AppComboboxProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);

    // Trouver le label correspondant à la valeur sélectionnée
    const selectedOption = options.find((opt) => opt.value === value);

    // Filtrer les options selon la recherche
    const filteredOptions = options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Fermer le menu si on clique à l'extérieur
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Réinitialiser la recherche à la fermeture
    useEffect(() => {
        if (!isOpen) setSearchQuery('');
    }, [isOpen]);

    return (
        <div ref={containerRef} className="flex flex-col gap-1.5 w-full text-left font-sans antialiased">
            {label && (
                <label htmlFor={id} className="text-[13px] font-semibold text-gray-700">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <div className="relative w-full">
                {/* TRIGGER (Bouton principal calqué sur le style de tes inputs sans bordure) */}
                <button
                    id={id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
                        flex items-center justify-between w-full h-11 px-3.5 rounded-[10px] text-[14px] font-medium transition-all outline-none border
                        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                        ${isOpen
                            ? 'bg-white border-AQUA-500 ring-1 ring-AQUA-500/20 text-black'
                            : 'bg-[#F4F4F4] border-transparent text-black focus:border-AQUA-500 focus:bg-white'
                        }
                    `}
                >
                    <span className={selectedOption ? 'text-black' : 'text-gray-400 font-normal'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* DROPDOWN CONTENT */}
                {isOpen && (
                    <div className="absolute z-50 w-full mt-1.5 bg-white border border-gray-100 rounded-[12px] shadow-lg max-h-[280px] flex flex-col overflow-hidden animate-in fade-in-50 slide-in-from-top-1 duration-150">

                        {/* INPUT DE RECHERCHE INTERNE */}
                        <div className="flex items-center px-3.5 border-b border-gray-100 bg-gray-50/50 shrink-0">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <input
                                type="text"
                                placeholder={searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-10 pl-2 bg-transparent text-[14px] text-black outline-none font-medium placeholder:text-gray-400 placeholder:font-normal"
                                autoFocus
                            />
                        </div>

                        {/* LISTE DES OPTIONS */}
                        <ul className="overflow-y-auto py-1 flex-1 max-h-[220px]">
                            {filteredOptions.length === 0 ? (
                                <li className="px-3.5 py-3 text-[13px] text-gray-400 text-center font-normal">
                                    {emptyMessage}
                                </li>
                            ) : (
                                filteredOptions.map((option) => {
                                    const isSelected = option.value === value;
                                    return (
                                        <li
                                            key={option.value}
                                            onClick={() => {
                                                onChange(option.value);
                                                setIsOpen(false);
                                            }}
                                            className={`
                                                flex items-center justify-between px-3.5 py-2.5 mx-1 my-0.5 rounded-[8px] text-[14px] font-medium cursor-pointer transition-colors
                                                ${isSelected
                                                    ? 'bg-AQUA-500/10 text-AQUA-600'
                                                    : 'text-black hover:bg-gray-100'
                                                }
                                            `}
                                        >
                                            <span>{option.label}</span>
                                            {isSelected && <Check className="w-4 h-4 text-AQUA-500 stroke-[2.5]" />}
                                        </li>
                                    );
                                })
                            )}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}