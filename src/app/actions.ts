'use server';

import { automaticDataEntryAssistant } from '@/ai/flows/automatic-data-entry-assistant';

export async function getAiSuggestions(photoDataUri: string) {
  try {
    const result = await automaticDataEntryAssistant({ photoDataUri });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getAiSuggestions:', error);
    return { success: false, error: 'Failed to analyze image. Please try again.' };
  }
}
