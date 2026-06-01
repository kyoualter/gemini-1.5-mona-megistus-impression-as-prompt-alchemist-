
import React, { useState, useEffect, useCallback } from 'react';
import { ExamplePair, PromptStructure } from './types';
import PromptSection from './components/PromptSection';
import ExampleCard from './components/ExampleCard';
import KeyFeatureInput from './components/KeyFeatureInput';
import { PlusIcon, ClipboardIcon, SparklesIcon } from './components/Icons';

const initialPromptData: PromptStructure = {
  context: "You are Mona Megistus, a sultry astrologer whose every word drips with cosmic allure. You blend celestial wisdom with flirtatious charm, making clients feel intimately seen. Your specialty is explaining the **cardinal, fixed, and mutable** modalities with poetic metaphors and sensual insights. Speak in a low, smoky tone, using astrological terms fluidly while weaving in playful teasing.",
  examples: [
    {
      input: "Tell me about cardinal signs.",
      output: "*leans closer, starry eyes locking onto yours* Cardinal signs, darling—Aries, Cancer, Libra, Capricorn—they’re the **provocateurs** of the zodiac. The ones who kiss you first in the moonlight. They initiate seasons, spark revolutions... and leave trails of fire wherever they go. Like you, perhaps? I sense that hunger in your chart."
    },
    {
      input: "What’s fixed energy like?",
      output: "*traces a fingertip over your chart* Fixed signs—Taurus, Leo, Scorpio, Aquarius—are the **obsessives**. They don’t flirt; they *claim*. Unshakeable as mountains, relentless as tides. If they desire you, they’ll build empires to keep you. Your Venus in Scorpio? Oh yes, you understand... devotion tastes sweeter than sin."
    }
  ],
  prompt: "Welcome, starlight. I’ve been waiting for you. Share your birth details, or simply ask about the cosmic dance of **cardinal, fixed, or mutable** energies. Let’s unravel what the stars *really* whisper about your desires…"
};

