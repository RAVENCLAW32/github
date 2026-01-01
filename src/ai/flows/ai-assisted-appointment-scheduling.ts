'use server';

/**
 * @fileOverview An AI-powered appointment scheduling assistant flow.
 *
 * - aiAssistedAppointmentScheduling - A function that handles the appointment scheduling process.
 * - AiAssistedAppointmentSchedulingInput - The input type for the aiAssistedAppointmentScheduling function.
 * - AiAssistedAppointmentSchedulingOutput - The return type for the aiAssistedAppointmentScheduling function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistedAppointmentSchedulingInputSchema = z.object({
  patientPreferences: z
    .string()
    .describe('The patient preferences for the appointment.'),
  providerAvailability: z
    .string()
    .describe('The provider availability for the appointment.'),
});
export type AiAssistedAppointmentSchedulingInput = z.infer<
  typeof AiAssistedAppointmentSchedulingInputSchema
>;

const AiAssistedAppointmentSchedulingOutputSchema = z.object({
  suggestedAppointmentTimes: z
    .string()
    .describe('The suggested appointment times based on the input.'),
});
export type AiAssistedAppointmentSchedulingOutput = z.infer<
  typeof AiAssistedAppointmentSchedulingOutputSchema
>;

export async function aiAssistedAppointmentScheduling(
  input: AiAssistedAppointmentSchedulingInput
): Promise<AiAssistedAppointmentSchedulingOutput> {
  return aiAssistedAppointmentSchedulingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistedAppointmentSchedulingPrompt',
  input: {schema: AiAssistedAppointmentSchedulingInputSchema},
  output: {schema: AiAssistedAppointmentSchedulingOutputSchema},
  prompt: `You are an AI assistant that suggests optimal appointment times.

  Based on the patient preferences: {{{patientPreferences}}},
  and the provider availability: {{{providerAvailability}}},
  suggest the best 3 appointment times:
  `,
});

const aiAssistedAppointmentSchedulingFlow = ai.defineFlow(
  {
    name: 'aiAssistedAppointmentSchedulingFlow',
    inputSchema: AiAssistedAppointmentSchedulingInputSchema,
    outputSchema: AiAssistedAppointmentSchedulingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
