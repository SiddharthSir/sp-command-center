'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI Assistant to answer natural language questions.
 *
 * - aiKnowledgeBaseAnswerer - A function that handles answering questions based on provided data.
 * - AiKnowledgeBaseAnswererInput - The input type for the aiKnowledgeBaseAnswerer function.
 * - AiKnowledgeBaseAnswererOutput - The return type for the aiKnowledgeBaseAnswerer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiKnowledgeBaseAnswererInputSchema = z.object({
  question: z.string().describe('The natural language question from the consultant.'),
  clientData: z.string().describe('Summarized relevant client information as a string.'),
  projectData: z.string().describe('Summarized relevant project information as a string.'),
  taskData: z.string().describe('Summarized relevant task information as a string.'),
  sapKnowledgeBaseData: z
    .string()
    .describe('Summarized relevant SAP knowledge base information as a string.'),
});
export type AiKnowledgeBaseAnswererInput = z.infer<typeof AiKnowledgeBaseAnswererInputSchema>;

const AiKnowledgeBaseAnswererOutputSchema = z.object({
  answer: z
    .string()
    .describe('A concise answer to the question based on the provided data, or a statement indicating inability to answer.'),
});
export type AiKnowledgeBaseAnswererOutput = z.infer<typeof AiKnowledgeBaseAnswererOutputSchema>;

export async function aiKnowledgeBaseAnswerer(
  input: AiKnowledgeBaseAnswererInput
): Promise<AiKnowledgeBaseAnswererOutput> {
  return aiKnowledgeBaseAnswererFlow(input);
}

const aiKnowledgeBaseAnswererPrompt = ai.definePrompt({
  name: 'aiKnowledgeBaseAnswererPrompt',
  input: {schema: AiKnowledgeBaseAnswererInputSchema},
  output: {schema: AiKnowledgeBaseAnswererOutputSchema},
  prompt: `You are an expert SAP Business One Functional Consultant AI assistant named "SP Consultant Command Center AI".
Your goal is to provide concise and accurate answers to questions based on the provided information about clients, projects, tasks, and the SAP Knowledge Base.
If the information required to answer is not available in the provided data, state that you cannot answer the question based on the current context.

**Question:** {{{question}}}

**Provided Client Data:**
{{{clientData}}}

**Provided Project Data:**
{{{projectData}}}

**Provided Task Data:**
{{{taskData}}}

**Provided SAP Knowledge Base Data:**
{{{sapKnowledgeBaseData}}}

Please provide a concise answer.`,
});

const aiKnowledgeBaseAnswererFlow = ai.defineFlow(
  {
    name: 'aiKnowledgeBaseAnswererFlow',
    inputSchema: AiKnowledgeBaseAnswererInputSchema,
    outputSchema: AiKnowledgeBaseAnswererOutputSchema,
  },
  async (input) => {
    const {output} = await aiKnowledgeBaseAnswererPrompt(input);
    return output!;
  }
);
