
import React from 'react';
import { ExamplePair } from '../types';
import { TrashIcon } from './Icons';

interface ExampleCardProps {
  example: ExamplePair;
  index: number;
  onUpdate: (index: number, field: keyof Omit<ExamplePair, 'id'>, value: string) => void;
  onRemove: (index: number) => void;
}

const ExampleCard: React.FC<ExampleCardProps> = ({ example, index, onUpdate, onRemove }) => {
  return (
    <div className="p-5 bg-slate-800/70 rounded-lg shadow-lg border border-purple-700/60 mb-6 relative">
      <h4 className="text-lg font-title-serif font-semibold text-pink-300 mb-3">Example {index + 1}</h4>
      <button
        onClick={() => onRemove(index)}
        className="absolute top-3 right-3 text-purple-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-slate-700"
        aria-label="Remove example"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
      <div className="mb-4">
        <label htmlFor={`example-input-${index}`} className="block text-sm font-medium text-purple-300 mb-1">
          User Input:
        </label>
        <textarea
          id={`example-input-${index}`}
          value={example.input}
          onChange={(e) => onUpdate(index, 'input', e.target.value)}
          placeholder="E.g., Tell me about cardinal signs."
          rows={3}
          className="w-full p-3 bg-slate-900/80 border border-purple-600/70 rounded-md text-purple-200 placeholder-purple-400/50 focus:ring-1 focus:ring-pink-500 focus:border-pink-500 shadow-sm"
        />
      </div>
      <div>
        <label htmlFor={`example-output-${index}`} className="block text-sm font-medium text-purple-300 mb-1">
          Mona's Output:
        </label>
        <textarea
          id={`example-output-${index}`}
          value={example.output}
          onChange={(e) => onUpdate(index, 'output', e.target.value)}
          placeholder="E.g., *leans closer* Cardinal signs, darling..."
          rows={5}
          className="w-full p-3 bg-slate-900/80 border border-purple-600/70 rounded-md text-purple-200 placeholder-purple-400/50 focus:ring-1 focus:ring-pink-500 focus:border-pink-500 shadow-sm"
        />
      </div>
    </div>
  );
};

export default ExampleCard;
