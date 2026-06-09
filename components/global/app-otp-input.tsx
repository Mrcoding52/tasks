'use client';
import React, { useRef } from 'react';

// ==========================================
// COMPOSANT REUTILISABLE : AppOtpInput
// ==========================================
interface AppOtpInputProps {
    length?: number;
    value: string[];
    onChange: (value: string[]) => void;
}

export function AppOtpInput({ length = 4, value, onChange }: AppOtpInputProps) {
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

    const handleChange = (index: number, val: string) => {
        // Ne garde que le dernier caractère tapé (au cas où)
        if (val.length > 1) val = val.slice(-1);

        const newValue = [...value];
        newValue[index] = val;
        onChange(newValue);

        // Focus automatique sur le champ suivant si on a tapé un chiffre
        if (val !== '' && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        // Retour arrière : efface et recule le focus si la case actuelle est vide
        if (e.key === 'Backspace' && !value[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex justify-center gap-2.5 my-5">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={value[index] || ''}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-11 h-11 text-center text-[15px] font-medium bg-[#F1F1F1] text-[#9A9A9A] rounded-[10px] focus:bg-white focus:border-gray-200 border border-transparent outline-none transition-all"
                    placeholder="0"
                />
            ))}
        </div>
    );
}