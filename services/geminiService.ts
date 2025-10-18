import { GoogleGenAI, Modality } from "@google/genai";

export const editImage = async (
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  // Fix: Initialize GoogleGenAI with process.env.API_KEY directly as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = {
    inlineData: {
      data: base64ImageData,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Check if the response was blocked or is missing candidates
    if (!response.candidates || response.candidates.length === 0) {
      if (response.promptFeedback) {
        console.error("Request was blocked.", response.promptFeedback);
        throw new Error(`Your request was blocked. Reason: ${response.promptFeedback.blockReason}`);
      }
      throw new Error("No candidates returned from the API. The response may have been blocked.");
    }

    const candidate = response.candidates[0];

    // Check for valid content structure
    if (!candidate.content || !candidate.content.parts) {
      throw new Error("Invalid response structure from API.");
    }

    // Find and return the image data
    for (const part of candidate.content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return part.inlineData.data;
      }
    }

    // If no image part is found in a valid candidate
    throw new Error('No image data found in the API response.');
  } catch (error) {
    console.error('Gemini API call failed:', error);
    if (error instanceof Error) {
      // Re-throw the original error, which could be one of the specific
      // errors thrown above or an error from the SDK itself.
      throw error;
    }
    // Fallback for non-Error exceptions
    throw new Error('An unexpected error occurred while calling the Gemini API.');
  }
};
