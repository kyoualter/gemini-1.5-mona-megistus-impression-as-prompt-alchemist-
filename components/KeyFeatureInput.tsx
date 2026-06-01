
import React from 'react';
import { TrashIcon } from './Icons';

interface KeyFeatureInputProps {
  feature: string;
  index: number;
  onUpdate: (index: number, value: string) => void;
  onRemove: (index: number) => void;
}

const KeyFeatureInput: React.FC<KeyFeatureInputProps> = ({ feature, index, onUpdate, onRemove }) => {
  return (
    <div className="flex items-center space-x-2 p-3 bg-slate-900/70 border border-purple-600/50 rounded-lg shadow-sm">
      <input
        type="text"
        value={feature}
        onChange={(e) => onUpdate(index, e.target.value)}
        placeholder="Enter a key feature or guideline"
        className="flex-grow p-2 bg-transparent text-purple-200 placeholder-purple-400/60 focus:outline-none focus:ring-1 focus:ring-pink-500 rounded-md"
        aria-label={`Key feature ${index + 1}`}
      />
      <button
        onClick={() => onRemove(index)}
        className="text-purple-400 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-slate-700/50"
        aria-label="Remove feature"
      >
        <TrashIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default KeyFeatureInput;
