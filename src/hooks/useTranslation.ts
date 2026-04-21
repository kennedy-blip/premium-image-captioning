import { useCallback } from 'react';

export function useTranslation() {
  const translate = useCallback(async (text: string, targetLanguage: string): Promise<string> => {
    try {
      // Using Google's free translation endpoint
      const response = await fetch(
        `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=auto&tl=${targetLanguage}&q=${encodeURIComponent(text)}`
      );

      if (!response.ok) {
        throw new Error('Translation request failed');
      }

      const data = await response.json();
      
      if (data.sentences && data.sentences[0] && data.sentences[0].trans) {
        return data.sentences[0].trans;
      }

      throw new Error('Invalid translation response');
    } catch (error) {
      console.error('Translation error:', error);
      // Fallback: return original text if translation fails
      return text;
    }
  }, []);

  return { translate };
}
