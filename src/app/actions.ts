
"use server";

import { aiAssistedAppointmentScheduling, AiAssistedAppointmentSchedulingInput } from "@/ai/flows/ai-assisted-appointment-scheduling";

// This is a simplified representation of provider availability.
// In a real app, this would be fetched from a database or calendar API.
const providerAvailability = `
- Dr. Anya Sharma is available on Monday, Wednesday, and Friday.
- Morning slots: 9:00 AM, 10:00 AM, 11:00 AM.
- Afternoon slots: 2:00 PM, 3:00 PM, 4:00 PM.
- The clinic is closed on weekends.
- No availability on Wednesday morning this week.
`;

export async function getAiSuggestions(input: { patientPreferences: string }): Promise<{suggestedAppointmentTimes: string, error?: string}> {
  try {
    if (!input.patientPreferences) {
      return { suggestedAppointmentTimes: "", error: "Patient preferences are required." };
    }

    const aiInput: AiAssistedAppointmentSchedulingInput = {
      patientPreferences: input.patientPreferences,
      providerAvailability: providerAvailability,
    };

    const result = await aiAssistedAppointmentScheduling(aiInput);
    return { suggestedAppointmentTimes: result.suggestedAppointmentTimes };
    
  } catch (error) {
    console.error("Error getting AI suggestions:", error);
    return { suggestedAppointmentTimes: "", error: "Sorry, I couldn't get suggestions at this time. Please try again later." };
  }
}