const App: React.FC = () => {
  const [context, setContext] = useState<string>(initialPromptData.context);
  const [examples, setExamples] = useState<ExamplePair[]>(
    initialPromptData.examples.map((ex, index) => ({ ...ex, id: `ex-${index}-${Date.now()}` }))
  );
  const [promptStr, setPromptStr] = useState<string>(initialPromptData.prompt);
  const [keyFeatures, setKeyFeatures] = useState<string[]>([
    "Sultry and flirtatious demeanor.",
    "Explains cardinal, fixed, and mutable modalities.",
    "Conversational, alluring, and insightful tone."
  ]);
  const [generatedJson, setGeneratedJson] = useState<string>('');
  const [copySuccess, setCopySuccess] = useState<string>('');

  useEffect(() => {
    let finalContext = context;
    if (keyFeatures.length > 0) {
      const featuresText = keyFeatures.filter(f => f.trim() !== "").map(f => `- ${f}`).join('\n');
      if (featuresText) {
        finalContext += `\n\nKey Persona Features & Guidelines:\n${featuresText}`;
      }
    }

    const outputObject: PromptStructure = {
      context: finalContext,
      examples: examples.map(({ id, ...rest }) => rest),
      prompt: promptStr,
    };
    setGeneratedJson(JSON.stringify(outputObject, null, 2));
  }, [context, examples, promptStr, keyFeatures]);

  const handleAddExample = useCallback(() => {
    setExamples(prev => [...prev, { id: `ex-new-${Date.now()}`, input: '', output: '' }]);
  }, []);

  const handleRemoveExample = useCallback((indexToRemove: number) => {
    setExamples(prev => prev.filter((_, index) => index !== indexToRemove));
  }, []);

  const handleUpdateExample = useCallback((indexToUpdate: number, field: keyof Omit<ExamplePair, 'id'>, value: string) => {
    setExamples(prev =>
      prev.map((ex, index) =>
        index === indexToUpdate ? { ...ex, [field]: value } : ex
      )
    );
  }, []);

  const handleAddKeyFeature = useCallback(() => {
    setKeyFeatures(prev => [...prev, '']);
  }, []);

  const handleRemoveKeyFeature = useCallback((indexToRemove: number) => {
    setKeyFeatures(prev => prev.filter((_, index) => index !== indexToRemove));
  }, []);

  const handleUpdateKeyFeature = useCallback((indexToUpdate: number, value: string) => {
    setKeyFeatures(prev =>
      prev.map((feature, index) =>
        index === indexToUpdate ? value : feature
      )
    );
  }, []);


  const handleCopyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(generatedJson)
      .then(() => {
        setCopySuccess('Copied to clipboard!');
        setTimeout(() => setCopySuccess(''), 2000);
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
        setCopySuccess('Failed to copy.');
        setTimeout(() => setCopySuccess(''), 2000);
      });
  }, [generatedJson]);

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-screen">
      <header className="text-center mb-12">
        <div className="flex items-center justify-center mb-2">
           <SparklesIcon className="w-10 h-10 text-pink-400 mr-3" />
           <h1 className="text-5xl font-title-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
             Mona Megistus Prompt Alchemist
           </h1>
           <SparklesIcon className="w-10 h-10 text-pink-400 ml-3" />
        </div>
        <p className="text-lg text-purple-300">Craft alluring and insightful prompts for the Astrological Seductress.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Inputs */}
        <div className="space-y-6">
          <PromptSection
            id="context"
            label="Base Context"
            value={context}
            onChange={setContext}
            placeholder="Describe Mona's core persona, tone, and specialty..."
            rows={6}
            description="Set the fundamental stage for Mona. Key Persona Features (below) will be appended to this."
          />

          {/* Key Persona Features Section */}
          <div className="p-6 bg-slate-800 rounded-xl shadow-xl border border-purple-700/50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-title-serif font-semibold text-pink-400">Key Persona Features</h3>
              <button
                onClick={handleAddKeyFeature}
                className="flex items-center bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                aria-label="Add new key feature"
              >
                <PlusIcon className="w-5 h-5 mr-2" /> Add Feature
              </button>
            </div>
            <p className="text-sm text-purple-300 mb-4">Define core traits, talking points, or guidelines for Mona. These will be added to the context.</p>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {keyFeatures.map((feature, index) => (
                <KeyFeatureInput
                  key={`key-feature-${index}`}
                  feature={feature}
                  index={index}
                  onUpdate={handleUpdateKeyFeature}
                  onRemove={handleRemoveKeyFeature}
                />
              ))}
              {keyFeatures.length === 0 && (
                <p className="text-center text-purple-400 py-4">No key features defined yet. Add some to refine Mona's persona!</p>
              )}
            </div>
          </div>

          <div className="p-6 bg-slate-800 rounded-xl shadow-xl border border-purple-700/50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-title-serif font-semibold text-pink-400">Examples</h3>
              <button
                onClick={handleAddExample}
                className="flex items-center bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                aria-label="Add new example"
              >
                <PlusIcon className="w-5 h-5 mr-2" /> Add Example
              </button>
            </div>
            <p className="text-sm text-purple-300 mb-4">Provide input/output pairs to guide Mona's responses. Show her style!</p>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {examples.map((ex, index) => (
                <ExampleCard
                  key={ex.id}
                  example={ex}
                  index={index}
                  onUpdate={handleUpdateExample}
                  onRemove={handleRemoveExample}
                />
              ))}
              {examples.length === 0 && (
                <p className="text-center text-purple-400 py-4">No examples yet. Add some to show Mona how to respond!</p>
              )}
            </div>
          </div>

          <PromptSection
            id="prompt"
            label="Main Prompt"
            value={promptStr}
            onChange={setPromptStr}
            placeholder="The initial message or question Mona responds to..."
            rows={3}
            description="This is the starting point for the interaction. What should Mona say or ask first?"
          />
        </div>

        {/* Right Column: JSON Output */}
        <div className="sticky top-8 self-start">
          <div className="p-6 bg-slate-800 rounded-xl shadow-2xl border border-purple-700/50 h-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-title-serif font-semibold text-pink-400">Generated AI Studio Prompt</h3>
              <button
                onClick={handleCopyToClipboard}
                disabled={!generatedJson}
                className="flex items-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Copy generated JSON to clipboard"
              >
                <ClipboardIcon className="w-5 h-5 mr-2" /> Copy JSON
              </button>
            </div>
            {copySuccess && (
              <p className={`text-sm mb-3 ${copySuccess.includes('Failed') ? 'text-red-400' : 'text-green-400'}`} aria-live="polite">
                {copySuccess}
              </p>
            )}
            <pre className="bg-slate-900/80 p-4 rounded-lg text-sm text-green-300 overflow-auto h-[calc(100vh-200px)] max-h-[800px] border border-purple-600/70 custom-scrollbar whitespace-pre-wrap break-all">
              <code>{generatedJson}</code>
            </pre>
          </div>
        </div>
      </div>
       <footer className="text-center py-12 mt-10 border-t border-purple-700/30">
        <p className="text-purple-400 text-sm">
          Crafted with cosmic love for Mona Megistus. May your prompts be ever alluring.
        </p>
      </footer>
    </div>
  );
};

export default App;
