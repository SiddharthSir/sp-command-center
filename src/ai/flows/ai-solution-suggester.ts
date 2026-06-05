'use server';
/**
 * @fileOverview An AI agent that suggests semantically similar solutions from a knowledge base.
 *
 * - aiSolutionSuggester - A function that handles the suggestion process.
 * - AiSolutionSuggesterInput - The input type for the aiSolutionSuggester function.
 * - AiSolutionSuggesterOutput - The return type for the aiSolutionSuggester function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KnowledgeBaseEntrySchema = z.object({
  problem: z.string().describe('The problem description from a past knowledge base entry.'),
  solution: z.string().describe('The solution for the past problem.'),
});

const AiSolutionSuggesterInputSchema = z.object({
  problemDescription: z.string().describe('The description of the current problem or task.'),
  knowledgeBaseEntries: z.array(KnowledgeBaseEntrySchema).describe('A list of historical knowledge base entries to search for similar solutions.'),
});
export type AiSolutionSuggesterInput = z.infer<typeof AiSolutionSuggesterInputSchema>;

const AiSolutionSuggesterOutputSchema = z.object({
  suggestedSolutions: z.array(z.string()).describe('A list of suggested solutions from the knowledge base that are semantically similar to the current problem.'),
});
export type AiSolutionSuggesterOutput = z.infer<typeof AiSolutionSuggesterOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiSolutionSuggesterPrompt',
  input: {schema: AiSolutionSuggesterInputSchema},
  output: {schema: AiSolutionSuggesterOutputSchema},
  prompt: `You are an AI assistant specialized in SAP Business One. Your task is to analyze a given problem description and suggest relevant solutions from a provided knowledge base.

Current Problem Description:
{{{problemDescription}}}

Knowledge Base Entries:
{{#each knowledgeBaseEntries}}
---
Problem: {{{this.problem}}}
Solution: {{{this.solution}}}
---
{{/each}}

Identify the knowledge base entries whose 'Problem' is semantically similar to the 'Current Problem Description'. From those similar entries, extract and list only their 'Solution' texts. If no semantically similar solutions are found, return an empty array.

Return the suggested solutions as a JSON array of strings, corresponding to the 'suggestedSolutions' field in the output schema.`,
});

const aiSolutionSuggesterFlow = ai.defineFlow(
  {
    name: 'aiSolutionSuggesterFlow',
    inputSchema: AiSolutionSuggesterInputSchema,
    outputSchema: AiSolutionSuggesterOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function aiSolutionSuggester(input: AiSolutionSuggesterInput): Promise<AiSolutionSuggesterOutput> {
  return aiSolutionSuggesterFlow(input);
}
