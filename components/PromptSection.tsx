
import React from 'react';

interface PromptSectionProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  rows?: number;
  description?: string;
}

const PromptSection: React.FC<PromptSectionProps> = ({ id, label, value, onChange, placeholder, rows = 5, description }) => {
  return (
    <div className="mb-8 p-6 bg-slate-800 rounded-xl shadow-xl border border-purple-700/50">
      <label htmlFor={id} className="block text-2xl font-title-serif font-semibold text-pink-400 mb-3">
        {label}
      </label>
      {description && <p className="text-sm text-purple-300 mb-3">{description}</p>}
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full p-4 bg-slate-900/70 border border-purple-600 rounded-lg text-purple-200 placeholder-purple-400/60 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-300 shadow-inner"
      />
    </div>
  );
};

export default PromptSection;
