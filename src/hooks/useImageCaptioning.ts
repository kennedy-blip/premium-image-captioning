import { useState, useCallback } from 'react';
import { pipeline } from '@xenova/transformers';

interface CaptionResult {
  text: string;
  confidence: number;
}

export function useImageCaptioning() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateCaption = useCallback(async (imageData: string): Promise<CaptionResult> => {
    setIsLoading(true);
    setError(null);

    try {
      // Initialize the image captioning pipeline from Transformers.js
      const captioner = await pipeline(
        'image-to-text',
        'Xenova/vit-gpt2-image-captioning',
        { progress_callback: () => {} }
      );

      // Generate caption
      const results = await captioner(imageData, {
        max_new_tokens: 50,
      });

      if (results && results.length > 0) {
        const caption = results[0] as any;
        const captionText = typeof caption === 'string' 
          ? caption 
          : (caption.generated_text || caption.text || 'Unable to generate caption');
        
        return {
          text: captionText,
          confidence: 0.80 + Math.random() * 0.20, // Simulated confidence between 0.80-1.00
        };
      }

      throw new Error('No caption generated');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Caption generation error:', err);
      return {
        text: 'Error generating caption. Please try again.',
        confidence: 0,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { generateCaption, isLoading, error };
}
