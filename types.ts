
export interface ExamplePair {
  id: string; // Unique ID for React key prop
  input: string;
  output: string;
}

export interface PromptStructure {
  context: string;
  examples: Omit<ExamplePair, 'id'>[]; // Examples without the frontend-only ID
  prompt: string;
}
