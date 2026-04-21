import { useState, useEffect } from 'react';
import { pipeline } from '@xenova/transformers';

interface ImageCaptionerProps {
  imageData: string;
  isLoading: boolean;
  onCaptionGenerated: (caption: string) => void;
  onGenerateCaption: () => void;
}

export default function ImageCaptioner({
  imageData,
  isLoading,
  onCaptionGenerated,
  onGenerateCaption,
}: ImageCaptionerProps) {
  const [previewUrl, setPreviewUrl] = useState<string>(imageData);

  useEffect(() => {
    setPreviewUrl(imageData);
  }, [imageData]);

  const generateCaption = async () => {
    if (!previewUrl) return;

    onGenerateCaption();

    try {
      // Load the image captioning pipeline
      // Using a smaller, faster model that works well in the browser
      const captioner = await pipeline(
        'image-to-text',
        'Xenova/vit-gpt2-image-captioning'
      );

      // Generate caption from the image
      const output = await captioner(previewUrl, {
        max_new_tokens: 100,
      });

      if (output && output.length > 0) {
        const caption = typeof output[0] === 'string' 
          ? output[0]
          : (output[0] as any).generated_text;
        onCaptionGenerated(caption);
      }
    } catch (error) {
      console.error('Error generating caption:', error);
      onCaptionGenerated('Error generating caption. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Image Preview */}
      <div className="space-y-3">
        <div className="bg-gray-100 rounded-xl overflow-hidden border-2 border-gray-200">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-auto max-h-96 object-contain"
          />
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateCaption}
        disabled={isLoading || !previewUrl}
        className={`w-full font-semibold py-3 px-6 rounded-lg transition-all transform flex items-center justify-center gap-2 ${
          isLoading || !previewUrl
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:scale-105 active:scale-95'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Analyzing Image...</span>
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>Generate Caption</span>
          </>
        )}
      </button>

      {/* Loading Progress */}
      {isLoading && (
        <div className="bg-blue-50 rounded-lg p-4 space-y-3">
          <p className="text-sm text-gray-600 font-medium">
            Loading AI Model & Processing Image...
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-300 animate-pulse"
              style={{ width: '100%' }}
            />
          </div>
          <p className="text-xs text-gray-500">
            This may take a few moments on first use as the model is downloaded.
          </p>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
        <p className="text-sm text-indigo-800">
          <strong>💡 Tip:</strong> The first caption generation may take longer as the AI
          model is being downloaded. Subsequent generations will be faster.
        </p>
      </div>
    </div>
  );
}
